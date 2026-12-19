import React,{useEffect,useState} from 'react';
import {LayoutDashboard,UsersRound,ClipboardCheck,CalendarDays,MessageSquare,BarChart3,BookOpen,Menu,X,LogOut,RefreshCw,ChevronRight,ShieldAlert,CheckCircle2,Clock,Search} from 'lucide-react';
import {getCohortStaffDashboard,getCohortStaffRecords} from './canopyTeamAccessApi';
import {get2027ModuleSchedule,setCohortAttendance,reviewCohortAssignment,reviewAsiaAssignment,send2027SupportAction} from './canopyLearningApi';
import Canopy2027ScheduleAdmin,{Canopy2027ScheduleLearner} from './Canopy2027Schedule';
import {getCanopy2027Curriculum} from './canopyCurricula2027';
import CanopyStaffHandbooks from './CanopyStaffHandbooks';
import AsiaAssignmentReview from './AsiaAssignmentReview';
import './canopyStaffWorkspace.css';
import './Canopy2027Learning.css';
import './canopyCohortStaffWorkspace.css';

const ASIA='she-leads-asia-c1-2027';
const AFRICA='she-leads-climate-c3-2027';
const MODULES=['01','02','03','04','05'];
const labels={[ASIA]:'Asia Cohort 1 · 2027',[AFRICA]:'Africa Cohort 3 · 2027'};
const roles={programme_lead:'Programme & Monitoring Manager',programme_operations:'Deputy Programme Manager',programme_coordinator:'Learning Experience Coordinator',speaker_manager:'Speaker Manager',mentor_lead:'Learning Experience Fellow'};
const shortTitle=(cohort,module)=>getCanopy2027Curriculum(cohort)?.modules?.find(m=>m.id===module)?.title||'Module '+module;
const toDate=v=>v&&Number.isFinite(Date.parse(v))?new Date(v).toLocaleString('en-GB',{dateStyle:'medium',timeStyle:'short',timeZone:'UTC'})+' UTC':'To be confirmed';
const lower=x=>String(x??'').toLowerCase();
const person=(row,query)=>lower([row.name,row.country,row.response].join(' ')).includes(lower(query));
const sum=(rows,predicate=()=>true)=>rows.filter(predicate).reduce((n,r)=>n+(Number(r.total)||0),0);
const isWide=role=>['programme_lead','programme_operations'].includes(role);
function Badge({children,tone=''}){return <span className={'cstaffStatus '+tone}>{children}</span>}
function Empty({children}){return <div className="cstaffEmpty">{children}</div>}
function Panel({title,description,actions,children,compact=false}){return <section className={'cstaffPanel cstaff27Panel'+(compact?' compact':'')}><header><div><h2>{title}</h2>{description&&<p>{description}</p>}</div>{actions}</header>{children}</section>}
function SearchBox({value,onChange,placeholder='Find a learner'}){return <label className="cstaff27Search"><Search size={16}/><input aria-label={placeholder} value={value} type="search" onChange={e=>onChange(e.target.value)} placeholder={placeholder}/></label>}
function Table({headers,rows,empty='No matching records.'}){return rows.length?<div className="cstaff27TableWrap" role="region" aria-label="Staff records" tabIndex={0}><table className="cstaff27Table"><thead><tr>{headers.map(h=><th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{rows.map((r,i)=><tr key={r.key||i}>{r.cells.map((c,j)=><td key={j}>{c}</td>)}</tr>)}</tbody></table></div>:<Empty>{empty}</Empty>}
function Metrics({items}){return <section className="cstaff27Metrics" aria-label="Operational metrics">{items.map(([label,value,Icon])=><article key={label}><div><Icon size={17}/><span>{label}</span></div><strong>{value??'—'}</strong></article>)}</section>}
function ModulePicker({modules,value,onChange}){return modules.length>0?<label className="cstaff27Select"><span>Module</span><select value={value} onChange={e=>onChange(e.target.value)}>{modules.map(m=><option key={m} value={m}>Module {m}</option>)}</select></label>:null}

// Explicitly simulated learner data for the administrator-only preview. Never passed
// to a live mutation or mixed with the production dashboard response.
const demoNames=['Sample learner A','Sample learner B','Sample learner C','Sample learner D','Sample learner E'];
const demoCountries=['Bangladesh','Philippines','Indonesia','Nepal','India'];
function sampleRecords(module,role){
 return {module,can_attend:role!=='speaker_manager',can_review:role!=='speaker_manager'&&role!=='mentor_lead',can_message:isWide(role),members:demoNames.map((name,i)=>({user_id:'preview-'+i,name,country:demoCountries[i],attended:i<3?true:i===3?false:null})),submissions:[0,2].map((i,j)=>({id:'preview-'+module+'-'+i,name:demoNames[i],attempt:j+1,response:'Preview example: The learner identifies a local climate challenge, considers the people affected and proposes a practical community response. This is sample content for reviewing the interface.',retained_marks:{}}))};
}
function sampleDashboard(cohort,role,module,schedule){
 const modules=isWide(role)?MODULES:role==='speaker_manager'?[]:[module];
 return {cohort_key:cohort,modules,can_publish:isWide(role)||role==='speaker_manager',active_learners:isWide(role)?demoNames.length:null,schedule,submission_counts:modules.flatMap(m=>[{module_id:m,status:'submitted',total:2},{module_id:m,status:'approved',total:2},{module_id:m,status:'needs_revision',total:1}]),learners:modules.flatMap(m=>demoNames.map((name,i)=>({name,country:demoCountries[i],module_id:m,completed_lessons:[4,3,2,4,1][i]})))};
}
const navItems=[
 ['overview','Overview',LayoutDashboard],['learners','Learners & progress',UsersRound],['reviews','Assignment reviews',ClipboardCheck],['attendance','Attendance',CheckCircle2],['communications','Communications',MessageSquare],['schedule','Speakers & sessions',CalendarDays],['reports','Delivery reports',BarChart3],['handbooks','Coordinator handbook',BookOpen]
];
const descriptions={overview:'Track the authorised programme activity and the next actions for your role.',learners:'View attendance and lesson progress for learners in your assigned scope.',reviews:'Review submitted assignments and retain the official assessment requirements.',attendance:'Record verified live session attendance for your assigned module.',communications:'Send individual in-app support communications to active participants.',schedule:'Check the confirmed programme calendar, speakers and session details.',reports:'Review submission and learner progress records in your assigned scope.',handbooks:'Access the currently approved coordinator handbook.'};

export default function CohortStaffWorkspace({viewer,onSignOut,onLegacy=null,previewRole=null,previewModule='01',onPreviewRoleChange,onPreviewModuleChange}){
 const preview=Boolean(previewRole&&viewer?.profile?.role==='admin');
 const assignments=preview?[{cohort_key:ASIA,staff_role:previewRole,status:'active',module_id:'module-'+previewModule}]:(viewer?.cohortStaff||[]).filter(a=>a.status==='active');
 const [cohort,setCohort]=useState(assignments[0]?.cohort_key||''),[dashboard,setDashboard]=useState(null),[record,setRecord]=useState(null),[error,setError]=useState(''),[recordError,setRecordError]=useState(''),[notice,setNotice]=useState(''),[reload,setReload]=useState(0),[view,setView]=useState('overview'),[module,setModule]=useState(previewModule),[open,setOpen]=useState(false),[busy,setBusy]=useState(false);
 const selectedRoles=assignments.filter(a=>a.cohort_key===cohort);
 const role=selectedRoles.find(a=>a.staff_role==='programme_lead')?.staff_role||selectedRoles.find(a=>a.staff_role==='programme_operations')?.staff_role||selectedRoles.find(a=>a.staff_role==='programme_coordinator')?.staff_role||selectedRoles[0]?.staff_role;
 const wide=selectedRoles.some(a=>isWide(a.staff_role));
 const canReview=wide||selectedRoles.some(a=>a.staff_role==='programme_coordinator');
 const canAttend=canReview||selectedRoles.some(a=>a.staff_role==='mentor_lead');
 const canMessage=wide;
 const canHandbook=cohort===ASIA&&selectedRoles.some(a=>a.staff_role==='programme_coordinator');
 const pages=navItems.filter(([key])=>key==='overview'||key==='schedule'||(key==='learners'||key==='reports')&&canAttend||key==='reviews'&&canReview||key==='attendance'&&canAttend||key==='communications'&&canMessage||key==='handbooks'&&canHandbook);
 const page=pages.some(([k])=>k===view)?view:'overview';
 useEffect(()=>{let active=true;setDashboard(null);setError('');if(!cohort)return;
  if(preview){
   get2027ModuleSchedule(cohort,viewer.session).then(schedule=>{if(active)setDashboard(sampleDashboard(cohort,previewRole,previewModule,schedule||{}))}).catch(e=>{if(active){setDashboard(sampleDashboard(cohort,previewRole,previewModule,{}));setError('The preview schedule is unavailable. Sample learner records are still read-only.')}});return()=>{active=false};
  }
  Promise.all([getCohortStaffDashboard(viewer.session,cohort),get2027ModuleSchedule(cohort,viewer.session)]).then(([d,schedule])=>{if(active)setDashboard({...d,schedule})}).catch(e=>{if(active)setError(e.message||'Unable to load your authorised workspace.')});return()=>{active=false};
 },[cohort,reload,preview,previewRole,previewModule,viewer?.session?.access_token]);
 const valid=dashboard?.cohort_key===cohort?dashboard:null;
 const modules=valid?.modules||[];
 const activeModule=modules.includes(module)?module:modules[0]||'';
 useEffect(()=>{let active=true;setRecord(null);setRecordError('');if(!activeModule||!canAttend)return;
  if(preview){setRecord({...sampleRecords(activeModule,previewRole),cohort_key:cohort});return()=>{active=false}}
  getCohortStaffRecords(viewer.session,cohort,activeModule).then(d=>{if(active)setRecord({...d,module:activeModule,cohort_key:cohort})}).catch(e=>{if(active)setRecordError(e.message||'Unable to load module records.')});return()=>{active=false};
 },[cohort,activeModule,reload,preview,previewRole,canAttend,viewer?.session?.access_token]);
 const current=record?.module===activeModule&&record?.cohort_key===cohort?record:null;
 const changePage=k=>{setView(k);setOpen(false);setNotice('');window.scrollTo({top:0,behavior:'auto'})};
 const changeCohort=k=>{setCohort(k);setView('overview');setModule('01');setNotice('');setOpen(false)};
 const act=async(fn,message)=>{if(preview||busy)return false;setBusy(true);setNotice('');setRecordError('');try{await fn();setNotice(message);setReload(n=>n+1);return true}catch(e){setRecordError(e.message||'Action could not be completed.');return false}finally{setBusy(false)}};
 useEffect(()=>{if(!open)return;const esc=e=>{if(e.key==='Escape')setOpen(false)};window.addEventListener('keydown',esc);return()=>window.removeEventListener('keydown',esc)},[open]);
 const roleLabel=selectedRoles.map(a=>roles[a.staff_role]||a.staff_role).join(' · ');
 const title=pages.find(([k])=>k===page)?.[1]||'Workspace';
 const counts=valid?.submission_counts||[];
 const pending=sum(counts,r=>r.status==='submitted');
 const approved=sum(counts,r=>r.status==='approved');
 const revision=sum(counts,r=>r.status==='needs_revision');
 const roster=current?.members||[];
 const recordsReady=Boolean(current);
 const next=Object.entries(valid?.schedule?.live_sessions||{}).filter(([m,s])=>(modules.length?modules.includes(m):true)&&s.starts_at&&Date.parse(s.starts_at)>=Date.now()).sort((a,b)=>Date.parse(a[1].starts_at)-Date.parse(b[1].starts_at))[0];
 const name=preview?'Staff role preview':viewer?.profile?.full_name||viewer?.user?.email?.split('@')[0]||'WOMATE staff';
 if(!role||!cohort)return <main className="cstaffError"><ShieldAlert/><h1>Team access unavailable</h1><p>No active cohort staff assignment.</p><button onClick={onSignOut}>Sign out</button></main>;
 return <div className="cstaffApp cstaff2027">
  {open&&<button className="cstaff27Overlay" aria-label="Close staff navigation" onClick={()=>setOpen(false)}/>}
  <aside className={'cstaffSidebar '+(open?'open':'')} aria-label="Staff workspace navigation">
   <div className="cstaffBrand"><img src="/assets/canopy/canopy-logo-primary.png" alt="Canopy"/><button aria-label="Close navigation" onClick={()=>setOpen(false)}><X/></button></div>
   <div className="cstaffRole"><small>WOMATE TEAM</small><b>{roleLabel}</b><span>{wide?'Programme-wide':role==='speaker_manager'?'Speaker and session coordination':modules.length?modules.map(m=>'Module '+m).join(' · '):'Assigned module'}</span></div>
   <nav>{pages.map(([key,label,Icon])=><button key={key} className={page===key?'active':''} aria-current={page===key?'page':undefined} onClick={()=>changePage(key)}><Icon/><span>{label}</span>{key==='reviews'&&pending>0&&<b className="cstaff27NavCount">{pending}</b>}</button>)}</nav>
   <div className="cstaffSideFoot"><small>She Leads Climate Mentorship</small><b>{labels[cohort]}</b>{!preview&&onLegacy&&<button className="cstaff27Legacy" onClick={onLegacy}>2026 staff workspace <ChevronRight size={14}/></button>}</div>
  </aside>
  <div className="cstaffMain">
   <header className="cstaffTop"><button className="cstaffMenu" aria-label="Open staff navigation" aria-expanded={open} onClick={()=>setOpen(true)}><Menu/></button><div className="cstaff27Identity"><small>{labels[cohort]}</small><b>{name}</b></div><div className="cstaff27TopActions"><button className="cstaffSignout" aria-label="Refresh workspace" onClick={()=>setReload(n=>n+1)} disabled={busy}><RefreshCw size={16}/><span>Refresh</span></button><button className="cstaffSignout" onClick={onSignOut}><LogOut size={16}/><span>{preview?'Exit preview':'Sign out'}</span></button></div></header>
   <main className="cstaffContent">
    {preview&&<div className="cstaff27Preview"><div><strong>Administrator preview</strong><small>Simulated learner records. Same staff interface; actions cannot change live records.</small></div><label>Role<select value={previewRole} onChange={e=>onPreviewRoleChange?.(e.target.value)}>{['programme_coordinator','programme_lead','programme_operations'].map(r=><option key={r} value={r}>{roles[r]}</option>)}</select></label>{previewRole==='programme_coordinator'&&<label>Assigned module<select value={previewModule} onChange={e=>onPreviewModuleChange?.(e.target.value)}>{MODULES.map(m=><option key={m} value={m}>Module {m}</option>)}</select></label>}</div>}
    <div className="cstaff27PageHeading"><div className="cstaffPageHead"><span>{roleLabel}</span><h1>{title}</h1><p>{descriptions[page]}</p></div>{!preview&&new Set(assignments.map(a=>a.cohort_key)).size>1&&<label className="cstaff27Select"><span>Assigned cohort</span><select value={cohort} onChange={e=>changeCohort(e.target.value)}>{[...new Set(assignments.map(a=>a.cohort_key))].map(k=><option key={k} value={k}>{labels[k]||k}</option>)}</select></label>}</div>
    {error&&<div className="cstaff27Alert" role="alert">{error} {!valid&&<button className="cstaffAction subtle" onClick={()=>setReload(n=>n+1)}>Retry</button>}</div>}
    {notice&&<p className="cstaffMsg" role="status">{notice}</p>}
    {recordError&&page!=='schedule'&&page!=='handbooks'&&<div className="cstaff27Alert" role="alert">{recordError} <button className="cstaffAction subtle" onClick={()=>setReload(n=>n+1)}>Retry</button></div>}
    {!valid?<div className="cstaffLoading" role="status"><BookOpen/><span>{error?'Workspace not available':'Opening authorised workspace…'}</span></div>:<>
    {page==='overview'&&<>
     {canAttend&&<Metrics items={[[wide?'Active learners':'Learners in module',wide?valid.active_learners:recordsReady?roster.length:null,UsersRound],['Awaiting review',pending,ClipboardCheck],['Approved records',approved,CheckCircle2],['Revision requested',revision,Clock]]}/>}
     <div className="cstaff27OverviewGrid"><Panel title="Next live session" description="Confirmed programme schedule" compact><div className="cstaff27Next"><CalendarDays/><div><span>{next?'MODULE '+next[0]:'No upcoming session'}</span><h3>{next?shortTitle(cohort,next[0]):'Session schedule'}</h3><p>{next?toDate(next[1].starts_at):'Check the programme calendar for confirmed details.'}</p><small>{next?.[1]?.speaker_name||'Speaker to be confirmed'}</small></div></div><button className="cstaffAction subtle" onClick={()=>changePage('schedule')}>View speakers & sessions <ChevronRight size={15}/></button></Panel>
     {canAttend&&<Panel title="Action queue" description="Review items in your authorised scope" compact><div className="cstaff27Queue">{canReview&&<button onClick={()=>changePage('reviews')}><ClipboardCheck/><span>Assignments awaiting review</span><strong>{pending}</strong><ChevronRight/></button>}<button onClick={()=>changePage('attendance')}><CheckCircle2/><span>Attendance unrecorded · Module {activeModule}</span><strong>{recordsReady?roster.filter(r=>r.attended==null).length:'—'}</strong><ChevronRight/></button><button onClick={()=>changePage('learners')}><UsersRound/><span>Learner progress</span><strong>{recordsReady?roster.length:'—'}</strong><ChevronRight/></button></div></Panel>}</div>
     {canAttend&&<Panel title="Module delivery overview" description="Submission records, including attempts, by authorised module."><ModuleReport counts={counts} modules={modules} cohort={cohort} onModule={m=>{setModule(m);changePage(canReview?'reviews':'attendance')}}/></Panel>}
    </>}
    {page==='learners'&&<LearnersPage key={cohort+activeModule} cohort={cohort} dashboard={valid} current={current} modules={modules} module={activeModule} onModule={setModule}/>}
    {page==='reviews'&&<ReviewsPage key={cohort+activeModule} viewer={viewer} cohort={cohort} current={current} counts={counts} modules={modules} module={activeModule} onModule={setModule} preview={preview} busy={busy} act={act}/>}
    {page==='attendance'&&<AttendancePage key={cohort+activeModule} current={current} modules={modules} module={activeModule} onModule={setModule} preview={preview} busy={busy} onMark={(id,present)=>act(()=>setCohortAttendance(cohort,id,activeModule,present,viewer.session),'Attendance recorded.')}/>}
    {page==='communications'&&<CommunicationsPage key={cohort+activeModule} current={current} preview={preview} busy={busy} onSend={(id,kind,subject,message)=>act(()=>send2027SupportAction(cohort,id,kind,subject,message,viewer.session),'Participant communication saved.')}/>}
    {page==='schedule'&&(valid.can_publish?<Canopy2027ScheduleAdmin key={cohort} viewer={viewer} cohortKey={cohort} staffMode tester={preview} previewSchedule={valid.schedule}/>:<Canopy2027ScheduleLearner cohortKey={cohort} schedule={valid.schedule} moduleIds={modules} tester={preview}/>)}
    {page==='reports'&&<><Metrics items={ [['Submission records',sum(counts),ClipboardCheck],['Approved records',approved,CheckCircle2],['Awaiting review',pending,Clock],['Revision requested',revision,RefreshCw]]}/><Panel title="Module delivery report" description="Counts are submission records, not unique learners."><ModuleReport counts={counts} modules={modules} cohort={cohort}/></Panel><Panel title="Lesson progress" description="Completed lessons reported by the cohort dashboard."><Table headers={['Module','Learners with progress','Lessons completed','Completed all 4']} rows={modules.map(m=>{const rows=(valid.learners||[]).filter(r=>r.module_id===m);return {key:m,cells:['Module '+m,rows.length,rows.reduce((n,r)=>n+Number(r.completed_lessons||0),0),rows.filter(r=>Number(r.completed_lessons)>=4).length]}})}/></Panel></>}
    {page==='handbooks'&&<CanopyStaffHandbooks key={cohort} viewer={viewer} embedded previewRole={preview?previewRole:null} previewModule={preview?previewModule:null}/>}
    </>}
   </main>
  </div>
 </div>
}
function ModuleReport({counts,modules,cohort,onModule}){
 return <Table headers={['Module','Awaiting review','Approved','Revision','Rejected',...(onModule?['Action']:[])]} rows={modules.map(m=>{const rows=counts.filter(r=>r.module_id===m),count=s=>sum(rows,r=>r.status===s);return {key:m,cells:[<div className="cstaff27ModuleTitle"><small>MODULE {m}</small><strong>{shortTitle(cohort,m)}</strong></div>,count('submitted'),count('approved'),count('needs_revision'),count('rejected'),...(onModule?[<button className="cstaffAction subtle" onClick={()=>onModule(m)}>Open <ChevronRight size={14}/></button>]:[])]}})} empty="No learning modules assigned."/>
}
function LearnersPage({dashboard,current,modules,module,onModule}){
 const [query,setQuery]=useState('');
 const roster=(current?.members||[]).filter(r=>person(r,query));
 const progress=(dashboard.learners||[]).filter(r=>r.module_id===module&&person(r,query));
 return <><Panel title="Module learners" actions={<ModulePicker modules={modules} value={module} onChange={onModule}/>}><div className="cstaff27Tools"><SearchBox value={query} onChange={setQuery}/><span>{roster.length} visible</span></div>{!current?<p role="status">Loading authorised module roster…</p>:<Table headers={['Learner','Country','Live attendance']} rows={roster.map(r=>({key:r.user_id,cells:[<strong>{r.name}</strong>,r.country||'—',<Badge tone={r.attended===true?'completed':r.attended===false?'revision-required':''}>{r.attended===true?'Present':r.attended===false?'Absent':'Unrecorded'}</Badge>]}))} empty="No matching active learners."/>}</Panel><Panel title="Lesson progress" description="Learners appear here after recording their first completed lesson."><Table headers={['Learner','Country','Progress']} rows={progress.map((r,i)=>({key:i,cells:[r.name,r.country||'—',<div className="cstaff27Progress"><progress max={4} value={Math.min(4,Number(r.completed_lessons)||0)}/><span>{r.completed_lessons}/4</span></div>]}))} empty="No lesson progress recorded for this module."/></Panel></>
}
function AttendancePage({current,modules,module,onModule,preview,busy,onMark}){
 const [query,setQuery]=useState(''),[filter,setFilter]=useState('all');
 const list=current?.members||[];
 const rows=list.filter(r=>person(r,query)&&(filter==='all'||filter==='present'&&r.attended===true||filter==='absent'&&r.attended===false||filter==='unrecorded'&&r.attended==null));
 return <><Metrics items={ [['Active learners',current?list.length:null,UsersRound],['Present',current?list.filter(r=>r.attended===true).length:null,CheckCircle2],['Absent',current?list.filter(r=>r.attended===false).length:null,X],['Unrecorded',current?list.filter(r=>r.attended==null).length:null,Clock]]}/><Panel title="Verified attendance" description="Mark attendance only after checking the official live session register." actions={<ModulePicker modules={modules} value={module} onChange={onModule}/>}><div className="cstaff27Tools"><SearchBox value={query} onChange={setQuery}/><label className="cstaff27Select"><span>Status</span><select value={filter} onChange={e=>setFilter(e.target.value)}>{['all','present','absent','unrecorded'].map(s=><option key={s} value={s}>{s==='all'?'All statuses':s}</option>)}</select></label></div>{!current?<p role="status">Loading attendance register…</p>:!current.can_attend?<Empty>Attendance is not authorised for this module.</Empty>:<Table headers={['Learner','Country','Status','Record attendance']} rows={rows.map(r=>({key:r.user_id,cells:[<strong>{r.name}</strong>,r.country||'—',<Badge tone={r.attended===true?'completed':r.attended===false?'revision-required':''}>{r.attended===true?'Present':r.attended===false?'Absent':'Unrecorded'}</Badge>,<div className="cstaff27RowActions"><button className="cstaffAction" disabled={preview||busy||r.attended===true} onClick={()=>onMark(r.user_id,true)}>Present</button><button className="cstaffAction subtle" disabled={preview||busy||r.attended===false} onClick={()=>{if(window.confirm('Record this learner as absent?'))onMark(r.user_id,false)}}>Absent</button></div>]}))}/>}</Panel></>
}
function ReviewsPage({viewer,cohort,current,counts,modules,module,onModule,preview,busy,act}){
 const [query,setQuery]=useState(''),[attempt,setAttempt]=useState('all'),[opened,setOpened]=useState('');
 const rows=(current?.submissions||[]).filter(r=>person(r,query)&&(attempt==='all'||String(r.attempt)===attempt));
 const allCount=s=>sum(counts,r=>r.module_id===module&&r.status===s);
 return <><Metrics items={ [['Awaiting review',allCount('submitted'),ClipboardCheck],['Approved',allCount('approved'),CheckCircle2],['Revision requested',allCount('needs_revision'),RefreshCw],['Rejected',allCount('rejected'),X]]}/><section className="cstaffPanel cstaffReviewPanel"><header className="cstaffReviewHead"><div><h2>Assignment review queue</h2><p>Open a submission to assess the work. Approved and revision-requested records are summarised above; this queue shows submitted attempts only.</p></div><ModulePicker modules={modules} value={module} onChange={onModule}/></header><div className="cstaffReviewTools"><div className="cstaffAttemptFilters">{['all','1','2','3'].map(a=><button key={a} className={attempt===a?'active':''} aria-pressed={attempt===a} onClick={()=>setAttempt(a)}>{a==='all'?'All attempts':'Attempt '+a}</button>)}</div><SearchBox placeholder="Search submissions" value={query} onChange={setQuery}/></div>{!current?<div className="cstaff27Inset"><p role="status">Loading reviews…</p></div>:!current.can_review?<div className="cstaff27Inset"><Empty>Assessment is not authorised for this module.</Empty></div>:!rows.length?<div className="cstaff27Inset"><Empty>No matching assignments awaiting review.</Empty></div>:<div className="cstaffReviewRows">{rows.map(r=><article key={r.id} className={opened===r.id?'is-open':''}><div className="cstaffReviewIdentity"><small>MODULE {module}</small><h3>{r.name}</h3><span>Attempt {r.attempt}</span></div><div className="cstaffReviewScore"><strong>—</strong><span>Not assessed</span></div><div className="cstaffReviewEvidence"><p>{r.response||'No paragraph response available.'}</p></div><div className="cstaffReviewState"><Badge tone="needs-manual-review">Awaiting review</Badge><button className="cstaffAction" aria-expanded={opened===r.id} onClick={()=>setOpened(opened===r.id?'':r.id)}>{opened===r.id?'Close assessment':'Open assessment'}</button></div>{opened===r.id&&<div className="cstaffReviewEditor">{cohort===ASIA?<AsiaAssignmentReview key={r.id} record={r} busy={preview||busy} onReview={(id,decision,marks,feedback)=>act(()=>reviewAsiaAssignment(id,decision,marks,feedback,viewer.session),'Assessment saved.')}/>:<AfricaReview record={r} disabled={preview||busy} onReview={(decision,score,note)=>act(()=>reviewCohortAssignment(r.id,decision,score,note,viewer.session),'Assessment saved.')}/>}</div>}</article>)}</div>}</section></>
}
function AfricaReview({record,disabled,onReview}){
 const [score,setScore]=useState(''),[note,setNote]=useState('');
 const valid=score!==''&&Number.isInteger(Number(score))&&Number(score)>=0&&Number(score)<=100&&note.trim().length>=20;
 return <div><p className="cstaffLongText">{record.response}</p><div className="cstaffEvidence">{[record.evidence_url,record.speaker_url].map((url,i)=>typeof url==='string'&&url.startsWith('https://')?<a key={i} href={url} target="_blank" rel="noopener noreferrer">{i===0?'Practical evidence':'Speaker challenge'}</a>:null)}</div><div className="cstaffFunctionalForm"><label>Score / 100<input type="number" min="0" max="100" value={score} onChange={e=>setScore(e.target.value)} disabled={disabled}/></label><label>Feedback<textarea value={note} onChange={e=>setNote(e.target.value)} disabled={disabled}/></label><div className="wide cstaff27RowActions">{[['approved','Approve'],['needs_revision','Request revision'],['rejected','Reject']].map(([d,l])=><button key={d} className="cstaffAction" disabled={disabled||!valid} onClick={()=>{if(window.confirm(l+' this assignment?'))onReview(d,Number(score),note)}}>{l}</button>)}</div></div></div>
}
function CommunicationsPage({current,preview,busy,onSend}){
 const [recipient,setRecipient]=useState(''),[kind,setKind]=useState('reminder'),[subject,setSubject]=useState(''),[message,setMessage]=useState('');
 return <Panel title="Participant communications" description="Send individual reminders, feedback or warnings in Canopy. This does not send bulk email.">{!current?<p role="status">Loading authorised recipients…</p>:!current.can_message?<Empty>Communications are not authorised for this role.</Empty>:<form className="cstaffFunctionalForm cstaff27Communication" onSubmit={async e=>{e.preventDefault();if(await onSend(recipient,kind,subject,message)){setSubject('');setMessage('')}}}><label>Recipient<select required value={recipient} onChange={e=>setRecipient(e.target.value)}><option value="">Choose active participant</option>{current.members.map(m=><option key={m.user_id} value={m.user_id}>{m.name}</option>)}</select></label><label>Type<select value={kind} onChange={e=>setKind(e.target.value)}><option value="reminder">Reminder</option><option value="feedback">Feedback</option><option value="warning">Warning</option></select></label><label className="wide">Subject<input required minLength={8} maxLength={130} value={subject} onChange={e=>setSubject(e.target.value)}/></label><label className="wide">Message<textarea rows={6} required minLength={15} maxLength={4000} value={message} onChange={e=>setMessage(e.target.value)}/></label><div className="wide"><button className="cstaffAction" disabled={preview||busy||!recipient}>Send communication</button></div></form>}</Panel>
}
