import {confirmCanopy,promptCanopy} from './canopyDialogs.js';
import React,{useEffect,useState} from 'react';
import {getCanopyCredentialCandidates,updateCanopyCredentialStatus} from './canopyApi';
import {countryLabel} from './CanopyOperationsUI';
import CanopyRegistryLayout from './CanopyRegistryLayout';
const quote=v=>{let s=String(v??'');if(/^[=+@-]/.test(s.trim()))s="'"+s;return '"'+s.replaceAll('"','""')+'"'};
const matchesStatus=(r,s)=>s==='all'||s==='issued'&&r.credential_status==='issued'||s==='revoked'&&r.credential_status==='revoked'||s==='baseline'&&r.baseline_met||s==='pending'&&!r.baseline_met||s==='checkedin'&&r.latest_checkin_at||s==='notcheckedin'&&!r.latest_checkin_at;
export default function CanopyCredentialAdmin({viewer}){
 const [data,setData]=useState(null),[busy,setBusy]=useState(false),[error,setError]=useState(''),[note,setNote]=useState('');
 async function load(){setBusy(true);setError('');try{setData(await getCanopyCredentialCandidates(viewer.session))}catch(e){setError(e.message)}finally{setBusy(false)}}
 useEffect(()=>{load()},[viewer?.session?.access_token]);
 const exportCsv=rows=>{
  const columns=['rank','full_name','country','assignments_completed','assignments_submitted','lessons','attendance','selection_code','baseline_met','credential_id','credential_status','latest_checkin_period','latest_checkin_at'];
  const csv=[columns.join(','),...rows.map(r=>columns.map(k=>quote(r[k])).join(','))].join('\r\n');
  const url=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='WOMATE-Cohort2-Prospective-Graduates-'+new Date().toISOString().slice(0,10)+'.csv';a.click();URL.revokeObjectURL(url);
 };
 async function change(row){const revoke=row.credential_status!=='revoked';const reason=revoke?await promptCanopy('Enter the formal reason for revoking '+row.credential_id+'. Minimum 12 characters.'):'';if(revoke&&(!reason||reason.trim().length<12))return;
 if(!await confirmCanopy((revoke?'Revoke':'Reinstate')+' the credential '+row.credential_id+'?'))return;
 setBusy(true);setError('');setNote('');try{await updateCanopyCredentialStatus(viewer.session,row.credential_id,revoke?'revoked':'issued',reason);setNote('Credential status updated.');await load()}catch(e){setError(e.message)}finally{setBusy(false)}}
 const columns=[
  {label:'Candidate',render:r=><div><strong>{r.full_name}</strong><small>Rank {r.rank??'—'}</small></div>},
  {label:'Country',render:r=>countryLabel(r.country)||'—'},
  {label:'Assignments',render:r=>r.assignments_completed+'/5'},
  {label:'Lessons',render:r=>r.lessons+'/20'},
  {label:'Attendance',render:r=>r.attendance+'/5'},
  {label:'Selection code',render:r=>r.selection_code?'Generated':'Not generated'},
  {label:'Status',render:r=><span className={'co-status '+(r.credential_status==='issued'?'is-good':r.credential_status==='revoked'?'is-danger':'')}>{r.credential_id?(r.credential_status==='reserved'?'ID reserved':r.credential_status==='issued'?'Issued':r.credential_status==='revoked'?'Revoked':r.credential_status):r.baseline_met?'Baseline met':'In progress'}</span>},
  {label:'Certificate ID',render:r=>r.credential_id?<><code>{r.credential_id}</code>{['issued','revoked'].includes(r.credential_status)&&<button type="button" className="co-textAction" disabled={busy} onClick={()=>change(r)}>{r.credential_status==='revoked'?'Reinstate':'Revoke'}</button>}</>:'—'},
  {label:'Alumni check-in',render:r=>r.latest_checkin_at?<><strong>{r.latest_checkin_period}</strong><small>{new Date(r.latest_checkin_at).toLocaleDateString('en-GB')}</small></>:'Not yet'}
 ];
 return <main className="co-compactWorkspace co-registryPage"><h1>Graduate registry</h1><CanopyRegistryLayout rows={data?.rows||[]} columns={columns} metrics={[[ 'Active learners',data?.total],['Baseline met',data?.baseline_count],['Latest certificate ID',data?.latest_credential_id],['IDs reserved',data?.reserved_count],['Certificates issued',data?.issued_count],['Alumni checked in',data?.checked_in_count]]} statuses={[[ 'all','All active learners'],['baseline','Meets baseline'],['pending','Still progressing'],['issued','Certificates issued'],['revoked','Revoked credentials'],['checkedin','Alumni checked in'],['notcheckedin','No alumni check-in']]} initialStatus="baseline" matchesStatus={matchesStatus} searchText={r=>[r.full_name,r.country,countryLabel(r.country),r.credential_id,r.latest_checkin_period].join(' ')} exportRows={exportCsv} onRefresh={load} busy={busy} error={error} note={note} rules="Africa 2026: 3 satisfactorily reviewed assignments, 10 lessons, 3 of 5 live sessions and a generated selection code. Baseline counts are cumulative; reservation of an ID is not certificate issuance."/></main>;
}
