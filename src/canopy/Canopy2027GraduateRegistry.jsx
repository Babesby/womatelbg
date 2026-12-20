import React,{useEffect,useMemo,useState} from 'react';
import {getAdminAlumniCheckins} from './canopyApi';
import {countryLabel} from './CanopyOperationsUI';
import CanopyRegistryLayout from './CanopyRegistryLayout';

export function graduateRequirementsMet(p,requirements){return Number(p.lessons)>=(requirements.lessons??20)&&Number(p.approved_assignments)>=(requirements.approved_assignments??5)&&Number(p.attendance)>=(requirements.attendance??5)&&Boolean(p.selection_code)}
export default function Canopy2027GraduateRegistry({cohort,members=[],progress=[],requirements={},tester=false,viewer,loading=false,onRefresh}){
 const [alumni,setAlumni]=useState(null);
 useEffect(()=>{let active=true;setAlumni(null);if(!tester&&viewer?.session)getAdminAlumniCheckins(viewer.session).then(x=>{if(active)setAlumni((x?.rows||[]).filter(r=>(r.cohorts||[]).includes(cohort?.cohort_key)))}).catch(()=>{});return()=>{active=false}},[viewer?.session?.access_token,cohort?.cohort_key,tester]);
 const alumniMap=new Map((alumni||[]).map(r=>[r.user_id,r]));
 const map=useMemo(()=>new Map(members.map(m=>[m.user_id,m])),[members]);
 const rows=progress.map(p=>({...p,checkin:alumniMap.get(p.user_id),country:map.get(p.user_id)?.country||'',state:p.certificate_url?'issued':p.approved_certificate?'approved':graduateRequirementsMet(p,requirements)?'eligible':'pending'}));
 const matchesStatus=(r,s)=>s==='all'||s==='checkedin'&&r.checkin?.checked_in||s==='notcheckedin'&&alumni!==null&&!r.checkin?.checked_in||r.state===s;
 const exportRows=visible=>{if(tester)return;const safe=v=>{let s=String(v??'');if(/^[=+@-]/.test(s.trim()))s="'"+s;return '"'+s.replaceAll('"','""')+'"'};const header=['Full name','Country','Cohort','Status','Lessons','Approved assignments','Attendance','Selection code','Certificate ID','Certificate','Latest alumni check-in'];const content=[header,...visible.map(r=>[r.name,r.country,cohort?.cohort_key,r.state,r.lessons,r.approved_assignments,r.attendance,r.selection_code?'Verified':'Pending',r.credential_code||'',r.certificate_url||'',r.checkin?.period||''])].map(row=>row.map(safe).join(',')).join('\r\n');const file=new Blob(['\ufeff'+content],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(file);const a=document.createElement('a');a.href=url;a.download='WOMATE-'+cohort.cohort_key+'-registry.csv';a.click();URL.revokeObjectURL(url)};
 const columns=[
  {label:'Candidate',render:r=><strong>{r.name||'Learner'}</strong>},
  {label:'Country',render:r=>countryLabel(r.country)||'—'},
  {label:'Assignments',render:r=>Number(r.approved_assignments||0)+'/'+(requirements.approved_assignments??5)},
  {label:'Lessons',render:r=>Number(r.lessons||0)+'/'+(requirements.lessons??20)},
  {label:'Attendance',render:r=>Number(r.attendance||0)+'/'+(requirements.attendance??5)},
  {label:'Selection code',render:r=>r.selection_code?'Verified':'Pending'},
  {label:'Status',render:r=><span className={'co-status '+(r.state==='issued'||r.state==='approved'?'is-good':'')}>{({issued:'Issued',approved:'Eligibility approved',eligible:'Requirements met',pending:'In progress'})[r.state]}</span>},
  {label:'Certificate ID',render:r=>r.credential_code?<>{r.certificate_url&&/^https:\/\//.test(r.certificate_url)?<a href={r.certificate_url} target="_blank" rel="noopener noreferrer">{r.credential_code}</a>:<code>{r.credential_code}</code>}</>:r.certificate_url&&/^https:\/\//.test(r.certificate_url)?<a href={r.certificate_url} target="_blank" rel="noopener noreferrer">Open certificate</a>:'—'},
  {label:'Alumni check-in',render:r=>r.checkin?.period||(alumni===null?'—':'Not yet')}
 ];
 return <CanopyRegistryLayout rows={rows} columns={columns} metrics={[[ 'Active learners',members.filter(m=>m.status==='active').length],['Requirements met',rows.filter(r=>graduateRequirementsMet(r,requirements)).length],['Eligibility approved',rows.filter(r=>r.approved_certificate).length],['Credential IDs',rows.filter(r=>r.credential_code).length],['Certificates issued',rows.filter(r=>r.certificate_url).length],['Alumni checked in',alumni===null?'—':rows.filter(r=>r.checkin?.checked_in).length]]} statuses={[[ 'all','All learners'],['eligible','Requirements met'],['pending','Still progressing'],['approved','Eligibility approved'],['issued','Certificates issued'],...(alumni!==null?[['checkedin','Alumni checked in'],['notcheckedin','No alumni check-in']]:[])]} matchesStatus={matchesStatus} searchText={r=>[r.name,r.country,countryLabel(r.country),r.credential_code,r.checkin?.period].join(' ')} exportRows={exportRows} onRefresh={onRefresh} busy={loading} tester={tester} rules={`Graduation requires ${requirements.lessons??20} completed lessons, at least ${requirements.approved_assignments??5} approved assignments, at least ${requirements.attendance??5} verified live sessions, a verified selection code and final eligibility verification by WOMATE. Credential IDs are issued with the certificate.`}/>;
}
