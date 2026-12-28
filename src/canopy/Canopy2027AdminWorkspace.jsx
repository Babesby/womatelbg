import {confirmCanopy} from './canopyDialogs.js';
import Canopy2027CertificateAdmin from './Canopy2027CertificateAdmin';
import CanopyDriveVisibility from './CanopyDriveVisibility';
import AsiaAssignmentReviewQueue from './AsiaAssignmentReviewQueue';
import CanopyAttendance from './CanopyAttendance';
import React,{useEffect,useMemo,useRef,useState} from 'react';
import {ArrowRight,ShieldCheck,UsersRound,ClipboardCheck,Radio,GraduationCap,BarChart3,CalendarDays,FileText,Sparkles,MessageSquare,Award} from 'lucide-react';
import {getScopedOperations,reviewCohortAssignment,reviewAsiaAssignment,approveCohortCertificate,issueCohortCertificate,setCohortAttendance,getCohortMissionGroups,getCohortFundingCalls} from './canopyLearningApi';
import CanopyAdmissionsDelivery from './CanopyAdmissionsDelivery';
import {CommunicationTabs,communicationCategory} from './CanopyOperationsUI';
import {setAdminCohortMembership} from './canopyApi';
import Canopy2027EvidenceReport from './Canopy2027EvidenceReport';
import {AdminList,AdminResourceList,AdminMailList} from './Canopy2027AdminTables';
import {canopyPost2026Runtime} from './canopyCohortRuntime2027';
import './Canopy2027Learning.css';
import Canopy2027GraduationAdmin from './Canopy2027GraduationAdmin';
import {GraduationFeedbackAdmin} from './CanopyGraduationFeedback';
import {Canopy2027SupportAdmin} from './Canopy2027Support';
import Canopy2027ScheduleAdmin from './Canopy2027Schedule';
import Canopy2027GraduateRegistry from './Canopy2027GraduateRegistry';
import './canopyGraduationAdmin2027.css';

const go=path=>{const current=window.location.pathname+window.location.search+window.location.hash;if(current!==path)window.history.pushState({},'',path);window.dispatchEvent(new CustomEvent('womate:navigate',{detail:{path}}));window.scrollTo({top:0,behavior:'smooth'})};
const adminTabs=[['overview','Operations'],['schedule','Weekly sessions'],['access','Learner access'],['reviews','Review assignments'],['attendance','Live attendance'],['certificates','Certificates'],['registry','Graduate registry'],['graduation','Graduation'],['evaluation-responses','Evaluation responses'],['reports','Reports'],['communications','Communications'],['inactivity','Inactivity review'],['mission','Mission groups'],['funding','Funding']];
const validate=x=>String(x||'').trim().length>=12;
export default function Canopy2027AdminWorkspace({viewer,cohort,view='overview',tester=false,staffMode=false}){
 const loadSeq=useRef(0);const key=cohort?.cohort_key||'';const [commFilter,setCommFilter]=useState(()=>staffMode?'warnings':communicationCategory());
 useEffect(()=>{if(view==='communications')setCommFilter(staffMode?'warnings':communicationCategory())},[view,key]);
 useEffect(()=>{if(view!=='communications')return;const sync=()=>setCommFilter(staffMode?'warnings':communicationCategory());window.addEventListener('hashchange',sync);window.addEventListener('womate:navigate',sync);return()=>{window.removeEventListener('hashchange',sync);window.removeEventListener('womate:navigate',sync)}},[view]);const [data,setData]=useState({members:[],submissions:[],progress:[]}),[error,setError]=useState(''),[notice,setNotice]=useState(''),[busy,setBusy]=useState(false),[notes,setNotes]=useState({}),[scores,setScores]=useState({}),[module,setModule]=useState({}),[urls,setUrls]=useState({}),[loading,setLoading]=useState(true);
 const load=async()=>{if(!key)return;const seq=++loadSeq.current;setLoading(true);setError('');if(tester){setData({cohortKey:key,view,open_actions:1,graduation_requirements:{lessons:20,approved_assignments:key==='she-leads-asia-c1-2027'?3:5,attendance:key==='she-leads-asia-c1-2027'?3:5,selection_code:true},members:[{user_id:'demo-only',name:'Sample Learner · Tester Preview',country:'Sample',status:'active'}],submissions:[{id:'sample-submission',user_id:'demo-only',name:'Sample Learner · Tester Preview',module_id:'01',response:'Sample response for read-only administrative layout testing.',evidence_url:null,status:'submitted',attempt:1,score:null}],progress:[{user_id:'demo-only',name:'Sample Learner · Tester Preview',lessons:0,approved_assignments:0,attendance:0,selection_code:false,approved_certificate:false}]});setLoading(false);return;}try{const result=await getScopedOperations(key,view,viewer.session);if(seq===loadSeq.current){setData({...result,cohortKey:key,view});setError('')}}catch(e){if(seq===loadSeq.current){setData({members:[],submissions:[],progress:[]});setError(e.message)}}finally{if(seq===loadSeq.current)setLoading(false)}};
 const needsLearners=!['schedule','mission','funding','attendance','evaluation-responses'].includes(view)&&!(view==='communications'&&commFilter==='admissions');
 useEffect(()=>{setError('');setNotice('');if(needsLearners)load();else setLoading(false);return()=>{loadSeq.current++}},[key,view,needsLearners,viewer.session?.access_token]);
 const [extra,setExtra]=useState({mail:null,mailStatus:null,missions:[],funding:[]}),[extraLoading,setExtraLoading]=useState(false);
 const validCohortData=data.cohortKey===key&&data.view===view;
 const members=validCohortData?(data.members||[]):[],progress=validCohortData?(data.progress||[]):[],subs=validCohortData?(data.submissions||[]):[];
 const loadExtra=async()=>{if(!key||tester)return;setExtraLoading(true);try{
   const records=await (view==='mission'?getCohortMissionGroups(key,viewer.session):getCohortFundingCalls(key,viewer.session));
   setExtra(old=>({...old,cohortKey:key,[view==='mission'?'missions':'funding']:Array.isArray(records)?records:[]}));
  }catch(e){setError(e.message)}finally{setExtraLoading(false)}
 };
 useEffect(()=>{if(['mission','funding'].includes(view))loadExtra()},[key,view,viewer.session?.access_token]);
 const cohortExtra=extra.cohortKey===key?extra:{mail:null,mailStatus:null,missions:[],funding:[]};
 const selected=adminTabs.some(([id])=>id===view)?view:'overview';
 const update=(setter,id,val)=>setter(s=>({...s,[id]:val}));
 const act=async fn=>{if(tester){setNotice('Read-only tester preview. No administrator action was performed.');return;}setBusy(true);setNotice('');try{await fn();await load();setNotice('Update saved.')}catch(e){setError(e.message)}finally{setBusy(false)}};
 const counts={active:members.filter(m=>m.status==='active').length,pending:members.filter(m=>m.status!=='active').length,review:subs.filter(s=>s.status==='submitted').length,approved:progress.filter(p=>p.approved_certificate).length};
 const requirements=data.graduation_requirements||{lessons:20,approved_assignments:key==='she-leads-asia-c1-2027'?3:5,attendance:key==='she-leads-asia-c1-2027'?3:5,selection_code:true};
 const certificateReady=x=>x.lessons>=requirements.lessons&&x.approved_assignments>=requirements.approved_assignments&&x.attendance>=requirements.attendance&&Boolean(x.selection_code);
 const updateField=(kind,id,value)=>({note:setNotes,score:setScores,module:setModule,url:setUrls})[kind]?.(s=>({...s,[id]:value}));
 const onAccess=async(row,status)=>{if(status==='withdrawn'&&!await confirmCanopy('Withdraw '+row.name+' from this cohort? The cohort record will be retained.'))return;act(()=>setAdminCohortMembership(viewer.session,{userId:row.user_id,cohortKey:key,status}))};
 const onReview=(row,decision)=>{const score=scores[row.id];const note=String(notes[row.id]||'').trim();if(!Number.isInteger(score)||score<0||score>100||note.length<20){setError('Enter an explicit score from 0–100 and at least 20 characters of specific reviewer remarks.');return;}act(()=>reviewCohortAssignment(row.id,decision,score,note,viewer.session));};
 const onAttendance=(row,attended)=>act(()=>setCohortAttendance(key,row.user_id,module[row.user_id]||'01',attended,viewer.session));
 const onApprove=row=>act(()=>approveCohortCertificate(key,row.user_id,true,notes[row.user_id],viewer.session));
 const onIssue=async row=>{if(!await confirmCanopy('Issue a certificate to '+row.name+' using this Drive link?'))return;act(()=>issueCohortCertificate(key,row.user_id,urls[row.user_id],viewer.session))};

 return <main className="canopyManager canopyOps c27-adminWorkspace co-workspace">
  {tester&&<p className="cgo-test"><ShieldCheck size={16}/> Tester · simulated, read-only administrator experience. No live learner data or records are shown.</p>}
  {!staffMode&&<header className="c27-opsHeader"><div><h1>{({overview:'Operations',schedule:'Weekly sessions & speakers',access:'Manage cohort',reviews:'Assess submissions',attendance:'Attendance',certificates:'Certificates',registry:'Graduate registry',graduation:'Graduation',communications:'Communications',reminders:'Reminders',inactivity:'Inactivity',mission:'Mission groups',funding:'Funding opportunities',reports:'Programme reports'})[selected]||'Cohort management'}</h1></div></header>}

  {error&&<p className="canopyFormMsg error" role="alert">{error}</p>}{notice&&<p className="canopyFormMsg" role="status">{notice}</p>}
  {loading&&<div className="c27-opsLoading" role="status">Refreshing cohort records…</div>}{error&&!loading&&<button type="button" className="canopySecondary" onClick={load}>Retry loading records</button>}
  {needsLearners&&!validCohortData&&selected!=='communications'?null:<>
 {selected==='overview'&&<section className="c27-opsOverview" aria-label="Cohort dashboard">
    {key==='she-leads-asia-c1-2027'?<>
    <section className="canopyManagerStats" aria-label="Cohort totals">
      {[[members.length,'learners'],[counts.active,'active access'],[subs.length,'submissions'],[validCohortData?(data.open_actions??'—'):'—','open actions']].map(([value,label])=><article key={label}><strong>{loading&&!validCohortData?'—':value}</strong><span>{label}</span></article>)}
    </section>
    <section className="canopyOpsGrid" aria-label="Operations workflows">
      {[
        [UsersRound,'Learner access','Manage enrolment.','/canopy/manage/access'],
        [FileText,'Reviews','Assess submissions.','/canopy/manage/reviews'],
        [Radio,'Attendance','Verify live sessions.','/canopy/manage/attendance'],
        [Sparkles,'Canopy Spotlight','Select weekly standouts.','/canopy/manage/spotlight'],
        [MessageSquare,'Communications','Feedback, complaints & reminders.','/canopy/manage/communications'],
        [Award,'Certificates','Issue completion records.','/canopy/manage/certificates'],
        [BarChart3,'Reports','Monitor delivery.','/canopy/manage/reports']
      ].map(([Icon,title,description,path])=><button type="button" key={path} onClick={()=>go(path)}><Icon/><span><b>{title}</b><small>{description}</small></span><ArrowRight/></button>)}
    </section>
    </>:<>
    <div className="c27-opsMetrics">
      {[['Members',members.length],['Active',counts.active],['Needs review',counts.review],['Eligibility approved',counts.approved],['Issued certificates',progress.filter(p=>p.certificate_url).length]].map(([label,value])=><div key={label}><strong>{value}</strong><span>{label}</span></div>)}
    </div>
    <div className="c27-opsNext">
      <div><h2>What needs attention</h2></div>
      <div className="c27-opsQueue">
       {[[counts.review,'Assignments awaiting assessment','/canopy/manage/reviews'],[counts.pending,'Memberships to review','/canopy/manage/access'],[progress.filter(p=>certificateReady(p)&&!p.approved_certificate).length,'Learners ready for eligibility review','/canopy/manage/certificates']].map(([value,label,path])=><button type="button" key={path} onClick={()=>go(path)}><strong>{value}</strong><span>{label}</span><ArrowRight size={17}/></button>)}
      </div>
    </div>

    </>}
    <details className="c27-opsSchedule"><summary><span><CalendarDays size={19}/> Programme timeline</span><span aria-hidden="true">⌄</span></summary>{(()=>{const s=canopyPost2026Runtime(key);if(!s)return <p>Schedule unavailable.</p>;const dates=[['Applications open',s.admissions.opens],['Applications close',s.admissions.closes],['Decisions',s.admissions.decision],['Offer acceptance',s.admissions.acceptanceDaysAfterEmail+' days after each email'],['Orientation',s.programmeOpenDate],['Onboarding deadline',s.admissions.onboardingDeadline],['Graduation',s.graduationDate]];const pretty=d=>/^\d{4}-\d{2}-\d{2}$/.test(String(d))?new Date(d+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}):d;return <div className="c27-timelineBody"><dl>{dates.map(([label,date])=><div key={label}><dt>{label}</dt><dd>{pretty(date)}</dd></div>)}</dl><h3>Weekly module releases</h3><div className="c27-weeklyReleases">{Object.entries(s.moduleReleaseDates||{}).map(([week,date])=><span key={week}>Module {week}<strong>{pretty(date)}</strong></span>)}</div></div>})()}</details>
  </section>}
  {selected==='schedule'&&<Canopy2027ScheduleAdmin viewer={viewer} cohortKey={key} tester={tester}/>}
  {selected==='access'&&<AdminList key={key+'-access'} title="Learner access" description="Search by learner or country, filter cohort membership and manage access." kind="access" rows={members} cohortKey={key} busy={busy||loading} onAccess={onAccess} requirements={requirements} update={updateField}/>}
  {selected==='reviews'&&!staffMode&&<CanopyDriveVisibility key={key} rows={subs} viewer={viewer} tester={tester}/>}
  {selected==='reviews'&&(
 key==='she-leads-asia-c1-2027'?

 <AsiaAssignmentReviewQueue
  key={key+'-structured-reviews'}
  rows={subs}
  members={members}
  busy={busy||loading}
  tester={tester}
  onReview={(id,decision,marks,feedback)=>
   act(
    ()=>reviewAsiaAssignment(
     id,
     decision,
     marks,
     feedback,
     viewer.session
    )
   )
  }
 />

 :<AdminList
  key={key+'-reviews'}
  title="Assignment reviews"
  description="Filter submissions by module or status, examine evidence and record constructive decisions."
  kind="reviews"
  rows={subs.map(r=>({...r,country:members.find(m=>m.user_id===r.user_id)?.country}))}
  cohortKey={key}
  busy={busy||loading}
  scores={scores}
  notes={notes}
  onReview={onReview}
  requirements={requirements}
  update={updateField}
 />

)}
  {selected==='attendance'&&<CanopyAttendance key={key} viewer={viewer} cohortKey={key} preview={tester} embedded/>}
  {selected==='certificates'&&<Canopy2027CertificateAdmin key={key+'-certificates'} viewer={viewer} cohortKey={key} progress={progress} members={members} busy={busy} loading={loading} tester={tester} requirements={requirements} notes={notes} urls={urls} onApprove={onApprove} onIssue={onIssue} update={updateField} onRefresh={load}/>}
  {selected==='registry'&&<Canopy2027GraduateRegistry loading={loading} onRefresh={load} viewer={viewer} cohort={cohort} members={members} progress={progress} requirements={requirements} tester={tester}/>}
  {selected==='graduation'&&(tester?<section className="c27-gradAdmin"><h2>Graduation & reflection wall</h2><p>Tester preview: milestone criteria, eligibility approval and moderated reflection queue will appear here for the administrator. No real learner records are shown.</p></section>:<Canopy2027GraduationAdmin viewer={viewer} cohort={cohort} progress={progress} members={members} requirements={requirements} onRefresh={load}/>)}
  {selected==='evaluation-responses'&&(tester?<section className="co-compactWorkspace"><h2>Programme evaluation responses</h2><p>Tester preview · no responses are stored. The evaluation register is available before submissions open.</p><p>Responses: 0 · Awaiting feedback: 0</p></section>:<GraduationFeedbackAdmin key={key+'-evaluation-responses'} viewer={viewer} cohortKey={key}/>)}
  {selected==='reports'&&<Canopy2027EvidenceReport cohort={cohort} members={members} submissions={subs} progress={progress} requirements={requirements}/>}
  {selected==='communications'&&<CommunicationTabs value={commFilter} admissions={!staffMode} onChange={id=>{setCommFilter(id);if(!staffMode)window.history.replaceState({},'', '/canopy/manage/communications'+(id==='warnings'?'':'#'+id))}}/>}
  {selected==='communications'&&commFilter==='admissions'&&<CanopyAdmissionsDelivery key={key} cohortKey={key} viewer={viewer} tester={tester}/>}
  {selected==='communications'&&commFilter!=='admissions'&&<Canopy2027SupportAdmin key={key+'-'+commFilter} viewer={viewer} cohortKey={key} members={members} submissions={subs} kind={commFilter} tester={tester}/>}
  {selected==='inactivity'&&<Canopy2027SupportAdmin key={key+"-inactivity"} viewer={viewer} cohortKey={key} members={members} kind="inactivity" tester={tester}/>}
  {selected==='mission'&&<AdminResourceList key={key+'-missions'} title="Mission groups" description="Cohort-specific mission groups with searchable names and status filters. Historical Cohort 2 groups remain separate." kind="missions" rows={cohortExtra.missions||[]} onRefresh={loadExtra} loading={extraLoading} busy={busy}/>}

  {selected==='funding'&&<AdminResourceList key={key+'-funding'} title="Funding opportunities" description="Funding calls linked to this cohort, with publication status and applicant totals." kind="funding" rows={cohortExtra.funding||[]} onRefresh={loadExtra} loading={extraLoading} busy={busy}/>}
 </>}
 </main>;
}
