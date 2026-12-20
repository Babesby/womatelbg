import Canopy2027AdminWorkspace from './Canopy2027AdminWorkspace';
import {ModuleCommunications} from './Canopy2027Support';
import {Spotlight2027Admin} from './Spotlight2027';
import {CanopyMissionAdmin} from './CanopyMissionHub';
import {StaffAssessmentChart,StaffModuleChart,StaffLessonChart} from './CanopyStaffCharts';
import {CountryCheckFilter,countryMatches} from './CanopyStaffFilters';
import {OperationsPages} from './CanopyOperationsUI';
import {Flag} from 'lucide-react';
import React,{useEffect,useState} from 'react';
import {LayoutDashboard,UsersRound,ClipboardCheck,CalendarDays,MessageSquare,BarChart3,BookOpen,Menu,X,LogOut,RefreshCw,ChevronRight,ShieldAlert,CheckCircle2,Clock,Search,Sparkles} from 'lucide-react';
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
const roles={programme_lead:'PM',programme_operations:'DPM',programme_coordinator:'Learning Experience Coordinator',speaker_manager:'Speaker Manager',mentor_lead:'Learning Experience Fellow'};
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
function ModulePicker({modules,value,onChange}){return <div className="cstaffModuleTabs" aria-label="Module">{modules.map(m=><button type="button" className="co-button" key={m} aria-pressed={value===m} onClick={()=>onChange(m)}>M{m}</button>)}</div>}

// Explicitly simulated learner data for the administrator-only preview. Never passed
// to a live mutation or mixed with the production dashboard response.
const demoNames=['Sample learner A','Sample learner B','Sample learner C','Sample learner D','Sample learner E'];
const demoCountries=['Bangladesh','Philippines','Indonesia','Nepal','India'];
function sampleRecords(module,role){
 return {module,can_attend:isWide(role)||role==='mentor_lead',can_review:isWide(role),can_message:isWide(role)||role==='programme_coordinator',members:demoNames.map((name,i)=>({user_id:'preview-'+i,name,country:demoCountries[i],attended:i<3?true:i===3?false:null})),submissions:[0,2].map((i,j)=>({id:'preview-'+module+'-'+i,name:demoNames[i],attempt:j+1,response:'Preview example: The learner identifies a local climate challenge, considers the people affected and proposes a practical community response. This is sample content for reviewing the interface.',retained_marks:{}}))};
}
function sampleDashboard(cohort,role,module,schedule){
 const modules=isWide(role)?MODULES:role==='speaker_manager'?[]:[module];
 return {cohort_key:cohort,modules,can_publish:isWide(role)||role==='speaker_manager',active_learners:isWide(role)?demoNames.length:null,schedule,submission_counts:modules.flatMap(m=>[{module_id:m,status:'submitted',total:2},{module_id:m,status:'approved',total:2},{module_id:m,status:'needs_revision',total:1}]),learners:modules.flatMap(m=>demoNames.map((name,i)=>({name,country:demoCountries[i],module_id:m,completed_lessons:[4,3,2,4,1][i]})))};
}
const navItems=[
 ['overview','Overview',LayoutDashboard],['learners','Learner progress',UsersRound],['reviews','Reviews',ClipboardCheck],['attendance','Attendance',CheckCircle2],['communications','Communications',MessageSquare],['spotlight','Canopy Spotlight',Sparkles],['schedule','Schedule',CalendarDays],['missions','Mission operations',Flag],['reports','Delivery reports',BarChart3],['handbooks','Coordinator handbook',BookOpen]
];


export default function CohortStaffWorkspace({viewer,onSignOut,onLegacy=null,previewRole=null,previewModule='01',onPreviewRoleChange,onPreviewModuleChange,initialPage='overview'}){
 const preview=Boolean(previewRole&&viewer?.profile?.role==='admin');
 const assignments=preview?[{cohort_key:ASIA,staff_role:previewRole,status:'active',module_id:'module-'+previewModule}]:(viewer?.cohortStaff||[]).filter(a=>a.status==='active');
 const selectionKey='canopy:staff-selection:'+(viewer?.user?.id||'');
 const [initialSelection]=useState(()=>{if(preview)return null;try{const selected=JSON.parse(sessionStorage.getItem(selectionKey)||'null');return assignments.find(a=>a.cohort_key===selected?.cohort_key&&a.staff_role===selected?.staff_role&&a.module_id===selected?.module_id)||null}catch{return null}});
 const [selectedRole,setSelectedRole]=useState(initialSelection?.staff_role||''),[cohort,setCohort]=useState(initialSelection?.cohort_key||assignments[0]?.cohort_key||''),[dashboard,setDashboard]=useState(null),[record,setRecord]=useState(null),[error,setError]=useState(''),[recordError,setRecordError]=useState(''),[notice,setNotice]=useState(''),[reload,setReload]=useState(0),[view,setView]=useState(initialPage),[module,setModule]=useState(previewModule),[open,setOpen]=useState(false),[busy,setBusy]=useState(false);
 const selectedRoles=assignments.filter(a=>a.cohort_key===cohort);
 const role=selectedRoles.find(a=>a.staff_role===selectedRole)?.staff_role||selectedRoles.find(a=>a.staff_role==='programme_lead')?.staff_role||selectedRoles.find(a=>a.staff_role==='programme_operations')?.staff_role||selectedRoles.find(a=>a.staff_role==='programme_coordinator')?.staff_role||selectedRoles[0]?.staff_role;
 const activeAssignment=selectedRoles.find(a=>a.staff_role===role);
 const wide=isWide(role);
 const coordinator=role==='programme_coordinator';
 const canReview=wide;
 const canAttend=wide||role==='mentor_lead';
 const canMessage=wide||coordinator;
 const canHandbook=cohort===ASIA&&role==='programme_coordinator';
 const pages=navItems.filter(([key])=>key==='overview'||key==='schedule'||key==='missions'&&wide||(key==='learners'||key==='reports')&&canAttend||key==='reviews'&&canReview||key==='attendance'&&canAttend||key==='communications'&&canMessage||key==='spotlight'&&coordinator||key==='handbooks'&&canHandbook);
 const page=pages.some(([k])=>k===view)?view:'overview';
 const [schedule,setSchedule]=useState(null),[scheduleError,setScheduleError]=useState('');
 const assignedModule=String(activeAssignment?.module_id||'').replace('module-','');
 const modules=wide?MODULES:MODULES.includes(assignedModule)?[assignedModule]:[];
 const activeModule=modules.includes(module)?module:modules[0]||'';
 useEffect(()=>{setView(initialPage)},[initialPage]);
 const needsDashboard=!coordinator&&['overview','learners','reports'].includes(page);
 const needsSchedule=page==='overview'||page==='schedule'&&(!wide||preview);

 useEffect(()=>{let active=true;setError('');if(!cohort||!needsDashboard)return;
  if(preview){setDashboard(sampleDashboard(cohort,previewRole,previewModule,{}));return()=>{active=false}}
  getCohortStaffDashboard(viewer.session,cohort).then(d=>{if(active)setDashboard(d)}).catch(e=>{if(active){setDashboard(null);setError(e.message||'Unable to load your authorised workspace.')}});return()=>{active=false};
 },[cohort,reload,preview,previewRole,previewModule,needsDashboard,viewer?.session?.access_token]);
 useEffect(()=>{let active=true;setScheduleError('');if(!cohort||!needsSchedule)return;
  get2027ModuleSchedule(cohort,viewer.session).then(value=>{if(active)setSchedule({cohortKey:cohort,value:value||{}})}).catch(e=>{if(active){setSchedule(null);setScheduleError(e.message||'Schedule unavailable.')}});return()=>{active=false};
 },[cohort,reload,needsSchedule,viewer?.session?.access_token]);
 const valid=dashboard?.cohort_key===cohort?dashboard:null;
 const currentSchedule=schedule?.cohortKey===cohort?schedule.value:null;
 useEffect(()=>{let active=true;setRecord(null);setRecordError('');if(!activeModule||!canAttend||!['overview','learners','attendance'].includes(page)||wide&&page==='attendance')return;
  if(preview){setRecord({...sampleRecords(activeModule,previewRole),cohort_key:cohort});return()=>{active=false}}
  getCohortStaffRecords(viewer.session,cohort,activeModule).then(d=>{if(active)setRecord({...d,module:activeModule,cohort_key:cohort})}).catch(e=>{if(active)setRecordError(e.message||'Unable to load module records.')});return()=>{active=false};
 },[cohort,activeModule,reload,preview,previewRole,canAttend,wide,page,viewer?.session?.access_token]);
 const current=record?.module===activeModule&&record?.cohort_key===cohort?record:null;
 const changePage=k=>{setView(k);setOpen(false);setNotice('');window.scrollTo({top:0,behavior:'auto'})};
 const changeCohort=k=>{setSelectedRole('');setCohort(k);setView('overview');setModule('01');setNotice('');setOpen(false)};
 const act=async(fn,message)=>{if(preview||busy)return false;setBusy(true);setNotice('');setRecordError('');try{await fn();setNotice(message);setReload(n=>n+1);return true}catch(e){setRecordError(e.message||'Action could not be completed.');return false}finally{setBusy(false)}};
 useEffect(()=>{if(!open)return;const esc=e=>{if(e.key==='Escape')setOpen(false)};window.addEventListener('keydown',esc);return()=>window.removeEventListener('keydown',esc)},[open]);
 const roleLabel=roles[role]||role;
 const title=pages.find(([k])=>k===page)?.[1]||'Workspace';
 const directHandbook=coordinator&&page==='handbooks';
 const counts=(valid?.submission_counts||[]).filter(r=>modules.includes(r.module_id));
 const pending=sum(counts,r=>r.status==='submitted');
 const approved=sum(counts,r=>r.status==='approved');
 const revision=sum(counts,r=>r.status==='needs_revision');
 const roster=current?.members||[];
 const recordsReady=Boolean(current);
 const next=Object.entries(currentSchedule?.live_sessions||{}).filter(([m,s])=>(modules.length?modules.includes(m):true)&&s.starts_at&&Date.parse(s.starts_at)>=Date.now()).sort((a,b)=>Date.parse(a[1].starts_at)-Date.parse(b[1].starts_at))[0];
 const rawName=[viewer?.profile?.full_name,viewer?.user?.user_metadata?.full_name,viewer?.user?.user_metadata?.name].map(v=>String(v||'').trim()).find(v=>v&&!v.includes('@'));const name=preview?'Staff':rawName?rawName.split(/\s+/)[0]:'WOMATE team';
 if(!role||!cohort)return <main className="cstaffError"><ShieldAlert/><h1>Team access unavailable</h1><p>No active cohort staff assignment.</p><button onClick={onSignOut}>Sign out</button></main>;
 return <div className="cstaffApp cstaff2027">
  {open&&<button className="cstaff27Overlay" aria-label="Close staff navigation" onClick={()=>setOpen(false)}/>}
  <aside className={'cstaffSidebar '+(open?'open':'')} aria-label="Staff workspace navigation">
   <div className="cstaffBrand"><img src="/assets/canopy/canopy-logo-primary.png" alt="Canopy"/><button aria-label="Close navigation" onClick={()=>setOpen(false)}><X/></button></div>
   <div className="cstaffRole"><b>{roleLabel}</b>{!wide&&modules.length>0&&<span>{modules.map(m=>'Module '+m).join(' · ')}</span>}</div>
   <nav>{pages.map(([key,label,Icon])=><button key={key} className={page===key?'active':''} aria-current={page===key?'page':undefined} onClick={()=>changePage(key)}><Icon/><span>{label}</span>{key==='reviews'&&pending>0&&<b className="cstaff27NavCount">{pending}</b>}</button>)}</nav>
   <div className="cstaffSideFoot">{!preview&&<a className="cstaff27Legacy cstaffCodeLink" href="/canopy/team-access">Use staff code <ChevronRight size={14}/></a>}{!preview&&onLegacy&&<button className="cstaff27Legacy" onClick={onLegacy}>2026 staff workspace <ChevronRight size={14}/></button>}</div>
  </aside>
  <div className="cstaffMain">
   <header className="cstaffTop"><button className="cstaffMenu" aria-label="Open staff navigation" aria-expanded={open} onClick={()=>setOpen(true)}><Menu/></button><div className="cstaff27Identity"><b>Welcome {name}</b></div><div className="cstaff27TopActions">{!preview&&selectedRoles.length>1&&<select aria-label="Staff role" className="cstaffRoleSwitch" value={role} onChange={e=>{const r=e.target.value;const a=selectedRoles.find(a=>a.staff_role===r);if(!a)return;setSelectedRole(r);setView('overview');setNotice('');try{sessionStorage.setItem(selectionKey,JSON.stringify({cohort_key:a.cohort_key,staff_role:a.staff_role,module_id:a.module_id}))}catch{}}}>{selectedRoles.map(a=><option key={a.staff_role} value={a.staff_role}>{roles[a.staff_role]||a.staff_role}</option>)}</select>}<button className="cstaffSignout" aria-label="Refresh workspace" onClick={()=>setReload(n=>n+1)} disabled={busy}><RefreshCw size={16}/><span>Refresh</span></button><button className="cstaffSignout" aria-label={preview?'Exit preview':'Sign out'} onClick={onSignOut}><LogOut size={16}/><span>{preview?'Exit preview':'Sign out'}</span></button></div></header>
   <main className="cstaffContent">
    {preview&&<div className="cstaff27Preview"><div><strong>Administrator preview</strong><small>Simulated learner records. Same staff interface; actions cannot change live records.</small></div><label>Role<select value={previewRole} onChange={e=>onPreviewRoleChange?.(e.target.value)}>{['programme_coordinator','programme_lead','programme_operations'].map(r=><option key={r} value={r}>{r==='programme_lead'?'Programme Manager':r==='programme_operations'?'Deputy Programme Manager (DPM)':roles[r]}</option>)}</select></label>{previewRole==='programme_coordinator'&&<label>Assigned module<select value={previewModule} onChange={e=>onPreviewModuleChange?.(e.target.value)}>{MODULES.map(m=><option key={m} value={m}>Module {m}</option>)}</select></label>}</div>}
    <div className={directHandbook?"cstaff27PageHeading handbookHeading":"cstaff27PageHeading"}>{!directHandbook&&<div className="cstaffPageHead"><h1>{title}</h1></div>}{!preview&&new Set(assignments.map(a=>a.cohort_key)).size>1&&<label className="cstaff27Select"><span>Assigned cohort</span><select value={cohort} onChange={e=>changeCohort(e.target.value)}>{[...new Set(assignments.map(a=>a.cohort_key))].map(k=><option key={k} value={k}>{labels[k]||k}</option>)}</select></label>}</div>
    {needsDashboard&&error&&<div className="cstaff27Alert" role="alert">{error} {!valid&&<button className="cstaffAction subtle" onClick={()=>setReload(n=>n+1)}>Retry</button>}</div>}
    {notice&&<p className="cstaffMsg" role="status">{notice}</p>}
    {recordError&&['overview','learners','reviews','attendance'].includes(page)&&<div className="cstaff27Alert" role="alert">{recordError} <button className="cstaffAction subtle" onClick={()=>setReload(n=>n+1)}>Retry</button></div>}
    {needsDashboard&&!valid?<div className="cstaffLoading" role="status"><BookOpen/><span>{error?'Workspace not available':'Opening authorised workspace…'}</span></div>:<>
    {page==='overview'&&coordinator&&<CoordinatorOverview cohort={cohort} module={activeModule} schedule={currentSchedule} scheduleError={scheduleError} retry={()=>setReload(n=>n+1)} changePage={changePage} canHandbook={canHandbook}/>}
    {page==='overview'&&!coordinator&&<>
     {canAttend&&<StaffAssessmentChart counts={counts} learners={wide?valid.active_learners:recordsReady?roster.length:null}/>}
     <div className="cstaff27OverviewGrid"><Panel title="Next live session" compact><div className="cstaff27Next"><CalendarDays/><div>{next?<><span>MODULE {next[0]}</span><h3>{shortTitle(cohort,next[0])}</h3><p>{toDate(next[1].starts_at)}</p><small>{next[1]?.speaker_name||'Speaker to be confirmed'}</small></>:<h3>{scheduleError?'Schedule unavailable':currentSchedule?'No upcoming session':'Loading schedule…'}</h3>}</div></div><button className="cstaffAction subtle" onClick={()=>changePage('schedule')}>Open schedule <ChevronRight size={15}/></button></Panel>
     {canAttend&&<Panel title="Action queue" compact><div className="cstaff27Queue">{canReview&&<button onClick={()=>changePage('reviews')}><ClipboardCheck/><span>Assignments awaiting review</span><strong>{pending}</strong><ChevronRight/></button>}<button onClick={()=>changePage('attendance')}><CheckCircle2/><span>Attendance unrecorded · Module {activeModule}</span><strong>{recordsReady?roster.filter(r=>r.attended==null).length:'—'}</strong><ChevronRight/></button><button onClick={()=>changePage('learners')}><UsersRound/><span>Learner progress</span><strong>{recordsReady?roster.length:'—'}</strong><ChevronRight/></button></div></Panel>}</div>
     {canAttend&&<Panel title="Module delivery overview"><StaffModuleChart counts={counts} modules={modules}/></Panel>}
    </>}
    {page==='learners'&&<LearnersPage key={cohort+activeModule} cohort={cohort} dashboard={valid} current={current} modules={modules} module={activeModule} onModule={setModule}/>}
    {page==='reviews'&&wide&&<Canopy2027AdminWorkspace key={cohort+'-reviews'} viewer={viewer} cohort={{cohort_key:cohort}} view="reviews" staffMode tester={preview}/>}
    {page==='reviews'&&!wide&&<ReviewsPage key={cohort+activeModule} viewer={viewer} cohort={cohort} current={current} counts={counts} modules={modules} module={activeModule} onModule={setModule} preview={preview} busy={busy} act={act}/>}
    {page==='attendance'&&wide&&<Canopy2027AdminWorkspace key={cohort+'-attendance'} viewer={viewer} cohort={{cohort_key:cohort}} view="attendance" staffMode tester={preview}/>}
    {page==='attendance'&&!wide&&<AttendancePage key={cohort+activeModule} current={current} modules={modules} module={activeModule} onModule={setModule} preview={preview} busy={busy} onMark={(id,present)=>act(()=>setCohortAttendance(cohort,id,activeModule,present,viewer.session),'Attendance recorded.')}/>}
    {page==='communications'&&coordinator&&activeModule&&<ModuleCommunications key={cohort+activeModule} viewer={viewer} cohortKey={cohort} moduleId={activeModule} tester={preview}/>}
    {page==='spotlight'&&coordinator&&activeModule&&<Spotlight2027Admin key={cohort+activeModule} viewer={viewer} cohortKey={cohort} moduleId={activeModule} staffMode preview={preview} embedded/>}
    {page==='communications'&&wide&&<Canopy2027AdminWorkspace key={cohort+'-communications'} viewer={viewer} cohort={{cohort_key:cohort}} view="communications" staffMode tester={preview}/>}
    {page==='missions'&&wide&&<CanopyMissionAdmin key={cohort} viewer={viewer} cohortKey={cohort} tester={preview} embedded/>}
    {page==='schedule'&&(wide?<Canopy2027ScheduleAdmin key={cohort} viewer={viewer} cohortKey={cohort} tester={preview} previewSchedule={currentSchedule}/>:currentSchedule?<Canopy2027ScheduleLearner cohortKey={cohort} schedule={currentSchedule} moduleIds={modules} tester={preview} embedded/>:<div role={scheduleError?'alert':'status'} className="cstaff27Alert">{scheduleError||'Loading schedule…'}{scheduleError&&<button className="cstaffAction" onClick={()=>setReload(n=>n+1)}>Retry</button>}</div>)}
    {page==='reports'&&<><StaffAssessmentChart counts={counts}/><Panel title="Module delivery report"><StaffModuleChart counts={counts} modules={modules}/></Panel><Panel title="Lesson progress"><StaffLessonChart learners={(valid.learners||[]).filter(r=>modules.includes(r.module_id))} modules={modules}/></Panel></>}
    {page==='handbooks'&&<CanopyStaffHandbooks key={cohort+activeModule} viewer={viewer} embedded previewRole={preview?previewRole:null} previewModule={preview?previewModule:null} coordinatorModule={activeModule}/>}
    </>}
   </main>
  </div>
 </div>
}
function CoordinatorOverview({cohort,module,schedule,scheduleError,retry,changePage,canHandbook}){
 const session=schedule?.live_sessions?.[module]||{};
 const sessionDate=Number.isFinite(Date.parse(session.starts_at))?new Date(session.starts_at):null;
 const dateLabel=sessionDate?.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
 const timeLabel=sessionDate?.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'UTC'});
 const actions=[['communications','Communications','Learner messages and reminders',MessageSquare],['spotlight','Canopy Spotlight','Nominate and shortlist',Sparkles],...(canHandbook?[['handbooks','Coordinator handbook','',BookOpen]]:[])];
 if(!module)return <div className="cstaff27Alert" role="status">No assigned module. Contact WOMATE.</div>;
 return <section className="coordinatorOverview" aria-label="Assigned module overview">
  <header className="coordinatorModule">
   <div><span className="coordinatorModuleLabel">Module {module}</span><h2>{shortTitle(cohort,module)}</h2></div>
  </header>
  <div className="coordinatorOverviewGrid">
   <section className="coordinatorSession">
    <div className="coordinatorSectionHead"><h3>Live session</h3><button type="button" className="coordinatorTextAction" onClick={()=>changePage('schedule')}>Schedule <ChevronRight size={16}/></button></div>
    {scheduleError?<div role="alert" className="coordinatorScheduleError"><span>{scheduleError}</span><button className="cstaffAction subtle" onClick={retry}>Retry</button></div>:!schedule?<p role="status" className="coordinatorSessionEmpty">Loading session…</p>:sessionDate?<div className="coordinatorSessionDate">
      <div className="coordinatorDateTile"><span>{sessionDate.toLocaleDateString('en-GB',{month:'short',timeZone:'UTC'})}</span><strong>{sessionDate.getUTCDate()}</strong></div>
      <div><strong>{dateLabel}</strong><span><Clock size={15}/>{timeLabel} UTC</span></div>
    </div>:<p className="coordinatorSessionEmpty"><CalendarDays size={20}/> Session date to be confirmed</p>}
    {schedule&&<dl className="coordinatorSessionPeople"><div><dt>Guest speaker</dt><dd>{session.speaker_name||'To be confirmed'}</dd></div>{session.host_name&&<div><dt>Host</dt><dd>{session.host_name}</dd></div>}</dl>}
   </section>
   <section className="coordinatorActions" aria-label="Module workflows">
    <h3>Module operations</h3>
    {actions.map(([key,label,description,Icon])=><button type="button" key={key} onClick={()=>changePage(key)}><span className={'coordinatorActionIcon '+key}><Icon size={20}/></span><span className="coordinatorActionLabel"><strong>{label}</strong>{description&&<small>{description}</small>}</span><ChevronRight size={17} aria-hidden="true"/></button>)}
   </section>
  </div>
 </section>;
}
function LearnersPage({dashboard,current,modules,module,onModule}){
 const [query,setQuery]=useState(''),[countries,setCountries]=useState([]),[page,setPage]=useState(0),[progressPage,setProgressPage]=useState(0);
 const roster=(current?.members||[]).filter(r=>person(r,query)&&countryMatches(r,countries));
 const progress=(dashboard.learners||[]).filter(r=>r.module_id===module&&person(r,query)&&countryMatches(r,countries));
 return <><Panel title="Module learners" actions={<ModulePicker modules={modules} value={module} onChange={onModule}/>}><div className="cstaff27Tools"><SearchBox value={query} onChange={v=>{setQuery(v);setPage(0);setProgressPage(0)}}/><CountryCheckFilter rows={current?.members||[]} values={countries} onChange={v=>{setCountries(v);setPage(0);setProgressPage(0)}}/><span>{roster.length} matching</span></div>{!current?<p role="status">Loading authorised module roster…</p>:<Table headers={['Learner','Country','Live attendance']} rows={roster.slice(page*25,page*25+25).map(r=>({key:r.user_id,cells:[<strong>{r.name}</strong>,r.country||'—',<Badge tone={r.attended===true?'completed':r.attended===false?'revision-required':''}>{r.attended===true?'Present':r.attended===false?'Absent':'Unrecorded'}</Badge>]}))} empty="No matching active learners."/>}<OperationsPages page={page} setPage={setPage} total={roster.length}/></Panel><Panel title="Lesson progress"><Table headers={['Learner','Country','Progress']} rows={progress.slice(progressPage*25,progressPage*25+25).map((r,i)=>({key:i,cells:[r.name,r.country||'—',<div className="cstaff27Progress"><progress max={4} value={Math.min(4,Number(r.completed_lessons)||0)}/><span>{r.completed_lessons}/4</span></div>]}))} empty="No lesson progress recorded for this module."/><OperationsPages page={progressPage} setPage={setProgressPage} total={progress.length}/></Panel></>
}
function AttendancePage({current,modules,module,onModule,preview,busy,onMark}){
 const [query,setQuery]=useState(''),[filter,setFilter]=useState('all');
 const list=current?.members||[];
 const rows=list.filter(r=>person(r,query)&&(filter==='all'||filter==='present'&&r.attended===true||filter==='absent'&&r.attended===false||filter==='unrecorded'&&r.attended==null));
 return <><Metrics items={ [['Active learners',current?list.length:null,UsersRound],['Present',current?list.filter(r=>r.attended===true).length:null,CheckCircle2],['Absent',current?list.filter(r=>r.attended===false).length:null,X],['Unrecorded',current?list.filter(r=>r.attended==null).length:null,Clock]]}/><Panel title="Verified attendance" actions={<ModulePicker modules={modules} value={module} onChange={onModule}/>}><div className="cstaff27Tools"><SearchBox value={query} onChange={setQuery}/><label className="cstaff27Select"><span>Status</span><select value={filter} onChange={e=>setFilter(e.target.value)}>{['all','present','absent','unrecorded'].map(s=><option key={s} value={s}>{s==='all'?'All statuses':s}</option>)}</select></label></div>{!current?<p role="status">Loading attendance register…</p>:!current.can_attend?<Empty>Attendance is not authorised for this module.</Empty>:<Table headers={['Learner','Country','Status','Record attendance']} rows={rows.map(r=>({key:r.user_id,cells:[<strong>{r.name}</strong>,r.country||'—',<Badge tone={r.attended===true?'completed':r.attended===false?'revision-required':''}>{r.attended===true?'Present':r.attended===false?'Absent':'Unrecorded'}</Badge>,<div className="cstaff27RowActions"><button className="cstaffAction" disabled={preview||busy||r.attended===true} onClick={()=>onMark(r.user_id,true)}>Present</button><button className="cstaffAction subtle" disabled={preview||busy||r.attended===false} onClick={()=>{if(window.confirm('Record this learner as absent?'))onMark(r.user_id,false)}}>Absent</button></div>]}))}/>}</Panel></>
}
function ReviewsPage({viewer,cohort,current,counts,modules,module,onModule,preview,busy,act}){
 const [query,setQuery]=useState(''),[attempt,setAttempt]=useState('all'),[opened,setOpened]=useState('');
 const rows=(current?.submissions||[]).filter(r=>person(r,query)&&(attempt==='all'||String(r.attempt)===attempt));
 const allCount=s=>sum(counts,r=>r.module_id===module&&r.status===s);
 return <><StaffAssessmentChart counts={counts.filter(r=>r.module_id===module)}/><section className="cstaffPanel cstaffReviewPanel"><header className="cstaffReviewHead"><div><h2>Assignment review queue</h2></div><ModulePicker modules={modules} value={module} onChange={onModule}/></header><div className="cstaffReviewTools"><div className="cstaffAttemptFilters">{['all','1','2','3'].map(a=><button key={a} className={attempt===a?'active':''} aria-pressed={attempt===a} onClick={()=>setAttempt(a)}>{a==='all'?'All attempts':'Attempt '+a}</button>)}</div><SearchBox placeholder="Search submissions" value={query} onChange={setQuery}/></div>{!current?<div className="cstaff27Inset"><p role="status">Loading reviews…</p></div>:!current.can_review?<div className="cstaff27Inset"><Empty>Assessment is not authorised for this module.</Empty></div>:!rows.length?<div className="cstaff27Inset"><Empty>No matching assignments awaiting review.</Empty></div>:<div className="cstaffReviewRows">{rows.map(r=><article key={r.id} className={opened===r.id?'is-open':''}><div className="cstaffReviewIdentity"><small>MODULE {module}</small><h3>{r.name}</h3><span>Attempt {r.attempt}</span></div><div className="cstaffReviewScore"><strong>—</strong><span>Not assessed</span></div><div className="cstaffReviewEvidence"><p>{r.response||'No paragraph response available.'}</p></div><div className="cstaffReviewState"><Badge tone="needs-manual-review">Awaiting review</Badge><button className="cstaffAction" aria-expanded={opened===r.id} onClick={()=>setOpened(opened===r.id?'':r.id)}>{opened===r.id?'Close assessment':'Open assessment'}</button></div>{opened===r.id&&<div className="cstaffReviewEditor">{cohort===ASIA?<AsiaAssignmentReview key={r.id} record={r} busy={preview||busy} onReview={(id,decision,marks,feedback)=>act(()=>reviewAsiaAssignment(id,decision,marks,feedback,viewer.session),'Assessment saved.')}/>:<AfricaReview record={r} disabled={preview||busy} onReview={(decision,score,note)=>act(()=>reviewCohortAssignment(r.id,decision,score,note,viewer.session),'Assessment saved.')}/>}</div>}</article>)}</div>}</section></>
}
function AfricaReview({record,disabled,onReview}){
 const [score,setScore]=useState(''),[note,setNote]=useState('');
 const valid=score!==''&&Number.isInteger(Number(score))&&Number(score)>=0&&Number(score)<=100&&note.trim().length>=20;
 return <div><p className="cstaffLongText">{record.response}</p><div className="cstaffEvidence">{[record.evidence_url,record.speaker_url].map((url,i)=>typeof url==='string'&&url.startsWith('https://')?<a key={i} href={url} target="_blank" rel="noopener noreferrer">{i===0?'Practical evidence':'Speaker challenge'}</a>:null)}</div><div className="cstaffFunctionalForm"><label>Score / 100<input type="number" min="0" max="100" value={score} onChange={e=>setScore(e.target.value)} disabled={disabled}/></label><label>Feedback<textarea value={note} onChange={e=>setNote(e.target.value)} disabled={disabled}/></label><div className="wide cstaff27RowActions">{[['approved','Approve'],['needs_revision','Request revision'],['rejected','Reject']].map(([d,l])=><button key={d} className="cstaffAction" disabled={disabled||!valid} onClick={()=>{if(window.confirm(l+' this assignment?'))onReview(d,Number(score),note)}}>{l}</button>)}</div></div></div>
}
