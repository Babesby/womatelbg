import React,{useMemo,useState} from 'react';
import {BarChart3,Download,Globe2,GraduationCap,CalendarCheck2,ClipboardCheck,UsersRound,BookOpen,Award,ShieldCheck} from 'lucide-react';
import {OperationsSearch,OperationsPages,OperationsMetrics} from './CanopyOperationsUI';
import './CanopyProgrammeReport.css';

const csvCell=value=>{
 const v=String(value??'');
 // Prevent spreadsheet formula injection in exported applicant/learner fields.
 return '"'+(/^[\s]*[=+@-]/.test(v)?"'"+v:v).replaceAll('"','""')+'"';
};
const percent=(part,total)=>total?Math.round(100*part/total)+'%':'0%';
const sum=(rows,predicate)=>rows.filter(predicate).length;

export default function Canopy2027EvidenceReport({cohort,members=[],submissions=[],progress=[],requirements={lessons:20,approved_assignments:5,attendance:5}}){
 const cohortKey=cohort?.cohort_key||'2027';
 const [view,setView]=useState('summary'),[query,setQuery]=useState(''),[page,setPage]=useState(0);
 const active=sum(members,m=>m.status==='active');
 const completedLessons=progress.reduce((n,p)=>n+Number(p.lessons||0),0);
 const acceptedAssessments=submissions.filter(s=>s.status==='approved');
 const revisionAssessments=submissions.filter(s=>s.status==='needs_revision');
 const attendance=progress.reduce((n,p)=>n+Number(p.attendance||0),0);
 const attendedLearners=sum(progress,p=>Number(p.attendance||0)>0);
 const approvedCertificates=sum(progress,p=>p.approved_certificate===true);
 const issuedCertificates=sum(progress,p=>Boolean(p.certificate_url));
 const eligible=sum(progress,p=>Number(p.lessons)>=requirements.lessons&&Number(p.approved_assignments)>=requirements.approved_assignments&&Number(p.attendance)>=requirements.attendance&&Boolean(p.selection_code));
 const countries=useMemo(()=>{
  const map=new Map();
  members.forEach(m=>{const k=(m.country||'Not recorded').trim()||'Not recorded';map.set(k,(map.get(k)||0)+1)});
  return [...map.entries()].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));
 },[members]);
 const moduleRows=useMemo(()=>['01','02','03','04','05'].map(n=>{
  const rows=submissions.filter(s=>String(s.module_id||'').padStart(2,'0')===n);
  return {module:n,attempts:rows.length,approved:sum(rows,s=>s.status==='approved'),revision:sum(rows,s=>s.status==='needs_revision'),pending:sum(rows,s=>s.status==='submitted')};
 }),[submissions]);
 const groups=[
  ['Participation','Learners',members.length],['Participation','Active learners',active],
  ['Learning','Completed lessons',completedLessons],
  ['Assessment','Assignment attempts',submissions.length],['Assessment','Approved attempts',acceptedAssessments.length],
  ['Assessment','Revision requests',revisionAssessments.length],
  ['Attendance','Attendance records',attendance],['Attendance','Learners with attendance',attendedLearners],
  ['Graduation','Eligible candidates',eligible],['Graduation','Eligibility approved',approvedCertificates],['Graduation','Certificates issued',issuedCertificates],
  ['Graduation','Certificate issuance rate',percent(issuedCertificates,members.length)]
 ];
 const exportCSV=()=>{
  const lines=[
   ['WOMATE · She Leads programme evidence'],['Cohort',cohort?.display_name||cohortKey],['Generated UTC',new Date().toISOString()],
   [],['Category','Metric','Value'],...groups,
   ...countries.map(([country,n])=>['Geography',country,n]),
   ...moduleRows.flatMap(r=>[['Module '+r.module,'Attempts',r.attempts],['Module '+r.module,'Approved',r.approved],['Module '+r.module,'Revisions',r.revision],['Module '+r.module,'Pending review',r.pending]]),
   [],['Learner','Country','Status','Lessons','Approved assignments','Attendance','Selection code','Eligibility approved','Certificate issued'],
   ...progress.map(p=>{const m=members.find(x=>x.user_id===p.user_id)||{};return [p.name,m.country||'',m.status||'',p.lessons||0,p.approved_assignments||0,p.attendance||0,p.selection_code?'Yes':'No',p.approved_certificate?'Yes':'No',p.certificate_url?'Yes':'No']})
  ];
  const blob=new Blob([lines.map(r=>r.map(csvCell).join(',')).join('\n')],{type:'text/csv;charset=utf-8'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');a.href=url;a.download='WOMATE-'+cohortKey+'-evidence-report.csv';a.click();URL.revokeObjectURL(url);
 };
 const countryRows=countries.filter(([name])=>name.toLowerCase().includes(query.trim().toLowerCase()));
 const current=Math.min(page,Math.max(0,Math.ceil(countryRows.length/25)-1));
 return <section className="co-report co-compactWorkspace" aria-label="Programme reports">
  <div className="co-sectionHead"><div><h2>Programme evidence</h2></div><div className="co-actions"><button className="co-button" type="button" onClick={exportCSV}><Download size={16}/> Export CSV</button><button className="co-button" type="button" onClick={()=>window.print()}>Print / Save PDF</button></div></div>
  <OperationsMetrics items={[[ 'Learners',members.length],['Lessons completed',completedLessons],['Countries',countries.length],['Certificates issued',issuedCertificates]]}/>
  <div className="co-tabs" role="group" aria-label="Report category">{[['summary','Overview'],['countries','Countries'],['modules','Module outcomes']].map(([id,label])=><button type="button" key={id} aria-pressed={view===id} onClick={()=>setView(id)}>{label}</button>)}</div>
  {view==='summary'&&<section className="c27-list"><div className="c27-listHead"><h2>Programme totals</h2></div><div className="co-programmeCharts">{[...new Set(groups.map(g=>g[0]))].map(category=>{const entries=groups.filter(g=>g[0]===category);const max=Math.max(1,...entries.filter(g=>typeof g[2]==='number').map(g=>g[2]));return <section key={category} className="co-programmeChart"><h3>{category}</h3>{entries.map(([,metric,value])=><div key={metric} className="co-chartRow"><div><span>{metric}</span><strong>{value}</strong></div><div className="co-chartTrack" aria-hidden="true"><i style={{width:(typeof value==='number'?100*value/max:parseFloat(value))+'%'}}/></div></div>)}</section>})}</div></section>}
  {view==='countries'&&<section className="c27-list"><div className="c27-listHead"><h2>Learners by country</h2><span className="c27-total">{countryRows.length} matching</span></div><div className="c27-filterBar"><OperationsSearch label="Search country" placeholder="Search countries" value={query} onChange={v=>{setQuery(v);setPage(0)}}/></div><div className="c27-listTableWrap"><table className="c27-listTable"><thead><tr><th>Country</th><th>Learners</th></tr></thead><tbody>{countryRows.slice(current*25,current*25+25).map(([name,n])=><tr key={name}><td>{name}</td><td><strong>{n}</strong></td></tr>)}{!countryRows.length&&<tr className="c27-emptyRow"><td colSpan={2}><div className="c27-empty"><strong>{countries.length?'No matching countries':'No learners yet'}</strong></div></td></tr>}</tbody></table></div><OperationsPages page={current} setPage={setPage} total={countryRows.length}/></section>}
  {view==='modules'&&<section className="c27-list"><div className="c27-listHead"><h2>Module outcomes</h2></div><div className="c27-listTableWrap"><table className="c27-listTable"><thead><tr><th>Module</th><th>Attempts</th><th>Approved</th><th>Pending review</th><th>Revision</th></tr></thead><tbody>{moduleRows.map(r=><tr key={r.module}><td>Module {r.module}</td><td>{r.attempts}</td><td>{r.approved}</td><td>{r.pending}</td><td>{r.revision}</td></tr>)}</tbody></table></div></section>}
 </section>;
}
