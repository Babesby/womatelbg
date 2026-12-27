import {confirmCanopy} from './canopyDialogs.js';
import React,{useEffect,useState} from 'react';
import {Mail,RefreshCw,Clock3,Settings2,Archive,RotateCcw,Trash2} from 'lucide-react';
import {getAdmissionsEmailQueue,getAdmissionsMailStatus,setAdmissionsMailEnabled,queueAdmissionsReminders,archiveAdmissionsDelivery,restoreAdmissionsDelivery,deleteAdmissionsDelivery,resendSelectionOffer} from './canopyAdmissionsApi';
import {AdminMailList} from './Canopy2027AdminTables';
import './canopyOperationsUI.css';

export default function CanopyAdmissionsDelivery({cohortKey,viewer,tester=false}){
 const [selected,setSelected]=useState([]),[archivedSelected,setArchivedSelected]=useState([]),[showArchive,setShowArchive]=useState(false);const [mail,setMail]=useState(null),[worker,setWorker]=useState(null),[loading,setLoading]=useState(true),[busy,setBusy]=useState(''),[notice,setNotice]=useState('');
 const load=async()=>{if(tester){setLoading(false);return}setLoading(true);try{
  const [queue,status]=await Promise.allSettled([getAdmissionsEmailQueue(cohortKey,viewer.session),getAdmissionsMailStatus(viewer.session)]);
  if(queue.status==='fulfilled')setMail(queue.value);else{setMail(null);setNotice(queue.reason?.message||'Cannot load the email queue.')}
  if(status.status==='fulfilled')setWorker(status.value);else{setWorker(null);setNotice(status.reason?.message||'Cannot load Gmail settings.')}
 }finally{setLoading(false)}};
 useEffect(()=>{load()},[cohortKey,viewer?.session?.access_token,tester]);
 const archiveAction=async(restore=false,all=false)=>{
  if(tester||busy||loading||!mail)return;
  const ids=restore?archivedSelected:selected;
  if(!all&&!ids.length)return;
  const verb=restore?'restore':'archive';
  const scope=all?'ALL '+(restore?'archived':'active')+' records for this cohort':ids.length+' selected record(s)';
  if(!await confirmCanopy('Confirm '+verb+' of '+scope+'? This changes only ledger visibility. It will not cancel queued emails, alter delivery statuses, or delete delivery history.'))return;
  setBusy(verb);setNotice('');
  try{const result=restore?await restoreAdmissionsDelivery(cohortKey,ids,all,viewer.session):await archiveAdmissionsDelivery(cohortKey,ids,all,viewer.session);
   setSelected([]);setArchivedSelected([]);setNotice((result?.[restore?'restored':'archived']??0)+' delivery records '+(restore?'restored.':'archived.')+' Sending and retry scheduling remain unchanged.');await load();
  }catch(e){setNotice(e.message)}finally{setBusy('')}
 };
 const deletableSelected=(mail?.latest||[]).filter(x=>selected.includes(x.id)&&['sent','failed','cancelled'].includes(x.status)).map(x=>x.id);
 const deleteSelected=async()=>{
  if(tester||loading||busy||!deletableSelected.length)return;
  if(!await confirmCanopy('Permanently delete '+deletableSelected.length+' selected completed delivery record(s)? This cannot be undone in Canopy. Pending and retrying messages will not be deleted.'))return;
  setBusy('delete');setNotice('');
  try{const result=await deleteAdmissionsDelivery(cohortKey,deletableSelected,viewer.session);if(result?.ok!==true||result.deleted!==deletableSelected.length)throw new Error('Deletion could not be verified. Refresh and retry.');const refreshed=await getAdmissionsEmailQueue(cohortKey,viewer.session);setMail(refreshed);setSelected([]);setNotice(result.deleted+' records permanently deleted. '+(refreshed?.archived_count??0)+' remain archived.')}
  catch(e){setNotice(e.message)}finally{setBusy('')}
 };
 const deletableArchived=(mail?.archived_latest||[]).filter(x=>archivedSelected.includes(x.id)&&['sent','failed','cancelled'].includes(x.status)).map(x=>x.id);
 const deleteArchived=async()=>{
  if(tester||loading||busy||!deletableArchived.length)return;
  if(!await confirmCanopy('Permanently delete '+deletableArchived.length+' selected archived delivery records? They will no longer be restorable in Canopy.'))return;
  setBusy('delete-archived');setNotice('');
  try{const result=await deleteAdmissionsDelivery(cohortKey,deletableArchived,viewer.session);if(result?.ok!==true||result.deleted!==deletableArchived.length)throw new Error('Deletion could not be verified. Refresh and retry.');const refreshed=await getAdmissionsEmailQueue(cohortKey,viewer.session);if(Number(refreshed?.archived_count)!==Number(result.remaining_archived))throw new Error('Deletion succeeded, but the archive count could not be verified. Refresh the page.');setMail(refreshed);setArchivedSelected([]);setNotice(result.deleted+' archived records permanently deleted. '+refreshed.archived_count+' remain archived.')}
  catch(e){setNotice(e.message)}finally{setBusy('')}
 };
 const resend=async row=>{
  if(tester||busy||loading||row.template_key!=='selected'||!['sent','failed','cancelled'].includes(row.status))return;
  if(!await confirmCanopy('Send a fresh email copy (with a new subject so Gmail can show a separate conversation) of the existing selection offer to '+row.recipient_email+'? The official WOMATE Gmail worker will send it when available.'))return;
  setBusy('resend:'+row.id);setNotice('');
  try{const result=await resendSelectionOffer(cohortKey,row.id,viewer.session);if(!result?.ok||!result.queued)throw Error('Resend could not be confirmed.');setNotice('Fresh selection email copy queued for '+row.recipient_email+'. New subject: '+result.new_subject+'. The Gmail worker will send it; check delivery status after processing.');await load()}
  catch(e){setNotice(e.message||'Unable to queue the resend.')}finally{setBusy('')}
 };
 const enabled=Boolean(worker?.enabled&&worker?.worker_job_active);
 const act=async(kind)=>{
  if(tester||busy)return;
  if(kind==='worker'&&!await confirmCanopy(enabled?'Pause automatic admissions email for all cohorts?':'Confirm the WOMATE test email was received in womatead@gmail.com. Enable automatic admissions email for all cohorts?'))return;
  setBusy(kind);setNotice('');try{
   if(kind==='worker'){await setAdmissionsMailEnabled(!enabled,viewer.session);setNotice(enabled?'Automatic sending paused.':'Automatic sending enabled.')}
   else{const r=await queueAdmissionsReminders(cohortKey,viewer.session);setNotice((r?.offer_reminders||0)+' offer reminders and '+(r?.onboarding_reminders||0)+' onboarding reminders queued.')}
   await load();
  }catch(e){setNotice(e.message)}finally{setBusy('')}
 };
 return <section className="co-delivery">
  {notice&&<p role="status" className="co-feedback">{notice}</p>}
  <div className="co-sectionHead"><div><h2>Admissions email</h2><p>{loading?'Refreshing delivery…':'Selected cohort'}</p></div><div className="co-actions"><button type="button" className="co-button" onClick={load} disabled={loading||Boolean(busy)} aria-label="Refresh delivery" title="Refresh delivery"><RefreshCw size={16}/></button><button type="button" className="co-button co-primary" disabled={tester||loading||Boolean(busy)||!mail} onClick={()=>act('reminders')}><Clock3 size={16}/> {busy==='reminders'?'Queuing…':'Queue due reminders'}</button></div></div>
  <div className="co-metrics" aria-label="Selected cohort email queue">{[['Pending',mail?.pending],['Sent',mail?.sent],['Failed',mail?.failed]].map(([label,value])=><div key={label}><strong>{value??'—'}</strong><span>{label}</span></div>)}</div>
  <details className="co-compose co-workerSettings"><summary><span><Settings2 size={17}/> Gmail settings</span><span className={'c27-badge c27-badge-'+(enabled?'success':'neutral')}>{worker?(enabled?'Sending enabled':'Paused'):'Unavailable'}</span></summary><div className="co-settings">
   <div className="co-sectionHead"><div><h3><Mail size={17}/> Automatic sending</h3><p>All cohorts · WOMATE (womatead@gmail.com)</p></div><button type="button" className={'co-button '+(enabled?'co-danger':'co-primary')} disabled={tester||loading||Boolean(busy)||!worker} onClick={()=>act('worker')}>{busy==='worker'?'Updating…':enabled?'Pause sending':'Enable sending'}</button></div>
   <p className="co-help">{enabled?'The scheduled worker processes queued admissions emails automatically.':'Enable only after confirming the WOMATE admissions mail test was received in the official inbox.'} Limits: 200 per rolling 24 hours, 20 per hour, 2 per cycle.</p>
  </div></details>
  <div className="co-actions c27-mailActions" style={{flexWrap:'wrap',gap:8,margin:'12px 0'}}>
   <button type="button" className="co-button" disabled={tester||loading||Boolean(busy)||!selected.length} onClick={()=>archiveAction(false,false)}><Archive size={16}/> Archive ({selected.length})</button>
   <button type="button" className="co-button co-danger" disabled={tester||loading||Boolean(busy)||!deletableSelected.length} onClick={deleteSelected} title="Delete selected completed delivery records"><Trash2 size={16}/> Delete selected</button>
   <button type="button" className="co-button" disabled={tester||loading||Boolean(busy)||!mail?.latest?.length} onClick={()=>archiveAction(false,true)}><Archive size={16}/> Archive all cohort records</button>
   <button type="button" className="co-button" disabled={loading||Boolean(busy)} aria-expanded={showArchive} onClick={()=>setShowArchive(v=>!v)}><RotateCcw size={16}/> {showArchive?'Hide archive':'View archive'} ({mail?.archived_count||0})</button>
  </div>

  <AdminMailList rows={mail?.latest||[]} busy={loading||Boolean(busy)} selected={selected} onSelectionChange={setSelected} renderAction={row=>row.template_key==='selected'?<button type="button" className="co-button" disabled={tester||loading||Boolean(busy)||!['sent','failed','cancelled'].includes(row.status)} onClick={()=>resend(row)} title="Queue a fresh email with a distinct subject, keeping the same selection offer"><RotateCcw size={15}/> {busy==='resend:'+row.id?'Queuing…':'Resend email'}</button>:null}/>
  {showArchive&&<section className="c27-archivePanel" aria-label="Archived admissions delivery records">
   <div className="c27-archiveHeader"><div><h2>Archived delivery records</h2><p>Manage archived email delivery records for this cohort.</p></div><span className="c27-total">{(mail?.archived_latest||[]).length} of {mail?.archived_count||0}</span></div>
   <div className="co-actions c27-mailActions c27-archiveActions">
    <button type="button" className="co-button" disabled={tester||loading||Boolean(busy)||!archivedSelected.length} onClick={()=>archiveAction(true,false)}><RotateCcw size={16}/> Restore selected ({archivedSelected.length})</button>
    <button type="button" className="co-button co-danger" disabled={tester||loading||Boolean(busy)||!deletableArchived.length} onClick={deleteArchived} title="Permanently delete selected completed archived records"><Trash2 size={16}/> Delete selected ({deletableArchived.length})</button>
    <button type="button" className="co-button" disabled={tester||loading||Boolean(busy)||!mail?.archived_count} onClick={()=>archiveAction(true,true)}><RotateCcw size={16}/> Restore all cohort records</button>
   </div>
   <AdminMailList rows={mail?.archived_latest||[]} busy={loading} selected={archivedSelected} onSelectionChange={setArchivedSelected} archived hideHeader/>
 </section>}
 </section>;
}
