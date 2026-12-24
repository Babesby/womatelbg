import {confirmCanopy} from './canopyDialogs.js';
import {RefreshCw} from 'lucide-react';
import {OperationsRecords,OperationsTabs,OperationsMetrics} from './CanopyOperationsUI';
import React,{useEffect,useState} from 'react';
import {getAdminCollaborationOverview,getAdminFacilitationAgreements,proposeAdminFacilitationTerms,getAdminCollaborationSafetyQueue,reviewAdminCollaborationSafety,getAdminVisitorSafetyQueue,reviewAdminVisitorSafety,getAdminRequesterVerificationQueue,reviewAdminRequesterOrganisation,reportCollaborationSafety,recordCollaborationMilestone} from './canopyApi';

const safeText=value=>String(value||'').trim();

const safeEvidenceUrl=value=>{

 try{

  const url=new URL(String(value||''));

  if(!['https:','http:'].includes(url.protocol)||
     url.username||url.password)return '';

  return url.href;

 }catch{

  return '';

 }

};
const date=value=>value?new Date(value).toLocaleDateString(): '—';
export function CollaborationControls({session,channel,requestId,status}){
 const [reason,setReason]=useState('scam'),[description,setDescription]=useState(''),[milestone,setMilestone]=useState('discussion'),[notice,setNotice]=useState(''),[busy,setBusy]=useState(false),[reportOpen,setReportOpen]=useState(false);
 const submitReport=async()=>{if(description.trim().length<10){setNotice('Please describe the concern in at least 10 characters.');return}
 setBusy(true);try{await reportCollaborationSafety(session,channel,requestId,reason,description);setNotice('Safety report submitted to WOMATE for review.');setReportOpen(false);setDescription('')}catch(e){setNotice(e.message)}finally{setBusy(false)}};
 const save=async()=>{setBusy(true);try{await recordCollaborationMilestone(session,channel,requestId,milestone);setNotice('Collaboration milestone saved. This does not create a fee.')}catch(e){setNotice(e.message)}finally{setBusy(false)}};
 return <div className="cc-safetyControls">
  {status==='accepted'&&<div className="cc-progressRow">
    <label>Collaboration progress<select aria-label="Collaboration progress" value={milestone} onChange={e=>setMilestone(e.target.value)}><option value="discussion">Discussion</option><option value="proposal">Proposal shared</option><option value="agreed">Agreement reached</option><option value="completed">Completed</option><option value="cancelled">Cancelled</option></select></label>
    <button type="button" disabled={busy} onClick={save}>Save progress</button>
   </div>}
  <div className="cc-safetyRow"><span>Something doesn't feel right?</span><button type="button" className="ghost" onClick={()=>setReportOpen(v=>!v)} aria-expanded={reportOpen}>{reportOpen?'Close report':'Report a safety concern'}</button></div>
  {reportOpen&&<div className="cc-safetyForm">
   <label>Type of concern<select value={reason} onChange={e=>setReason(e.target.value)}><option value="scam">Suspected scam</option><option value="harassment">Harassment</option><option value="impersonation">Impersonation</option><option value="payment_pressure">Payment pressure</option><option value="other">Other concern</option></select></label>
   <label>What happened?<textarea value={description} maxLength={1500} rows={3} onChange={e=>setDescription(e.target.value)} placeholder="Share only the details WOMATE needs to review this concern."/></label>
   <button type="button" disabled={busy||description.trim().length<10} onClick={submitReport}>Send confidential report</button>
  </div>}
  {notice&&<p className="cc-safetyNotice" role="status">{notice}</p>}
 </div>
}
export default function CanopyCollaborationOversight({session,cohortKey}){
 const [data,setData]=useState(null),[error,setError]=useState(''),[loading,setLoading]=useState(true);
 const load=async()=>{setLoading(true);try{setData(await getAdminCollaborationOverview(session,cohortKey));setError('')}catch(e){setError(e.message)}finally{setLoading(false)}};
 useEffect(()=>{load()},[session?.access_token]);
 const [cases,setCases]=useState([]),[caseStatus,setCaseStatus]=useState({}),[caseNotes,setCaseNotes]=useState({}),[reviewError,setReviewError]=useState('');
 const loadCases=async()=>{try{const x=await getAdminCollaborationSafetyQueue(session,cohortKey);setCases(Array.isArray(x)?x:[]);setReviewError('')}catch(e){setReviewError(e.message)}};
 const review=async item=>{const next=caseStatus[item.id]||'reviewing',note=(caseNotes[item.id]||'').trim();if(note.length<12){setReviewError('Enter at least 12 characters explaining the decision.');return}
 try{await reviewAdminCollaborationSafety(session,item.id,next,note);setReviewError('');await loadCases();await load()}catch(e){setReviewError(e.message)}};
 useEffect(()=>{loadCases()},[session?.access_token]);
 const [visitorCases,setVisitorCases]=useState([]),[visitorNotes,setVisitorNotes]=useState({}),[visitorStatus,setVisitorStatus]=useState({}),[visitorError,setVisitorError]=useState('');
 const loadVisitorCases=async()=>{try{const x=await getAdminVisitorSafetyQueue(session,cohortKey);setVisitorCases(Array.isArray(x)?x:[]);setVisitorError('')}catch(e){setVisitorError(e.message)}};
 useEffect(()=>{loadVisitorCases()},[session?.access_token]);
 const reviewVisitor=async x=>{const note=(visitorNotes[x.id]||'').trim(),status=visitorStatus[x.id]||x.status;if(note.length<12||!['reviewing','resolved','dismissed'].includes(status)){setVisitorError('Select a review decision and enter 12 or more characters.');return}
 try{await reviewAdminVisitorSafety(session,x.id,status,note);setVisitorError('');await loadVisitorCases()}catch(e){setVisitorError(e.message)}};
 const[organisations,setOrganisations]=useState([]),[organisationStatus,setOrganisationStatus]=useState({}),[organisationNotes,setOrganisationNotes]=useState({}),[organisationError,setOrganisationError]=useState('');
 const loadOrganisations=async()=>{try{const x=await getAdminRequesterVerificationQueue(session,cohortKey);setOrganisations(Array.isArray(x)?x:[]);setOrganisationError('')}catch(e){setOrganisationError(e.message)}};
 useEffect(()=>{loadOrganisations()},[session?.access_token]);
 const reviewOrganisation=async x=>{const next=organisationStatus[x.request_id]||x.status,note=(organisationNotes[x.request_id]||'').trim();if(!['reviewing','verified','rejected'].includes(next)||note.length<12){setOrganisationError('Select a decision and explain it in at least 12 characters.');return}
 try{await reviewAdminRequesterOrganisation(session,x.request_id,next,note);setOrganisationError('');await loadOrganisations()}catch(e){setOrganisationError(e.message)}};

 const emptyAgreement=()=>({
  scope:'',
  value:'',
  currency:'GHS',
  rate:'5'
 });

 const [agreementOpen,setAgreementOpen]=useState('');

 const [agreementDraft,setAgreementDraft]=useState(emptyAgreement);

 const [agreementInfo,setAgreementInfo]=useState('');

 const [agreementBusy,setAgreementBusy]=useState(false);

 const openProposal=id=>{

  if(agreementBusy)return;

  setAgreementDraft(emptyAgreement());

  setAgreementInfo('');

  setAgreementOpen(previous=>previous===id?'':id);

 };

 const propose=async requestId=>{

  if(agreementBusy||agreementOpen!==requestId)return;

  setAgreementInfo('');

  const scope=agreementDraft.scope.trim();

  const value=Number(agreementDraft.value);

  const rate=Number(agreementDraft.rate);

  const currency=agreementDraft.currency;

  if(scope.length<20||
     scope.length>1000||
     !Number.isFinite(value)||
     value<=0||
     agreementDraft.rate.trim()===''||
     !Number.isFinite(rate)||
     rate<0||
     rate>15||
     !['GHS','NGN','KES','ZAR','RWF','ZMW','USD'].includes(currency)){

   setAgreementInfo(
    'Provide a valid project scope, positive deal value and fee between 0% and 15%.'
   );

   return;

  }

  if(!await confirmCanopy(
   'Submit these optional commercial terms for separate consent from both parties? No payment will be taken.'
  ))return;

  setAgreementBusy(true);

  try{

   await proposeAdminFacilitationTerms(
    session,
    requestId,
    scope,
    value,
    currency,
    rate
   );

   setAgreementOpen('');

   setAgreementDraft(emptyAgreement());

   setAgreementInfo(
    'Proposal saved. Both parties must separately consent. No payment taken.'
   );

   await Promise.all([
    loadAgreements(),
    load()
   ]);

  }catch(e){

   setAgreementInfo(e.message||'Unable to save proposal.');

  }finally{

   setAgreementBusy(false);

  }

 };
 const[agreements,setAgreements]=useState([]),[agreementError,setAgreementError]=useState('');
 const loadAgreements=async()=>{try{const a=await getAdminFacilitationAgreements(session,cohortKey);setAgreements(Array.isArray(a)?a:[]);setAgreementError('')}catch(e){setAgreementError(e.message)}};
 useEffect(()=>{loadAgreements()},[session?.access_token]);
 const [view,setView]=useState('requests'),[status,setStatus]=useState('all'),[channel,setChannel]=useState('all'),[flagged,setFlagged]=useState('all');
 const [smallScreen,setSmallScreen]=useState(()=>typeof window!=='undefined'&&window.matchMedia('(max-width: 600px)').matches);
 useEffect(()=>{const media=window.matchMedia('(max-width: 600px)'),change=()=>setSmallScreen(media.matches);media.addEventListener('change',change);return()=>media.removeEventListener('change',change)},[]);
 const size=smallScreen?5:10;
 const views=[['requests','Requests'],['agreements','Agreements'],['organisations','Organisation evidence'],['safety','Learner reports'],['visitor','Visitor reports']];
 const register=(view==='requests'?data?.rows||[]:view==='agreements'?agreements:view==='organisations'?organisations:view==='safety'?cases:visitorCases);
 const rows=register.filter(r=>(status==='all'||r.status===status)&&(view!=='requests'||((channel==='all'||r.channel===channel)&&(flagged==='all'||Boolean(r.flagged)===(flagged==='flagged')))));
 const switchView=v=>{if(v===view)return;setView(v);setStatus('all');setChannel('all');setFlagged('all');setAgreementOpen('')};
 const statusText=v=>safeText(v).replaceAll('_',' ').replace(/^./,c=>c.toUpperCase())||'—';
 const badge=v=><span className={'co-status '+(['accepted','verified','resolved','completed'].includes(v)?'is-good':['declined','rejected','dismissed','cancelled'].includes(v)?'is-danger':'')}>{statusText(v)}</span>;
 const title=(name,secondary)=><><strong>{name||'—'}</strong>{secondary&&<small>{secondary}</small>}</>;
 const channelName=v=>v==='public'?'Public visitor':v?'WOMATE member':'—';
 const stateOptions=[...new Set(register.map(r=>r.status).filter(Boolean))].sort();
 const channelOptions=[...new Set(register.map(r=>r.channel).filter(Boolean))].sort();
 const viewError={requests:error,agreements:agreementError,organisations:organisationError,safety:reviewError,visitor:visitorError}[view];
 const refresh={requests:load,agreements:loadAgreements,organisations:loadOrganisations,safety:loadCases,visitor:loadVisitorCases}[view];
 const columns={
  requests:[{label:'Learner',render:r=>title(r.learner)},{label:'Requester',render:r=>title(r.requester,r.organisation)},{label:'Channel',render:r=>channelName(r.channel)},{label:'Status',render:r=><>{badge(r.status)}{r.flagged&&<small className="co-collabFlag">Safety review</small>}</>},{label:'Milestone',render:r=>statusText(r.milestone)},{label:'Date',render:r=>date(r.created_at)}],
  agreements:[{label:'Learner',render:r=>title(r.learner)},{label:'Requester',key:'requester'},{label:'Deal value',render:r=>r.currency+' '+Number(r.deal_value).toLocaleString()},{label:'Fee',render:r=>r.fee_rate+'%'},{label:'Status',render:r=>badge(r.status)},{label:'Consent',render:r=>(r.learner_accepted_at?1:0)+(r.requester_accepted_at?1:0)+' / 2'}],
  organisations:[{label:'Requester',render:r=>title(r.requester,r.organisation)},{label:'Learner',key:'learner'},{label:'Status',render:r=>badge(r.status)},{label:'Submitted',render:r=>date(r.submitted_at)}],
  safety:[{label:'Learner',render:r=>title(r.learner)},{label:'Concern',render:r=>statusText(r.reason)},{label:'Channel',render:r=>channelName(r.channel)},{label:'Status',render:r=>badge(r.status)},{label:'Date',render:r=>date(r.created_at)}],
  visitor:[{label:'Requester',render:r=>title(r.requester)},{label:'Learner',key:'learner'},{label:'Concern',render:r=>statusText(r.reason)},{label:'Status',render:r=>badge(r.status)},{label:'Date',render:r=>date(r.created_at)}]
 }[view];
 const mobileColumns={requests:['Learner','Requester','Status'],agreements:['Learner','Deal value','Status'],organisations:['Requester','Learner','Status'],safety:['Learner','Concern','Status'],visitor:['Requester','Concern','Status']}[view];
 const details={
  requests:r=><div className="co-collabDetail">
   <h3>{r.learner} · {r.requester}</h3><p className="co-help">{channelName(r.channel)} · {statusText(r.milestone)} · {date(r.created_at)}</p>
   {r.channel==='public'&&<p>Requester email: {r.email_verified?'Ownership confirmed':'Unconfirmed'} · Organisation: {r.organisation_review||'Not submitted'}</p>}
   {r.flagged&&<p className="co-collabFlag" role="status">Safety review required.</p>}
   {r.channel==='public'&&r.status==='accepted'&&r.email_verified&&r.organisation_review==='verified'&&<>
    <button type="button" className="co-button" disabled={agreementBusy} onClick={()=>openProposal(r.id)}>{agreementOpen===r.id?'Close proposal':'Propose optional commercial terms'}</button>
    {agreementOpen===r.id&&<div className="co-fields co-collabForm">
     <p className="co-wide">Organisation-paid fee only. Both parties must agree; no automatic payment or deduction.</p>
     <label className="co-wide">Project scope<textarea maxLength={1000} rows={3} value={agreementDraft.scope} onChange={e=>setAgreementDraft(v=>({...v,scope:e.target.value}))}/></label>
     <label>Prospective deal value<input type="number" min="1" value={agreementDraft.value} onChange={e=>setAgreementDraft(v=>({...v,value:e.target.value}))}/></label>
     <label>Currency<select value={agreementDraft.currency} onChange={e=>setAgreementDraft(v=>({...v,currency:e.target.value}))}>{['GHS','NGN','KES','ZAR','RWF','ZMW','USD'].map(v=><option key={v}>{v}</option>)}</select></label>
     <label>Proposed fee (%)<input type="number" min="0" max="15" step="0.5" value={agreementDraft.rate} onChange={e=>setAgreementDraft(v=>({...v,rate:e.target.value}))}/></label>
     <div className="co-wide"><button type="button" className="co-button co-primary" disabled={agreementBusy} onClick={()=>propose(r.id)}>{agreementBusy?'Submitting…':'Submit for two-party consent'}</button></div>
    </div>}
   </>}

  </div>,
  agreements:a=><div className="co-collabDetail"><h3>Project scope</h3><p className="co-help">{a.learner} · {a.requester} · {a.fee_rate}% prospective fee</p><p className="co-collabBody">{a.scope||'—'}</p><p>Learner consent: {a.learner_accepted_at?'Recorded':'Not recorded'} · Requester consent: {a.requester_accepted_at?'Recorded':'Not recorded'}</p><p className="co-help">Prospective organisation-paid fee. No automatic charge or payment.</p></div>,
  organisations:x=><div className="co-collabDetail">
   <p className="co-help">Submitted {date(x.submitted_at)}</p><div className="co-actions">{safeEvidenceUrl(x.website)?<a href={safeEvidenceUrl(x.website)} target="_blank" rel="noopener noreferrer">Submitted website</a>:<span>Invalid website link</span>}{safeEvidenceUrl(x.proof_url)&&<a href={safeEvidenceUrl(x.proof_url)} target="_blank" rel="noopener noreferrer">Supporting reference</a>}</div>
   <p className="co-help">Review organisation evidence only; this does not verify personal identity or email ownership.</p>
   <div className="co-fields co-collabForm"><label>Decision<select aria-label="Organisation review decision" value={organisationStatus[x.request_id]||x.status} onChange={e=>setOrganisationStatus(v=>({...v,[x.request_id]:e.target.value}))}><option value="submitted">Submitted</option><option value="reviewing">Reviewing</option><option value="verified">Organisation reviewed</option><option value="rejected">Rejected</option></select></label>
   <label>Review note<textarea aria-label="Organisation review note" rows={2} placeholder="Verification rationale (12+ characters)" value={organisationNotes[x.request_id]||''} onChange={e=>setOrganisationNotes(v=>({...v,[x.request_id]:e.target.value}))}/></label>
   <div className="co-wide"><button type="button" className="co-button co-primary" disabled={(organisationNotes[x.request_id]||'').trim().length<12||!['reviewing','verified','rejected'].includes(organisationStatus[x.request_id]||x.status)} onClick={()=>reviewOrganisation(x)}>Save review</button></div></div>
  </div>,
  safety:x=><div className="co-collabDetail"><h3>Confidential report</h3><p className="co-help">{x.learner} · {channelName(x.channel)} · {date(x.created_at)}</p><p className="co-collabBody">{x.description}</p>
   <div className="co-fields co-collabForm"><label>Decision<select aria-label={'Case status for '+x.learner} value={caseStatus[x.id]||x.status} onChange={e=>setCaseStatus(s=>({...s,[x.id]:e.target.value}))}><option value="open">Open</option><option value="reviewing">Reviewing</option><option value="resolved">Resolved</option><option value="dismissed">Dismissed</option></select></label>
   <label>Review note<textarea rows={2} aria-label={'Review note for '+x.learner} placeholder="Reason for decision (12+ characters)" value={caseNotes[x.id]||''} onChange={e=>setCaseNotes(s=>({...s,[x.id]:e.target.value}))}/></label>
   <div className="co-wide"><button type="button" className="co-button co-primary" onClick={()=>review(x)} disabled={(caseNotes[x.id]||'').trim().length<12||!['reviewing','resolved','dismissed'].includes(caseStatus[x.id]||x.status)}>Record review</button></div></div>
  </div>,
  visitor:x=><div className="co-collabDetail"><h3>Confidential report</h3><p className="co-help">{x.requester} → {x.learner} · {date(x.created_at)}</p><p className="co-collabBody">{x.description}</p>
   <div className="co-fields co-collabForm"><label>Decision<select aria-label="Review visitor report" value={visitorStatus[x.id]||x.status} onChange={e=>setVisitorStatus(s=>({...s,[x.id]:e.target.value}))}><option value="open">Open</option><option value="reviewing">Reviewing</option><option value="resolved">Resolved</option><option value="dismissed">Dismissed</option></select></label>
   <label>Review note<textarea rows={2} aria-label="Visitor safety review note" placeholder="Decision rationale (12+ characters)" value={visitorNotes[x.id]||''} onChange={e=>setVisitorNotes(s=>({...s,[x.id]:e.target.value}))}/></label>
   <div className="co-wide"><button type="button" className="co-button co-primary" disabled={(visitorNotes[x.id]||'').trim().length<12||!['reviewing','resolved','dismissed'].includes(visitorStatus[x.id]||x.status)} onClick={()=>reviewVisitor(x)}>Record review</button></div></div>
  </div>
 }[view];
 return <main className="co-compactWorkspace co-collaborationWorkspace">
  <h1>Collaborations and safety</h1>
  <OperationsMetrics items={[[ 'Requests',data?.total],['Learners contacted',data?.unique_learners],['Pending',data?.pending],['Accepted',data?.accepted],['Flagged',data?.open_safety_cases]]}/>
  <OperationsTabs items={views} value={view} onChange={switchView}/>
  {viewError&&<p role="alert" className="co-feedback">{viewError}</p>}
  {view==='requests'&&agreementInfo&&<p role="status" className="co-feedback">{agreementInfo}</p>}
  <OperationsRecords key={[view,status,channel,flagged,size].join('|')} className="co-collabRegister co-teamRecords" rows={rows} columns={smallScreen?columns.filter(c=>mobileColumns.includes(c.label)):columns} size={size} rowKey={r=>view==='organisations'?r.request_id:view==='requests'?r.channel+':'+r.id:r.id} searchLabel={'Search '+views.find(([v])=>v===view)[1].toLowerCase()} searchText={r=>[r.learner,r.requester,r.organisation,r.channel,r.status,r.milestone,r.reason,r.scope].map(safeText).join(' ')} details={details} loading={view==='requests'&&loading} empty={register.length?'No matching records':'No records yet'} filters={<>
   <select className="co-filterSelect" aria-label="Status" value={status} onChange={e=>setStatus(e.target.value)}><option value="all">All statuses</option>{stateOptions.map(v=><option key={v} value={v}>{statusText(v)}</option>)}</select>
   {view==='requests'&&<><select className="co-filterSelect" aria-label="Channel" value={channel} onChange={e=>setChannel(e.target.value)}><option value="all">All channels</option>{channelOptions.map(v=><option key={v} value={v}>{channelName(v)}</option>)}</select><select className="co-filterSelect" aria-label="Safety status" value={flagged} onChange={e=>setFlagged(e.target.value)}><option value="all">Any safety status</option><option value="flagged">Flagged only</option><option value="clear">Not flagged</option></select></>}
  </>} toolbar={<div className="co-toolbarActions"><button type="button" className="co-button co-iconButton" title="Refresh register" aria-label="Refresh register" onClick={refresh} disabled={loading&&view==='requests'}><RefreshCw size={17}/></button></div>}/>
 </main>
}
