import {getStoredSession,refreshSession,storeSession} from './canopyApi';
const URL=(import.meta.env.VITE_CANOPY_SUPABASE_URL||'').replace(/\/$/,'');
const KEY=import.meta.env.VITE_CANOPY_SUPABASE_ANON_KEY||'';
async function request(path,{method='GET',body}={}){
 let session=getStoredSession();
 if(!session?.access_token)throw new Error('Please sign in again.');
 session=await refreshSession(session);
 const r=await fetch(URL+'/auth/v1/'+path,{method,headers:{apikey:KEY,Authorization:'Bearer '+session.access_token,'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{})});
 const raw=await r.text();let data={};try{data=raw?JSON.parse(raw):{}}catch{}
 if(!r.ok)throw new Error(data.msg||data.message||data.error_description||data.error||('Security request failed ('+r.status+').'));
 return data;
}
function assurance(token){try{return JSON.parse(atob(token.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))).aal||'aal1'}catch{return 'aal1'}}
export async function getCanopyMfaStatus(){
 const user=await request('user');
 const factors=(user?.factors||[]).filter(f=>f.factor_type==='totp');
 const verified=factors.filter(f=>f.status==='verified');
 const pending=factors.filter(f=>f.status!=='verified');
 return {verified,pending,required:verified.length>0&&assurance(getStoredSession()?.access_token||'')!=='aal2'};
}
export async function beginCanopyMfa(){return request('factors',{method:'POST',body:{factor_type:'totp',friendly_name:'WOMATE Canopy'}})}
export async function cancelCanopyMfa(factorId){return request('factors/'+encodeURIComponent(factorId),{method:'DELETE'})}
export async function verifyCanopyMfa(factorId,code){
 if(!/^\d{6}$/.test(code))throw new Error('Enter the six-digit code from your authenticator app.');
 const challenge=await request('factors/'+encodeURIComponent(factorId)+'/challenge',{method:'POST'});
 const result=await request('factors/'+encodeURIComponent(factorId)+'/verify',{method:'POST',body:{challenge_id:challenge.id,code}});
 if(result.access_token){const previous=getStoredSession();storeSession({...previous,...result,expires_at:result.expires_in?Math.floor(Date.now()/1000)+Number(result.expires_in):previous?.expires_at,user:result.user||previous?.user})}
 return result;
}

/**
 * Recovery-code operations require the separately deployed, server-validated
 * canopy-mfa-recovery Edge Function. Never validate codes in the browser.
 */
async function recoveryRequest(action,code){
 const session=await refreshSession(getStoredSession());
 if(!session?.access_token)throw new Error('Please sign in again.');
 const response=await fetch(URL+'/functions/v1/canopy-mfa-recovery',{
  method:'POST',
  headers:{apikey:KEY,Authorization:'Bearer '+session.access_token,'Content-Type':'application/json'},
  body:JSON.stringify({action,...(code?{code}:{})})
 });
 const result=await response.json().catch(()=>({}));
 if(!response.ok)throw new Error(result.error||'Recovery service unavailable. Please try again later.');
 return result;
}
export async function generateCanopyRecoveryCodes(){
 const result=await recoveryRequest('generate');
 if(!Array.isArray(result.codes)||result.codes.length!==8)throw new Error('Recovery service returned an invalid response.');
 return result;
}
export async function recoverCanopyMfa(code){
 const normalized=String(code||'').trim().toUpperCase();
 if(!/^[A-Z0-9]{4}(?:-[A-Z0-9]{4}){3}$/.test(normalized))throw new Error('Enter a valid recovery code in XXXX-XXXX-XXXX-XXXX format.');
 const result=await recoveryRequest('recover',normalized);
 if(!result.recovered)throw new Error('Recovery was not completed. Please try again.');
 return result;
}
