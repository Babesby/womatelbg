import {canopyReadCache,sessionScope} from './canopyReadCache.mjs';
const URL=(import.meta.env.VITE_CANOPY_SUPABASE_URL||'').replace(/\/$/,'');
const KEY=import.meta.env.VITE_CANOPY_SUPABASE_ANON_KEY||'';
const STORE='womate_canopy_session_v1';
const COHORT2_KEY='she-leads-climate-c2-2026';
let refreshInFlight=null;

export const canopyConfigured=Boolean(URL&&KEY);
const headers=(token,extra={})=>({apikey:KEY,'Content-Type':'application/json',...(token?{Authorization:`Bearer ${token}`}:{Authorization:`Bearer ${KEY}`}),...extra});

export function getStoredSession(){
  try{return JSON.parse(localStorage.getItem(STORE)||'null')}catch{return null}
}
export function storeSession(session){
  const previous=getStoredSession();
  if(!session||previous?.access_token!==session.access_token||previous?.user?.id!==session.user?.id)canopyReadCache.clear();
  if(session)localStorage.setItem(STORE,JSON.stringify(session));else localStorage.removeItem(STORE);
}
export function canopyApiError(data,status,token){
 const message=String(data?.msg||data?.message||data?.error_description||data?.error||(typeof data==='string'&&data)||`Request failed (${status})`);
 const code=String(data?.error_code||data?.code||data?.error||'').toLowerCase();
 const terminal=['session_not_found','session_expired','refresh_token_not_found','refresh_token_already_used','invalid_grant'].includes(code)||/session from session_id claim in jwt does not exist|session (?:expired|not found)|invalid refresh token|refresh token (?:not found|already used|expired)/i.test(message);
 if(terminal&&[400,401,403].includes(status)){
  const current=getStoredSession();
  if(token&&current?.access_token===token){
   storeSession(null);
   try{sessionStorage.setItem('canopy_session_notice','Your session has ended. Please sign in again to continue.')}catch{}
   if(typeof window!=='undefined')window.dispatchEvent(new Event('canopy-session-expired'));
  }
  const error=new Error('Your session has ended. Please sign in again to continue.');error.code='CANOPY_SESSION_ENDED';return error;
 }
 const error=new Error(message);error.code=code;return error;
}
async function parse(r,token){const txt=await r.text();let data=null;try{data=txt?JSON.parse(txt):null}catch{data=txt}if(!r.ok)throw canopyApiError(data,r.status,token);return data}

const callbackUrl=()=>`${window.location.origin}/canopy/auth/callback`;
const recoveryUrl=()=>`${window.location.origin}/canopy/auth/callback`;

export async function signInWithGoogle(){
  if(!canopyConfigured)throw new Error('Canopy authentication is not configured yet.');
  const redirectTo=callbackUrl();
  const authorize=`${URL}/auth/v1/authorize?provider=google&redirect_to=${encodeURIComponent(redirectTo)}`;
  window.location.assign(authorize);
}

export async function signIn(email,password){
  if(!canopyConfigured)throw new Error('Canopy authentication is not configured yet.');
  const r=await fetch(`${URL}/auth/v1/token?grant_type=password`,{method:'POST',headers:headers(),body:JSON.stringify({email:email.trim(),password})});
  const data=await parse(r);const session=data?.session||data;if(!session?.access_token)throw new Error('Supabase signed in but did not return a usable session.');storeSession(session);return session;
}
export async function signUp({email,password,full_name,country}){
  if(!canopyConfigured)throw new Error('Canopy authentication is not configured yet.');
  const redirect=encodeURIComponent(callbackUrl());
  const r=await fetch(`${URL}/auth/v1/signup?redirect_to=${redirect}`,{method:'POST',headers:headers(),body:JSON.stringify({email:email.trim(),password,data:{full_name:full_name.trim(),country:country.trim()}})});
  const data=await parse(r);
  if(data?.access_token)storeSession(data);
  const identities=data?.user?.identities??data?.identities;
  return {...data,possible_existing_account:Array.isArray(identities)&&identities.length===0};
}
export async function resendConfirmation(email){
  if(!canopyConfigured)throw new Error('Canopy authentication is not configured yet.');
  if(!email?.trim())throw new Error('Enter your email address first.');
  const r=await fetch(`${URL}/auth/v1/resend`,{method:'POST',headers:headers(),body:JSON.stringify({type:'signup',email:email.trim(),options:{emailRedirectTo:callbackUrl()}})});
  return parse(r);
}
export async function requestPasswordReset(email){
  if(!canopyConfigured)throw new Error('Canopy authentication is not configured yet.');
  if(!email?.trim())throw new Error('Enter your email address first.');
  const redirect=encodeURIComponent(recoveryUrl());
  const r=await fetch(`${URL}/auth/v1/recover?redirect_to=${redirect}`,{method:'POST',headers:headers(),body:JSON.stringify({email:email.trim()})});
  return parse(r);
}
export async function updatePassword(password,session=getStoredSession()){
  if(!session?.access_token)throw new Error('Your password-reset session is missing or has expired. Request a new reset link.');
  const r=await fetch(`${URL}/auth/v1/user`,{method:'PUT',headers:headers(session.access_token),body:JSON.stringify({password})});
  return parse(r);
}
export async function consumeAuthCallback(){
  const hash=new URLSearchParams(window.location.hash.replace(/^#/,''));
  const query=new URLSearchParams(window.location.search);
  const error=hash.get('error_description')||query.get('error_description')||hash.get('error')||query.get('error');
  if(error)throw new Error(decodeURIComponent(error.replace(/\+/g,' ')));
  const access_token=hash.get('access_token');
  const refresh_token=hash.get('refresh_token');
  const type=hash.get('type')||query.get('type')||'signup';
  if(!access_token)return {type,session:getStoredSession()};
  const expires_in=Number(hash.get('expires_in')||3600);
  const expires_at=Number(hash.get('expires_at')||Math.floor(Date.now()/1000)+expires_in);
  const ur=await fetch(`${URL}/auth/v1/user`,{headers:headers(access_token)});
  const user=await parse(ur);
  const session={access_token,refresh_token,expires_in,expires_at,token_type:hash.get('token_type')||'bearer',user};
  storeSession(session);
  window.history.replaceState({},'',window.location.pathname);
  return {type,session};
}
export async function refreshSession(session){
  const stored=getStoredSession();
  if(!stored?.access_token)return null;
  if(session?.user?.id&&stored.user?.id!==session.user.id)return null;
  if(session?.access_token&&stored.access_token!==session.access_token&&(!session.user?.id||stored.user?.id!==session.user.id))return null;
  session=stored;
  if(!session?.refresh_token||!canopyConfigured)return session;
  if(session.expires_at&&Date.now()/1000 < session.expires_at-90)return session;

  const refreshToken=session.refresh_token;
  if(refreshInFlight?.token===refreshToken)return refreshInFlight.promise;

  const promise=(async()=>{
    try{
      const r=await fetch(`${URL}/auth/v1/token?grant_type=refresh_token`,{
        signal:AbortSignal.timeout(15000),
        method:'POST',
        headers:headers(),
        body:JSON.stringify({refresh_token:refreshToken})
      });
      const data=await parse(r,session.access_token);
      const current=getStoredSession();
      if(!current||current.user?.id!==session.user?.id)return null;
      if(current.access_token!==session.access_token||current.refresh_token!==refreshToken)return current;
      storeSession(data);
      return data;
    }catch(error){
      const current=getStoredSession();
      if(current&&current.user?.id===session.user?.id&&current.access_token!==session.access_token)return current;
      throw error;
    }
  })();

  refreshInFlight={token:refreshToken,promise};
  try{return await promise}
  finally{if(refreshInFlight?.promise===promise)refreshInFlight=null}
}
export async function signOut(){
  const session=getStoredSession();
  storeSession(null);
  try{if(session?.access_token&&canopyConfigured)await fetch(`${URL}/auth/v1/logout?scope=local`,{method:'POST',headers:headers(session.access_token)})}catch{}
}
async function rest(path,{token,method='GET',body,prefer,timeoutMs=20000}={}){
  if(!canopyConfigured)throw new Error('Canopy database is not configured yet.');
  const controller=timeoutMs?new AbortController():null;
  const timer=controller?setTimeout(()=>controller.abort(),timeoutMs):null;
  try{
    const r=await fetch(`${URL}/rest/v1/${path}`,{method,headers:{...headers(token),...(prefer?{Prefer:prefer}:{})},body:body?JSON.stringify(body):undefined,signal:controller?.signal});
    return await parse(r,token);
  }catch(error){if(controller?.signal.aborted)throw new Error('Canopy data request timed out. Please retry.');throw error}
  finally{if(timer!==null)clearTimeout(timer)}
}

async function restAll(path,{token,method='GET',body,prefer,pageSize=500,maxPages=40}={}){
  if(!canopyConfigured)throw new Error('Canopy database is not configured yet.');
  const rows=[];
  const pageFingerprints=new Set();
  let offset=0;
  for(let pageNo=0;pageNo<maxPages;pageNo+=1){
    const separator=path.includes('?')?'&':'?';
    const pagedPath=`${path}${separator}limit=${pageSize}&offset=${offset}`;
    const controller=new AbortController();
    const timeout=window.setTimeout(()=>controller.abort(),15000);
    let r;
    try{
      r=await fetch(`${URL}/rest/v1/${pagedPath}`,{
        method,
        headers:{
          ...headers(token),
          ...(prefer?{Prefer:prefer}:{})
        },
        body:body?JSON.stringify(body):undefined,
        signal:controller.signal
      });
    }finally{
      window.clearTimeout(timeout);
    }
    if(r.status===416)break;
    const page=await parse(r,token);
    if(!Array.isArray(page)||page.length===0)break;

    const first=page[0]||{};
    const last=page[page.length-1]||{};
    const fingerprint=[
      page.length,
      first.id||first.user_id||first.created_at||first.submitted_at||'',
      last.id||last.user_id||last.created_at||last.submitted_at||''
    ].join('|');
    if(pageFingerprints.has(fingerprint)){
      throw new Error('Canopy pagination repeated the same page. Loading stopped safely instead of looping.');
    }
    pageFingerprints.add(fingerprint);

    rows.push(...page);
    if(page.length<pageSize)return rows;
    offset+=page.length;
  }
  if(rows.length>=pageSize*maxPages){
    throw new Error('Canopy pagination reached its safety ceiling. Narrow the query or increase the audited page limit.');
  }
  return rows;
}

function dedupeRows(rows=[]){
  const seen=new Set();
  const out=[];
  for(const row of rows||[]){
    const key=row?.id||[
      row?.user_id,
      row?.week_key,
      row?.attempt_no,
      row?.submitted_at,
      row?.created_at,
      row?.issued_at
    ].map(x=>String(x??'')).join('|');
    if(seen.has(key))continue;
    seen.add(key);
    out.push(row);
  }
  return out;
}
export async function getViewer(session,{profileOnly=false,base=null}={}){
  const fresh=await refreshSession(session||getStoredSession());
  if(!fresh?.access_token)return null;
  const userId=fresh.user?.id;
  // The profile is authoritative; operational accounts do not need learner history
  // on every sign-in. Fetch the remaining learner records in parallel.
  if(!userId)throw new Error('Canopy session is missing its account identity.');
  const profile=base&&base.user?.id===userId?base.profile:(await rest(`canopy_profiles?select=*&user_id=eq.${userId}&limit=1`,{token:fresh.access_token,timeoutMs:15000}))?.[0]||null;
  if(profileOnly||['admin','manager'].includes(profile?.role))return {session:fresh,user:fresh.user,profile,enrollments:[],announcements:[],withdrawal:null,alumni:{eligible:false},teaching:{allowed:false},cohorts:[],activeCohort:null,runtimeCohort:null};
  const [enrollmentResult,announcementResult,withdrawalResult,alumniResult,teachingResult,cohortsResult,activeResult,runtimeResult,selectionPreviewResult]=await Promise.allSettled([
    rest(`canopy_enrollments?select=*&user_id=eq.${userId}&order=created_at.desc`,{token:fresh.access_token}),
    rest(`canopy_announcements?select=*&published=eq.true&order=published_at.desc&limit=8`,{token:fresh.access_token}),
    rest('rpc/canopy_get_own_withdrawal_status',{token:fresh.access_token,method:'POST',body:{}}),
    rest('rpc/womate_my_alumni_status',{token:fresh.access_token,method:'POST',body:{}}),
    rest('rpc/womate_my_teaching_status',{token:fresh.access_token,method:'POST',body:{}}),
    rest('rpc/canopy_my_cohorts',{token:fresh.access_token,method:'POST',body:{}}),
    rest('rpc/canopy_my_active_cohort',{token:fresh.access_token,method:'POST',body:{}}),
    rest('rpc/canopy_my_runtime_cohort',{token:fresh.access_token,method:'POST',body:{}}),
    rest('rpc/womate_my_selection_preview_cohort',{token:fresh.access_token,method:'POST',body:{}})
  ]);
  const enrollments=enrollmentResult.status==='fulfilled'?enrollmentResult.value:[];
  const announcements=announcementResult.status==='fulfilled'?announcementResult.value:[];
  const value=(result,fallback)=>result.status==='fulfilled'?(result.value??fallback):fallback;
  const withdrawal=value(withdrawalResult,null),alumni=value(alumniResult,{eligible:false}),teaching=value(teachingResult,{allowed:false,graduate:false,existing:false,status:null});
  const rows=value(cohortsResult,[]),cohorts=Array.isArray(rows)?rows:[];
  const activeCohort=value(activeResult,null);let runtimeCohort=value(runtimeResult,null);
  // Cohort switching never grants membership; the server returns only this user's enrolments.
  try{
    const saved=sessionStorage.getItem('canopy_learner_cohort_key_'+userId);
    const match=cohorts.find(c=>c.cohort_key===saved&&Number(c.cohort_year)>=2027&&['active','pending'].includes(c.membership_status));
    if(match)runtimeCohort={
      cohort_key:match.cohort_key,programme_key:match.programme_key,
      display_name:match.display_name,cohort_year:match.cohort_year,
      region:match.region,access_model:match.access_model,
      status:match.cohort_status,membership_status:match.membership_status
    };
  }catch{}
  return {session:fresh,user:fresh.user,profile,enrollments:enrollments||[],announcements:announcements||[],withdrawal,alumni,teaching,cohorts,activeCohort,runtimeCohort,selectionPreviewCohort:value(selectionPreviewResult,null)==='she-leads-asia-c1-2027'?'she-leads-asia-c1-2027':null};
}
export async function getMyRuntimeCohort(session){
  const s=await refreshSession(session||getStoredSession());if(!s?.access_token)return null;
  return rest('rpc/canopy_my_runtime_cohort',{token:s.access_token,method:'POST',body:{}});
}
export async function getAdminCohortCatalog(session){
  const s=await refreshSession(session||getStoredSession());if(!s?.access_token)return[];
  return rest('rpc/canopy_admin_cohort_catalog',{token:s.access_token,method:'POST',body:{}});
}
export async function getAdmin2027Portfolio(session){
  const s=await refreshSession(session||getStoredSession());if(!s?.access_token)return[];
  return rest('rpc/canopy_admin_2027_portfolio',{token:s.access_token,method:'POST',body:{}});
}
export async function setAdminCohortMembership(session,{userId,cohortKey,status='active'}){
  const s=await refreshSession(session||getStoredSession());if(!s?.access_token)throw new Error('Your Canopy session has expired. Sign in again.');
  canopyReadCache.invalidate(sessionScope(s));
  try{return await rest('rpc/canopy_admin_set_cohort_membership',{token:s.access_token,method:'POST',body:{p_user_id:userId,p_cohort_key:cohortKey,p_status:status}})}finally{canopyReadCache.invalidate(sessionScope(s))}
}
export async function getProgress(session){
  const s=await refreshSession(session||getStoredSession());if(!s?.access_token)return[];
  return rest(`canopy_lesson_progress?select=*&user_id=eq.${s.user.id}`,{token:s.access_token});
}
export async function markLesson(session,lessonId,moduleId,completed=true){
  const s=await refreshSession(session||getStoredSession());
  return rest('canopy_lesson_progress?on_conflict=user_id,lesson_id',{token:s.access_token,method:'POST',prefer:'resolution=merge-duplicates,return=representation',body:{user_id:s.user.id,lesson_id:lessonId,module_id:moduleId,completed,completed_at:completed?new Date().toISOString():null}});
}
export async function saveQuiz(session,moduleId,score,total){
  const s=await refreshSession(session||getStoredSession());
  return rest('canopy_quiz_attempts',{token:s.access_token,method:'POST',prefer:'return=representation',body:{user_id:s.user.id,module_id:moduleId,score,total}});
}
// A transient timeout or gateway error should recover without requiring a browser refresh.
async function managerRead(path,options){
  try{return await restAll(path,options)}
  catch(error){
    const message=String(error?.message||error);
    // Do not retry invalid sessions, denied access or pagination-integrity failures.
    if(/(?:401|403|JWT|permission|unauthorized|forbidden|pagination|safety ceiling)/i.test(message))throw error;
    await new Promise(resolve=>setTimeout(resolve,450));
    return restAll(path,options);
  }
}

// Page-specific historical operations feed. No browser pagination of unrelated data.
export async function getManagerOperationsSnapshot(session,view,{isAdmin=false}={}){
  const s=await refreshSession(session||getStoredSession());
  if(!s?.access_token)throw new Error('Your Canopy session has expired. Sign in again.');
  const rpc=(name,body={})=>rest('rpc/'+name,{token:s.access_token,method:'POST',body,timeoutMs:20000});
  const withAudience=['communications','reminders'].includes(view);
  const wantsWithdrawals=view==='access'||withAudience;
  const wantsSpotlight=isAdmin&&(view==='spotlight'||withAudience);
  const requests=[
    rpc('canopy_manager_operations_snapshot',{p_view:view}),
    wantsWithdrawals?rpc('canopy_admin_list_withdrawals').catch(error=>{if(isAdmin)throw error;return []}):Promise.resolve([]),
    wantsSpotlight?rpc('canopy_admin_spotlight_dashboard'):Promise.resolve({}),
    isAdmin&&view==='spotlight'?rpc('canopy_admin_spotlight_recognition_assets',{p_module_id:null}):Promise.resolve([]),
    isAdmin&&view==='spotlight'?rpc('canopy_admin_spotlight_media_queue',{p_module_id:null}):Promise.resolve([])
  ];
  const [data,withdrawals,spotlight,recognition,media]=await Promise.all(requests);
  if(!data||typeof data!=='object'||!Array.isArray(data.profiles))throw new Error('Canopy returned an invalid operations response.');
  return {...data,withdrawals:Array.isArray(withdrawals)?withdrawals:[],spotlight:{...spotlight,nominations:spotlight?.nominations||[],weekly:spotlight?.weekly||[],recognition_assets:recognition||[],media_queue:media||[]},evidenceOnDemand:view==='reviews'||view==='spotlight'};
}

export async function getManagerReviewParagraphs(session,ids){
  const s=await refreshSession(session||getStoredSession());
  if(!s?.access_token)throw new Error('Your Canopy session has expired. Sign in again.');
  const unique=[...new Set(ids)].filter(Boolean);
  const groups=[];for(let i=0;i<unique.length;i+=100)groups.push(unique.slice(i,i+100));
  const results=await Promise.all(groups.map(group=>rest('rpc/canopy_manager_review_paragraphs',{token:s.access_token,method:'POST',body:{p_ids:group},timeoutMs:15000})));
  return Object.assign({},...results);
}

export async function getManagerSnapshot(session){
  const s=await refreshSession(session||getStoredSession());if(!s?.access_token)return null;
  // Loading the Admin dashboard must not rerun assessment automation.
  const [profiles,enrollments,progress,submissions,actions,certificates]=await Promise.all([
    managerRead('canopy_profiles?select=user_id,full_name,country,role&order=full_name.asc',{token:s.access_token}),
    managerRead('canopy_enrollments?select=*&order=created_at.asc',{token:s.access_token}),
    managerRead('canopy_lesson_progress?select=*',{token:s.access_token}),
    managerRead('rpc/canopy_manager_weekly_submissions',{token:s.access_token,method:'POST',body:{},pageSize:500}),
    managerRead('canopy_manager_actions?select=*&order=created_at.desc',{token:s.access_token}),
    managerRead('canopy_certificates?select=*&order=issued_at.desc',{token:s.access_token})
  ]);
  const testerIds=new Set((profiles||[]).filter(p=>p.role==='tester').map(p=>p.user_id));
  // Optional panels fetch concurrently, rather than serially blocking access or submissions.
  const extra=await Promise.allSettled([
    rest('rpc/canopy_admin_list_withdrawals',{token:s.access_token,method:'POST',body:{}}),
    rest('rpc/canopy_admin_spotlight_dashboard',{token:s.access_token,method:'POST',body:{}}),
    rest('rpc/canopy_admin_spotlight_recognition_assets',{token:s.access_token,method:'POST',body:{p_module_id:null}}),
    rest('rpc/canopy_admin_spotlight_media_queue',{token:s.access_token,method:'POST',body:{p_module_id:null}})
  ]);
  const optionalValue=index=>extra[index]?.status==='fulfilled'?extra[index].value:null;
  const withdrawals=Array.isArray(optionalValue(0))?optionalValue(0):[];
  const spotlightBase=optionalValue(1);
  const spotlight={
    ...(spotlightBase&&typeof spotlightBase==='object'?spotlightBase:{}),
    nominations:Array.isArray(spotlightBase?.nominations)?spotlightBase.nominations:[],
    weekly:Array.isArray(spotlightBase?.weekly)?spotlightBase.weekly:[],
    recognition_assets:Array.isArray(optionalValue(2))?optionalValue(2):[],
    media_queue:Array.isArray(optionalValue(3))?optionalValue(3):[]
  };
  return {
    profiles:dedupeRows(profiles).filter(p=>!testerIds.has(p.user_id)),
    enrollments:dedupeRows(enrollments).filter(x=>!testerIds.has(x.user_id)),
    progress:dedupeRows(progress).filter(x=>!testerIds.has(x.user_id)),
    submissions:dedupeRows(submissions).filter(x=>!testerIds.has(x.user_id)),
    actions:dedupeRows(actions).filter(x=>!testerIds.has(x.learner_id)),
    certificates:dedupeRows(certificates).filter(x=>!testerIds.has(x.user_id)),
    withdrawals:(withdrawals||[]).filter(x=>!testerIds.has(x.user_id)),
    spotlight
  };
}


export async function setLearnerEnrollmentStatus(session,userId,status){
  const s=await refreshSession(session||getStoredSession());
  if(!s?.access_token)throw new Error('Your Canopy session has expired. Sign in again.');
  if(!['active','inactive','paused'].includes(status))throw new Error('Invalid enrolment status.');
  const dbStatus=status==='inactive'?'paused':status;
  return rest('rpc/canopy_programme_manager_set_learner_access',{token:s.access_token,method:'POST',body:{p_user_id:userId,p_status:dbStatus}});
}


export async function withdrawCanopyLearner(session,userId,reason=''){
  const s=await refreshSession(session||getStoredSession());
  if(!s?.access_token)throw new Error('Your Canopy session has expired. Sign in again.');
  return rest('rpc/canopy_admin_withdraw_learner',{token:s.access_token,method:'POST',body:{p_user_id:userId,p_reason:String(reason||'').trim()||null}});
}

export async function restoreCanopyLearnerEligibility(session,userId){
  const s=await refreshSession(session||getStoredSession());
  if(!s?.access_token)throw new Error('Your Canopy session has expired. Sign in again.');
  return rest('rpc/canopy_admin_restore_learner',{token:s.access_token,method:'POST',body:{p_user_id:userId}});
}


export async function adminFeatureCanopySpotlight(session,{submissionId,category='emerging_leadership',note=''}){
  const s=await refreshSession(session||getStoredSession());
  if(!s?.access_token)throw new Error('Your Canopy session has expired. Sign in again.');
  return rest('rpc/canopy_admin_feature_spotlight',{token:s.access_token,method:'POST',body:{p_submission_id:submissionId,p_category:category,p_note:String(note||'').trim()||null}});
}

export async function updateCanopySpotlightDecision(session,nominationId,status){
  const s=await refreshSession(session||getStoredSession());
  if(!s?.access_token)throw new Error('Your Canopy session has expired. Sign in again.');
  return rest('rpc/canopy_update_spotlight_status',{token:s.access_token,method:'POST',body:{p_nomination_id:nominationId,p_status:status}});
}

export async function toggleCanopySpotlightLove(session,submissionId){
  const s=await refreshSession(session||getStoredSession());
  if(!s?.access_token)throw new Error('Your Canopy session has expired. Sign in again.');
  return rest('rpc/canopy_admin_toggle_spotlight_love',{token:s.access_token,method:'POST',body:{p_submission_id:submissionId}});
}

export async function submitLearnerComplaint(session,{subject,message}){
  const s=await refreshSession(session||getStoredSession());
  if(!s?.access_token)throw new Error('Your Canopy session has expired. Sign in again.');
  return rest('canopy_manager_actions',{token:s.access_token,method:'POST',prefer:'return=representation',body:{
    learner_id:s.user.id,
    action_type:'complaint',
    subject:subject.trim(),
    message:message.trim(),
    status:'open',
    created_by:s.user.id
  }});
}

export async function getLearnerComplaints(session){
  const s=await refreshSession(session||getStoredSession());if(!s?.access_token)return[];
  return rest(`canopy_manager_actions?select=*&learner_id=eq.${s.user.id}&action_type=eq.complaint&order=created_at.desc`,{token:s.access_token});
}

export async function getManagerActions(session){
  const s=await refreshSession(session||getStoredSession());if(!s?.access_token)return[];
  return rest('canopy_manager_actions?select=*&order=created_at.desc',{token:s.access_token});
}
export async function createCohortManagerAction(session,{cohortKey,learnerId,actionType,subject,message,status='open',certificateCode=null}){
  const s=await refreshSession(session||getStoredSession());
  if(!s?.access_token)throw new Error('Your Canopy session has expired. Sign in again.');
  return rest('rpc/canopy_admin_create_cohort_action',{token:s.access_token,method:'POST',body:{
    p_cohort_key:cohortKey,p_learner_id:learnerId,p_action_type:actionType,
    p_subject:String(subject||'').trim(),p_message:String(message||'').trim(),
    p_status:status||'open',p_certificate_code:certificateCode||null
  }});
}
export async function createCohortBulkManagerAction(session,{cohortKey,recipientIds,actionType,subject,message}){
  const s=await refreshSession(session||getStoredSession());
  if(!s?.access_token)throw new Error('Your Canopy session has expired. Sign in again.');
  return rest('rpc/canopy_admin_create_cohort_bulk_action',{token:s.access_token,method:'POST',body:{
    p_cohort_key:cohortKey,p_recipient_ids:Array.isArray(recipientIds)?recipientIds:[],
    p_action_type:actionType,p_subject:String(subject||'').trim(),p_message:String(message||'').trim()
  }});
}

export async function createManagerAction(session,payload){
  const s=await refreshSession(session||getStoredSession());
  if(!s?.access_token)throw new Error('Your Canopy session has expired. Sign in again.');
  return rest('canopy_manager_actions',{token:s.access_token,method:'POST',prefer:'return=representation',body:{...payload,created_by:s.user.id}});
}

export async function createBulkManagerAction(session,{actionType,subject,message,audience='all',weekKey=null}){
  const s=await refreshSession(session||getStoredSession());
  if(!s?.access_token)throw new Error('Your Canopy session has expired. Sign in again.');
  return rest('rpc/canopy_admin_send_bulk_communication',{token:s.access_token,method:'POST',body:{
    p_action_type:actionType,
    p_subject:String(subject||'').trim(),
    p_message:String(message||'').trim(),
    p_audience:audience,
    p_week_key:weekKey&&weekKey!=='all'?weekKey:null
  }});
}
export async function updateManagerAction(session,id,body){
  const s=await refreshSession(session||getStoredSession());
  if(!s?.access_token)throw new Error('Your Canopy session has expired. Sign in again.');
  return rest(`canopy_manager_actions?id=eq.${encodeURIComponent(id)}`,{token:s.access_token,method:'PATCH',prefer:'return=representation',body});
}


export async function reviewWeeklyAssignment(session,{submissionId,score,feedback,decision}){
  const s=await refreshSession(session||getStoredSession());
  if(!s?.access_token)throw new Error('Your Canopy session has expired. Sign in again.');
  return rest('rpc/canopy_manager_review_assignment',{token:s.access_token,method:'POST',body:{
    p_submission_id:submissionId,
    p_score:Number(score),
    p_feedback:feedback||'',
    p_decision:decision||'completed'
  }});
}

export async function checkCanopyDriveAccess(session,url){
  const s=await refreshSession(session||getStoredSession());
  if(!s?.access_token)throw new Error('Your Canopy session has expired. Sign in again.');
  const value=String(url||'').trim();
  if(!value)throw new Error('A Google Drive link is required.');
  const r=await fetch(`${URL}/functions/v1/canopy-drive-access-audit`,{
    method:'POST',
    headers:headers(s.access_token),
    body:JSON.stringify({url:value})
  });
  return parse(r);
}


// ---- WOMATE CANOPY automated learning ---------------------------------------
export async function refreshLearningAutomation(session){
  const s=await refreshSession(session||getStoredSession());if(!s?.access_token)return null;
  return rest('rpc/canopy_refresh_learning_automation',{token:s.access_token,method:'POST',body:{}});
}
export async function getWeeklyAssignmentSubmissions(session){
  const s=await refreshSession(session||getStoredSession());if(!s?.access_token)return[];
  return rest('rpc/canopy_my_weekly_submissions_verified',{token:s.access_token,method:'POST',body:{}});
}
export async function getFeaturedSpotlights(session,limit=5){
  const s=await refreshSession(session||getStoredSession());if(!s?.access_token)return[];
  return rest('rpc/canopy_get_featured_spotlights',{token:s.access_token,method:'POST',body:{p_limit:Math.max(1,Math.min(Number(limit)||5,5))}});
}
export async function getCanopySpecialRecognitions(session){
  const s=await refreshSession(session||getStoredSession());if(!s?.access_token)return[];
  return rest('rpc/canopy_get_special_recognitions',{token:s.access_token,method:'POST',body:{}});
}
export async function reactToCanopySpotlight(session,spotlightId,reaction=null){
  const s=await refreshSession(session||getStoredSession());if(!s?.access_token)throw new Error('Your Canopy session has expired. Sign in again.');
  return rest('rpc/canopy_react_to_spotlight',{token:s.access_token,method:'POST',body:{p_spotlight_id:spotlightId,p_reaction:reaction||null}});
}

export async function submitCanopySpotlightProfessionalImage(session,spotlightId,driveUrl,consent=true){
  const s=await refreshSession(session||getStoredSession());if(!s?.access_token)throw new Error('Your Canopy session has expired. Sign in again.');
  return rest('rpc/canopy_submit_spotlight_recognition_asset',{token:s.access_token,method:'POST',body:{p_spotlight_id:spotlightId,p_drive_url:String(driveUrl||'').trim(),p_consent:Boolean(consent)}});
}
export async function updateCanopySpotlightMediaReview(session,{spotlightId,status,note=''}) {
  const s=await refreshSession(session||getStoredSession());if(!s?.access_token)throw new Error('Your Canopy session has expired. Sign in again.');
  return rest('rpc/canopy_admin_review_spotlight_media',{token:s.access_token,method:'POST',body:{p_spotlight_id:spotlightId,p_status:status,p_note:String(note||'').trim()||null}});
}
export async function submitWeeklyAssignment(session,weekKey,payload){
  const s=await refreshSession(session||getStoredSession());if(!s?.access_token)throw new Error('Your Canopy session has expired. Sign in again.');
  return rest('rpc/canopy_submit_weekly_assignment',{token:s.access_token,method:'POST',body:{
    p_week_key:weekKey,p_paragraph_response:payload.paragraph_response,p_canvas_link:payload.canvas_link,p_linkedin_link:payload.linkedin_link
  }});
}

export async function submitAccommodatedOptionalEvidence(session,weekKey,payload={}){
  const s=await refreshSession(session||getStoredSession());if(!s?.access_token)throw new Error('Your Canopy session has expired. Sign in again.');
  return rest('rpc/canopy_submit_accommodated_optional_evidence',{token:s.access_token,method:'POST',body:{
    p_week_key:weekKey,p_canvas_link:String(payload.canvas_link||'').trim()||null,p_linkedin_link:String(payload.linkedin_link||'').trim()||null
  }});
}

export async function submitTesterWeeklyAssignment(session,weekKey,payload){
  const s=await refreshSession(session||getStoredSession());if(!s?.access_token)throw new Error('Your Canopy session has expired. Sign in again.');
  if(String(s.user?.email||'').trim().toLowerCase()!=='p.viewmultimedia@gmail.com')throw new Error('Tester access is restricted to the designated WOMATE tester account.');
  return rest('rpc/canopy_tester_submit_weekly_assignment',{token:s.access_token,method:'POST',body:{
    p_week_key:weekKey,p_paragraph_response:payload.paragraph_response,p_canvas_link:payload.canvas_link,p_linkedin_link:payload.linkedin_link
  }});
}
export async function getPuzzleProgress(session){
  const s=await refreshSession(session||getStoredSession());if(!s?.access_token)return[];
  return rest(`canopy_puzzle_progress?select=*&user_id=eq.${s.user.id}`,{token:s.access_token});
}
export async function savePuzzleCompletion(session,weekKey){
  const s=await refreshSession(session||getStoredSession());
  return rest('canopy_puzzle_progress?on_conflict=user_id,week_key',{token:s.access_token,method:'POST',prefer:'resolution=merge-duplicates,return=representation',body:{user_id:s.user.id,week_key:weekKey,completed:true,completed_at:new Date().toISOString()}});
}
// Preserve the existing list API for any other consumers; inbox uses cursor pages.
const NOTIFICATION_FIELDS='id,type,title,body,link,created_at,read_at,cohort_key';
const notificationCohortFilter=cohort=>cohort==='she-leads-asia-c1-2027'?'cohort_key=eq.she-leads-asia-c1-2027':cohort==='she-leads-climate-c3-2027'?'cohort_key=eq.she-leads-climate-c3-2027':cohort==='she-leads-climate-c2-2026'||cohort==='2026'?'or=(cohort_key.is.null,cohort_key.eq.she-leads-climate-c2-2026)':'';
export async function getCanopyNotifications(session){
  const s=await refreshSession(session||getStoredSession());if(!s?.access_token)return[];
  return rest(`canopy_notifications?select=*&user_id=eq.${s.user.id}&cleared_at=is.null&order=created_at.desc&limit=100`,{token:s.access_token});
}
export async function getCanopyNotificationPage(session,cursor=null,cohort=null){
  const s=await refreshSession(session||getStoredSession());if(!s?.access_token)return {items:[],next:null};
  const params=new URLSearchParams({select:NOTIFICATION_FIELDS,user_id:'eq.'+s.user.id,cleared_at:'is.null',order:'created_at.desc,id.desc',limit:'26'});
  if(cursor)params.set('or',`(created_at.lt.${cursor.created_at},and(created_at.eq.${cursor.created_at},id.lt.${cursor.id}))`);
  const cohortFilter=notificationCohortFilter(cohort);if(cohortFilter)params.set('cohortScope',cohortFilter);
  const path='canopy_notifications?'+params.toString().replace(/&cohortScope=[^&]*/,cohortFilter?'&'+(cursor&&cohortFilter.startsWith('or=')?'and=('+cohortFilter.replace(/^or=/,'or')+')':cohortFilter):'');
  const rows=await canopyReadCache.read(sessionScope(s),'notification-page',path,()=>rest(path,{token:s.access_token}));
  if(!Array.isArray(rows))throw new Error('Invalid notification response.');
  const items=rows.slice(0,25),last=items.at(-1);
  return {items,next:rows.length>25&&last?{created_at:last.created_at,id:last.id}:null};
}
export async function getUnreadNotificationCount(session,cohort=null){
  const s=await refreshSession(session||getStoredSession());if(!s?.access_token)return 0;
  return canopyReadCache.read(sessionScope(s),'notification-count',{cohort},async()=>{
    const r=await fetch(`${URL}/rest/v1/canopy_notifications?select=id&user_id=eq.${s.user.id}&read_at=is.null&cleared_at=is.null${notificationCohortFilter(cohort)?'&'+notificationCohortFilter(cohort):''}`,{method:'HEAD',headers:headers(s.access_token,{Prefer:'count=exact'}),signal:AbortSignal.timeout(15000)});
    if(!r.ok)throw new Error(`Notification count failed (${r.status}).`);
    const total=r.headers.get('content-range')?.split('/').at(-1);
    if(!/^\d+$/.test(total||''))throw new Error('Notification count was unavailable.');
    return Number(total);
  });
}
export async function markAllNotificationsRead(session,{minimal=false,cohort='2026'}={}){
  const s=await refreshSession(session||getStoredSession());if(!s?.access_token)return[];
  canopyReadCache.invalidate(sessionScope(s),['notification-count','notification-page']);
  const result=await rest(`canopy_notifications?user_id=eq.${s.user.id}&read_at=is.null&${notificationCohortFilter(cohort)}`,{token:s.access_token,method:'PATCH',prefer:minimal?'return=minimal':'return=representation',body:{read_at:new Date().toISOString()}});
  canopyReadCache.invalidate(sessionScope(s),['notification-count','notification-page']);
  window.dispatchEvent(new Event('canopy:notifications-changed'));
  return result;
}
export async function markNotificationRead(session,id,{minimal=false}={}){
  const s=await refreshSession(session||getStoredSession());
  canopyReadCache.invalidate(sessionScope(s),['notification-count','notification-page']);
  const result=await rest(`canopy_notifications?id=eq.${encodeURIComponent(id)}&user_id=eq.${s.user.id}`,{token:s.access_token,method:'PATCH',prefer:minimal?'return=minimal':'return=representation',body:{read_at:new Date().toISOString()}});
  canopyReadCache.invalidate(sessionScope(s),['notification-count','notification-page']);
  window.dispatchEvent(new Event('canopy:notifications-changed'));
  return result;
}
export async function clearNotification(session,id,{minimal=false}={}){
  const s=await refreshSession(session||getStoredSession());if(!s?.access_token)return[];
  const now=new Date().toISOString();
  canopyReadCache.invalidate(sessionScope(s),['notification-count','notification-page']);
  const result=await rest(`canopy_notifications?id=eq.${encodeURIComponent(id)}&user_id=eq.${s.user.id}`,{token:s.access_token,method:'PATCH',prefer:minimal?'return=minimal':'return=representation',body:{cleared_at:now,read_at:now}});
  canopyReadCache.invalidate(sessionScope(s),['notification-count','notification-page']);
  window.dispatchEvent(new Event('canopy:notifications-changed'));
  return result;
}
export async function clearAllNotifications(session,{minimal=false,cohort='2026'}={}){
  const s=await refreshSession(session||getStoredSession());if(!s?.access_token)return[];
  const now=new Date().toISOString();
  canopyReadCache.invalidate(sessionScope(s),['notification-count','notification-page']);
  const result=await rest(`canopy_notifications?user_id=eq.${s.user.id}&cleared_at=is.null&${notificationCohortFilter(cohort)}`,{token:s.access_token,method:'PATCH',prefer:minimal?'return=minimal':'return=representation',body:{cleared_at:now,read_at:now}});
  canopyReadCache.invalidate(sessionScope(s),['notification-count','notification-page']);
  window.dispatchEvent(new Event('canopy:notifications-changed'));
  return result;
}
export async function issueCanopyCertificate(session,{userId,driveUrl}){
  const s=await refreshSession(session||getStoredSession());
  if(!s?.access_token)throw new Error('Your Canopy session has expired. Sign in again.');
  if(!/^https:\/\//i.test(String(driveUrl||'').trim()))throw new Error('Add the viewable Google Drive certificate link.');
  return rest('rpc/canopy_manager_issue_certificate',{token:s.access_token,method:'POST',body:{p_user_id:userId,p_drive_url:String(driveUrl).trim()}});
}
export async function getCanopyGraduationOverview(session){
 const x=await refreshSession(session||getStoredSession());if(!x?.access_token)throw new Error('Sign in to access graduation information.');
 return rest('rpc/canopy_graduation_2026_overview',{token:x.access_token,method:'POST',body:{}});
}
export async function submitCanopyGraduationReflection(session,{displayName,reflection}){
 const x=await refreshSession(session||getStoredSession());if(!x?.access_token)throw new Error('Sign in to publish your reflection.');
 return rest('rpc/canopy_graduation_2026_submit',{token:x.access_token,method:'POST',body:{p_display_name:displayName,p_reflection:reflection}});
}
export async function getCertificates(session){
  const s=await refreshSession(session||getStoredSession());if(!s?.access_token)return[];
  return rest(`canopy_certificates?select=*&user_id=eq.${s.user.id}&order=issued_at.desc`,{token:s.access_token});
}
export async function getCanopyAttendanceDashboard(session,cohortKey=COHORT2_KEY){
  const s=await refreshSession(session||getStoredSession());if(!s?.access_token)throw new Error('Your Canopy session has expired. Sign in again.');
  if(!cohortKey||cohortKey===COHORT2_KEY)return rest('rpc/canopy_attendance_dashboard',{token:s.access_token,method:'POST',body:{}});
  return rest('rpc/canopy_admin_cohort_attendance',{token:s.access_token,method:'POST',body:{p_cohort_key:cohortKey}});
}
export async function setCanopyLiveAttendance(session,{userId,moduleId,attended,cohortKey=COHORT2_KEY}){
  const s=await refreshSession(session||getStoredSession());if(!s?.access_token)throw new Error('Your Canopy session has expired. Sign in again.');
  if(!cohortKey||cohortKey===COHORT2_KEY)return rest('rpc/canopy_set_live_attendance',{token:s.access_token,method:'POST',body:{p_user_id:userId,p_module_id:moduleId,p_attended:Boolean(attended)}});
  return rest('rpc/canopy_admin_set_cohort_attendance',{token:s.access_token,method:'POST',body:{p_cohort_key:cohortKey,p_user_id:userId,p_module_id:moduleId,p_attended:Boolean(attended)}});
}
export async function getCanopyCertificateEligibility(session,userId=null){
  const s=await refreshSession(session||getStoredSession());if(!s?.access_token)return null;
  return rest('rpc/canopy_certificate_eligibility',{token:s.access_token,method:'POST',body:{p_user_id:userId||null}});
}




/* WOMATE · progressive weekly assignment drafts · 2026-09-21 */

export async function getWeeklyAssignmentDrafts(session){
  const s=await refreshSession(session||getStoredSession());

  if(!s?.access_token)return[];

  return rest(
    'canopy_assignment_drafts?select=*&user_id=eq.'+
    s.user.id+
    '&order=updated_at.desc',
    {token:s.access_token}
  );
}

export async function saveWeeklyAssignmentDraft(
  session,
  weekKey,
  payload
){
  const s=await refreshSession(session||getStoredSession());

  if(!s?.access_token){
    throw new Error(
      'Your Canopy session has expired. Sign in again.'
    );
  }

  return rest(
    'canopy_assignment_drafts?on_conflict=user_id,week_key',
    {
      token:s.access_token,
      method:'POST',
      prefer:'resolution=merge-duplicates,return=representation',
      body:{
        user_id:s.user.id,
        week_key:weekKey,
        paragraph_response:payload?.paragraph_response||'',
        canvas_link:payload?.canvas_link||'',
        linkedin_link:payload?.linkedin_link||''
      }
    }
  );
}


// ---- WOMATE Canopy participant profile self-service -------------------------
export async function updateOwnCanopyProfile(session,{fullName,country}){
  const s=await refreshSession(session||getStoredSession());
  if(!s?.access_token)throw new Error('Your Canopy session has expired. Sign in again.');
  return rest('rpc/canopy_update_own_profile_details',{token:s.access_token,method:'POST',body:{p_full_name:String(fullName||'').trim(),p_country:String(country||'').trim()}});
}
export async function updateOwnCanopyProfileName(session,fullName){
  const s=await refreshSession(session||getStoredSession());
  if(!s?.access_token)throw new Error('Your Canopy session has expired. Sign in again.');
  return rest('rpc/canopy_update_own_profile_name',{token:s.access_token,method:'POST',body:{p_full_name:String(fullName||'').trim()}});
}
export async function getOwnCanopyDeletionRequest(session){
  const s=await refreshSession(session||getStoredSession());if(!s?.access_token)return null;
  return rest('rpc/canopy_get_own_account_deletion_request',{token:s.access_token,method:'POST',body:{}});
}
export async function requestOwnCanopyAccountDeletion(session,reason=''){
  const s=await refreshSession(session||getStoredSession());
  if(!s?.access_token)throw new Error('Your Canopy session has expired. Sign in again.');
  return rest('rpc/canopy_request_own_account_deletion',{token:s.access_token,method:'POST',body:{p_reason:String(reason||'').trim()||null}});
}

/* WOMATE Canopy profile photo storage */
export function canopyProfilePhotoUrl(path){const clean=String(path||'').replace(/^\/+/,'');return clean&&URL?`${URL}/storage/v1/object/public/canopy-profile-images/${clean}`:''}
export async function reconcileOwnCanopyProfilePhoto(session){const s=await refreshSession(session||getStoredSession());if(!s?.access_token)throw new Error('Your Canopy session has expired. Sign in again.');return rest('rpc/canopy_reconcile_own_profile_photo',{token:s.access_token,method:'POST',body:{}})}
export async function uploadOwnCanopyProfilePhoto(session,blob){const s=await refreshSession(session||getStoredSession());if(!s?.access_token||!s?.user?.id)throw new Error('Your Canopy session has expired. Sign in again.');if(!blob||blob.size>409600)throw new Error('Profile photo must be 400 KB or smaller after compression.');const path=`${s.user.id}/avatar.webp`;const r=await fetch(`${URL}/storage/v1/object/canopy-profile-images/${path}`,{method:'POST',headers:{apikey:KEY,Authorization:`Bearer ${s.access_token}`,'Content-Type':'image/webp','Cache-Control':'3600','x-upsert':'true'},body:blob});await parse(r);const saved=await rest('rpc/canopy_set_own_profile_photo',{token:s.access_token,method:'POST',body:{p_avatar_path:path}});if(saved?.avatar_path!==path)throw new Error('The photo uploaded but the saved profile reference could not be confirmed.');const check=await reconcileOwnCanopyProfilePhoto(s);if(check?.avatar_path!==path)throw new Error('The photo uploaded but did not persist to your profile. Please try again.');return{avatar_path:path,url:`${canopyProfilePhotoUrl(path)}?v=${Date.now()}`}}
export async function removeOwnCanopyProfilePhoto(session){const s=await refreshSession(session||getStoredSession());if(!s?.access_token||!s?.user?.id)throw new Error('Your Canopy session has expired. Sign in again.');const path=`${s.user.id}/avatar.webp`;const r=await fetch(`${URL}/storage/v1/object/canopy-profile-images/${path}`,{method:'DELETE',headers:{apikey:KEY,Authorization:`Bearer ${s.access_token}`}});if(!r.ok&&r.status!==404)await parse(r);await rest('rpc/canopy_set_own_profile_photo',{token:s.access_token,method:'POST',body:{p_avatar_path:null}});return{ok:true}}

// Phase 2 cross-country group missions
export async function getMyCanopyMissionHub(session){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_get_my_mission_hub',{token:s.access_token,method:'POST',body:{}})}
export async function respondCanopyMissionInvite(session,accept){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_respond_mission_invite',{token:s.access_token,method:'POST',body:{p_accept:Boolean(accept)}})}
export async function sendCanopyMissionMessage(session,body){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_send_mission_message',{token:s.access_token,method:'POST',body:{p_body:body}})}
export async function updateCanopyMissionGroup(session,{name,choice,customBrief}){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_update_mission_group',{token:s.access_token,method:'POST',body:{p_name:name,p_choice:choice,p_custom_brief:customBrief||null}})}
function cleanMissionDriveLink(value){let text=String(value||'').normalize('NFKC').replace(/[“”‘’]/g,'').trim();if(!text)return'';const found=text.match(/https?:\/\/[^\s<>"']+/i)?.[0];let candidate=(found||text).replace(/^[\s(<\[{]+/,'').replace(/[\s)>\]}.,;:]+$/,'');if(!/^https?:\/\//i.test(candidate)&&/^(?:www\.)?(?:drive|docs)\.google\.com\//i.test(candidate))candidate='https://'+candidate.replace(/^www\./i,'');return candidate}
export async function submitCanopyMissionReport(session,{summary,proofUrl}){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_submit_mission_report',{token:s.access_token,method:'POST',body:{p_summary:String(summary||'').trim(),p_proof_url:cleanMissionDriveLink(proofUrl)||null}})}
export async function correctApprovedCanopyMissionReport(session,{summary,proofUrl}){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_correct_approved_mission_report_20261022',{token:s.access_token,method:'POST',body:{p_summary:String(summary||'').trim(),p_proof_url:cleanMissionDriveLink(proofUrl)||null}})}
export async function reviseCanopyMissionTeamEvidence(session,folderUrl){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_revise_team_evidence_oct22',{token:s.access_token,method:'POST',body:{p_folder_url:cleanMissionDriveLink(folderUrl)}})}
export async function submitCanopyMissionGroup(session,folderUrl){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_submit_mission_group',{token:s.access_token,method:'POST',body:{p_folder_url:cleanMissionDriveLink(folderUrl)}})}
export async function getCanopyMissionAdmin(session,cohortKey=COHORT2_KEY){const s=await refreshSession(session||getStoredSession());if(cohortKey&&cohortKey!==COHORT2_KEY)return rest('rpc/canopy_admin_cohort_mission_groups',{token:s.access_token,method:'POST',body:{p_cohort_key:cohortKey}});return rest('rpc/canopy_admin_mission_groups',{token:s.access_token,method:'POST',body:{}})}

export async function getCanopyMissionAdminStats(session,cohortKey=COHORT2_KEY){const s=await refreshSession(session||getStoredSession());if(cohortKey&&cohortKey!==COHORT2_KEY)return rest('rpc/canopy_admin_cohort_mission_stats',{token:s.access_token,method:'POST',body:{p_cohort_key:cohortKey}});return rest('rpc/canopy_admin_mission_stats',{token:s.access_token,method:'POST',body:{}})}
export async function reviewCanopyMissionGroup(session,groupId,decision,remark=''){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_review_mission_group',{token:s.access_token,method:'POST',body:{p_group:groupId,p_decision:decision,p_remark:remark||null}})}
export async function reviewCanopyMissionContributor(session,{groupId,userId,decision='completed',remark=''}){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_review_mission_contribution_v2',{token:s.access_token,method:'POST',body:{p_group:groupId,p_user:userId,p_decision:decision,p_remark:remark||null}})}
export async function getMyCanopyMissionCompletion(session){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_get_my_mission_completion',{token:s.access_token,method:'POST',body:{}})}

/* WOMATE Canopy Phase 3 opportunity layer */
export async function getCanopyOpportunityFeed(session){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_get_my_opportunities',{token:s.access_token,method:'POST',body:{}})}
export async function toggleCanopyOpportunitySave(session,id){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_toggle_opportunity_save',{token:s.access_token,method:'POST',body:{p_opportunity:id}})}
export async function getAdminCanopyOpportunities(session,cohortKey=COHORT2_KEY){const s=await refreshSession(session||getStoredSession());if(cohortKey&&cohortKey!==COHORT2_KEY)return rest('rpc/canopy_admin_cohort_opportunities',{token:s.access_token,method:'POST',body:{p_cohort_key:cohortKey}});return rest('rpc/canopy_admin_opportunities',{token:s.access_token,method:'POST',body:{}})}
export async function saveAdminCanopyOpportunity(session,o,cohortKey=COHORT2_KEY){const s=await refreshSession(session||getStoredSession());const body={p_id:o.id||null,p_title:o.title,p_organization:o.organization,p_type:o.opportunity_type||'other',p_summary:o.summary,p_url:o.url,p_location:o.location||null,p_country:o.country||null,p_global:Boolean(o.global),p_compensation:o.compensation||null,p_deadline_at:o.deadline_at||null,p_min_module_no:Number(o.min_module_no||0),p_requires_spotlight:Boolean(o.requires_spotlight),p_requires_verified_mission:Boolean(o.requires_verified_mission),p_featured:Boolean(o.featured),p_published:Boolean(o.published)};if(cohortKey&&cohortKey!==COHORT2_KEY)return rest('rpc/canopy_admin_save_cohort_opportunity',{token:s.access_token,method:'POST',body:{p_cohort_key:cohortKey,...body}});return rest('rpc/canopy_admin_save_opportunity',{token:s.access_token,method:'POST',body})}
export async function archiveAdminCanopyOpportunity(session,id){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_archive_opportunity',{token:s.access_token,method:'POST',body:{p_id:id}})}
export async function notifyAdminCanopyOpportunity(session,id){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_notify_opportunity',{token:s.access_token,method:'POST',body:{p_id:id}})}


/* WOMATE Canopy Phase 4 funding + paid work */
export async function getCanopyFundingFeed(session){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_get_my_funding_calls',{token:s.access_token,method:'POST',body:{}})}
export async function submitCanopyFundingApplication(session,callId,{pitch,plan,evidence_url}){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_submit_funding_application',{token:s.access_token,method:'POST',body:{p_call:callId,p_pitch:pitch,p_plan:plan,p_evidence_url:String(evidence_url||'').trim()||null}})}
export async function withdrawCanopyFundingApplication(session,callId){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_withdraw_funding_application',{token:s.access_token,method:'POST',body:{p_call:callId}})}
export async function getAdminCanopyFundingCalls(session,cohortKey=COHORT2_KEY){const s=await refreshSession(session||getStoredSession());if(cohortKey&&cohortKey!==COHORT2_KEY)return rest('rpc/canopy_admin_cohort_funding_calls',{token:s.access_token,method:'POST',body:{p_cohort_key:cohortKey}});return rest('rpc/canopy_admin_funding_calls',{token:s.access_token,method:'POST',body:{}})}
export async function getAdminCanopyFundingApplications(session,callId){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_funding_applications',{token:s.access_token,method:'POST',body:{p_call:callId}})}
export async function saveAdminCanopyFundingCall(session,c,cohortKey=COHORT2_KEY){const s=await refreshSession(session||getStoredSession());const body={p_id:c.id||null,p_title:c.title,p_sponsor:c.sponsor,p_type:c.call_type,p_summary:c.summary,p_deliverable:c.deliverable,p_amount_text:c.amount_text||null,p_url:c.url||null,p_country:c.country||null,p_global:Boolean(c.global),p_participation_mode:c.participation_mode||'individual',p_deadline_at:c.deadline_at||null,p_min_module_no:Number(c.min_module_no||0),p_requires_spotlight:Boolean(c.requires_spotlight),p_requires_verified_mission:Boolean(c.requires_verified_mission),p_slots:Number(c.slots||1),p_featured:Boolean(c.featured),p_published:Boolean(c.published)};if(cohortKey&&cohortKey!==COHORT2_KEY)return rest('rpc/canopy_admin_save_cohort_funding_call',{token:s.access_token,method:'POST',body:{p_cohort_key:cohortKey,...body}});return rest('rpc/canopy_admin_save_funding_call',{token:s.access_token,method:'POST',body})}
export async function notifyAdminCanopyFundingCall(session,callId){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_notify_funding_call',{token:s.access_token,method:'POST',body:{p_call:callId}})}
export async function updateAdminCanopyFundingApplication(session,applicationId,status,remark=''){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_update_funding_application',{token:s.access_token,method:'POST',body:{p_application:applicationId,p_status:status,p_remark:remark||null}})}


/* WOMATE Canopy Phase 5 talent + alumni network */
export async function getCanopyTalentNetwork(session){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_get_talent_network',{token:s.access_token,method:'POST',body:{}})}
export async function saveCanopyTalentSettings(session,{discoverable,mentorAvailable,collaborationOpen,headline,interests}){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_save_talent_settings',{token:s.access_token,method:'POST',body:{p_discoverable:Boolean(discoverable),p_mentor_available:Boolean(mentorAvailable),p_collaboration_open:Boolean(collaborationOpen),p_headline:headline||null,p_interests:Array.isArray(interests)?interests:[]}})}
export async function sendCanopyCollaborationRequest(session,recipientId,message){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_send_collaboration_request',{token:s.access_token,method:'POST',body:{p_recipient:recipientId,p_message:message}})}
export async function respondCanopyCollaborationRequest(session,requestId,accept){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_respond_collaboration_request',{token:s.access_token,method:'POST',body:{p_request:requestId,p_accept:Boolean(accept)}})}
export async function getAdminCanopyTalentNetwork(session,cohortKey=COHORT2_KEY){const s=await refreshSession(session||getStoredSession());if(cohortKey&&cohortKey!==COHORT2_KEY)return rest('rpc/canopy_admin_cohort_talent_network',{token:s.access_token,method:'POST',body:{p_cohort_key:cohortKey}});return rest('rpc/canopy_admin_talent_network',{token:s.access_token,method:'POST',body:{}})}
export async function setAdminCanopyTalentVisibility(session,userId,discoverable,remark=''){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_set_talent_visibility',{token:s.access_token,method:'POST',body:{p_user:userId,p_discoverable:Boolean(discoverable),p_remark:remark||null}})}


export async function getAdminCollaborationSafetyQueue(session,cohortKey){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_collaboration_safety_queue',{token:s.access_token,method:'POST',body:cohortKey?{p_cohort:cohortKey}:{}})}
export async function reviewAdminCollaborationSafety(session,id,status,note){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_review_collaboration_safety',{token:s.access_token,method:'POST',body:{p_case:id,p_status:status,p_note:note}})}
export async function getMyAcceptedCollaborationRequests(session){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_my_accepted_collaborations',{token:s.access_token,method:'POST',body:{}})}


export async function getAdminFacilitationAgreements(session,cohortKey){const x=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_facilitation_agreements',{token:x.access_token,method:'POST',body:cohortKey?{p_cohort:cohortKey}:{}})}
export async function proposeAdminFacilitationTerms(session,id,scope,value,currency,rate){const x=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_propose_facilitation_terms',{token:x.access_token,method:'POST',body:{p_request:id,p_scope:scope,p_value:Number(value),p_currency:currency,p_rate:Number(rate)}})}
export async function getMyFacilitationTerms(session){const x=await refreshSession(session||getStoredSession());return rest('rpc/canopy_my_facilitation_terms',{token:x.access_token,method:'POST',body:{}})}
export async function decideMyFacilitationTerms(session,id,accept){const x=await refreshSession(session||getStoredSession());return rest('rpc/canopy_learner_decide_facilitation_terms',{token:x.access_token,method:'POST',body:{p_agreement:id,p_accept:Boolean(accept)}})}
export async function getAdminRequesterVerificationQueue(session,cohortKey){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_requester_verification_queue',{token:s.access_token,method:'POST',body:cohortKey?{p_cohort:cohortKey}:{}})}
export async function reviewAdminRequesterOrganisation(session,id,status,note){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_review_requester_organisation',{token:s.access_token,method:'POST',body:{p_request:id,p_status:status,p_note:note}})}
export async function getAdminVisitorSafetyQueue(session,cohortKey){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_visitor_safety_queue',{token:s.access_token,method:'POST',body:cohortKey?{p_cohort:cohortKey}:{}})}
export async function reviewAdminVisitorSafety(session,id,status,note){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_review_visitor_safety',{token:s.access_token,method:'POST',body:{p_case:id,p_status:status,p_note:note}})}
export async function closeExternalCollaboration(session,id){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_my_close_external_collaboration',{token:s.access_token,method:'POST',body:{p_request:id}})}

export async function getAdminCollaborationOverview(session,cohortKey){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_collaboration_overview',{token:s.access_token,method:'POST',body:cohortKey?{p_cohort:cohortKey}:{}})}
export async function reportCollaborationSafety(session,channel,requestId,reason,description){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_report_collaboration_safety',{token:s.access_token,method:'POST',body:{p_channel:channel,p_request:requestId,p_reason:reason,p_description:description}})}
export async function recordCollaborationMilestone(session,channel,requestId,milestone){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_record_collaboration_milestone',{token:s.access_token,method:'POST',body:{p_channel:channel,p_request:requestId,p_milestone:milestone}})}

export async function getCanopyCollaborationAccess(session){const s=await refreshSession(session||getStoredSession());return canopyReadCache.read(sessionScope(s),'collaboration-access',{},()=>rest('rpc/canopy_my_collaboration_access',{token:s.access_token,method:'POST',body:{}}))}
export async function markCanopyCollaborationRead(session,id){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_mark_collaboration_read',{token:s.access_token,method:'POST',body:{p_request:id}})}
export async function getCanopyExternalCollaborationRequests(session){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_get_external_collaboration_requests',{token:s.access_token,method:'POST',body:{}})}
export async function getCanopyExternalCollaborationThread(session,requestId){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_get_external_collaboration_thread',{token:s.access_token,method:'POST',body:{p_request:requestId}})}
export async function respondCanopyExternalCollaborationRequest(session,requestId,accept){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_respond_external_collaboration_request',{token:s.access_token,method:'POST',body:{p_request:requestId,p_accept:Boolean(accept)}})}
export async function sendCanopyExternalCollaborationMessage(session,requestId,message){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_send_external_collaboration_message',{token:s.access_token,method:'POST',body:{p_request:requestId,p_message:message}})}


// Cohort 2 admin controls; Supabase RPCs enforce authorization independently of the UI.
export async function getCanopyAdminGraduation2026(session){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_graduation_2026_list',{token:s.access_token,method:'POST',body:{}})}
export async function markCanopyAdminGraduate2026(session,userId,graduated){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_mark_graduated_2026',{token:s.access_token,method:'POST',body:{p_user_id:userId,p_graduated:Boolean(graduated)}})}
export async function getCanopyInactiveCandidates(session){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_inactivity_2026_preview',{token:s.access_token,method:'POST',body:{}})}
export async function queueCanopyInactivityReviews(session){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_c2_queue_inactivity_reviews',{token:s.access_token,method:'POST',body:{}})}


// Cohort 2 completion controls; authorization enforced by SECURITY DEFINER RPCs.
export async function getCanopyAdminGraduationReflections2026(session){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_graduation_reflections_2026',{token:s.access_token,method:'POST',body:{}})}
export async function moderateCanopyGraduationReflection2026(session,userId,state,reason=''){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_moderate_graduation_reflection_2026',{token:s.access_token,method:'POST',body:{p_user:userId,p_state:state,p_reason:reason||null}})}
export async function getCanopyAdminInactivityCases2026(session){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_c2_inactivity_cases_list',{token:s.access_token,method:'POST',body:{}})}
export async function decideCanopyAdminInactivityCase2026(session,userId,decision,reason){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_c2_inactivity_decide',{token:s.access_token,method:'POST',body:{p_user:userId,p_decision:decision,p_reason:reason}})}
export async function sendCanopyAdminInactivityReviewNotice2026(session,userId,reason){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_c2_send_review_notice',{token:s.access_token,method:'POST',body:{p_user:userId,p_reason:reason}})}

// Cohort 2 closing operations — all writes guarded server-side.
export async function withdrawCanopyVerified2026(session,userId,reason){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_c2_withdraw_verified',{token:s.access_token,method:'POST',body:{p_user:userId,p_reason:reason}})}
export async function restoreCanopyWithdrawn2026(session,userId,reason){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_c2_restore_withdrawn',{token:s.access_token,method:'POST',body:{p_user:userId,p_reason:reason}})}
export async function getCanopyPurgeEligibility2026(session){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_c2_auth_purge_preview',{token:s.access_token,method:'POST',body:{}})}
export async function getCanopyComplaintCases2026(session){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_c2_open_complaints',{token:s.access_token,method:'POST',body:{}})}
export async function respondToCanopyComplaint2026(session,id,response,resolved=false){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_c2_respond_complaint',{token:s.access_token,method:'POST',body:{p_id:id,p_response:response,p_resolved:Boolean(resolved)}})}

/* Cohort 2 batch approval is server-enforced and limited to issued certificates. */
export async function bulkMarkCanopyGraduated2026(session,userIds){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_graduation_bulk_approve_2026',{token:s.access_token,method:'POST',body:{p_user_ids:userIds}})}

export async function getCanopySimpleInactivity2026(session){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_c2_simple_candidates',{token:s.access_token,method:'POST',body:{}})}
export async function unenrollCanopySimple2026(session,userId){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_c2_unenroll_simple',{token:s.access_token,method:'POST',body:{p_user:userId}})}

export async function getCanopyC2StatusIndex(session){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_c2_status_index',{token:s.access_token,method:'POST',body:{}})}

/* WOMATE certificate review: status only, no actual selection code exposed. */
export async function getCanopyAdminCertificateSelectionCodes(session){
 const s=await refreshSession(session||getStoredSession());
 if(!s?.access_token)throw new Error('Your Canopy session has expired. Sign in again.');
 return rest('rpc/canopy_admin_certificate_selection_codes',{token:s.access_token,method:'POST',body:{}});
}

/* Authoritative UTC clock for browser assignment gates. */
export async function getCanopyAssignmentServerClock(session){
 const s=await refreshSession(session||getStoredSession());
 if(!s?.access_token)throw new Error('Sign in to synchronize assignment time.');
 return rest('rpc/canopy_assignment_server_clock',{token:s.access_token,method:'POST',body:{}});
}

/* Authorized WOMATE admin register; never exposed through the public verification endpoint. */
export async function getAdminAlumniCheckins(session){
  const s=await refreshSession(session||getStoredSession());
  if(!s?.access_token)throw new Error('Sign in again to view alumni check-ins.');
  return rest('rpc/womate_admin_alumni_checkins',{token:s.access_token,method:'POST',body:{}});
}

export async function getCanopyCredentialCandidates(session){
 const s=await refreshSession(session||getStoredSession());
 if(!s?.access_token)throw new Error('Sign in again to view the graduation register.');
 return rest('rpc/womate_admin_prospective_graduates_2026',{token:s.access_token,method:'POST',body:{}});
}
export async function updateCanopyCredentialStatus(session,code,status,reason){
 const s=await refreshSession(session||getStoredSession());
 if(!s?.access_token)throw new Error('Sign in again.');
 return rest('rpc/womate_admin_change_credential_status',{token:s.access_token,method:'POST',body:{p_code:code,p_status:status,p_reason:reason||null}});
}

export async function getMyWomateCredentialIds(session){
 const s=await refreshSession(session||getStoredSession());
 if(!s?.access_token)throw new Error('Sign in to view your issued certificate.');
 return rest('rpc/womate_my_certificate_credentials',{token:s.access_token,method:'POST',body:{}});
}


/** She Leads 2026 graduation feedback: confirmation is not independently verified Google Form receipt. */
export async function getMyGraduationFeedback2026(session){
 const s=await refreshSession(session||getStoredSession());
 if(!s?.access_token)throw new Error('Sign in again to see your graduation feedback step.');
 return rest('rpc/canopy_my_graduation_feedback_2026',{token:s.access_token,method:'POST',body:{}});
}
export async function confirmMyGraduationFeedback2026(session){
 const s=await refreshSession(session||getStoredSession());
 if(!s?.access_token)throw new Error('Sign in again to confirm your feedback.');
 return rest('rpc/canopy_confirm_graduation_feedback_2026',{token:s.access_token,method:'POST',body:{p_submitted:true}});
}

export async function getCanopyTesterFeedback2026Status(session){
 const s=await refreshSession(session||getStoredSession());
 if(!s?.access_token)throw new Error('Sign in as the Canopy tester.');
 return rest('rpc/canopy_tester_feedback_2026_status',{token:s.access_token,method:'POST',body:{}});
}

export async function getCanopyMyC2GradeSummary(session){const s=await refreshSession(session||getStoredSession());if(!s?.access_token)throw new Error('Sign in to view grades');return rest('rpc/womate_my_c2_grade_summary',{token:s.access_token,method:'POST',body:{}})}

export async function requestCanopyFundingSupport(session,callId,{pitch,plan,evidence_url,permission_to_submit}){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_request_funding_support',{token:s.access_token,method:'POST',body:{p_call:callId,p_pitch:pitch,p_plan:plan,p_evidence_url:String(evidence_url||'').trim()||null,p_permission_to_submit:Boolean(permission_to_submit)}})}
export async function reviewCanopyFundingSupport(session,applicationId,status,feedback='',externalReference=''){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_review_funding_support',{token:s.access_token,method:'POST',body:{p_application:applicationId,p_support_status:status,p_feedback:feedback||null,p_external_reference:externalReference||null}})}

export async function applyWomateOpportunity(session,id,form){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_apply_womate_opportunity',{token:s.access_token,method:'POST',body:{p_opportunity:id,p_pitch:form.pitch,p_plan:form.plan,p_evidence_url:form.evidence_url||null}})}
export async function getWomateOpportunityApplications(session,id){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_womate_opportunity_applications',{token:s.access_token,method:'POST',body:{p_opportunity:id}})}
export async function reviewWomateOpportunityApplication(session,id,status,feedback='',privateNote=''){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_review_womate_opportunity',{token:s.access_token,method:'POST',body:{p_application:id,p_status:status,p_feedback:feedback||null,p_private_note:privateNote||null}})}

export async function setWomateOpportunityManaged(session,id,managed){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_set_opportunity_management',{token:s.access_token,method:'POST',body:{p_opportunity:id,p_managed:Boolean(managed)}})}

export async function getWomateOpportunityApplicationCounts(session){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_admin_opportunity_application_counts',{token:s.access_token,method:'POST',body:{}})}

export async function getMyGraduationDanceSeen(session){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_my_graduation_dance_seen_2026',{token:s.access_token,method:'POST',body:{}})}
export async function markMyGraduationDanceSeen(session){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_mark_graduation_dance_seen_2026',{token:s.access_token,method:'POST',body:{}})}

export async function getAdminTalentFinanceLedger(session){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_finance_admin_ledger',{token:s.access_token,method:'POST',body:{}})}
export async function getAdminTalentFinanceReporting(session,from=null,to=null){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_finance_admin_reporting',{token:s.access_token,method:'POST',body:{p_from:from,p_to:to}})}
export async function getAdminTalentWeeklyReports(session){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_finance_admin_weekly_reports',{token:s.access_token,method:'POST',body:{}})}
export async function confirmAdminTalentDealCompletion(session,agreementId){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_finance_admin_confirm_closeout',{token:s.access_token,method:'POST',body:{p_agreement:agreementId}})}
export async function createAdminTalentFeeInvoice(session,agreementId,dueDays=14){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_finance_admin_create_invoice',{token:s.access_token,method:'POST',body:{p_agreement:agreementId,p_due_days:dueDays}})}
export async function issueAdminTalentFeeInvoice(session,invoiceId){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_finance_admin_issue_invoice',{token:s.access_token,method:'POST',body:{p_invoice:invoiceId}})}
export async function getMyTalentDealCloseouts(session){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_finance_my_closeouts',{token:s.access_token,method:'POST',body:{}})}
export async function respondMyTalentDealCloseout(session,agreementId,confirm,reason=''){const s=await refreshSession(session||getStoredSession());return rest('rpc/canopy_finance_learner_closeout',{token:s.access_token,method:'POST',body:{p_agreement:agreementId,p_confirm:Boolean(confirm),p_reason:reason||null}})}


export async function getMyRollover2027(session){const s=await refreshSession(session||getStoredSession());if(!s?.access_token)throw new Error('Sign in to view your continuation offer.');return rest('rpc/womate_my_rollover_offer',{token:s.access_token,method:'POST',body:{}})}
export async function acceptMyRollover2027(session){const s=await refreshSession(session||getStoredSession());if(!s?.access_token)throw new Error('Sign in to approve your transfer.');return rest('rpc/womate_accept_rollover_2027',{token:s.access_token,method:'POST',body:{}})}
export async function getAdminRollover2027(session){const s=await refreshSession(session||getStoredSession());return rest('rpc/womate_admin_rollover_2027',{token:s.access_token,method:'POST',body:{}})}
export async function updateAdminRollover2027(session,id,status,note=''){const s=await refreshSession(session||getStoredSession());return rest('rpc/womate_admin_update_rollover_2027',{token:s.access_token,method:'POST',body:{p_id:id,p_status:status,p_note:note||null}})}

export async function getAdminProgrammeEvidenceReport(session,cohortKey){
 const s=await refreshSession(session||getStoredSession());if(!s?.access_token)throw new Error('Sign in again.');
 return rest('rpc/womate_admin_programme_evidence_report',{token:s.access_token,method:'POST',body:{p_cohort_key:cohortKey}});
}

const graduateRpc=async(name,body,session)=>{
 const fresh=await refreshSession(session||getStoredSession());
 if(!fresh?.access_token)throw new Error('Sign in to Canopy first.');
 return rest('rpc/'+name,{token:fresh.access_token,method:'POST',body});
};
export const getGraduatePlacementOpportunity=session=>graduateRpc('womate_my_graduate_placement_opportunity',{},session);
export const applyGraduatePlacement=(session,details)=>graduateRpc('womate_apply_graduate_placement',{
 p_name:details.full_name,p_country:details.country,p_skills:details.skills,
 p_areas:details.work_areas,p_types:details.placement_types,
 p_experience:details.experience,p_motivation:details.motivation,
 p_hours:Number(details.available_hours),p_availability:details.availability,
 p_portfolio:details.portfolio_url||null,p_cv:details.cv_url||null,
 p_remote:Boolean(details.remote_only),p_consent:Boolean(details.consent_share)
},session);
export const getAdminGraduatePlacements=(session,cohortKey=COHORT2_KEY)=>graduateRpc('womate_admin_graduate_placements_for_cohort',{p_cohort:cohortKey},session);
export const reviewAdminGraduatePlacement=(session,userId,status,note,partner,cohortKey=COHORT2_KEY)=>graduateRpc('womate_admin_review_graduate_placement_for_cohort',{
 p_cohort:cohortKey,p_user:userId,p_state:status,p_notes:note||'',p_partner:partner||null
},session);
export const getWomateRecruitmentShortlist=session=>graduateRpc('womate_admin_recruitment_shortlist',{},session);
export const setWomateRecruitmentShortlist=(session,{userId,sourceCohort,role,selected})=>graduateRpc('womate_admin_set_recruitment_shortlist',{p_user:userId,p_source_cohort:sourceCohort,p_role:role,p_selected:Boolean(selected)},session);

// Read-only eligibility check shared by Cohort 2 and both certified 2027 cohorts.
export const getGraduateEligibility=session=>graduateRpc('womate_my_graduate_eligibility',{},session);


// WOMATE 08.6J3E2
// Acknowledge a specific visitor message.
// Never fall back to an unbounded receipt.

export async function markCanopyCollaborationReadBounded(
 session,
 requestId,
 messageId=null
){

 if(!requestId){

  throw new Error(
   'Collaboration request required.'
  );

 }

 const s=await refreshSession(
  session||getStoredSession()
 );

 return rest(
  'rpc/canopy_mark_collaboration_read_v2',
  {
   token:s.access_token,
   method:'POST',
   body:{
    p_request:requestId,
    p_message:messageId
   }
  }
 );

}
