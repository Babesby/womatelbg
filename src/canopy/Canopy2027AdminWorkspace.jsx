import AsiaAssignmentReviewQueue from './AsiaAssignmentReviewQueue';
import React,{useEffect,useMemo,useState} from 'react';
import {ArrowRight,ShieldCheck,UsersRound,ClipboardCheck,Radio,GraduationCap,BarChart3,CalendarDays,FileText,Sparkles,MessageSquare,Award} from 'lucide-react';
import {getCohortAdminWorkspace,reviewCohortAssignment,reviewAsiaAssignment,approveCohortCertificate,issueCohortCertificate,setCohortAttendance,getCohortMissionGroups,getCohortFundingCalls} from './canopyLearningApi';
import {getAdmissionsEmailQueue,getAdmissionsMailStatus,queueAdmissionsReminders} from './canopyAdmissionsApi';
import {setAdminCohortMembership} from './canopyApi';
import Canopy2027EvidenceReport from './Canopy2027EvidenceReport';
import {AdminList,AdminResourceList,AdminMailList} from './Canopy2027AdminTables';
import {canopyPost2026Runtime} from './canopyCohortRuntime2027';
import './Canopy2027Learning.css';
import Canopy2027GraduationAdmin from './Canopy2027GraduationAdmin';
import {Canopy2027SupportAdmin} from './Canopy2027Support';
import Canopy2027ScheduleAdmin from './Canopy2027Schedule';
import Canopy2027GraduateRegistry from './Canopy2027GraduateRegistry';
import './canopyGraduationAdmin2027.css';

const go=path=>{const current=window.location.pathname+window.location.search+window.location.hash;if(current!==path)window.history.pushState({},'',path);window.dispatchEvent(new CustomEvent('womate:navigate',{detail:{path}}));window.scrollTo({top:0,behavior:'smooth'})};
const adminTabs=[['overview','Operations'],['schedule','Weekly sessions'],['access','Learner access'],['reviews','Review assignments'],['attendance','Live attendance'],['certificates','Certificates'],['registry','Graduate registry'],['graduation','Graduation'],['reports','Reports'],['communications','Communications'],['reminders','Reminders'],['inactivity','Inactivity review'],['mission','Mission groups'],['funding','Funding']];
const validate=x=>String(x||'').trim().length>=12;
export default function Canopy2027AdminWorkspace({viewer,cohort,view='overview',tester=false}){
 const key=cohort?.cohort_key||'';const [commFilter,setCommFilter]=useState(()=>window.location.hash==='#complaints'?'complaints':'warnings');
 useEffect(()=>{if(view==='communications')setCommFilter(window.location.hash==='#complaints'?'complaints':'warnings')},[view,key]);const [data,setData]=useState({members:[],submissions:[],progress:[]}),[error,setError]=useState(''),[notice,setNotice]=useState(''),[busy,setBusy]=useState(false),[notes,setNotes]=useState({}),[scores,setScores]=useState({}),[module,setModule]=useState({}),[urls,setUrls]=useState({}),[loading,setLoading]=useState(true);
 const load=async()=>{if(!key)return;setLoading(true);if(tester){setData({cohortKey:key,open_actions:1,graduation_requirements:{lessons:20,approved_assignments:5,attendance:5,selection_code:true},members:[{user_id:'demo-only',name:'Sample Learner · Tester Preview',country:'Sample',status:'active'}],submissions:[{id:'sample-submission',user_id:'demo-only',name:'Sample Learner · Tester Preview',module_id:'01',response:'Sample response for read-only administrative layout testing.',evidence_url:null,status:'submitted',attempt:1,score:null}],progress:[{user_id:'demo-only',name:'Sample Learner · Tester Preview',lessons:0,approved_assignments:0,attendance:0,selection_code:false,approved_certificate:false}]});setLoading(false);return;}try{const result=await getCohortAdminWorkspace(key,viewer.session);setData({...result,cohortKey:key});setError('')}catch(e){setError(e.message)}finally{setLoading(false)}};
 useEffect(()=>{load()},[key,viewer.session?.access_token]);
 const [extra,setExtra]=useState({mail:null,mailStatus:null,missions:[],funding:[]}),[extraLoading,setExtraLoading]=useState(false);
 const validCohortData=data.cohortKey===key;
 const members=validCohortData?(data.members||[]):[],progress=validCohortData?(data.progress||[]):[],subs=validCohortData?(data.submissions||[]):[];
 const loadExtra=async()=>{if(!key||tester)return;setExtraLoading(true);try{
   // Isolate the services: a mail-status error must not hide Mission or Funding records.
   const results=await Promise.allSettled([
    getAdmissionsEmailQueue(key,viewer.session),
    getAdmissionsMailStatus(viewer.session),
    getCohortMissionGroups(key,viewer.session),
    getCohortFundingCalls(key,viewer.session)
   ]);
   const value=(i,fallback)=>results[i].status==='fulfilled'?results[i].value:fallback;
   const mail=value(0,null),mailStatus=value(1,null),missions=value(2,[]),funding=value(3,[]);
   setExtra({cohortKey:key,mail,mailStatus,missions:Array.isArray(missions)?missions:[],funding:Array.isArray(funding)?funding:[]});
   const activeIndices=view==='communications'?[0,1]:view==='mission'?[2]:[3];
   const failed=activeIndices.find(i=>results[i].status==='rejected');
   if(failed!==undefined)setError(results[failed].reason?.message||'Unable to load this management area. Refresh to try again.');
  }catch(e){setError(e.message)}finally{setExtraLoading(false)}
 };
 useEffect(()=>{if(['communications','mission','funding'].includes(view))loadExtra()},[key,view,viewer.session?.access_token]);
 const cohortExtra=extra.cohortKey===key?extra:{mail:null,mailStatus:null,missions:[],funding:[]};
 const selected=adminTabs.some(([id])=>id===view)?view:'overview';
 const update=(setter,id,val)=>setter(s=>({...s,[id]:val}));
 const act=async fn=>{if(tester){setNotice('Read-only tester preview. No administrator action was performed.');return;}setBusy(true);setNotice('');try{await fn();await load();setNotice('Update saved.')}catch(e){setError(e.message)}finally{setBusy(false)}};
 const counts={active:members.filter(m=>m.status==='active').length,pending:members.filter(m=>m.status!=='active').length,review:subs.filter(s=>s.status==='submitted').length,approved:progress.filter(p=>p.approved_certificate).length};
 const requirements=data.graduation_requirements||{lessons:20,approved_assignments:5,attendance:5,selection_code:true};
 const certificateReady=x=>x.lessons>=requirements.lessons&&x.approved_assignments>=requirements.approved_assignments&&x.attendance>=requirements.attendance&&Boolean(x.selection_code);
 const updateField=(kind,id,value)=>({note:setNotes,score:setScores,module:setModule,url:setUrls})[kind]?.(s=>({...s,[id]:value}));
 const onAccess=(row,status)=>{if(status==='withdrawn'&&!window.confirm('Withdraw '+row.name+' from this cohort? The cohort record will be retained.'))return;act(()=>setAdminCohortMembership(viewer.session,{userId:row.user_id,cohortKey:key,status}))};
 const onReview=(row,decision)=>{const score=scores[row.id];const note=String(notes[row.id]||'').trim();if(!Number.isInteger(score)||score<0||score>100||note.length<20){setError('Enter an explicit score from 0–100 and at least 20 characters of specific reviewer remarks.');return;}act(()=>reviewCohortAssignment(row.id,decision,score,note,viewer.session));};
 const onAttendance=(row,attended)=>act(()=>setCohortAttendance(key,row.user_id,module[row.user_id]||'01',attended,viewer.session));
 const onApprove=row=>act(()=>approveCohortCertificate(key,row.user_id,true,notes[row.user_id],viewer.session));
 const onIssue=row=>{if(!window.confirm('Issue a certificate to '+row.name+' using this Drive link?'))return;act(()=>issueCohortCertificate(key,row.user_id,urls[row.user_id],viewer.session))};

 return <main className="canopyManager canopyOps c27-adminWorkspace">
  {tester&&<p className="cgo-test"><ShieldCheck size={16}/> Tester · simulated, read-only administrator experience. No live learner data or records are shown.</p>}
  <header className="c27-opsHeader"><div><h1>{({overview:'Operations',schedule:'Weekly sessions & speakers',access:'Manage cohort',reviews:'Assignment reviews',attendance:'Live attendance',certificates:'Certificates',registry:'Graduate registry',graduation:'Graduation 2027',communications:'Communications',reminders:'Reminders',inactivity:'Inactivity review',mission:'Mission groups',funding:'Funding opportunities',reports:'Programme reports'})[selected]||'Cohort management'}</h1></div><span className="c27-currentCohort">{cohort?.region||'Regional cohort'} · {String(cohort?.status||'planning').replaceAll('_',' ')}</span></header>

  {error&&<p className="canopyFormMsg error" role="alert">{error}</p>}{notice&&<p className="canopyFormMsg" role="status">{notice}</p>}
  {loading&&<div className="c27-opsLoading" role="status">Refreshing cohort records…</div>}{error&&!loading&&<button type="button" className="canopySecondary" onClick={load}>Retry loading records</button>}
  {selected==='overview'&&<section className="c27-opsOverview" aria-label="Cohort dashboard">
    {key==='she-leads-asia-c1-2027'?<>
    <section className="canopyManagerStats" aria-label="Cohort totals">
      {[[members.length,'learners'],[counts.active,'active access'],[subs.length,'submissions'],[validCohortData?(data.open_actions??'—'):'—','open actions']].map(([value,label])=><article key={label}><strong>{loading&&!validCohortData?'—':value}</strong><span>{label}</span></article>)}
    </section>
    <section className="canopyOpsGrid" aria-label="Operations workflows">
      {[
        [UsersRound,'Learner access','Activate or deactivate participants.','/canopy/manage/access'],
        [FileText,'Reviews','Assess submissions and learner progress.','/canopy/manage/reviews'],
        [Radio,'Live attendance','Record verified session attendance.','/canopy/manage/attendance'],
        [Sparkles,'Canopy Spotlight','Select up to five learners each week.','/canopy/manage/spotlight'],
        [MessageSquare,'Communications','Warnings, feedback & complaints.','/canopy/manage/communications'],
        [Award,'Certificates','Issue completion records.','/canopy/manage/certificates'],
        [BarChart3,'Reports','Monitor delivery and completion.','/canopy/manage/reports']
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
    <details className="c27-opsSchedule"><summary><span><CalendarDays size={19}/> Programme timeline</span><span>Milestones and module releases</span></summary>{(()=>{const s=canopyPost2026Runtime(key);if(!s)return <p>Schedule unavailable.</p>;const dates=[['Applications open',s.admissions.opens],['Applications close',s.admissions.closes],['Decisions',s.admissions.decision],['Offer acceptance',s.admissions.acceptanceDaysAfterEmail+' days after each email'],['Orientation',s.programmeOpenDate],['Onboarding deadline',s.admissions.onboardingDeadline],['Graduation',s.graduationDate]];const pretty=d=>/^\d{4}-\d{2}-\d{2}$/.test(String(d))?new Date(d+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}):d;return <div className="c27-timelineBody"><dl>{dates.map(([label,date])=><div key={label}><dt>{label}</dt><dd>{pretty(date)}</dd></div>)}</dl><h3>Weekly module releases</h3><div className="c27-weeklyReleases">{Object.entries(s.moduleReleaseDates||{}).map(([week,date])=><span key={week}>Module {week}<strong>{pretty(date)}</strong></span>)}</div></div>})()}</details>
  </section>}
  {selected==='schedule'&&<Canopy2027ScheduleAdmin viewer={viewer} cohortKey={key} tester={tester}/>}
  {selected==='access'&&<AdminList key={key+'-access'} title="Learner access" description="Search by learner or country, filter cohort membership and manage access." kind="access" rows={members} cohortKey={key} busy={busy||loading} onAccess={onAccess} requirements={requirements} update={updateField}/>}
  {selected==='reviews'&&(
 key==='she-leads-asia-c1-2027'?

 <AsiaAssignmentReviewQueue
  key={key+'-structured-reviews'}
  rows={subs}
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
  rows={subs}
  cohortKey={key}
  busy={busy||loading}
  scores={scores}
  notes={notes}
  onReview={onReview}
  requirements={requirements}
  update={updateField}
 />

)}
  {selected==='attendance'&&<AdminList key={key+'-attendance'} title="Live attendance" description="Find an active learner, choose a session and record verified attendance." kind="attendance" rows={members} cohortKey={key} busy={busy||loading} modules={module} onAttendance={onAttendance} requirements={requirements} update={updateField}/>}
  {selected==='certificates'&&<AdminList key={key+'-certificates'} title="Eligibility & certificates" description="Review graduation minimums, approve eligible learners, and issue their certificate links." kind="certificates" rows={progress} cohortKey={key} busy={busy||loading} requirements={requirements} notes={notes} urls={urls} onApprove={onApprove} onIssue={onIssue} update={updateField}/>}
  {selected==='registry'&&<Canopy2027GraduateRegistry cohort={cohort} members={members} progress={progress} requirements={requirements} tester={tester}/>}
  {selected==='graduation'&&(tester?<section className="c27-gradAdmin"><h2>Graduation & reflection wall</h2><p>Tester preview: milestone criteria, eligibility approval and moderated reflection queue will appear here for the administrator. No real learner records are shown.</p></section>:<Canopy2027GraduationAdmin viewer={viewer} cohort={cohort} progress={progress} requirements={requirements}/>)}
  {selected==='reports'&&<Canopy2027EvidenceReport cohort={cohort} members={members} submissions={subs} progress={progress}/>}
  {selected==='communications'&&<div className="canopyCommsTabs" role="group" aria-label="Communication category">{[["warnings","Warnings & feedback"],["complaints","Complaints"],["admissions","Admissions delivery"]].map(([id,label])=><button type="button" key={id} aria-pressed={commFilter===id} onClick={()=>setCommFilter(id)}>{label}</button>)}</div>}
  {selected==='communications'&&commFilter==='admissions'&&<section className="c27-comms"><div className="c27-commsHeader"><div><h2>Admissions communications</h2><p>Review queue health, delivery attempts and reminders only for {cohort?.display_name}.</p></div><div className="c27-inlineActions"><button type="button" disabled={busy||extraLoading} onClick={loadExtra}>Refresh delivery status</button><button type="button" disabled={busy||extraLoading} onClick={()=>act(async()=>{await queueAdmissionsReminders(key,viewer.session);await loadExtra()})}>Queue due reminders</button></div></div><div className="c27-opsMetrics c27-commsMetrics">{[['Queued',cohortExtra.mail?.pending??0],['Sent',cohortExtra.mail?.sent??0],['Failed',cohortExtra.mail?.failed??0],['Mail worker',cohortExtra.mailStatus?.enabled?'Enabled':'Disabled']].map(([name,value])=><div key={name}><strong>{value}</strong><span>{name}</span></div>)}</div><p className="c27-policyNote">Admissions email limits remain 200 per rolling 24 hours, 20 per hour and 2 per worker cycle. Messages must be sent through the verified queue.</p><AdminMailList rows={cohortExtra.mail?.latest||[]}/></section>}
  {selected==='communications'&&commFilter==='warnings'&&<Canopy2027SupportAdmin key="warnings" viewer={viewer} cohortKey={key} members={members} kind="warnings" tester={tester}/>}
  {selected==='reminders'&&<Canopy2027SupportAdmin viewer={viewer} cohortKey={key} members={members} kind="reminders" tester={tester}/>}
  {selected==='communications'&&commFilter==='complaints'&&<Canopy2027SupportAdmin key="complaints" viewer={viewer} cohortKey={key} members={members} kind="complaints" tester={tester}/>}
  {selected==='inactivity'&&<Canopy2027SupportAdmin viewer={viewer} cohortKey={key} members={members} kind="inactivity" tester={tester}/>}
  {selected==='mission'&&<AdminResourceList key={key+'-missions'} title="Mission groups" description="Cohort-specific mission groups with searchable names and status filters. Historical Cohort 2 groups remain separate." kind="missions" rows={cohortExtra.missions||[]} onRefresh={loadExtra} loading={extraLoading} busy={busy}/>}

  {selected==='funding'&&<AdminResourceList key={key+'-funding'} title="Funding opportunities" description="Funding calls linked to this cohort, with publication status and applicant totals." kind="funding" rows={cohortExtra.funding||[]} onRefresh={loadExtra} loading={extraLoading} busy={busy}/>}



 </main>;
}
