import {refreshSession} from '../canopy/canopyApi';
const base=(import.meta.env.VITE_CANOPY_SUPABASE_URL||'').replace(/\/$/,'');
const key=import.meta.env.VITE_CANOPY_SUPABASE_ANON_KEY||'';
export async function teamRpc(name,body,session=null,signal){const current=session?await refreshSession(session):null;if(!base||!key)throw Error('Recruitment is not configured.');if(session&&!current?.access_token)throw Error('Sign in again.');const response=await fetch(base+'/rest/v1/rpc/'+name,{method:'POST',signal,headers:{apikey:key,Authorization:'Bearer '+(current?.access_token||key),'Content-Type':'application/json'},body:JSON.stringify(body)});const result=await response.json();if(!response.ok)throw Error(result.message||'Unable to complete request.');return result}
