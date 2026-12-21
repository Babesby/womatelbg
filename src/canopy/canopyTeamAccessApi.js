import {refreshSession} from './canopyApi';
const SUPABASE_URL=(import.meta.env.VITE_SUPABASE_URL||import.meta.env.VITE_CANOPY_SUPABASE_URL||'').replace(/\/$/,'');
const SUPABASE_ANON_KEY=import.meta.env.VITE_SUPABASE_ANON_KEY||import.meta.env.VITE_CANOPY_SUPABASE_ANON_KEY||'';

function configured(){return Boolean(SUPABASE_URL&&SUPABASE_ANON_KEY)}
function headers(session){
 if(!configured())throw new Error('Canopy team access is temporarily unavailable.');
 if(!session?.access_token)throw new Error('Sign in before using WOMATE team access.');
 return {'Content-Type':'application/json','apikey':SUPABASE_ANON_KEY,'Authorization':`Bearer ${session.access_token}`};
}
async function rpc(session,name,payload={}){
 session=await refreshSession(session);
 const res=await fetch(`${SUPABASE_URL}/rest/v1/rpc/${name}`,{method:'POST',headers:headers(session),body:JSON.stringify(payload),signal:AbortSignal.timeout(20000)});
 const text=await res.text();
 let data=null;try{data=text?JSON.parse(text):null}catch{data=text}
 if(!res.ok){const message=data?.message||data?.hint||data?.details||String(data||`Request failed (${res.status})`);throw new Error(message)}
 return data;
}
const first=v=>Array.isArray(v)?(v[0]??null):v;

export async function getStaffAccess(session){return first(await rpc(session,'canopy_current_staff_access',{}))}
export async function activateTeamAccess(session,code){
 const value=String(code||'').trim();
 if(!value)throw new Error('Enter your WOMATE Team Access Code.');
 if(value.toUpperCase().startsWith('W27-')){
  session=await refreshSession(session);
  const access=first(await rpc(session,'womate_2027_activate_staff_code',{p_code:value}));
  if(access?.cohort_key&&access?.staff_role&&session?.user?.id)try{sessionStorage.setItem('canopy:staff-selection:'+session.user.id,JSON.stringify({cohort_key:access.cohort_key,staff_role:access.staff_role,module_id:access.module_id}))}catch{}
  return access;
 }
 return first(await rpc(session,'canopy_activate_team_access',{p_code:value}));
}
export async function createTeamAccessCode(session,{role,moduleId=null,expiresAt=null}){
 return await rpc(session,'canopy_generate_team_access_code',{p_role:role,p_module_id:moduleId||null,p_expires_at:expiresAt||null});
}
export async function generateStandardTeamPack(session,{expiresAt=null}={}){
 return await rpc(session,'canopy_generate_standard_team_pack',{p_expires_at:expiresAt||null});
}
export async function listTeamAccess(session){return first(await rpc(session,'canopy_list_team_access',{}))||{codes:[],members:[]}}
export async function revokeTeamAccessCode(session,codeId){return first(await rpc(session,'canopy_revoke_team_access_code',{p_code_id:codeId}))}
export async function setStaffMembershipStatus(session,userId,status){return first(await rpc(session,'canopy_set_staff_membership_status',{p_user_id:userId,p_status:status}))}
export async function getStaffDashboard(session){return first(await rpc(session,'canopy_staff_dashboard',{}))}
export async function getStaffDashboardPreview(session,{role,moduleId=null}){return first(await rpc(session,'canopy_admin_preview_staff_dashboard',{p_role:role,p_module_id:moduleId||null}))}
export async function nominateCanopySpotlight(session,{submissionId,category,note=''}){
 return first(await rpc(session,'canopy_nominate_spotlight',{p_submission_id:submissionId,p_category:category,p_note:note||null}));
}
export async function updateCanopySpotlightStatus(session,{nominationId,status}){
 return first(await rpc(session,'canopy_update_spotlight_status',{p_nomination_id:nominationId,p_status:status}));
}

export const createCohortStaffCode=(session,payload)=>rpc(session,'womate_2027_create_staff_code',payload);
export const revokeCohortStaffCode=(session,id)=>rpc(session,'womate_2027_revoke_staff_code',{p_id:id});
export const getCohortStaffDashboard=(session,cohort)=>rpc(session,'womate_2027_staff_dashboard',{p_cohort:cohort});
export const deactivateCohortStaff=(session,id)=>rpc(session,'womate_2027_deactivate_staff',{p_assignment:id});
export async function getCohortStaffAssignments(session){
 session=await refreshSession(session);
 const res=await fetch(SUPABASE_URL+'/rest/v1/canopy_cohort_staff_assignments?select=id,cohort_key,staff_role,module_id,status&user_id=eq.'+encodeURIComponent(session.user.id)+'&status=eq.active',{headers:headers(session),signal:AbortSignal.timeout(15000)});
 if(!res.ok)throw new Error('Unable to load cohort staff access.');
 return res.json();
}

export const getCohortStaffRegister=(session,cohort)=>rpc(session,'womate_2027_staff_register',{p_cohort:cohort});

export const getCohortStaffRecords=(session,cohort,module)=>rpc(session,'womate_27_staff_records',{p_cohort:cohort,p_module:module});


export async function getAsiaCoordinatorAccessStatus(session){
 return first(await rpc(session,'womate_2027_asia_coordinator_access_status',{}));
}

export async function claimAsiaStaffAppointment(session){
 const readiness=await getAsiaCoordinatorAccessStatus(session);
 if(!readiness?.eligible){
  throw new Error(readiness?.reason==='verified_email_required'?'Verify your account email before activating your appointment.':'No confirmed coordinator appointment for your verified email.');
 }
 const access=first(await rpc(session,'womate_asia_claim_staff_appointment',{}));
 if(!access?.activated||access.cohort_key!==readiness.cohort_key||access.module_id!==readiness.module_id)throw new Error('Appointment activation could not be verified. Contact WOMATE support.');
 return access;
}
