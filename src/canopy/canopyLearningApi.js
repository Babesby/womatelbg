import {getStoredSession,refreshSession,canopyApiError} from './canopyApi';
import {canopyReadCache,sessionScope} from './canopyReadCache.mjs';

const URL=(import.meta.env.VITE_CANOPY_SUPABASE_URL||'').replace(/\/$/,'');
const KEY=import.meta.env.VITE_CANOPY_SUPABASE_ANON_KEY||'';
// Only these stable/read-only RPCs are coalesced. Admin data is never retained.
const readTtl=new Map([
 ['canopy_27_my_workspace',15000],
 ['canopy_27_get_assignment_drafts',15000],
 ['canopy_27_my_practice_quizzes',15000],
 ['canopy_27_module_schedule',0],
 ['canopy_27_admin_workspace_scope',0],
 ['canopy_27_admin_workspace',0]
]);
async function rpc(method,body={},session=null){
  if(!URL||!KEY)throw new Error('Canopy is not configured');
  const s=await refreshSession(session||getStoredSession());
  if(!s?.access_token)throw new Error('Sign in to Canopy to continue');
  const scope=sessionScope(s);
  const request=async()=>{
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),25000);
  try{
    const response=await fetch(`${URL}/rest/v1/rpc/${method}`,{method:'POST',signal:controller.signal,headers:{apikey:KEY,Authorization:`Bearer ${s.access_token}`,'Content-Type':'application/json'},body:JSON.stringify(body)});
    let data=null;const raw=await response.text();if(raw.trim()){try{data=JSON.parse(raw)}catch{throw new Error('Canopy returned an invalid response. Please refresh.')}}
    if(!response.ok)throw canopyApiError(data,response.status,s.access_token);
    return data;
  }catch(e){if(controller.signal.aborted)throw new Error('Canopy request timed out. Refresh before retrying an action.');throw e}
  finally{clearTimeout(timeout)}
  };
  if(readTtl.has(method))return canopyReadCache.read(scope,method,body,request,{ttl:readTtl.get(method)});
  // Unknown or mutating RPCs retain their original network semantics. Invalidate
  // first and again on completion (including ambiguous timeout outcomes).
  const write=new Set(['canopy_27_complete_lesson','canopy_27_submit_assignment','canopy_27_submit_assignment_v2','canopy_27_save_assignment_draft','canopy_27_save_practice_quiz','canopy_27_admin_review_assignment','canopy_27_review_asia_assignment','canopy_27_admin_approve_certificate','canopy_27_admin_issue_certificate','canopy_admin_set_cohort_attendance','canopy_27_admin_publish_module_schedule','canopy_27_bulk_approve_eligibility','canopy_27_bulk_staff_attendance','canopy_27_bulk_staff_message','canopy_27_admin_send_action','canopy_27_admin_reply_complaint']).has(method);
  if(!write)return request();
  canopyReadCache.invalidate(scope);
  try{return await request()}finally{canopyReadCache.invalidate(scope)}
}
export const getCourseWorkspace=(s)=>rpc('womate_course_catalog_workspace',{},s);
export const readCourse=(slug,s)=>rpc('womate_course_read',{p_slug:slug},s);
export const completeCourseLesson=(id,s)=>rpc('womate_course_complete_lesson',{p_lesson:id},s);
export const submitCourseAssessment=(id,response,evidence,s)=>rpc('womate_course_submit_assessment',{p_assessment:id,p_response:response,p_evidence:evidence||null},s);
export const applyExpert=(name,headline,bio,portfolio,s)=>rpc('womate_course_apply_instructor',{p_name:name,p_headline:headline,p_bio:bio,p_profile:portfolio||null},s);
export const createExpertCourse=(title,summary,price,s)=>rpc('womate_course_expert_create',{p_title:title,p_summary:summary,p_price:Number(price)},s);
export const saveExpertLesson=(course,module,number,title,objective,body,activity,s)=>rpc('womate_course_expert_save_lesson',{p_course:course,p_module:module,p_number:number,p_title:title,p_objective:objective,p_body:body,p_activity:activity},s);
export const submitExpertCourse=(id,s)=>rpc('womate_course_expert_submit',{p_course:id},s);
export const adminCourseQueue=(s)=>rpc('womate_course_admin_queue',{},s);
export const adminReviewExpert=(id,approve,note,s)=>rpc('womate_course_admin_review_instructor',{p_user:id,p_approve:approve,p_note:note},s);
export const adminReviewCourse=(id,decision,note,s)=>rpc('womate_course_admin_review_course',{p_course:id,p_decision:decision,p_note:note},s);
export const adminReviewAssessment=(id,decision,score,feedback,s)=>rpc('womate_course_admin_review_assessment',{p_submission:id,p_decision:decision,p_score:Number(score),p_feedback:feedback},s);
export const getCohortWorkspace=(cohort,s)=>rpc('canopy_27_my_workspace',{p_cohort:cohort},s);
export const completeCohortLesson=(cohort,id,s)=>rpc('canopy_27_complete_lesson',{p_cohort:cohort,p_lesson:id},s);
export const submitCohortAssignment=(cohort,module,response,evidence,s)=>rpc('canopy_27_submit_assignment',{p_cohort:cohort,p_module:module,p_response:response,p_evidence:evidence||null},s);
export const getCohortAssignmentDrafts=(cohort,s)=>rpc('canopy_27_get_assignment_drafts',{p_cohort:cohort},s);
export const saveCohortAssignmentDraft=(cohort,module,draft,s)=>rpc('canopy_27_save_assignment_draft',{p_cohort:cohort,p_module:module,p_paragraph:draft.paragraph_response||'',p_evidence:draft.evidence_url||'',p_speaker:draft.speaker_url||''},s);
export const submitCohortAssignmentV2=(cohort,module,draft,s)=>rpc('canopy_27_submit_assignment_v2',{p_cohort:cohort,p_module:module,p_response:draft.paragraph_response||'',p_evidence:draft.evidence_url||'',p_speaker:draft.speaker_url||''},s);
export const getCohortAdminWorkspace=(cohort,s)=>rpc('canopy_27_admin_workspace',{p_cohort:cohort},s);
export const reviewCohortAssignment=(id,decision,score,feedback,s)=>rpc('canopy_27_admin_review_assignment',{p_id:id,p_decision:decision,p_score:Number(score),p_feedback:feedback},s);
export const approveCohortCertificate=(cohort,user,approve,note,s)=>rpc('canopy_27_admin_approve_certificate',{p_cohort:cohort,p_user:user,p_approve:approve,p_note:note},s);
export const issueCohortCertificate=(cohort,user,url,s)=>rpc('canopy_27_admin_issue_certificate',{p_cohort:cohort,p_user:user,p_url:url},s);

export const setCohortAttendance=(cohort,user,module,attended,s)=>rpc('canopy_admin_set_cohort_attendance',{p_cohort_key:cohort,p_user_id:user,p_module_id:module,p_attended:Boolean(attended)},s);

export const getCourseCertificateQueue=(s)=>rpc('womate_course_admin_eligible_learners',{},s);
export const approveCourseCertificate=(course,user,note,s)=>rpc('womate_course_admin_approve_certificate',{p_course:course,p_user:user,p_note:note},s);
export const issueCourseCertificate=(course,user,url,s)=>rpc('womate_course_admin_issue_certificate',{p_course:course,p_user:user,p_url:url},s);

export const saveExpertAssessment=(course,module,title,instructions,s)=>rpc('womate_course_expert_save_assessment',{p_course:course,p_module:Number(module),p_title:title,p_instructions:instructions},s);

export const getCohortMissionGroups=(cohort,s)=>rpc('canopy_admin_cohort_mission_groups',{p_cohort_key:cohort},s);
export const getCohortFundingCalls=(cohort,s)=>rpc('canopy_admin_cohort_funding_calls',{p_cohort_key:cohort},s);

export const get2027Graduation=(cohort,s)=>rpc('canopy_27_graduation_view',{p_cohort:cohort},s);
export const save2027GraduationReflection=(cohort,name,note,s)=>rpc('canopy_27_graduation_reflect',{p_cohort:cohort,p_name:name,p_reflection:note,p_consent:true},s);
export const get2027AdminGraduationReflections=(cohort,s)=>rpc('canopy_27_admin_graduation_reflections',{p_cohort:cohort},s);
export const moderate2027GraduationReflection=(cohort,user,state,s)=>rpc('canopy_27_admin_moderate_graduation_reflection',{p_cohort:cohort,p_user:user,p_state:state},s);

export const get2027Mission=(cohort,s)=>rpc('canopy_27_mission_view',{p_cohort:cohort},s);
export const respond2027Mission=(cohort,accept,s)=>rpc('canopy_27_mission_respond',{p_cohort:cohort,p_accept:accept},s);
export const message2027Mission=(cohort,body,s)=>rpc('canopy_27_mission_message',{p_cohort:cohort,p_message:body},s);
export const edit2027Mission=(cohort,name,choice,brief,s)=>rpc('canopy_27_mission_update',{p_cohort:cohort,p_name:name,p_choice:choice,p_brief:brief},s);
export const submit2027MissionReport=(cohort,summary,proof,s)=>rpc('canopy_27_mission_submit_report',{p_cohort:cohort,p_summary:summary,p_proof:proof},s);
export const submit2027MissionTeam=(cohort,folder,s)=>rpc('canopy_27_mission_submit_team',{p_cohort:cohort,p_folder:folder},s);
export const publish2027Mission=(cohort,deadline,s)=>rpc('canopy_27_mission_publish',{p_cohort:cohort,p_deadline:deadline},s);
export const form2027MissionTeams=(cohort,s)=>rpc('canopy_27_mission_form_teams',{p_cohort:cohort},s);

export const get2027Support=(cohort,s)=>rpc('canopy_27_support_view',{p_cohort:cohort},s);
export const submit2027Complaint=(cohort,subject,message,s)=>rpc('canopy_27_submit_complaint',{p_cohort:cohort,p_subject:subject,p_message:message},s);
export const send2027SupportAction=(cohort,user,kind,subject,message,s)=>rpc('canopy_27_admin_send_action',{p_cohort:cohort,p_user:user,p_kind:kind,p_subject:subject,p_message:message},s);
export const reply2027Complaint=(cohort,id,reply,resolved,s)=>rpc('canopy_27_admin_reply_complaint',{p_cohort:cohort,p_id:id,p_reply:reply,p_resolved:resolved},s);
export const get2027Inactivity=(cohort,days,s)=>rpc('canopy_27_admin_inactivity',{p_cohort:cohort,p_days:days},s);

export const get2027ModuleSchedule=(cohort,s)=>rpc('canopy_27_module_schedule',{p_cohort:cohort},s);
export const publish2027ModuleSchedule=(cohort,module,data,s)=>rpc('canopy_27_admin_publish_module_schedule',{p_cohort:cohort,p_module:module,p_live:data.live,p_speaker_unlock:data.unlock,p_due:data.due,p_speaker_name:data.speaker,p_speaker_role:data.role||'',p_live_url:data.url,p_poster:data.poster||null,p_grace:data.grace||null},s);

export const savePracticeQuiz=(cohort,module,score,total,s)=>rpc('canopy_27_save_practice_quiz',{p_cohort:cohort,p_module:module,p_score:score,p_total:total},s);
export const getPracticeQuizzes=(cohort,s)=>rpc('canopy_27_my_practice_quizzes',{p_cohort:cohort},s);

export const getMyGraduationReflection=(cohort,s)=>rpc('canopy_27_my_reflection',{p_cohort:cohort},s);
export const withdrawGraduationReflection=(cohort,s)=>rpc('canopy_27_withdraw_reflection',{p_cohort:cohort},s);

export const saveExpertLayout=(course,module,number,title,objective,body,activity,blocks,s)=>rpc('womate_course_expert_save_layout',{p_course:course,p_module:module,p_number:number,p_title:title,p_objective:objective,p_body:body,p_activity:activity,p_blocks:blocks},s);


export const reviewAsiaAssignment=(
 id,
 decision,
 marks,
 feedback,
 session
)=>rpc(
 'canopy_27_review_asia_assignment',
 {
  p_id:id,
  p_decision:decision,
  p_paragraph:Number(marks.paragraph),
  p_practical:Number(marks.practical),
  p_speaker:Number(marks.speaker),
  p_feedback:feedback
 },
 session
);


export const getAsiaGraduationReadiness=(session)=>
 rpc('womate_asia_my_graduation_readiness',{},session);

export const getAsiaStaffHandbooks=(s)=>rpc('womate_asia_staff_handbooks',{},s);

export const getAsiaDocuments=s=>rpc('womate_asia_document_list',{},s);
export const changeAsiaDocument=(id,version,action,body,s)=>rpc('womate_asia_document_change',{p_id:id,p_version:version,p_action:action,p_body:body??null},s);

export const getCourseAdminWorkspace=(filters,s)=>rpc('womate_course_admin_workspace',filters,s);
export const bulkApproveCohortEligibility=(cohort,users,s)=>rpc('canopy_27_bulk_approve_eligibility',{p_cohort:cohort,p_users:users},s);
export const getGraduationFeedbackStatus=(cohort,s)=>rpc('canopy_27_feedback_status',{p_cohort:cohort},s);
export const submitGraduationFeedback=(cohort,form,s)=>rpc('canopy_27_submit_evaluation_with_video',{p_cohort:cohort,p_video_testimonial_url:form.video_testimonial_url?.trim()||null,p_satisfaction:Number(form.satisfaction),p_relevance:Number(form.relevance),p_confidence:Number(form.confidence),p_support:Number(form.support),p_most_useful:form.most_useful,p_improvements:form.improvements,p_full_name:form.full_name,p_nationality:form.nationality,p_overall_feedback:form.overall_feedback,p_publicity_consent:form.publicity_consent==='yes',p_recommend:form.recommend},s);
export const getAdminGraduationFeedback=(cohort,s)=>rpc('canopy_27_admin_feedback',{p_cohort:cohort},s);

export const getCohortStaffWorkflows=(cohort,s)=>rpc('canopy_27_staff_workflows',{p_cohort:cohort},s);
export const bulkStaffMessage=(cohort,users,kind,subject,message,s)=>rpc('canopy_27_bulk_staff_message',{p_cohort:cohort,p_users:users,p_kind:kind,p_subject:subject,p_message:message},s);
export const bulkStaffAttendance=(cohort,users,module,attended,s)=>rpc('canopy_27_bulk_staff_attendance',{p_cohort:cohort,p_users:users,p_module:module,p_attended:attended},s);

export const getScopedOperations=(cohort,view,s)=>rpc('canopy_27_admin_workspace_scope',{p_cohort:cohort,p_view:view},s);
export const getModuleCommunications=(cohort,module,s)=>rpc('canopy_27_module_communications',{p_cohort:cohort,p_module:module},s);
export const sendModuleCommunication=(cohort,module,users,kind,subject,message,s)=>rpc('canopy_27_send_module_communication',{p_cohort:cohort,p_module:module,p_users:users,p_kind:kind,p_subject:subject,p_message:message},s);
export const spotlightRequest=(method,body,s)=>rpc(method,body,s);

export const getAsiaDocumentHistory=(id,s)=>rpc('womate_asia_document_history',{p_id:id},s);

export const deleteCanopyCorrespondence=(cohort,ids,session)=>rpc('canopy_admin_delete_correspondence',{p_cohort_key:cohort,p_ids:ids},session);
