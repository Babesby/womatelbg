import {OperationsPages,OperationsTabs,OperationsMetrics,OperationsSearch} from './CanopyOperationsUI';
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
export default function CanopyCollaborationOversight({session}){
 const [data,setData]=useState(null),[error,setError]=useState(''),[query,setQuery]=useState(''),[status,setStatus]=useState('all'),[loading,setLoading]=useState(false);
 const load=async()=>{setLoading(true);try{setData(await getAdminCollaborationOverview(session));setError('')}catch(e){setError(e.message)}finally{setLoading(false)}};
 useEffect(()=>{load()},[session?.access_token]);
 const [cases,setCases]=useState([]),[caseStatus,setCaseStatus]=useState({}),[caseNotes,setCaseNotes]=useState({}),[reviewError,setReviewError]=useState('');
 const loadCases=async()=>{try{const x=await getAdminCollaborationSafetyQueue(session);setCases(Array.isArray(x)?x:[]);setReviewError('')}catch(e){setReviewError(e.message)}};
 const review=async item=>{const next=caseStatus[item.id]||'reviewing',note=(caseNotes[item.id]||'').trim();if(note.length<12){setReviewError('Enter at least 12 characters explaining the decision.');return}
 try{await reviewAdminCollaborationSafety(session,item.id,next,note);setReviewError('');await loadCases();await load()}catch(e){setReviewError(e.message)}};
 useEffect(()=>{loadCases()},[session?.access_token]);
 const [visitorCases,setVisitorCases]=useState([]),[visitorNotes,setVisitorNotes]=useState({}),[visitorStatus,setVisitorStatus]=useState({}),[visitorError,setVisitorError]=useState('');
 const loadVisitorCases=async()=>{try{const x=await getAdminVisitorSafetyQueue(session);setVisitorCases(Array.isArray(x)?x:[]);setVisitorError('')}catch(e){setVisitorError(e.message)}};
 useEffect(()=>{loadVisitorCases()},[session?.access_token]);
 const reviewVisitor=async x=>{const note=(visitorNotes[x.id]||'').trim(),status=visitorStatus[x.id]||x.status;if(note.length<12||!['reviewing','resolved','dismissed'].includes(status)){setVisitorError('Select a review decision and enter 12 or more characters.');return}
 try{await reviewAdminVisitorSafety(session,x.id,status,note);setVisitorError('');await loadVisitorCases()}catch(e){setVisitorError(e.message)}};
 const[organisations,setOrganisations]=useState([]),[organisationStatus,setOrganisationStatus]=useState({}),[organisationNotes,setOrganisationNotes]=useState({}),[organisationError,setOrganisationError]=useState('');
 const loadOrganisations=async()=>{try{const x=await getAdminRequesterVerificationQueue(session);setOrganisations(Array.isArray(x)?x:[]);setOrganisationError('')}catch(e){setOrganisationError(e.message)}};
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

  if(!window.confirm(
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
 const loadAgreements=async()=>{try{const a=await getAdminFacilitationAgreements(session);setAgreements(Array.isArray(a)?a:[]);setAgreementError('')}catch(e){setAgreementError(e.message)}};
 useEffect(()=>{loadAgreements()},[session?.access_token]);
 const [view,setView]=useState('requests'),[page,setPage]=useState(0),[registryQuery,setRegistryQuery]=useState('');
 const rows=(data?.rows||[]).filter(r=>(status==='all'||r.status===status)&&(!query||[r.learner,r.requester,r.organisation].some(s=>safeText(s).toLowerCase().includes(query.toLowerCase()))));
 const register=view==='requests'?rows:view==='agreements'?agreements:view==='organisations'?organisations:view==='safety'?cases:visitorCases;
 const matches=register.filter(r=>view==='requests'||Object.values(r).filter(v=>typeof v==='string').join(' ').toLowerCase().includes(registryQuery.toLowerCase()));
 const current=Math.min(page,Math.max(0,Math.ceil(matches.length/15)-1)),visible=matches.slice(current*15,current*15+15);
 return <section className="co-compactWorkspace">
  <h1>Collaborations and safety</h1><OperationsMetrics items={[[ 'Requests',data?.total],['Learners contacted',data?.unique_learners],['Pending',data?.pending],['Accepted',data?.accepted],['Flagged',data?.open_safety_cases]]}/><OperationsTabs items={[[ 'requests','Requests'],['agreements','Agreements'],['organisations','Organisation evidence'],['safety','Learner reports'],['visitor','Visitor reports']]} value={view} onChange={v=>{setView(v);setPage(0);setRegistryQuery('')}}/>{view!=='requests'&&<OperationsSearch value={registryQuery} onChange={v=>{setRegistryQuery(v);setPage(0)}}/>}
  {view==='requests'&&<>  {error?<p role="alert" className="ct-msg">Administrative overview unavailable: {error}</p>:<div>
   {agreementInfo&&<p role="status">{agreementInfo}</p>}<div style={{display:"none"}} className="ct-adminSummary"><span><b>{data?.total??'—'}</b> requests</span><span><b>{data?.unique_learners??'—'}</b> learners contacted</span><span><b>{data?.pending??'—'}</b> pending</span><span><b>{data?.accepted??'—'}</b> accepted</span><span><b>{data?.open_safety_cases??'—'}</b> flagged</span></div>
   <div className="ct-filterBar"><input aria-label="Search collaborations" placeholder="Search learner, requester, organisation" value={query} onChange={e=>setQuery(e.target.value)}/><select aria-label="Filter collaboration status" value={status} onChange={e=>setStatus(e.target.value)}><option value="all">All requests</option><option value="pending">Pending</option><option value="accepted">Accepted</option><option value="declined">Declined</option></select></div>
   <div className="ct-adminRows">{visible.map(r=><article key={r.channel+':'+r.id}>
     <div><b>{r.learner}</b><span>From {r.requester} · {r.organisation||r.channel} · {date(r.created_at)}</span>
     <small>{r.channel==='public'?'Public visitor':'WOMATE member'} · {r.status} · {r.milestone}{r.flagged?' · Safety review required':''}</small>
     {r.channel==='public'&&<p style={{fontSize:12}}>Requester email: {r.email_verified?'Ownership confirmed':'Unconfirmed'} · Organisation: {r.organisation_review||'Not submitted'}</p>}
     </div>
     {r.channel==='public'&&r.status==='accepted'&&r.email_verified&&r.organisation_review==='verified'&&<div>
      <button type="button" className="ghost" disabled={agreementBusy} onClick={()=>openProposal(r.id)}>Propose optional commercial terms</button>
      {agreementOpen===r.id&&<div style={{display:'grid',gap:8,marginTop:8}}>
        <p>Organisation-paid fee only. Both parties must agree; no automatic payment or deduction.</p>
        <label>Project scope<textarea maxLength={1000} rows={3} value={agreementDraft.scope} onChange={e=>setAgreementDraft(v=>({...v,scope:e.target.value}))}/></label>
        <label>Prospective deal value<input type="number" min="1" value={agreementDraft.value} onChange={e=>setAgreementDraft(v=>({...v,value:e.target.value}))}/></label>
        <label>Currency<select value={agreementDraft.currency} onChange={e=>setAgreementDraft(v=>({...v,currency:e.target.value}))}>{['GHS','NGN','KES','ZAR','RWF','ZMW','USD'].map(v=><option key={v}>{v}</option>)}</select></label>
        <label>Proposed fee (%)<input type="number" min="0" max="15" step="0.5" value={agreementDraft.rate} onChange={e=>setAgreementDraft(v=>({...v,rate:e.target.value}))}/></label>
        <button type="button" disabled={agreementBusy} onClick={()=>propose(r.id)}>{agreementBusy?"Submitting...":"Submit for two-party consent"}</button>
      </div>}
     </div>}
    </article>)} {!rows.length&&<div className="ct-empty">No collaborations match this view.</div>}</div>
  </div>}<button className="co-button" onClick={load} disabled={loading}>Refresh</button></>}
  {view==='agreements'&&<div>
   <h3>Prospective facilitation agreements</h3>
   <p>Audit-only register of proposals and consent from both parties. No automatic charges or payments.</p>
   {agreementError&&<p role="alert">{agreementError}</p>}
   <button type="button" className="ghost" onClick={loadAgreements}>Refresh agreements</button>
   {visible.map(a=><article key={a.id} style={{padding:14,borderBottom:'1px solid #d6e6dc',borderRadius:0,marginTop:0}}>
     <b>{a.learner} · {a.requester}</b>
     <p>{a.scope}</p><small>{a.currency} {Number(a.deal_value).toLocaleString()} · {a.fee_rate}% prospective organisation-paid fee · {a.status}</small>
     <p style={{fontSize:12}}>Learner consent: {a.learner_accepted_at?'Recorded':'Not recorded'} · Requester consent: {a.requester_accepted_at?'Recorded':'Not recorded'}</p>
   </article>)}
   {!agreements.length&&<p>No commercial terms have been proposed.</p>}
  </div>}
  {view==='organisations'&&<div>
   <h3>Organisation evidence review</h3>
   <p>Review public organisation information submitted voluntarily. Marking an organisation reviewed does not verify its requester's personal identity or email ownership.</p>
   {organisationError&&<p role="alert">{organisationError}</p>}
   {visible.map(x=><article key={x.request_id} style={{borderBottom:'1px solid #d6e6dc',padding:12,borderRadius:0,marginBottom:0}}>
    <strong>{x.requester} · {x.organisation||'Organisation not given'}</strong><p>For {x.learner}</p>
    <p>{safeEvidenceUrl(x.website)?
 <a href={safeEvidenceUrl(x.website)}
  target="_blank"
  rel="noopener noreferrer">Submitted website</a>
 :<span>Invalid website link</span>}
 {safeEvidenceUrl(x.proof_url)&&<>
  {' | '}
  <a href={safeEvidenceUrl(x.proof_url)}
   target="_blank"
   rel="noopener noreferrer">Supporting reference</a>
 </>}</p>
    <small>Status: {x.status} · {date(x.submitted_at)}</small>
    <div style={{display:'flex',flexWrap:'wrap',gap:8,marginTop:10}}>
      <select aria-label="Organisation review decision" value={organisationStatus[x.request_id]||x.status} onChange={e=>setOrganisationStatus(v=>({...v,[x.request_id]:e.target.value}))}>
       <option value="submitted">Submitted</option><option value="reviewing">Reviewing</option><option value="verified">Organisation reviewed</option><option value="rejected">Rejected</option>
      </select>
      <input aria-label="Organisation review note" placeholder="Document verification rationale" value={organisationNotes[x.request_id]||''} onChange={e=>setOrganisationNotes(v=>({...v,[x.request_id]:e.target.value}))}/>
      <button type="button" disabled={(organisationNotes[x.request_id]||'').trim().length<12||!['reviewing','verified','rejected'].includes(organisationStatus[x.request_id]||x.status)} onClick={()=>reviewOrganisation(x)}>Save review</button>
    </div>
   </article>)}
   {!organisations.length&&<p>No organisation evidence submitted yet.</p>}
  </div>}
  {view==='safety'&&<div>
   <h3>Confidential safety reviews</h3><p>Only learner-submitted reports are shown. Report descriptions are provided voluntarily, not copied from private conversations.</p>
   {reviewError&&<p role="alert" className="ct-msg">{reviewError}</p>}
   {visible.map(x=><article key={x.id} style={{borderBottom:'1px solid #d6e6dc',borderRadius:0,padding:12,marginBottom:0}}>
    <strong>{x.learner} · {x.reason}</strong><p>{x.description}</p><small>{x.channel} request · {x.status} · {date(x.created_at)}</small>
    <div style={{display:'flex',gap:8,flexWrap:'wrap',marginTop:10}}>
     <select aria-label={'Case status for '+x.learner} value={caseStatus[x.id]||x.status} onChange={e=>setCaseStatus(s=>({...s,[x.id]:e.target.value}))}>
      <option value="open">Open</option><option value="reviewing">Reviewing</option><option value="resolved">Resolved</option><option value="dismissed">Dismissed</option>
     </select>
     <input aria-label={'Review note for '+x.learner} placeholder="Reason for decision (12+ characters)" value={caseNotes[x.id]||''} onChange={e=>setCaseNotes(s=>({...s,[x.id]:e.target.value}))}/>
     <button type="button" onClick={()=>review(x)} disabled={(caseNotes[x.id]||'').trim().length<12||!(caseStatus[x.id]||x.status)||((caseStatus[x.id]||x.status)==='open')}>Record review</button>
    </div>
   </article>)}
   {!cases.length&&<p>No signed-in learner reports submitted yet.</p>}
  </div>}
  {view==='visitor'&&<div><h3>External requester reports</h3>
   <p>Confidential reports from visitors using their private request access. No automatic chat disclosure.</p>
   {visitorError&&<p role="alert">{visitorError}</p>}
   {visible.map(x=><article key={x.id} style={{borderBottom:'1px solid #d6e6dc',padding:12,borderRadius:0,marginBottom:0}}>
     <strong>{x.requester} → {x.learner}</strong>
     <p>{x.reason}: {x.description}</p><small>{x.status} · {date(x.created_at)}</small>
     <div style={{display:'flex',flexWrap:'wrap',gap:8,marginTop:10}}>
       <select aria-label="Review visitor report" value={visitorStatus[x.id]||x.status} onChange={e=>setVisitorStatus(s=>({...s,[x.id]:e.target.value}))}>
         <option value="open">Open</option><option value="reviewing">Reviewing</option><option value="resolved">Resolved</option><option value="dismissed">Dismissed</option>
       </select>
       <input aria-label="Visitor safety review note" placeholder="Decision rationale (12+ characters)" value={visitorNotes[x.id]||''} onChange={e=>setVisitorNotes(s=>({...s,[x.id]:e.target.value}))}/>
       <button type="button" disabled={(visitorNotes[x.id]||'').trim().length<12||!['reviewing','resolved','dismissed'].includes(visitorStatus[x.id]||x.status)} onClick={()=>reviewVisitor(x)}>Record review</button>
     </div>
   </article>)}
   {!visitorCases.length&&<p>No external requester reports submitted yet.</p>}
  </div>}<OperationsPages page={current} setPage={setPage} total={matches.length} size={15}/>
 </section>
}
