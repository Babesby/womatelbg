// CANOPY MFA recovery: privileged server-side operations only.
// Requires deployed SQL migration and CANOPY_MFA_RECOVERY_PEPPER secret.
const originHeaders={
 'Access-Control-Allow-Origin':'*',
 'Access-Control-Allow-Headers':'authorization, apikey, content-type',
 'Access-Control-Allow-Methods':'POST, OPTIONS',
 'Cache-Control':'no-store'
};
const url=(Deno.env.get('SUPABASE_URL')||'').replace(/\/$/,'');
const serviceKey=Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')||'';
const pepper=Deno.env.get('CANOPY_MFA_RECOVERY_PEPPER')||'';
function reply(body:unknown,status=200){return new Response(JSON.stringify(body),{status,headers:{...originHeaders,'Content-Type':'application/json'}})}
function randomCode(){const bytes=crypto.getRandomValues(new Uint8Array(10));const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let bits=0,acc=0,out='';for(const byte of bytes){acc=(acc<<8)|byte;bits+=8;while(bits>=5){bits-=5;out+=alphabet[(acc>>>bits)&31]}}return out.match(/.{1,4}/g)!.join('-')}
async function hash(code:string){const data=new TextEncoder().encode(pepper+':'+code);const bytes=new Uint8Array(await crypto.subtle.digest('SHA-256',data));return Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('')}
async function adminFetch(path:string,method='GET',body?:unknown){
 const r=await fetch(url+path,{method,headers:{apikey:serviceKey,Authorization:'Bearer '+serviceKey,'Content-Type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)})});
 const data=await r.json().catch(()=>({}));
 if(!r.ok)throw new Error('Privileged security operation failed ('+r.status+').');
 return data;
}
Deno.serve(async req=>{
 if(req.method==='OPTIONS')return new Response('ok',{headers:originHeaders});
 if(req.method!=='POST')return reply({error:'Method not allowed.'},405);
 if(!url||!serviceKey||pepper.length<32)return reply({error:'Recovery service is not configured.'},503);
 const bearer=(req.headers.get('authorization')||'').match(/^Bearer (.+)$/i)?.[1];
 if(!bearer)return reply({error:'Sign in first.'},401);
 try{
  // Validate the user's session with GoTrue, never trust user IDs supplied by the client.
  const userResponse=await fetch(url+'/auth/v1/user',{headers:{apikey:serviceKey,Authorization:'Bearer '+bearer}});
  if(!userResponse.ok)return reply({error:'Your sign-in session has expired.'},401);
  const user=await userResponse.json();
  if(!user?.id)return reply({error:'Invalid account session.'},401);
  const body=await req.json().catch(()=>({}));
  const action=body?.action;
  const factors=(user.factors||[]).filter((f:{factor_type:string,status:string})=>f.factor_type==='totp'&&f.status==='verified');
  if(action==='generate'){
   // A freshly verified TOTP session is required to create or rotate recovery codes.
   const payload=JSON.parse(atob(bearer.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')));
   if(payload.aal!=='aal2'||!factors.length)return reply({error:'Verify with your authenticator before generating recovery codes.'},403);
   const codes=Array.from({length:8},()=>randomCode());
   await adminFetch('/rest/v1/rpc/canopy_recovery_replace','POST',{p_user_id:user.id,p_hashes:await Promise.all(codes.map(hash))});
   return reply({codes});
  }
  if(action==='recover'){
   const code=String(body?.code||'').trim().toUpperCase();
   if(!/^[A-Z2-9]{4}(?:-[A-Z2-9]{4}){3}$/.test(code))return reply({error:'Invalid recovery code.'},400);
   if(!factors.length)return reply({error:'No authenticator is enrolled.'},400);
   const valid=await adminFetch('/rest/v1/rpc/canopy_recovery_consume','POST',{p_user_id:user.id,p_hash:await hash(code)});
   if(valid!==true)return reply({error:'Recovery code invalid, already used, or temporarily locked.'},403);
   // Removing the lost factor is an explicit account-recovery action.
   // Users must enroll a new authenticator after signing in.
   for(const factor of factors){
    await adminFetch('/auth/v1/admin/users/'+encodeURIComponent(user.id)+'/factors/'+encodeURIComponent(factor.id),'DELETE');
   }
   return reply({recovered:true,reenroll_required:true});
  }
  return reply({error:'Unsupported operation.'},400);
 }catch(_error){return reply({error:'Recovery could not be completed. Please contact support if this persists.'},500)}
});
