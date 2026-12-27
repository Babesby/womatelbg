const API=(import.meta.env.VITE_CANOPY_SUPABASE_URL||'').replace(/\/$/,'');
const KEY=import.meta.env.VITE_CANOPY_SUPABASE_ANON_KEY||'';

async function rpc(name,body={},session=null){
 if(!API||!KEY)throw new Error('Admissions service is unavailable.');
 const token=session?.access_token||KEY;
 const r=await fetch(API+'/rest/v1/rpc/'+name,{method:'POST',headers:{apikey:KEY,Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(body)});
 let data=null;try{data=await r.json()}catch{}
 if(!r.ok)throw new Error(data?.message||data?.error||'Admissions request failed.');
 return data;
}
export const getAdmissionsState=cohortKey=>rpc('womate_public_cohort_admissions_state',{p_cohort:cohortKey});
export const submitCohortApplication=(cohortKey,form)=>rpc('womate_submit_cohort_application_v2',{
 p_cohort:cohortKey,
 p_full_name:form.full_name,
 p_email:form.email,
 p_phone_whatsapp:form.phone_whatsapp,
 p_gender:form.gender,
 p_nationality:form.nationality,
 p_country:form.country,
 p_city_region:form.city_region||'',
 p_age_range:form.age_range,
 p_current_status:form.current_status,
 p_university_program:form.university_program||'',
 p_year_of_study:form.year_of_study||'',
 p_motivation:form.motivation,
 p_hopes_to_gain:form.hopes_to_gain,
 p_commitment:form.commitment,
 p_committed_all_sessions:Boolean(form.committed_all_sessions),
 p_heard_about:form.heard_about,
 p_consent:Boolean(form.consent),
 p_privacy_accepted:Boolean(form.privacy_accepted),
 p_accuracy_confirmed:Boolean(form.accuracy_confirmed),
 p_website:form.website||''
});
export const getApplicationStatus=(reference,email)=>rpc('womate_public_application_status',{p_reference:reference,p_email:email});
export const acceptCohortOffer=(reference,email,code,accept)=>{if(typeof accept!=='boolean')return Promise.reject(new Error('Explicit acceptance or decline required'));return rpc('womate_accept_cohort_offer',{p_reference:reference,p_email:email,p_code:code,p_accept:accept});};
export const listCohortApplications=(cohortKey,session)=>rpc('womate_admin_list_cohort_applications',{p_cohort:cohortKey},session);
export const setCohortAdmissions=(cohortKey,isOpen,opensAt,closesAt,session)=>rpc('womate_admin_set_admissions',{p_cohort:cohortKey,p_is_open:Boolean(isOpen),p_opens_at:opensAt||null,p_closes_at:closesAt||null},session);
export const reviewCohortApplication=(id,status,score,privateNote,publicNote,offerExpiresAt,session)=>rpc('womate_admin_review_application',{
 p_application:id,p_status:status,p_score:score===''||score==null?null:Number(score),p_private_note:privateNote||null,p_public_note:publicNote||null,p_offer_expires_at:offerExpiresAt||null
},session);
export const claimAcceptedAdmission=(reference,session)=>rpc('womate_claim_accepted_admission',{p_reference:reference},session);
export const completeCohortOnboarding=(reference,form,session)=>rpc('womate_complete_cohort_onboarding',{
 p_reference:reference,p_timezone:form.timezone,p_whatsapp:form.whatsapp||'',p_learning_goal:form.learning_goal,
 p_participant_agreement:Boolean(form.participant_agreement),p_notifications:Boolean(form.notifications)
},session);

export const scoreCohortApplication=(id,scores,privateNote,session)=>rpc('womate_admin_score_application',{
 p_application:id,
 p_motivation:Number(scores.motivation||0),
 p_climate_alignment:Number(scores.climate_alignment||0),
 p_leadership_community:Number(scores.leadership_community||0),
 p_commitment:Number(scores.commitment||0),
 p_cohort_contribution:Number(scores.cohort_contribution||0),
 p_private_note:privateNote||null
},session);
export const promoteWaitlistedApplication=(id,publicNote,offerExpiresAt,session)=>rpc('womate_admin_promote_waitlist',{
 p_application:id,p_public_note:publicNote||null,p_offer_expires_at:offerExpiresAt||null
},session);
export const expireCohortOffers=(cohortKey,session)=>rpc('womate_admin_expire_offers',{p_cohort:cohortKey},session);
export const queueAdmissionsReminders=(cohortKey,session)=>rpc('womate_admin_queue_admissions_reminders',{p_cohort:cohortKey},session);
export const getAdmissionsAnalytics=(cohortKey,session)=>rpc('womate_admin_admissions_analytics',{p_cohort:cohortKey},session);
export const getAdmissionsEmailQueue=(cohortKey,session)=>rpc('womate_admin_email_queue_summary',{p_cohort:cohortKey},session);
export const archiveAdmissionsDelivery=(cohortKey,ids,all,session)=>rpc('womate_admin_archive_delivery',{p_cohort:cohortKey,p_ids:all?null:ids,p_all:Boolean(all)},session);
export const restoreAdmissionsDelivery=(cohortKey,ids,all,session)=>rpc('womate_admin_restore_delivery',{p_cohort:cohortKey,p_ids:all?null:ids,p_all:Boolean(all)},session);
export const getAdmissionsMailStatus=(session)=>rpc('womate_admin_mail_status',{},session);
export const setAdmissionsMailEnabled=(enabled,session)=>rpc('womate_admin_set_mail_enabled',{p_enabled:Boolean(enabled)},session);

export const revealSelectionScratch=token=>rpc('womate_reveal_selection_scratch',{p_token:token});

export const reopenDeclinedOffer=(applicationId,session)=>rpc('womate_admin_reopen_declined_offer',{p_application:applicationId},session);

export const deleteAdmissionsDelivery=(cohortKey,ids,session)=>rpc('womate_admin_delete_delivery',{p_cohort:cohortKey,p_ids:ids},session);

export const resendSelectionOffer=(cohortKey,queueId,session)=>rpc('womate_admin_resend_selection_offer',{p_cohort:cohortKey,p_queue:queueId},session);
