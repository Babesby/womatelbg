import "jsr:@supabase/functions-js/edge-runtime.d.ts";
const url=Deno.env.get("SUPABASE_URL")||"";
const legacyService=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")||"";\nlet secretKey="";try{secretKey=JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS")||"{}").default||""}catch{}\nconst service=secretKey||legacyService;
const clientId=Deno.env.get("GOOGLE_CLIENT_ID")||"";
const clientSecret=Deno.env.get("GOOGLE_CLIENT_SECRET")||"";
const refreshToken=Deno.env.get("GOOGLE_REFRESH_TOKEN")||"";
const from=Deno.env.get("WOMATE_GMAIL_FROM")||"womatead@gmail.com";
const respond=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers:{"content-type":"application/json","access-control-allow-origin":"https://www.womate.org","access-control-allow-headers":"authorization,apikey,content-type","access-control-allow-methods":"POST,OPTIONS"}});
async function rpc(name:string,args:Record<string,unknown>,token:string){
 const r=await fetch(url+"/rest/v1/rpc/"+name,{method:"POST",headers:{apikey:service,Authorization:"Bearer "+token,"content-type":"application/json"},body:JSON.stringify(args)});
 const body=await r.json().catch(()=>null);if(!r.ok)throw Error(body?.message||"Database request failed");return body;
}
function encode(s:string){const bytes=new TextEncoder().encode(s);let binary="";for(const b of bytes)binary+=String.fromCharCode(b);return btoa(binary).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"");}
function mime(s:string){return s.replace(/[\r\n]/g," ").trim();}
Deno.serve(async(req)=>{
 if(req.method==="OPTIONS")return respond({ok:true});
 if(req.method!=="POST")return respond({error:"Method not allowed"},405);
 const bearer=req.headers.get("authorization")||"";
 if(!bearer.startsWith("Bearer "))return respond({error:"Authentication required"},401);
 if(!url||!service||!clientId||!clientSecret||!refreshToken)return respond({error:"Mail service not configured"},503);
 let id:string|undefined;
 try{
  const auth=await fetch(url+"/auth/v1/user",{headers:{apikey:service,Authorization:bearer}});
  if(!auth.ok)return respond({error:"Authentication required"},401);
  const user=await auth.json();if(!user?.id)return respond({error:"Authentication required"},401);
  const input=await req.json();
  if(typeof input?.partner!=="string"||typeof input?.request_id!=="string"||typeof input?.subject!=="string"||typeof input?.body!=="string"||!["introduction","follow_up"].includes(input?.kind))return respond({error:"Invalid message"},400);
  id=await rpc("womate_asia_partner_mail_queue",{p_partner:input.partner,p_request:input.request_id,p_kind:input.kind,p_subject:input.subject,p_body:input.body},bearer.slice(7));
  const claimed=await rpc("womate_asia_partner_mail_claim",{p_id:id},service);
  if(!claimed)return respond({ok:true,id,status:"already_processing_or_sent"});
  const tokenRes=await fetch("https://oauth2.googleapis.com/token",{method:"POST",headers:{"content-type":"application/x-www-form-urlencoded"},body:new URLSearchParams({client_id:clientId,client_secret:clientSecret,refresh_token:refreshToken,grant_type:"refresh_token"})});
  const token=await tokenRes.json();if(!tokenRes.ok||!token.access_token)throw Error("WOMATE Gmail authentication failed");
  const raw=encode(["From: WOMATE <"+mime(from)+">","To: "+mime(claimed.recipient),"Subject: =?UTF-8?B?"+btoa(Array.from(new TextEncoder().encode(claimed.subject),b=>String.fromCharCode(b)).join(""))+"?=","MIME-Version: 1.0","Content-Type: text/plain; charset=UTF-8","",claimed.body].join("\r\n"));
  const sent=await fetch("https://gmail.googleapis.com/gmail/v1/users/me/messages/send",{method:"POST",headers:{Authorization:"Bearer "+token.access_token,"content-type":"application/json"},body:JSON.stringify({raw})});
  const result=await sent.json();if(!sent.ok||!result.id)throw Error("Gmail did not confirm delivery acceptance");
  await rpc("womate_asia_partner_mail_finish",{p_id:id,p_sent:true,p_gmail_id:result.id},service);
  return respond({ok:true,id,status:"sent"});
 }catch(e){
  if(id){try{await rpc("womate_asia_partner_mail_finish",{p_id:id,p_sent:false,p_error:String(e).slice(0,300)},service)}catch{}}
  return respond({error:e instanceof Error?e.message:"Unable to send outreach message",id},400);
 }
});