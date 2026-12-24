import {assignmentWindowState,ASIA_COHORT} from './canopyAssignmentWindows';
import useAsiaGraduationReadiness from './useAsiaGraduationReadiness';
import {get2027Graduation} from './canopyLearningApi';
import CanopyStaffHandbooks from './CanopyStaffHandbooks';
import {
 lazy as graduationLazy,
 Suspense as GraduationSuspense
} from 'react';

const Deferred2027Graduation=graduationLazy(
 ()=>import('./Canopy2027Graduation')
);

class GraduationRouteBoundary extends React.Component{

 constructor(props){

  super(props);

  this.state={failed:false};

 }

 static getDerivedStateFromError(){

  return {failed:true};

 }

 render(){

  if(this.state.failed){

   return <section
    className="canopyDeferredError"
    role="alert"
   >

    <h2>Graduation could not be opened.</h2>

    <p>
     Your academic records remain unchanged.
     Check your connection and reload.
    </p>

    <button
     type="button"
     className="canopySecondary"
     onClick={()=>window.location.reload()}
    >

     Reload graduation

    </button>

   </section>;

  }

  return this.props.children;

 }

}

function Canopy2027Graduation(props){

 return <GraduationRouteBoundary>

  <GraduationSuspense fallback={

   <div
    className="canopyDeferredState"
    role="status"
   >

    Opening your graduation workspace...

   </div>

  }>

   <Deferred2027Graduation {...props}/>

  </GraduationSuspense>

 </GraduationRouteBoundary>;

}

import AsiaAssessmentCelebration from './AsiaAssessmentCelebration';
import AsiaAssignmentResult from './AsiaAssignmentResult';
import React,{useEffect,useMemo,useRef,useState} from 'react';
import {ArrowLeft,ArrowRight,Award,BookOpen,CalendarCheck,Check,CheckCircle2,ClipboardCheck,ExternalLink,FileText,Globe2,GraduationCap,Leaf,Lock,ShieldCheck,Sparkles,Volume2,Square,Pause,Play} from 'lucide-react';
import {CanopyLessonActivity} from './CanopyExperience';
import CanopyModuleGames from './CanopyModuleGames';
import {LessonHero,LessonStepper,PracticeComplete,usePracticeCompletion,ProgressiveLesson} from './CanopyLessonFocus';
import {asiaReviewNotes} from './asiaAcademic08';
import CanopyCanvas from './CanopyCanvas';

import Canopy2027Mission from './Canopy2027Mission';
import {Canopy2027Help} from './Canopy2027Support';
import {Canopy2027ScheduleLearner} from './Canopy2027Schedule';
import Canopy2027Portfolio from './Canopy2027Portfolio';
import {getCanopy2027LessonActivity,getCanopy2027LessonSources} from './canopyCurriculumSources2027';
import {getCanopy2027Curriculum} from './canopyCurricula2027';
import {canopyPost2026Runtime} from './canopyCohortRuntime2027';
import {get2027ModuleSchedule,getCohortWorkspace,completeCohortLesson,getCohortAssignmentDrafts,saveCohortAssignmentDraft,submitCohortAssignmentV2,savePracticeQuiz,getPracticeQuizzes} from './canopyLearningApi';
import {primeCanopyFeedbackAudio,playCanopyCorrectSound,playCanopyErrorSound} from './canopyFeedbackAudio';
import './Canopy2027Learning.css';
import CanopyCelebration,{graduationWeek,isGraduationWeek} from './CanopyCelebration2026';

const go=path=>{const target=String(path||'/canopy/classroom');const current=window.location.pathname+window.location.search+window.location.hash;if(current!==target)window.history.pushState({},'',target);window.dispatchEvent(new CustomEvent('womate:navigate',{detail:{path:target}}));window.scrollTo({top:0,left:0,behavior:'auto'})};
const fmt=value=>{if(!value)return'Scheduled';const d=new Date(value+'T00:00:00Z');return d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})};
const stageLabels=['Understand','Empathise','Influence','Advocate','Lead'];

function Journey({modules,done}){
 return <section className="cx-journey is-compact" aria-label="She Leads progress"><div className="cx-journey-track">{modules.map((m,index)=>{const count=m.lessons.filter(l=>done.has(l.id)).length;const complete=count===m.lessons.length;const active=!complete&&count>0;return <div className={'cx-journey-stop '+(complete?'is-complete':active?'is-active':'')} key={m.id}><div className="cx-journey-node">{complete?<Check size={15}/>:String(index+1).padStart(2,'0')}</div><strong>{stageLabels[index]||('Module '+(index+1))}</strong></div>})}</div></section>;
}

function TypedCanopyWelcome({viewer}){
 const fullName=String(viewer?.profile?.full_name||viewer?.user?.user_metadata?.full_name||viewer?.user?.email?.split('@')[0]||'Learner').trim();
 const firstName=fullName.split(/\s+/)[0]||'Learner';
 const message=`Welcome ${firstName}`;
 const [visible,setVisible]=useState(message);
 useEffect(()=>{
  if(typeof window==='undefined'||window.matchMedia('(prefers-reduced-motion: reduce)').matches){setVisible(message);return;}
  setVisible('');let n=0;
  const timer=window.setInterval(()=>{n++;setVisible(message.slice(0,n));if(n>=message.length)window.clearInterval(timer)},65);
  return()=>window.clearInterval(timer);
 },[message]);
 return <h1 className="c27-typedWelcome" aria-label={message}><span aria-hidden="true">{visible}</span><span className="c27-typingCursor" aria-hidden="true">|</span></h1>;
}

function Waiting({cohort,data,viewer}){
 return <main className="canopyDashboard cx-dashboard"><section className="canopyWelcome cx-welcome"><div><TypedCanopyWelcome viewer={viewer}/><p>Your place in {cohort.name} is confirmed.</p></div><div className="canopyProgressRing" style={{'--p':'0deg'}}><div><strong>0%</strong><span>complete</span></div></div></section><section className="canopyLockedState"><Lock/><div><h2>Awaiting programme opening</h2><p>Learning access opens {fmt(data?.schedule?.programme_open_date)}. Your course will then open week by week with the cohort.</p></div></section></main>;
}

function Home({cohort,modules,data,done,tester,viewer,previewCelebration=false}){
 const [clock,setClock]=useState(Date.now());
 const [previewModule,setPreviewModule]=useState('');

 useEffect(()=>{
  const timer=window.setInterval(()=>setClock(Date.now()),1000);
  return()=>window.clearInterval(timer);
 },[]);

 const completed=modules.flatMap(m=>m.lessons)
  .filter(x=>done.has(x.id)).length;

 const total=modules.reduce((n,m)=>n+m.lessons.length,0);
 const pct=total?Math.round(completed/total*100):0;

 const open=new Set(tester?modules.map(m=>m.id):(data.open_modules||[]));
 const available=modules.filter(m=>open.has(m.id));

 const current=(tester&&previewModule
  ?available.find(m=>m.id===previewModule):null)
  ||available.find(m=>m.lessons.some(l=>!done.has(l.id)))
  ||available.at(-1)||null;

 const next=current?.lessons.find(l=>!done.has(l.id))||null;

 const submission=current?(data.submissions||[])
  .filter(s=>s.module_id===current.id)
  .sort((a,b)=>b.attempt-a.attempt)[0]:null;

 const session=current?data.schedule?.live_sessions?.[current.id]:null;
 const speakerAt=current?data.schedule?.speaker_unlock_dates?.[current.id]:null;
 const due=current?data.schedule?.assignment_due_dates?.[current.id]:null;

 const fmtDate=value=>value
  ?new Date(value).toLocaleString('en-GB',{
    weekday:'short',day:'numeric',month:'short',
    hour:'2-digit',minute:'2-digit',timeZone:'UTC'
   })+' GMT'
  :'To be announced';

 const fmtTime=value=>value
  ?new Date(value).toLocaleTimeString('en-GB',{
    hour:'2-digit',minute:'2-digit',timeZone:'UTC'
   })
  :'';

 const starts=Date.parse(session?.starts_at||'');
 const ends=Date.parse(session?.ends_at||'');
 const upcoming=Number.isFinite(starts)&&clock<starts;
 const live=Number.isFinite(starts)&&Number.isFinite(ends)
  &&clock>=starts&&clock<ends;

 const remaining=Math.max(0,starts-clock)||0;

 const countdown=[
  [Math.floor(remaining/86400000),'Days'],
  [Math.floor(remaining%86400000/3600000),'Hours'],
  [Math.floor(remaining%3600000/60000),'Minutes'],
  [Math.floor(remaining%60000/1000),'Seconds']
 ];

 const asia=cohort.cohortKey==='she-leads-asia-c1-2027';
 const scheduledGraduation=data.schedule?.graduation_date;
 const graduationDate=graduationWeek(scheduledGraduation)?scheduledGraduation:canopyPost2026Runtime(cohort.cohortKey)?.graduationDate;
 // The celebration occupies the calendar week of the cohort's own graduation (UTC).
 // Tester preview is explicit and local; live membership and programme access stay enforced above.
 if(asia&&(tester&&previewCelebration||!tester&&isGraduationWeek(graduationDate,clock)))return <CanopyCelebration key={cohort.cohortKey+':celebration'} viewer={viewer} tester={tester} onNavigate={go} asia={{modules,done,submissions:data.submissions||[],graduationDate}}/>;

 const speakerImageSource=value=>{if(!value)return '';try{const u=new URL(value,window.location.origin);if(!['drive.google.com','docs.google.com'].includes(u.hostname))return value;const parts=u.pathname.split('/');const idx=parts.indexOf('d');const id=idx>0&&parts[idx-1]==='file'?parts[idx+1]:u.searchParams.get('id');return id&&/^[a-zA-Z0-9_-]{10,}$/.test(id)?'https://drive.google.com/thumbnail?id='+encodeURIComponent(id)+'&sz=w1600':value}catch{return value}};
const poster=session?.poster
  ||(asia&&current?'/assets/canopy/asia/module-'+current.id+'.webp':null);

 const broadcast=/^https:\/\//i.test(session?.url||'')
  ?session.url:null;

 const replay=/^https:\/\//i.test(session?.replay_url||'')
  ?session.replay_url:null;

 const calendarDate=value=>new Date(value)
  .toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');

 const calendarUrl=Number.isFinite(starts)&&Number.isFinite(ends)
  ?'https://calendar.google.com/calendar/render?'+new URLSearchParams({
    action:'TEMPLATE',
    text:'WOMATE She Leads - '+current.title,
    dates:calendarDate(starts)+'/'+calendarDate(ends),
    details:'WOMATE weekly live learning session. '+(broadcast||'Broadcast link will be published in Canopy.'),
    location:broadcast||'Online'
   }).toString():null;

 const lessonPath=next
  ?'/canopy/course/she-leads/'+current.id+'/'+next.id
  :'/canopy/course/she-leads';

 return <main className="canopyDashboard cx-dashboard wd27">
 <style>{`
 .wd27{min-width:0;max-width:100%;box-sizing:border-box}
 .wd27 .wd27-week{margin:22px 0;border-top:1px solid #a8b9af66}
 .wd27 .wd27-weekhead{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:20px 0}
 .wd27 .wd27-weekhead h2{font-size:22px;margin:0}
 .wd27 .wd27-weekhead select{max-width:100%;font:inherit;font-size:13px;padding:9px;border:1px solid #91a99d;border-radius:6px;background:transparent;color:inherit}
 .wd27 .wd27-row{display:grid;grid-template-columns:110px minmax(0,1fr) auto;align-items:center;gap:16px;padding:14px 0;border-bottom:1px solid #a8b9af66}
 .wd27 .wd27-row small{font-size:11px;font-weight:700;letter-spacing:.06em}
 .wd27 .wd27-row strong{font-size:14px;line-height:1.5;overflow-wrap:anywhere}
 .wd27 .wd27-row button{font:inherit;font-size:13px;font-weight:700;color:inherit;background:transparent;border:0;cursor:pointer;padding:8px}
 .wd27 .wd27-session{display:grid;grid-template-columns:minmax(0,44%) minmax(0,1fr);margin:26px 0;overflow:hidden;background:#092f26;color:#fff;border-radius:10px;min-width:0}
 .wd27 .wd27-art{position:relative;min-width:0;min-height:220px;background:#123e32}
 .wd27 .wd27-art{display:flex;align-items:center;justify-content:center}.wd27 .wd27-art img{display:block;width:100%;height:100%;max-height:540px;object-fit:contain;object-position:center;background:#123e32}
 .wd27 .wd27-art-label{position:absolute;bottom:12px;left:12px;padding:6px 9px;background:#092f26;color:white;font-size:11px;border-radius:4px}
 .wd27 .wd27-sessioncopy{min-width:0;padding:clamp(18px,3vw,32px);display:flex;flex-direction:column;justify-content:center;gap:12px}
 .wd27 .wd27-sessioncopy small{font-size:11px;letter-spacing:.08em;font-weight:750;color:#d3ebbb}
 .wd27 .wd27-sessioncopy h3{font-size:clamp(19px,2.4vw,28px);line-height:1.25;color:#fff;margin:0;overflow-wrap:anywhere}
 .wd27 .wd27-sessioncopy p{font-size:13px;color:#e4eee7;margin:0;line-height:1.6}
 .wd27 .wd27-countdown{display:flex;align-items:center;gap:clamp(9px,2vw,20px);flex-wrap:wrap;margin:5px 0}
 .wd27 .wd27-countdown div{display:grid;gap:4px;min-width:37px}
 .wd27 .wd27-countdown strong{font-size:clamp(23px,3vw,32px);font-variant-numeric:tabular-nums;color:#fff;line-height:1}
 .wd27 .wd27-countdown span{font-size:10px;color:#d3ebbb}
 .wd27 .wd27-actions{display:flex;gap:9px;flex-wrap:wrap;align-items:center}
 .wd27 .wd27-action{display:inline-flex;align-items:center;justify-content:center;text-decoration:none;min-height:38px;padding:9px 14px;box-sizing:border-box;border:1px solid #c7dfb6;border-radius:5px;color:#fff;font-size:12px;font-weight:700;background:transparent}
 .wd27 .wd27-action.primary{background:#d6f27a;color:#092f26;border-color:#d6f27a}
 .wd27 .wd27-deadlines{display:grid;grid-template-columns:1fr 1fr;gap:16px;padding:8px 0 20px}
 .wd27 .wd27-deadlines div{display:grid;gap:5px}
 .wd27 .wd27-deadlines small{font-size:11px}
 .wd27 .wd27-deadlines strong{font-size:13px;overflow-wrap:anywhere}
 @media(max-width:780px){
 .wd27 .wd27-session{grid-template-columns:minmax(0,1fr)}
 .wd27 .wd27-art{aspect-ratio:16/9;min-height:0}
 .wd27 .wd27-sessioncopy{padding:20px}
 }
 @media(max-width:520px){
 .wd27 .wd27-row{grid-template-columns:minmax(0,1fr) auto;gap:6px 12px}
 .wd27 .wd27-row small{grid-column:1/-1}
 .wd27 .wd27-deadlines{grid-template-columns:1fr}
 .wd27 .wd27-weekhead h2{font-size:19px}
 .wd27 .wd27-actions a{flex:1 1 auto}
 }
 `}</style>

 <section className="canopyWelcome cx-welcome">
  <div><TypedCanopyWelcome viewer={viewer}/></div>
  <div className="canopyProgressRing" style={{'--p':`${pct*3.6}deg`}}>
   <div><strong>{pct}%</strong><span>complete</span></div>
  </div>
 </section>
 {tester&&asia&&<div className="wd27-graduation-preview"><div><strong>Graduation week preview</strong><p>Preview the Asia celebration homepage without changing your progress.</p></div><button type="button" className="canopySecondary" onClick={()=>go('/canopy/test/celebration-asia')}>Preview celebration <ArrowRight size={16}/></button></div>}

 {current?<section className="wd27-week">
  <header className="wd27-weekhead">
   <h2>This week · Module {current.id}</h2>
   {tester&&<select aria-label="Preview module" value={current.id}
    onChange={e=>setPreviewModule(e.target.value)}>
    {modules.map(m=><option value={m.id} key={m.id}>Preview Module {m.id}</option>)}
   </select>}
  </header>

  <div className="wd27-row">
   <small>LEARN</small>
   <strong>{next?next.title:'Module complete'}</strong>
   <button onClick={()=>go(lessonPath)}>{next?'Continue':'Open course'}</button>
  </div>

  <div className="wd27-row">
   <small>ASSIGNMENT</small>
   <strong>{submission?String(submission.status||'submitted').replaceAll('_',' '):'Weekly assignment'}</strong>
   <button onClick={()=>go('/canopy/assignments')}>Open</button>
  </div>

  <div className="wd27-row">
   <small>SCHEDULE</small>
   <strong>{current.title}</strong>
   <button onClick={()=>go('/canopy/schedule')}>View</button>
  </div>

  {session&&<section className="wd27-session" aria-label="Weekly live session">
   <div className="wd27-art">
    {poster&&<img src={speakerImageSource(poster)} alt={current.title} loading="lazy" onError={e=>{const el=e.currentTarget;if(el.dataset.fallback==='1')return;el.dataset.fallback='1';if(session?.poster&&poster!==('/assets/canopy/asia/module-'+current.id+'.webp'))el.src='/assets/canopy/asia/module-'+current.id+'.webp';else el.style.display='none'}}/>}
    {!session.poster&&poster&&<span className="wd27-art-label">Module artwork</span>}
   </div>

   <div className="wd27-sessioncopy">
    <small>{live?'LIVE NOW':upcoming?'THURSDAY LIVE SESSION':'SESSION RECORDING'}</small>
    <h3>{current.title}</h3>

    <p>{fmtDate(session.starts_at)}{session.ends_at?' – '+fmtTime(session.ends_at):''}</p>

    <p>{session.speaker_name||'Speaker to be announced'}
     {session.speaker_role?' · '+session.speaker_role:''}</p>

    {upcoming&&<div className="wd27-countdown" aria-label="Countdown to session">
     {countdown.map(([value,label])=><div key={label}>
      <strong>{String(value).padStart(2,'0')}</strong>
      <span>{label}</span>
     </div>)}
    </div>}

    <div className="wd27-actions">
     {broadcast&&(upcoming||live)&&<a className="wd27-action primary"
      href={broadcast} target="_blank" rel="noopener noreferrer">
      {live?'Join live session':'View scheduled session'}
     </a>}

     {!upcoming&&!live&&(replay||broadcast)&&
      <a className="wd27-action primary" href={replay||broadcast}
       target="_blank" rel="noopener noreferrer">Watch recording</a>}

     {calendarUrl&&upcoming&&<a className="wd27-action"
      href={calendarUrl} target="_blank" rel="noopener noreferrer">Add to calendar</a>}
    </div>

    {!broadcast&&!replay&&<p>{upcoming?'Broadcast link will be announced here.':'Recording not yet published.'}</p>}
   </div>
  </section>}

  <div className="wd27-deadlines">
   {speakerAt&&<div><small>Speaker challenge opens</small><strong>{fmtDate(speakerAt)}</strong></div>}
   {due&&<div><small>Assignment deadline</small><strong>{fmtDate(due)}</strong></div>}
  </div>

 </section>:<section className="canopyLockedState">
  <Lock/><div><h2>Your first module is coming up.</h2>
  <p>Learning opens according to the programme schedule.</p></div>
 </section>}

 <section className="canopyDashStrip">
  <div className="canopyDashProgress">
   <small>YOUR PROGRESS</small>
   <strong>{completed} of {total} lessons complete</strong>
   <div className="canopyLine" role="progressbar" aria-label="Lesson completion"
    aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
    <span style={{width:pct+'%'}}/>
   </div>
  </div>
  <div className="canopyDashActions">
   <button className="canopyPrimary" disabled={!current} onClick={()=>go(lessonPath)}>
    {next?'Continue learning':'Open course'}
   </button>
  </div>
 </section>

 <Journey modules={modules} done={done}/>
 </main>;
}
function Course({cohort,modules,data,done,tester}){
 const open=new Set(tester?modules.map(m=>m.id):(data.open_modules||[]));
 const releases=data?.schedule?.module_release_dates||{};
 const total=modules.reduce((n,m)=>n+m.lessons.length,0);
 return <main className="canopyCoursePage"><section className="canopyCourseHero"><div><span className="canopyEyebrow">SHE LEADS · {cohort.region.toUpperCase()} · 2027</span><h1>From Climate Knowledge to Climate Leadership</h1><div className="canopyCourseMetaLine"><span>{modules.length} modules</span><span>{total} lessons</span></div></div></section><Journey modules={modules} done={done}/><section className="canopyCurriculum"><div className="canopySectionHead"><span>COURSE</span><h2>Modules</h2></div>{modules.map(m=>{const n=m.lessons.filter(l=>done.has(l.id)).length;const complete=n===m.lessons.length;const locked=!open.has(m.id);return <article key={m.id}><button className="canopyModuleRow" disabled={locked&&!tester} onClick={()=>!locked||tester?go(`/canopy/course/she-leads/${m.id}/${m.lessons[0].id}`):null}><span className="canopyModuleNo" aria-label={complete?`Module ${m.id} completed`:`Module ${m.id}`}>{complete?<Check aria-hidden="true"/>:m.id}</span><div><small>Week {Number(m.id)}</small><h3>{m.title}</h3><span className="canopyModuleProgressMobile">{n}/{m.lessons.length} complete</span></div><div className="canopyModuleArrow"><span className="canopyModuleProgressDesktop">{n}/{m.lessons.length} complete</span>{locked&&!tester&&<span className="canopyModuleOpenDate">Opens {fmt(releases[m.id])}</span>}</div></button></article>})}</section></main>;
}


// Module introductions accept only official Synthesia embed URLs. No empty player is rendered.
const moduleIntroVideos=Object.freeze({
 'she-leads-asia-c1-2027':{'01':'https://share.synthesia.io/embeds/videos/4f4e302b-7a6c-4c75-bcf9-608fdb707c71','02':'https://share.synthesia.io/embeds/videos/76321ee1-a255-4043-ad25-1ed707e2ed23','03':'https://share.synthesia.io/embeds/videos/779ba109-50cd-430d-a55d-a630286e4ca2','04':'https://share.synthesia.io/embeds/videos/3a9e876c-351e-4941-a697-4644bf6b7bd4','05':'https://share.synthesia.io/embeds/videos/49753419-a5f2-4b00-902f-654560af27b4'},
 'she-leads-climate-c3-2027':{}
});
const asiaModuleArt={'01':['module-01','Climate risks across Asian landscapes'],'02':['module-02','Women leading inclusive climate resilience'],'03':['module-03','Sustainable innovation across Asian communities'],'04':['module-04','Collaborative climate governance and finance'],'05':['module-05','Asian women building climate leadership pathways']};
const asiaLessonArt={'01.1':[['rain','One rainfall event, three different local impacts'],['weather','Weather today and climate patterns over time'],['risk','Hazard, exposure and vulnerability']],'01.3':[['landscapes','Urban, rural and coastal livelihoods']],'01.4':[['evidence','Investigating climate risk through local evidence']]};
const asiaArtFallback={"module-01":"watershed-field-research","module-02":"inclusive-climate-planning","module-03":"renewable-energy-landscape","module-04":"climate-planning-table","module-05":"youth-climate-action","rain":"community-climate-dialogue-flood","weather":"rainwater-terraces","risk":"flood-resilience-restoration","landscapes":"coastal-mangrove-resilience","evidence":"field-research"};
const asiaUploadedArt={'02.1':['women-community-resilience','Women leading community climate resilience'],'03.1':['innovation-framework','Renewable energy, agriculture, ecosystems and circular innovation'],'03.3':['community-innovation','Collaborative community climate solutions']};
const asiaExtraArt={'02.1':['community-water-point','Community water access'],'02.3':['solar-neighbourhood','Neighbourhood services and resilience'],'03.2':['green-city-mobility','Sustainable urban transport'],'03.3':['mangrove-restoration-team','Ecosystem restoration and stewardship'],'03.4':['water-quality-scientist','Environmental monitoring'],'04.2':['solar-market-neighbourhood','Investment in local climate infrastructure'],'04.3':['community-climate-planning','Community participation in public decisions'],'05.2':['community-adaptation-learning','Collaborative learning across communities']};
function AsiaArt({asset,eager=false,direct=false}){
 const [failed,setFailed]=useState(false),[fallback,setFallback]=useState(false);
 if(!asset||failed)return null;
 const name=direct?asset[0]:asiaArtFallback[asset[0]];
 const src=direct||fallback?'/assets/canopy/canvas-graphics/'+name+'.webp':'/assets/canopy/asia/'+asset[0]+'.webp';
 return <figure className="c27-asia-art"><img src={src} alt={asset[1]} loading={eager?'eager':'lazy'} decoding="async" onError={()=>{if(!direct&&!fallback&&name)setFallback(true);else setFailed(true)}}/></figure>
}
const asiaPairs={
'01':[['Hazard','Potentially damaging event'],['Exposure','People and assets in its path'],['Vulnerability','Susceptibility to harm'],['Adaptive capacity','Resources and ability to respond']],
'02':[['Unpaid care','Work sustaining households without pay'],['Intersectionality','Overlapping social conditions'],['Displacement','Being compelled to leave home'],['Safeguard','Protection against unintended harm']],
'03':[['Feasibility','Can the solution work locally?'],['Maintenance','Keeping a solution working'],['Selection bias','Systematic gaps in observations'],['Life cycle','Production through end of use']],
'04':[['Mandate','Authority to make a decision'],['Grant','Funding generally not repaid if conditions are met'],['Policy window','Opportunity to influence a decision'],['Accountability','Checking whether action occurred']],
'05':[['Cultural humility','Recognising limits of your knowledge'],['Reciprocity','Mutual contribution and learning'],['Portfolio','Curated evidence of capabilities'],['Checkpoint','A planned review of progress']]};
function AsiaMatching({moduleId,storageKey}){
 const pairs=asiaPairs[moduleId]||[];const randomOrder=()=>{const a=pairs.map((_,i)=>i);for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};const [order,setOrder]=useState(randomOrder);
 const [selected,setSelected]=useState(null),[matched,setMatched]=useState([]),[message,setMessage]=useState('');
 const completion=usePracticeCompletion(storageKey);const reset=()=>{completion.replay();setSelected(null);setMatched([]);setMessage('');setOrder(randomOrder())};
 if(completion.result)return <PracticeComplete title="Concept matching completed" message="You matched every concept. Great work!" detail={pairs.length+' concepts matched'} onReplay={reset} celebrate={completion.celebrate}/>;
 return <section className="c27-matching" aria-label="Brain teaser matching"><span className="c27-editorial-label">BRAIN TEASER · MATCHING</span><h3>Connect the concepts.</h3><p>Select a concept, then its matching meaning. {matched.length}/{pairs.length} matched.</p><div className="c27-match-grid">{[pairs.map((_,i)=>i),order].map((indices,col)=><div key={col}>{indices.map(i=><button type="button" key={i} disabled={matched.includes(i)} aria-pressed={col===0?selected===i:undefined} className={matched.includes(i)?'matched':col===0&&selected===i?'selected':''} onClick={()=>{if(col===0){setSelected(i);setMessage('')}else if(selected===null)setMessage('Choose a concept first.');else if(selected===i){setMatched(x=>[...x,i]);setSelected(null);setMessage('Correct match.');if(matched.length+1===pairs.length)completion.finish({completed:true})}else setMessage('Not quite. Try another meaning.')}}>{pairs[i][col]}</button>)}</div>)}</div><p role="status">{matched.length===pairs.length?'All concepts matched. Well done.':message}</p><button type="button" className="canopySecondary" onClick={()=>{setSelected(null);setMatched([]);setMessage('');setOrder(randomOrder())}}>Play again</button></section>;
}

function ModuleVideo({video,moduleId}){
 return <div className="c27-video"><iframe title={'Module '+moduleId+' introduction'} src={video} loading="lazy" allow="encrypted-media; fullscreen; microphone; screen-wake-lock; autoplay" allowFullScreen/></div>;
}
function ModuleIntroduction({cohort,module}){
 const src=moduleIntroVideos[cohort.cohortKey]?.[module.id];
 let video=null;try{const u=new URL(src);if(u.protocol==='https:'&&u.hostname==='share.synthesia.io'&&u.pathname.startsWith('/embeds/videos/'))video=u.href}catch{}
 return <section className="c27-intro"><div><span className="c27-editorial-label">YOUR MODULE BRIEFING</span><h2>{module.title}</h2></div>{video&&<ModuleVideo key={video} video={video} moduleId={module.id}/>}</section>;
}
const visualStages=[
 {title:'Understand climate risk',nodes:['Hazard','Exposure','Vulnerability'],caption:'Connect the climate hazard to the people, livelihoods and systems exposed to it.'},
 {title:'Design for inclusion',nodes:['Listen','Compare','Safeguard'],caption:'Evaluate who benefits, who bears new burdens and who influences the decision.'},
 {title:'Choose a response',nodes:['Evidence','Options','Delivery'],caption:'Compare feasible approaches against the evidence, local conditions and trade-offs.'},
 {title:'Move from evidence to action',nodes:['Evidence','Decision','Accountability'],caption:'Link your recommendation to a responsible decision-maker and a measurable next step.'},
 {title:'Build your leadership pathway',nodes:['Purpose','Practice','Review'],caption:'Turn your learning into a specific action, credible evidence and accountable progress.'}
];
const stageExplanations=[
 ['A hazard is a potentially harmful climate event or trend, such as extreme heat or flooding.','Exposure describes the people, livelihoods and infrastructure located where the hazard occurs.','Vulnerability describes the conditions that make exposed people or systems more susceptible to harm.'],
 ['Listen to affected people and understand the different barriers they face.','Compare adaptation options and who benefits or bears their costs.','Build in consent, accessibility, participation and practical maintenance.'],
 ['Check credible evidence and the local climate problem.','Compare relevant solutions, trade-offs and practical limitations.','Identify the resources, responsibilities and safeguards needed for delivery.'],
 ['Ground your recommendation in traceable evidence.','Identify the decision-maker and a feasible policy or financing action.','Define responsibility, measurable progress and follow-up.'],
 ['Choose a specific issue and a meaningful goal.','Develop skills, relationships and a credible practical output.','Review evidence of progress and adapt your next steps.']
];
function ConceptDiagram({module}){
 const [active,setActive]=useState(0);
 const index=Number(module.id)-1,visual=visualStages[index];if(!visual)return null;
 return <figure className="c27-concept c27-interactive-concept"><figcaption><h3>{visual.title}</h3></figcaption><div className="c27-concept-flow" aria-label={visual.title}>{visual.nodes.map((node,i)=><React.Fragment key={node}>{i>0&&<ArrowRight className="c27-flow-arrow" aria-hidden="true"/>}<button type="button" className={'c27-concept-node'+(active===i?' is-active':'')} aria-pressed={active===i} onClick={()=>setActive(i)}><svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true"><circle cx="24" cy="24" r="20" fill="none" stroke="currentColor" strokeWidth="1.5"/><path d={['M12 29L20 19L26 25L36 14','M12 24H36M24 12V36','M14 24L21 31L34 16'][i]} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg><strong>{node}</strong></button></React.Fragment>)}</div><div className="c27-concept-explanation" aria-live="polite"><p key={active}>{stageExplanations[index][active]}</p></div><p>{visual.caption}</p></figure>;
}

/* Render the approved lesson's limited Markdown vocabulary as safe React text.
   No HTML injection, remote rendering dependency, or raw Markdown markers. */
function lessonInline(value){
 return String(value).split(/(\*\*[^*\n]+\*\*|\*[^*\n]+\*)/g).filter(Boolean).map((part,i)=>part.startsWith('**')&&part.endsWith('**')?<strong key={i}>{part.slice(2,-2)}</strong>:part.startsWith('*')&&part.endsWith('*')?<em key={i}>{part.slice(1,-1)}</em>:part);
}
function RichLessonBlock({text}){
 const value=String(text).trim();
 if(value.startsWith('#### '))return <h3 className="c27-rich-subheading">{lessonInline(value.slice(5))}</h3>;
 if(value.startsWith('### '))return <h2 className="c27-rich-heading">{lessonInline(value.slice(4))}</h2>;
 const lines=value.split('\n').filter(Boolean);
 if(lines.every(line=>line.startsWith('|')&&line.endsWith('|'))&&lines.length>=3){
  const cells=line=>line.slice(1,-1).split('|').map(cell=>cell.trim());
  const headers=cells(lines[0]);
  return <div className="c27-rich-table-wrap"><table className="c27-rich-table"><thead><tr>{headers.map((cell,i)=><th key={i} scope="col">{lessonInline(cell)}</th>)}</tr></thead><tbody>{lines.slice(2).map((line,i)=><tr key={i}>{headers.map((_,j)=><td key={j}>{lessonInline(cells(line)[j]||'')}</td>)}</tr>)}</tbody></table></div>;
 }
 if(lines.every(line=>/^\d+\.\s/.test(line)))return <ol className="c27-rich-list">{lines.map((line,i)=><li key={i}>{lessonInline(line.replace(/^\d+\.\s+/,''))}</li>)}</ol>;
 if(lines.every(line=>/^[-•]\s/.test(line)))return <ul className="c27-rich-list">{lines.map((line,i)=><li key={i}>{lessonInline(line.replace(/^[-•]\s+/,''))}</li>)}</ul>;
 return <p className={value.startsWith('**↓')?'c27-cascade-step':''}>{lessonInline(value)}</p>;
}

function LessonReadAloud({lesson}){
 const [status,setStatus]=useState('idle'),[error,setError]=useState('');
 const run=useRef(0),utterance=useRef(null);
 const supported=typeof window!=='undefined'&&'speechSynthesis' in window&&typeof window.SpeechSynthesisUtterance==='function';
 useEffect(()=>()=>{run.current++;if(supported)window.speechSynthesis.cancel();utterance.current=null},[lesson.id,supported]);
 function stop(){run.current++;window.speechSynthesis.cancel();utterance.current=null;setStatus('idle')}
 function listen(){
  if(!supported)return;
  stop();setError('');
  const clean=t=>String(t).replace(/^#{1,6}\s+/gm,'').replace(/^\|.*$/gm,line=>/^\|[\s|:-]+\|$/.test(line)?'':line.split('|').map(x=>x.trim()).filter(Boolean).join('. ')).replace(/\*+/g,'').replace(/^[-•]\s+/gm,'');
  const parts=[lesson.title,...lesson.body,'Key takeaway. '+lesson.keyIdea].flatMap(t=>clean(t).split(/(?<=[.!?])\s+|\n+/)).filter(t=>t.trim());
  const chunks=[];for(const part of parts){if(part.length>350){chunks.push(...part.match(/.{1,300}(?:\s|$)|.{1,300}/g)||[part]);continue}const last=chunks.length-1;if(last>=0&&chunks[last].length+part.length<320)chunks[last]+=' '+part;else chunks.push(part)}
  const token=run.current;const voices=window.speechSynthesis.getVoices();const female=voices.filter(v=>/^en(?:-|$)/i.test(v.lang)&&/\b(female|zira|samantha|karen|moira|tessa|victoria|susan|hazel|sonia|aria|jenny|natasha|libby|serena|fiona|kate|ava|allison|salli|joanna|emma)\b/i.test(v.name));const voice=female.find(v=>v.lang==='en-GB'&&v.localService)||female.find(v=>v.localService)||female.find(v=>v.lang==='en-GB')||female[0];if(!voice){setError('No recognised female English voice is available on this device. Enable a female English speech voice in your device settings, then try again.');return;}
  function next(i){if(token!==run.current)return;if(i>=chunks.length){utterance.current=null;setStatus('idle');return}const u=new window.SpeechSynthesisUtterance(chunks[i]);utterance.current=u;u.lang=voice?.lang||'en-GB';if(voice)u.voice=voice;u.rate=.95;u.onend=()=>next(i+1);u.onerror=e=>{if(token!==run.current)return;utterance.current=null;setStatus('idle');setError('Audio playback stopped. Select Listen to try again.')};window.speechSynthesis.speak(u)}
  setStatus('playing');next(0);
 }
 if(!supported)return <p className="c27-listen-note">Read aloud is unavailable in this browser.</p>;
 return <div className="c27-listen-controls" aria-label="Lesson audio"><button type="button" className="canopyReadAloud" onClick={()=>{if(status==='playing'){window.speechSynthesis.pause();setStatus('paused')}else if(status==='paused'){window.speechSynthesis.resume();setStatus('playing')}else listen()}}>{status==='playing'?<Pause size={17}/>:status==='paused'?<Play size={17}/>:<Volume2 size={18}/>}<span>{status==='playing'?'Pause':status==='paused'?'Resume':'Read aloud'}</span></button>{status!=='idle'&&<button type="button" className="canopyReadAloud" onClick={stop}><Square size={15}/> Stop</button>}{error&&<span role="status">{error}</span>}</div>
}
function Lesson({cohort,module,lessonId,data,reload,tester,session,onTesterComplete}){
 const [saving,setSaving]=useState(false),[saveError,setSaveError]=useState(''),[started,setStarted]=useState(false);
 const done=new Set(data.lessons||[]);
 const open=new Set(tester?[module.id]:(data.open_modules||[]));
 if(!open.has(module.id)&&!tester)return <main className="canopyLockedModule"><Lock/><h1>This module opens with the cohort.</h1><p>Canopy releases learning week by week so everyone moves through the programme together. This module opens {fmt(data?.schedule?.module_release_dates?.[module.id])}.</p><button className="canopySecondary" onClick={()=>go('/canopy/course/she-leads')}>Back to course</button></main>;
 const index=module.lessons.findIndex(l=>l.id===lessonId),lesson=module.lessons[index];
 if(!lesson)return <main className="canopyLockedModule"><BookOpen/><h1>Lesson not found.</h1><button className="canopySecondary" onClick={()=>go('/canopy/course/she-leads')}>Back to course</button></main>;
 const next=module.lessons[index+1],prev=module.lessons[index-1];
 const activity=getCanopy2027LessonActivity(cohort.cohortKey,lesson);
 const complete=async()=>{if(saving)return;if(done.has(lesson.id)){go(next?`/canopy/course/she-leads/${module.id}/${next.id}`:`/canopy/course/she-leads/${module.id}/quiz`);return;}setSaveError('');setSaving(true);try{if(tester){onTesterComplete(lesson.id)}else{await completeCohortLesson(cohort.cohortKey,lesson.id,session);await reload()}if(next)go(`/canopy/course/she-leads/${module.id}/${next.id}`);else go(`/canopy/course/she-leads/${module.id}/quiz`)}catch(e){setSaveError(e?.message||'Progress could not be saved. Please try again.')}finally{setSaving(false)}};
 const isAsia=cohort.cohortKey==='she-leads-asia-c1-2027';const total=getCanopy2027Curriculum(cohort.cohortKey)?.modules?.reduce((n,m)=>n+m.lessons.length,0)||module.lessons.length;
 const practiceScope=!tester&&session?.user?.id?session.user.id+':'+cohort.cohortKey+':'+lesson.id:null;
 return <main className="canopyLesson c27-premium clf-lesson"><div className="canopyLessonCrumb"><button onClick={()=>go('/canopy/course/she-leads')}><ArrowLeft/> Course</button><span>Module {module.id}</span></div><div className="canopyLessonLayout clf-layout"><article>{!started&&<><LessonHero onStart={()=>{setStarted(true);window.scrollTo(0,0)}} moduleId={module.id} moduleTitle={module.title} lesson={lesson} index={index} lessonCount={total} completedCount={done.size} art={isAsia?<AsiaArt key={module.id} asset={asiaModuleArt[module.id]} eager/>:null}><LessonReadAloud key={lesson.id} lesson={lesson}/></LessonHero><LessonStepper lessons={module.lessons} currentId={lesson.id} completed={id=>done.has(id)} onLesson={id=>go(`/canopy/course/she-leads/${module.id}/${id}`)} onQuiz={()=>go(`/canopy/course/she-leads/${module.id}/quiz`)}/></>}{started&&<div style={{padding:'20px clamp(16px,4vw,56px) 0'}}><LessonReadAloud key={lesson.id} lesson={lesson}/></div>}<ProgressiveLesson lessonKey={lesson.id} started={started} onBack={()=>{setStarted(false);window.scrollTo(0,0)}} heading={lesson.title} finalAction={<div className="c27-completionAction">{saveError&&<p role="alert">{saveError}</p>}<button className="clf-start" type="button" disabled={saving} onClick={complete}>{saving?'Saving…':done.has(lesson.id)?next?'Next lesson':'Knowledge check':'Complete lesson'} <ArrowRight size={18}/></button></div>}>{index===0&&<ModuleIntroduction cohort={cohort} module={module}/>}{lesson.body.map((p,i)=><React.Fragment key={i}>{lesson.richBody?<RichLessonBlock text={p}/>:<p className={p.startsWith("Practice:")?"c27-practice":p.startsWith("Learning objective:")?"c27-objective":""}>{p}</p>}{cohort.cohortKey==='she-leads-asia-c1-2027'&&((lesson.id==='01.1'&&p.startsWith('### 2. Weather'))?<AsiaArt asset={asiaLessonArt['01.1'][1]}/>:lesson.id==='01.1'&&p.startsWith('### 3. The three building blocks')?<AsiaArt asset={asiaLessonArt['01.1'][2]}/>:lesson.id==='01.1'&&p.startsWith('### 4. Back')?<AsiaArt asset={asiaLessonArt['01.1'][0]}/>:i===1&&['01.3','01.4'].includes(lesson.id)?<AsiaArt asset={asiaLessonArt[lesson.id][0]}/>:null)}{cohort.cohortKey==='she-leads-asia-c1-2027'&&i===1&&(asiaUploadedArt[lesson.id]?<AsiaArt key={lesson.id} asset={asiaUploadedArt[lesson.id]}/>:asiaExtraArt[lesson.id]?<AsiaArt key={lesson.id} asset={asiaExtraArt[lesson.id]} direct/>:null)}{index===0&&((!lesson.richBody&&i===1)||(lesson.richBody&&(module.id==='01'?p.startsWith('### 3. The three building blocks'):p.startsWith('### 3. '))))&&<ConceptDiagram key={module.id} module={module}/>} </React.Fragment>)}<div className="canopyTakeaway c27-takeaway"><Leaf aria-hidden="true"/><div><span>KEY TAKEAWAY</span><p>{lesson.keyIdea}</p></div></div>{cohort.cohortKey!=='she-leads-asia-c1-2027'||lesson.id.endsWith('.2')?<CanopyLessonActivity key={lesson.id} moduleId={module.id} lessonId={lesson.id} activityOverride={activity}/>:null}{cohort.cohortKey==='she-leads-asia-c1-2027'&&lesson.id.endsWith('.3')&&<AsiaMatching key={lesson.id} moduleId={module.id} storageKey={practiceScope?practiceScope+':matching':null}/>} {cohort.cohortKey==='she-leads-asia-c1-2027'&&<CanopyModuleGames key={lesson.id} moduleId={module.id} lessonIndex={index} storageKey={practiceScope}/>}</ProgressiveLesson></article></div></main>;
}

function Quiz({module,cohortKey,viewer,tester,saved,onSaved}){
 const [step,setStep]=useState(0),[answers,setAnswers]=useState({}),[result,setResult]=useState(saved||null),[busy,setBusy]=useState(false),[error,setError]=useState(''),[missing,setMissing]=useState([]);
 const questions=module.lessons.map(l=>l.check);
 const submit=async e=>{
  e.preventDefault();
  if(busy||result)return;
  const unanswered=questions.map((_,i)=>i).filter(i=>answers[i]===undefined||answers[i]==='');
  if(unanswered.length){setMissing(unanswered);setError('Please answer every question before submitting.');return;}
  setMissing([]);setError('');primeCanopyFeedbackAudio();
  let score=0;questions.forEach((q,i)=>{if(Number(answers[i])===q.answer)score++});
  const next={score,total:questions.length,review:{...answers}};
  setBusy(true);
  try{
   if(!tester){await savePracticeQuiz(cohortKey,module.id,score,questions.length,viewer.session);onSaved?.({...next,module_id:module.id});}
   setResult(next);
   if(score===questions.length)playCanopyCorrectSound();else playCanopyErrorSound();
  }catch(e){setError(e?.message||'Could not save practice result. Try again.')}
  finally{setBusy(false)}
 };
 const retry=()=>{setStep(0);setAnswers({});setResult(null);setError('');setMissing([])};
 const atEnd=step===questions.length-1;
 const advance=()=>{if(answers[step]===undefined||answers[step]===''){setMissing([step]);setError('Please answer this question before submitting.');return;}setMissing([]);setError('');setStep(x=>Math.min(x+1,questions.length-1));};
 return <main className="canopyQuiz c27-modernQuiz">
  <button type="button" className="canopyBack" onClick={()=>go(`/canopy/course/she-leads/${module.id}/${module.lessons.at(-1).id}`)}><ArrowLeft/> Back to module</button>
  <section className="c27-quizStage">
   <header className="c27-quizHeading"><h1>{module.title}</h1></header>
   {!result?<form onSubmit={submit} noValidate>
    <div className="c27-quizProgress"><div className="c27-quizProgressMeta"><span>QUESTION {step+1} OF {questions.length}</span><span>{Math.round((step+1)/questions.length*100)}%</span></div><div className="c27-quizTrack" role="progressbar" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={step+1} aria-label="Quiz progress"><span style={{width:`${(step+1)/questions.length*100}%`}}/></div></div>
    {questions.map((q,i)=>i!==step?null:<fieldset key={i} className="c27-quizQuestion"><legend>{q.question}</legend><div className="c27-quizChoices">{q.options.map((o,j)=><label key={j} className={String(answers[i])===String(j)?'is-selected':''}><input type="radio" name={`q${i}`} value={j} checked={String(answers[i])===String(j)} onChange={e=>{setAnswers(prev=>({...prev,[i]:e.target.value}));setMissing([]);setError('')}}/><span>{o}</span></label>)}</div>{missing.includes(i)&&<p className="c27-quizWarning" role="alert">Please answer this question before submitting.</p>}</fieldset>)}
    {error&&!missing.includes(step)&&<p className="c27-quizWarning" role="alert">{error}</p>}
    <div className="c27-quizActions"><button type="button" className="c27-quizPrevious" disabled={step===0||busy} onClick={()=>{setStep(x=>Math.max(0,x-1));setError('');setMissing([])}}>Previous</button>{atEnd?<button className="c27-quizNext" type="submit" disabled={busy}>{busy?'Saving…':'Submit answers'} <ArrowRight/></button>:<button className="c27-quizNext" type="button" onClick={advance}>Next question <ArrowRight/></button>}</div>
   </form>:<div className="c27-quizComplete" role="status"><span className="c27-quizResultEyebrow">KNOWLEDGE CHECK COMPLETE</span><div className="c27-quizScore">{result.score}<span> / {result.total}</span></div><h2>{result.score===result.total?'Strong work.':'Keep building the foundation.'}</h2><p>{result.score===result.total?'You answered every question correctly.':'Review any concepts you missed, then try again when ready.'}</p>{cohortKey==='she-leads-asia-c1-2027'&&result.review&&<details><summary>Review your answers</summary>{questions.map((q,i)=><p key={i}><strong>{Number(result.review[i])===q.answer?'Correct':'Review'} · {q.question}</strong> — {q.explanation}</p>)}</details>}<div className="c27-quizActions"><button type="button" className="c27-quizNext" disabled={busy} onClick={retry}>Retry Quiz</button><button type="button" className="c27-quizPrevious" onClick={()=>go('/canopy/assignments')}>Go to assignments <ArrowRight/></button></div></div>}
   {tester&&<p className="c27-quizTesterNote">Tester practice only · Results are not saved.</p>}
  </section>
 </main>;
}

// Exact Cohort 2 module-result celebration sequence, not an invented 2027 set.
const C2_CELEBRATION_GIFS=[
 'https://giphy.com/embed/FBzeCJhUUVh3TedptK',
 'https://giphy.com/embed/7UyhJrObrFS5RrnASI',
 'https://giphy.com/embed/8OJFaKKr8wKJqIFtvS',
 'https://giphy.com/embed/ATe6Re9HBxmxUSK14k',
 'https://giphy.com/embed/YopgE1KtD38aDmwzV1'
];
const cohortResultCelebrationGif=id=>C2_CELEBRATION_GIFS[((Number(id)||1)-1)%C2_CELEBRATION_GIFS.length];

function Assignments({cohort,modules,data,reload,tester,session,userId}){
 const preview=tester&&cohort.cohortKey==='she-leads-asia-c1-2027';
 const [scenario,setScenario]=useState('open'),[sample,setSample]=useState({}),[clock,setClock]=useState(Date.now());
 useEffect(()=>{const t=setInterval(()=>setClock(Date.now()),15000);return()=>clearInterval(t)},[]);
 const scenarios=[['open','Actual assignments · open'],['graded','Deadline passed · marks allocated'],['passed','All modules passed'],['missing','Nothing submitted · deadline passed'],['grace','Grace period open'],['revision','Revision required'],['final-below-pass','Final result · below 80'],['closed','Closed · approaching graduation']];
 const dirty=useRef(new Set());const [drafts,setDrafts]=useState({}),[busy,setBusy]=useState(''),[message,setMessage]=useState('');
 const recoveryKey=id=>
  'womate:assignment-recovery:v1:'+
  String(userId||'')+':'+cohort.cohortKey+':'+id;

 const readRecovery=id=>{

  if(tester||!userId)return null;

  try{

   const raw=sessionStorage.getItem(recoveryKey(id));

   if(!raw)return null;

   const cached=JSON.parse(raw);

   if(!cached||
      cached.userId!==userId||
      cached.cohort!==cohort.cohortKey||
      cached.module!==id||
      !cached.draft||
      !Number.isFinite(cached.savedAt)||
      Date.now()-cached.savedAt>86400000){

    sessionStorage.removeItem(recoveryKey(id));

    return null;

   }

   return cached;

  }catch{

   return null;

  }

 };

 const storeRecovery=(id,draft)=>{

  if(tester||!userId)return;

  try{

   sessionStorage.setItem(
    recoveryKey(id),
    JSON.stringify({
     userId,
     cohort:cohort.cohortKey,
     module:id,
     savedAt:Date.now(),
     draft:{
      paragraph_response:String(
       draft.paragraph_response||''
      ).slice(0,10000),
      evidence_url:String(
       draft.evidence_url||''
      ).slice(0,1000),
      speaker_url:String(
       draft.speaker_url||''
      ).slice(0,1000)
     }
    })
   );

  }catch{

   // Manual server draft saving remains available.

  }

 };

 const removeRecovery=id=>{

  if(tester||!userId)return;

  try{

   sessionStorage.removeItem(recoveryKey(id));

  }catch{}

 };

 const [unsavedModules,setUnsavedModules]=useState([]);

 const [savedModules,setSavedModules]=useState({});

 const submissionLock=useRef(false);

 useEffect(()=>{

  const protect=event=>{

   if(dirty.current.size===0)return;

   event.preventDefault();

   event.returnValue='';

  };

  window.addEventListener('beforeunload',protect);

  return()=>window.removeEventListener(
   'beforeunload',
   protect
  );

 },[]);

 const clearDirty=id=>{

  removeRecovery(id);

  dirty.current.delete(id);

  setUnsavedModules(
   Array.from(dirty.current)
  );

 };

 const open=new Set(tester?modules.map(m=>m.id):(data.open_modules||[])),releases=data?.schedule?.module_release_dates||{};
 const speakerDates=data?.schedule?.speaker_unlock_dates||{},dueDates=data?.schedule?.assignment_due_dates||{};
 useEffect(()=>{

  const recovered={};

  const serverDrafts=Object.fromEntries(
   (data.drafts||[]).map(d=>[
    d.module_id,
    {
     paragraph_response:d.paragraph_response||'',
     evidence_url:d.evidence_url||'',
     speaker_url:d.speaker_url||''
    }
   ])
  );

  const openModules=new Set(data.open_modules||[]);

  for(const m of modules){

   const latestSubmission=(data.submissions||[])
    .filter(s=>s.module_id===m.id)
    .sort((a,b)=>b.attempt-a.attempt)[0];

   const editable=!latestSubmission||
    (
     ['needs_revision','revision_required']
      .includes(latestSubmission.status)&&
     Number(latestSubmission.attempt)<3
    );

   const deadline=data?.schedule?.assignment_grace_dates?.[m.id]
    ||data?.schedule?.assignment_due_dates?.[m.id];

   if(!editable){

    removeRecovery(m.id);

    dirty.current.delete(m.id);

    continue;

   }

   if(!openModules.has(m.id)||
      (deadline&&Date.now()>Date.parse(deadline)))continue;

   const cached=readRecovery(m.id);

   if(!cached)continue;

   const saved=(data.drafts||[])
    .find(d=>d.module_id===m.id);

   const serverTime=Date.parse(saved?.updated_at||'');

   if(Number.isFinite(serverTime)&&
      serverTime>=cached.savedAt){

    removeRecovery(m.id);

    continue;

   }

   recovered[m.id]=cached.draft;

   dirty.current.add(m.id);

  }

  setDrafts(old=>({

   ...serverDrafts,

   ...recovered,

   ...Object.fromEntries(
    Object.entries(old).filter(
     ([id])=>dirty.current.has(id)
    )
   )

  }));

  setUnsavedModules(Array.from(dirty.current));

 },[
  cohort.cohortKey,
  userId,
  data.drafts,
  data.submissions
 ]);
 const latest=id=>{if(!preview)return (data.submissions||[]).filter(s=>s.module_id===id).sort((a,b)=>b.attempt-a.attempt)[0];if(sample[id])return sample[id];const i=Number(id)-1,marks=[88,92,85,96,90],breakdowns=[[23,21,44],[24,23,45],[21,22,42],[24,24,48],[23,22,45]];if(scenario==='passed'||(scenario==='graded'&&i<2)||(scenario==='closed'&&i<3))return {status:'approved',score:marks[i],paragraph_mark:breakdowns[i][0],practical_mark:breakdowns[i][1],speaker_mark:breakdowns[i][2],attempt:1,feedback:'Strong application of the module concepts with clear practical evidence.'};if(scenario==='graded'&&i===2)return {status:'submitted',attempt:1};if(scenario==='final-below-pass'&&i===0)return {status:'rejected',attempt:2,score:70,paragraph_mark:19,practical_mark:18,speaker_mark:33,revision_parts:[],feedback:'Final review completed. Your response demonstrates understanding, but the evidence and application did not meet the 80/100 pass mark.',paragraph_response:'A revised response with additional community context.'};if(scenario==='revision'&&i===0)return {status:'revision_required',attempt:1,score:65,paragraph_mark:17,practical_mark:18,speaker_mark:30,revision_parts:['paragraph'],evidence_url:'https://example.com/preview/practical',speaker_url:'https://example.com/preview/speaker',feedback:'Strengthen your analysis with a specific community example and explain how your response addresses the identified climate risk.',paragraph_response:'My initial response identifies the climate risk and proposes a local adaptation response.'};return null};
 const revisionFields={paragraph:'paragraph_response',practical:'evidence_url',speaker:'speaker_url'};
 const requestedParts=id=>{const sub=latest(id);return cohort.cohortKey==='she-leads-asia-c1-2027'&&['needs_revision','revision_required'].includes(sub?.status)&&Array.isArray(sub.revision_parts)&&sub.revision_parts.length?sub.revision_parts:Object.keys(revisionFields)};
 const draftOf=id=>{const sub=latest(id);const prior={paragraph_response:sub?.paragraph_response||sub?.response||'',evidence_url:sub?.evidence_url||'',speaker_url:sub?.speaker_url||''};const revision=['needs_revision','revision_required'].includes(sub?.status);const draft={...(revision?prior:{paragraph_response:'',evidence_url:'',speaker_url:''}),...drafts[id]};if(revision)for(const [part,field] of Object.entries(revisionFields))if(!requestedParts(id).includes(part))draft[field]=prior[field];return draft;};
 const change=(id,field,value)=>{

  if(submissionLock.current||!requestedParts(id).includes(Object.keys(revisionFields).find(k=>revisionFields[k]===field)))return;

  const next={
   ...draftOf(id),
   [field]:value
  };

  dirty.current.add(id);

  setUnsavedModules(
   Array.from(dirty.current)
  );

  setSavedModules(previous=>({
   ...previous,
   [id]:null
  }));

  setDrafts(old=>({
   ...old,
   [id]:next
  }));

  storeRecovery(id,next);

 };
 const wordCount=id=>String(draftOf(id).paragraph_response||'').trim().split(/\s+/).filter(Boolean).length;
 const validUrl=x=>{try{const raw=String(x||'');const url=new URL(raw);if(url.protocol!=='https:')return false;if(cohort.cohortKey!=='she-leads-asia-c1-2027')return true;return !url.username&&!url.password&&!raw.includes('\\')&&/^https:\/\/[a-z0-9]([a-z0-9.-]*[a-z0-9])?(:[0-9]{1,5})?([/?#][^\s]*)?$/i.test(raw)}catch{return false}};
 const save=async m=>{

  if(submissionLock.current||busy)return;

  if(preview){

   clearDirty(m.id);

   setSavedModules(previous=>({
    ...previous,
    [m.id]:Date.now()
   }));

   setMessage('Preview draft saved in this session only.');

   return;

  }

  if(tester)return;

  const d={...draftOf(m.id)};

  submissionLock.current=true;

  setBusy('save-'+m.id);

  setMessage('');

  try{

   await saveCohortAssignmentDraft(
    cohort.cohortKey,
    m.id,
    d,
    session
   );

   clearDirty(m.id);

   setSavedModules(previous=>({
    ...previous,
    [m.id]:Date.now()
   }));

   setMessage(
    'Progress saved. Your draft does not use a submission attempt.'
   );

  }catch(e){

   setMessage(
    'Could not save: '+
    (e?.message||'Please retry.')
   );

  }finally{

   submissionLock.current=false;

   setBusy('');

  }

 };


 const send=async m=>{

  if((tester&&!preview)||
     busy||
     submissionLock.current)return;

  const d={...draftOf(m.id)};

  const previous=latest(m.id);

  const attempts=Number(previous?.attempt||0);

  setMessage('');

  if(attempts>=3){

   setMessage(
    'All three assignment attempts have been used. Contact WOMATE for guidance.'
   );

   return;

  }

  if(previous&&
     !['needs_revision','revision_required'].includes(previous.status)){

   setMessage(
    'This assignment is not currently available for another submission.'
   );

   return;

  }

  if(wordCount(m.id)<80||
     String(d.paragraph_response||'').length>10000){

   setMessage(
    'Write at least 80 words and no more than 10,000 characters in Part 01.'
   );

   return;

  }

  if(!validUrl(d.evidence_url)||
     !validUrl(d.speaker_url)){

   setMessage(
    'Add valid HTTPS evidence links for Parts 02 and 03.'
   );

   return;

  }

  if(!preview){

   if(!speakerDates[m.id]||!dueDates[m.id]){

    setMessage(
     'The speaker challenge and deadline are not yet published. Save your progress instead.'
    );

    return;

   }

   const deadline=data?.schedule?.assignment_grace_dates?.[m.id]
    ||dueDates[m.id];

   const speakerTime=Date.parse(speakerDates[m.id]);

   const deadlineTime=Date.parse(deadline);

   if(!Number.isFinite(speakerTime)||
      !Number.isFinite(deadlineTime)){

    setMessage('The assignment schedule could not be verified.');

    return;

   }

   if(Date.now()<speakerTime){

    setMessage('The speaker challenge is not open yet.');

    return;

   }

   if(!assignmentWindowState(cohort.cohortKey,data.schedule,m.id,Date.now()).open){

    setMessage('The submission window is closed. Check the scheduled grace periods.');

    return;

   }

  }

  const confirmed=window.confirm(
   'Submit Module '+m.id+' for review? '+
   'This will use attempt '+(attempts+1)+' of 3. '+
   'Check that all evidence links can be opened by your reviewer.'
  );

  if(!confirmed)return;

  if(preview){

   setSample(previousSample=>({
    ...previousSample,
    [m.id]:{
     ...d,
     status:'submitted',
     attempt:attempts+1
    }
   }));

   clearDirty(m.id);

   setMessage(
    'Preview submission received. No live records changed.'
   );

   return;

  }

  submissionLock.current=true;

  setBusy('send-'+m.id);

  try{

   // Preserve the learner's work before final submission.

   await saveCohortAssignmentDraft(
    cohort.cohortKey,
    m.id,
    d,
    session
   );

   clearDirty(m.id);

   setSavedModules(previousSaved=>({
    ...previousSaved,
    [m.id]:Date.now()
   }));

   await submitCohortAssignmentV2(
    cohort.cohortKey,
    m.id,
    d,
    session
   );

   try{

    await reload();

    setMessage(
     'Assignment submitted successfully. WOMATE will review your work.'
    );

   }catch{

    setMessage(
     'Submission received. Refresh your assignment page to update its status.'
    );

   }

  }catch(e){

   setMessage(
    e?.message||
    'Submission could not be confirmed. Check your submission status before retrying.'
   );

  }finally{

   submissionLock.current=false;

   setBusy('');

  }

 };
 return <section className="ca-page ca-pageEditorial">
  <div className="ca-head"><h1>Assignments</h1>{cohort.cohortKey==='she-leads-asia-c1-2027'?<div className="c27-marking-summary"><span>Paragraph <strong>25</strong></span><span>Practical <strong>25</strong></span><span>Speaker challenge <strong>50</strong></span><span>Pass mark <strong>80/100</strong></span></div>:<p>Complete your paragraph response, practical evidence and speaker challenge.</p>}</div>
  {preview&&<div className="ca-feedback" style={{display:'flex',gap:12,alignItems:'center',flexWrap:'wrap'}}><label>Asia tester scenario <select value={scenario} onChange={e=>{dirty.current.clear();setUnsavedModules([]);setSavedModules({});setDrafts({});setSample({});setScenario(e.target.value);setMessage('')}}>{scenarios.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></label><small>Actual assignment interface · local preview only</small></div>}
  {cohort.cohortKey==='she-leads-asia-c1-2027'
 &&['01','02','03','04','05'].every(id=>{

  const record=latest(id);

  return record&&
   record.status==='approved'&&
   record.score!=null&&
   Number(record.score)>=80&&
   Number(record.score)<=100;

 })&&

 <AsiaAssessmentCelebration
  allModules
  preview={preview}
 />

}
  <div className="ca-stack">{modules.map(m=>{
   const unlocked=open.has(m.id),sub=latest(m.id),d=draftOf(m.id);
   if(!unlocked&&!tester)return <article className="ca-card" key={m.id}><div className="ca-card-head"><div><small>MODULE {m.id}</small><h2>{m.assignment.title}</h2></div><div className="ca-dates"><span>Opens {fmt(releases[m.id])}</span><strong>Locked</strong></div></div><p className="ca-locked">This assignment opens with Module {Number(m.id)}.</p></article>;
   const approved=sub?.status==='approved'||sub?.status==='completed';
   const revision=sub?.status==='needs_revision'||sub?.status==='revision_required';
   const speakerScheduled=Boolean(speakerDates[m.id]&&dueDates[m.id]);
   const windowState=assignmentWindowState(cohort.cohortKey,data.schedule,m.id,clock);
   const speakerOpen=preview||speakerScheduled&&clock>=Date.parse(speakerDates[m.id]);const deadline=preview?(data?.schedule?.assignment_grace_dates?.[m.id]||dueDates[m.id]):Number.isFinite(windowState.end)?new Date(windowState.end).toISOString():dueDates[m.id];const expired=preview?['graded','missing','closed','final-below-pass'].includes(scenario):windowState.expired;const grace=preview?scenario==='grace':windowState.grace;const blocked=!preview&&cohort.cohortKey===ASIA_COHORT&&Boolean(dueDates[m.id])&&!windowState.open&&!expired;const canWrite=(!tester||preview)&&!expired&&(!sub||(revision&&sub.attempt<3));const parts=[wordCount(m.id)>=80,validUrl(d.evidence_url),speakerOpen&&validUrl(d.speaker_url)];const count=parts.filter(Boolean).length;const ready=canWrite&&wordCount(m.id)>=80&&String(d.paragraph_response||'').length<=10000&&validUrl(d.evidence_url)&&validUrl(d.speaker_url)&&speakerOpen&&!expired&&(preview||windowState.open);
   if(
    cohort.cohortKey==='she-leads-asia-c1-2027'
    &&approved&&sub.score!=null
   )return <article
    className="ca-card c27-asiaPassed"
    key={m.id}>

    <header className="c27-passedHeading">

     <div>

      <small>MODULE {m.id}</small>

      <h2>{m.title}</h2>

     </div>

    </header>

    <AsiaAssignmentResult
     submission={sub}
     celebrationUrl={cohortResultCelebrationGif(m.id)}
     preview={preview}
    />



   </article>;

   if(approved&&sub.score!=null)return <article className="ca-card ca-archive-row ca-result-card" key={m.id}><div className="ca-archive-title ca-result-title"><small>MODULE {m.id}</small><h2>{m.title}</h2><span className="ca-result-ready">Your result is ready · Passed</span></div><div className="ca-archive-score ca-result-score"><span>FINAL SCORE</span><strong>{sub.score}/100</strong></div><div className="ca-archive-remark ca-result-remark"><span>REMARKS</span><p>{sub.feedback||'Reviewed and approved by WOMATE.'}</p></div><div className="ca-archive-celebration ca-result-gif"><iframe loading="lazy" title={'Celebrating your Module '+m.id+' result'} src={cohortResultCelebrationGif(m.id)} allow="fullscreen"/></div></article>;
   if(expired&&sub&&sub.score!=null&&Number(sub.score)<80&&!revision)return <article className="ca-card ca-result-card ca-finalBelowPass" key={m.id}>
    <div className="ca-finalResultLayout">
     <header className="ca-finalResultIdentity">
      <small>MODULE {m.id}</small>
      <h2>{m.title}</h2>
      <span className="ca-finalBelowPassStatus">Not passed</span>
     </header>
     <div className="ca-finalBelowPassScore"><strong>{sub.score}<span>/100</span></strong><small>Pass mark 80</small></div>
     <div className="ca-finalResultReview">
      {cohort.cohortKey==='she-leads-asia-c1-2027'
       ?<AsiaAssignmentResult submission={sub} preview={preview}/>
       :<details className="c27-asiaResultDisclosure"><summary className="c27-asiaResultDisclosureToggle">Assessment details</summary><div className="c27-asiaResultFeedback"><h4>Reviewer feedback</h4><p>{sub.feedback||'No reviewer comments recorded.'}</p></div></details>}
     </div>
    </div>
   </article>;
   if(expired&&!sub)return <article className="ca-card ca-result-card ca-missed-result-card" key={m.id}><div className="ca-result-title"><small>MODULE {m.id}</small><h2>{m.title}</h2><span className="ca-result-ready">Submission window closed</span></div><div className="ca-result-score"><span>FINAL SCORE</span><strong>0/100</strong></div><div className="ca-missed-result-note"><strong>No submission received</strong><p>The submission deadline and any applicable grace period have passed. Keep going — submit your next module assignment on time so WOMATE can review and count your work.</p></div></article>;
   return <article className="ca-card" key={m.id}>
    <div className="ca-card-head"><div><small>MODULE {m.id}</small><h2>{m.assignment.title}</h2></div><div className="ca-dates"><span>{dueDates[m.id]?'Due '+new Date(dueDates[m.id]).toLocaleString('en-GB',{timeZone:'UTC'})+' GMT':'Week '+Number(m.id)}</span>{sub&&<strong>Attempt {sub.attempt} of 3</strong>}</div></div>
    {grace&&<div className="ca-feedback ca-revision"><span style={{display:"block",marginBottom:6}}>Grace period open</span><strong style={{display:"block"}}>Submit before the published grace deadline: {deadline?new Date(deadline).toLocaleString('en-GB',{timeZone:'UTC'})+' GMT':'Not published'}. {preview?'Simulated lifecycle state.':''}</strong></div>}
    {blocked&&<div className="ca-feedback" role="status"><strong>Submission temporarily closed</strong><p>{windowState.next?'Next grace period: '+new Date(windowState.next.start).toLocaleString('en-GB',{timeZone:'UTC'})+' – '+new Date(windowState.next.end).toLocaleString('en-GB',{timeZone:'UTC'})+' UTC. You may save your draft until submissions reopen.':'Check your published schedule.'}</p></div>}
    {revision&&
 <div className="ca-revisionNotice" role="status"><strong>Revision requested</strong><span>{Math.max(0,3-Number(sub?.attempt||0))} submission attempts remaining</span></div>
}
<div className="ca-threefold">
     <div><b>01</b><h3>Paragraph response</h3><p>{m.assignment.prompt}</p></div>
     <div className="ca-asia-practical"><b>02</b><h3>{m.assignment.practicalTitle||'Practical challenge'}</h3><p>{m.assignment.practical||'Complete your module-specific applied task. Keep evidence of your work and share it using a viewable HTTPS file or project link.'}</p>{m.assignment.practicalInstructions&&<p className="c27-practical-instructions">{m.assignment.practicalInstructions}</p>}{m.assignment.practicalHref&&<button type="button" className="canopySecondary canopyCompactCanvasAction" onClick={()=>go(m.assignment.practicalHref)}>{m.assignment.practicalActionLabel||'Open activity'}</button>}</div>
     <div><b>03</b><h3>Speaker challenge</h3><p>Follow the challenge set by the approved speaker for this module. Share a viewable HTTPS link to the required work after WOMATE publishes the instructions. Links from any social media platform or other accessible sharing service are accepted, subject to the speaker's challenge requirements.</p></div>
    </div>
    {cohort.cohortKey!=='she-leads-asia-c1-2027'&&m.assignment.reviewGuide&&<details className="ca-feedback"><summary>Submission quality checklist</summary><ul>{m.assignment.reviewGuide.map(item=><li key={item}>{item}</li>)}</ul><p>Use this guidance to review your work. Official assessment rules remain unchanged.</p></details>}
    {cohort.cohortKey==='she-leads-asia-c1-2027'
 &&sub&&!approved&&sub.score!=null&&

 <AsiaAssignmentResult
  submission={sub}
     celebrationUrl={cohortResultCelebrationGif(m.id)}
  preview={preview}
 />

}

{sub&&!approved&&
 !(cohort.cohortKey==='she-leads-asia-c1-2027'
 &&sub.score!=null)&&<div className="ca-status"><div><span>Status</span><strong>{String(sub.status||'submitted').replaceAll('_',' ')}</strong></div>{sub.score!=null&&<div><span>Score</span><strong>{sub.score}/100</strong></div>}{sub.feedback&&<div className="ca-feedback"><span>Reviewer remarks</span><strong>{sub.feedback}</strong></div>}</div>}
    {approved&&sub.score!=null&&<section className="ca-archive-row ca-result-card" aria-label={'Module '+m.id+' reviewed result'}>
     <div className="ca-archive-title ca-result-title"><small>MODULE {m.id}</small><h2>{m.title}</h2><span className="ca-result-ready">Your result is ready</span></div>
     <div className="ca-archive-score ca-result-score"><span>FINAL SCORE</span><strong>{sub.score}/100</strong></div>
     <div className="ca-archive-remark ca-result-remark"><span>REMARKS</span><p>{sub.feedback||sub.score_band||'Your assignment has been reviewed and completed by WOMATE.'}</p></div>
     <div className="ca-archive-celebration ca-result-gif" aria-label="Celebration"><iframe loading="lazy" title={'Celebrating your Module '+m.id+' result'} src={cohortResultCelebrationGif(m.id)} allow="fullscreen"/></div>
    </section>}
    {canWrite||(tester&&!preview)?<div className="ca-form c27-assignmentForm"><div className="ca-assignment-progress"><div className="ca-assignment-progress-head"><strong>{count} of 3 required parts ready</strong><span>{3-count} remaining</span></div><div className="ca-assignment-progress-track" role="progressbar" aria-valuenow={count} aria-valuemin={0} aria-valuemax={3}><span style={{width:count/3*100+'%'}}/></div><div className="ca-assignment-progress-parts">{['Paragraph','Practical task','Speaker challenge'].map((p,i)=><span key={p} className={parts[i]?'ready':i===2&&!speakerOpen?'locked':''}>{parts[i]?'✓':i===2&&!speakerOpen?'LOCKED':String(i+1).padStart(2,'0')} {p}</span>)}</div></div>
     <label>Part 01 · Paragraph response <span>{requestedParts(m.id).includes('paragraph')?wordCount(m.id)+' words':'Retained · not editable'}</span>
       <textarea rows="8" maxLength={10000} value={d.paragraph_response||''} disabled={(tester&&!preview)||Boolean(busy)||!requestedParts(m.id).includes('paragraph')} onChange={e=>change(m.id,'paragraph_response',e.target.value)} placeholder="Write your response to this week's approved module prompt…"/>
     </label>
     <label>Part 02 · {m.assignment.practicalLinkLabel||'Practical evidence link'} {!requestedParts(m.id).includes('practical')&&<small>Retained · not editable</small>}
       <input type="url" maxLength={1000} value={d.evidence_url||''} disabled={(tester&&!preview)||Boolean(busy)||!requestedParts(m.id).includes('practical')} onChange={e=>change(m.id,'evidence_url',e.target.value)} placeholder="https://… (shareable file or project link)"/>
     </label>
     <details className="c27-drive-guide"><summary>How to share your practical evidence</summary><ol><li>Upload your finished work to Google Drive, OneDrive, Dropbox, Box, iCloud Drive or another cloud-storage service. Open its sharing settings.</li><li>Create a view-only link that your reviewer can open without requesting access.</li><li>Copy the link and test it in a private browser window. Share only assignment evidence that is safe to make available by link.</li></ol><a href="https://youtu.be/DxpkYuSxxic" target="_blank" rel="noopener noreferrer">Google Drive example: watch the Canopy guide</a><p><a href="https://support.google.com/drive/answer/2494822" target="_blank" rel="noopener noreferrer">Google Drive sharing instructions</a></p></details>
     <label>Part 03 · Speaker challenge link {!requestedParts(m.id).includes('speaker')&&<small>Retained · not editable</small>}
       <input type="url" maxLength={1000} value={d.speaker_url||''} disabled={(tester&&!preview)||!speakerOpen||Boolean(busy)||!requestedParts(m.id).includes('speaker')} onChange={e=>change(m.id,'speaker_url',e.target.value)} placeholder="https://… (social media post or shareable link)"/>
     </label>
     <details className="c27-drive-guide"><summary>How to share your speaker challenge</summary><p>Use any social media platform, including LinkedIn, Facebook, Instagram, TikTok, YouTube, X, Threads or another service. You may also use an accessible cloud-storage link if the challenge permits it. Copy the direct link to your work and make sure your reviewer can view it. Avoid sharing sensitive information publicly.</p></details>
     {speakerScheduled&&!speakerOpen&&<p role="status">You can save a draft now. Final submission opens with the speaker challenge.</p>}{expired&&<p role="status">The submission deadline has passed. Contact WOMATE support for guidance.</p>}{!speakerScheduled&&<p className="ca-awaiting-review">Speaker challenge pending. You can save a draft.</p>}
     {speakerDates[m.id]&&<p className="ca-assignment-progress-note">Speaker challenge opens {new Date(speakerDates[m.id]).toLocaleString('en-GB',{timeZone:'UTC'})} GMT.</p>}
     {dueDates[m.id]&&<p className="ca-assignment-progress-note">Due {new Date(dueDates[m.id]).toLocaleString('en-GB',{timeZone:'UTC'})} GMT.</p>}
     <div className="c27-draft-status" role="status"
 style={{fontSize:12,lineHeight:1.5,margin:'6px 0'}}>

 {unsavedModules.includes(m.id)
  ?'Unsaved changes - use Save Progress for permanent storage.'
  :savedModules[m.id]
   ?'Progress saved at '+new Date(
     savedModules[m.id]
    ).toLocaleTimeString([],{
     hour:'2-digit',
     minute:'2-digit'
    })
   :''}

</div>
<div className="ca-assignment-form-actions">
       <button type="button" disabled={(tester&&!preview)||Boolean(busy)} onClick={()=>save(m)}>{busy==='save-'+m.id?'Saving…':'Save Progress'}</button>
       <button type="button" disabled={!ready||Boolean(busy)} onClick={()=>send(m)}>{busy==='send-'+m.id?'Submitting…':revision?'Submit revision':'Submit final assignment'}</button>
     </div>

    </div>:!approved?<p className="ca-locked">{revision?'Revision window is closed.':sub?'Submitted. WOMATE will notify you when feedback or a revision request is ready.':'Submission window closed.'}</p>:null}
   </article>;
  })}</div>
  {message&&<div className="ca-toast" role="status">{message}</div>}
 </section>;
}

function Progress({modules,data,done}){
 const completed=modules.flatMap(m=>m.lessons).filter(x=>done.has(x.id)).length,total=modules.reduce((n,m)=>n+m.lessons.length,0),pct=total?Math.round(completed/total*100):0;
 const submitted=new Set((data.submissions||[]).map(s=>s.module_id));
 return <main className="canopyProgressPage"><div className="canopyPageHead"><h1>Progress</h1></div><section className="canopyProgressHero"><div><strong>{pct}%</strong><span>lesson completion</span></div><div><strong>{completed}/{total}</strong><span>lessons</span></div><div><strong>{submitted.size}/{modules.length}</strong><span>assignments submitted</span></div></section><Journey modules={modules} done={done}/><section className="canopyProgressModules">{modules.map(m=>{const n=m.lessons.filter(l=>done.has(l.id)).length,mp=Math.round(n/m.lessons.length*100);return <article key={m.id}><span>{m.id}</span><div><h3>{m.title}</h3><div className="canopyLine"><span style={{width:`${mp}%`}}/></div><small>{n}/{m.lessons.length} lessons · {submitted.has(m.id)?'assignment submitted':'assignment pending'}{data.quizzes?.find(q=>q.module_id===m.id)?' · Practice quiz '+data.quizzes.find(q=>q.module_id===m.id).score+'/'+data.quizzes.find(q=>q.module_id===m.id).total:''}</small></div><strong>{mp}%</strong></article>})}</section></main>;
}

function Impact({modules,data,done}){
 return <main className="canopyProgressPage"><div className="canopyPageHead"><span className="canopyEyebrow">MY CANOPY</span><h1>Impact profile</h1><p>Your evidence grows as your WOMATE work is reviewed.</p></div><Journey modules={modules} done={done}/><section className="canopyProgressModules">{modules.map(m=>{const n=m.lessons.filter(l=>done.has(l.id)).length;const sub=(data.submissions||[]).filter(s=>s.module_id===m.id).sort((a,b)=>b.attempt-a.attempt)[0];return <article key={m.id}><span>{m.id}</span><div><h3>{m.title}</h3><div className="canopyLine"><span style={{width:`${Math.round(n/m.lessons.length*100)}%`}}/></div><small>{n}/{m.lessons.length} lessons · {sub?.status==='approved'?'reviewed evidence approved':sub?'assignment '+String(sub.status).replaceAll('_',' '):'evidence pending'}</small></div><strong>{sub?.status==='approved'?<CheckCircle2/>:''}</strong></article>})}</section></main>;
}

function Resources2027({cohortKey,modules,viewer,tester}){
 const [query,setQuery]=useState(''),[moduleFilter,setModuleFilter]=useState('all');
 const groups=modules.map(m=>({...m,items:getCanopy2027LessonSources(cohortKey,m.id)}));
 const isAsia=cohortKey==='she-leads-asia-c1-2027';
 const term=query.trim().toLowerCase();
 const matches=r=>!term||[r.title,r.type,r.note,r.author].some(v=>String(v||'').toLowerCase().includes(term));
 const visible=groups.filter(m=>moduleFilter==='all'||m.id===moduleFilter).map(m=>({...m,items:m.items.filter(matches)})).filter(m=>m.items.length);
 const total=groups.reduce((sum,m)=>sum+m.items.length,0);
 const guides=isAsia?[{title:'Participant handbook',type:'Programme guide',note:'Your programme journey, expectations and participation guidance.',url:'/assets/canopy/asia/participant-handbook.html'},{title:'Academic review and assessment guide',type:'Academic review',note:'Lesson review notes. All 20 Asia lessons and the assessment/game manual review approved on 17 December 2026.',url:'/assets/canopy/asia/academic-review.html'}]:[];
 const shownGuides=moduleFilter==='all'?guides.filter(matches):[];
 const count=visible.reduce((sum,m)=>sum+m.items.length,0)+shownGuides.length;
 function ResourceRow({item}){return <div className="c27-resource-entry"><a href={item.url} target="_blank" rel="noopener noreferrer"><span>{item.title}</span><ExternalLink size={17} aria-hidden="true"/><span className="c27-library-sr"> (opens in a new tab)</span></a></div>}
 return <main className={"canopyResources c27-library c27-library-compact"+(isAsia?" c27-library-asia":"")}><header className="c27-library-hero"><div><h1>Learning resources.</h1></div><div className="c27-library-count"><strong>{total+guides.length}</strong><span>Resources · {modules.length} modules</span></div></header><div className="c27-library-tools"><label>Search the library<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search titles, topics or sources"/></label><label>Filter by module<select value={moduleFilter} onChange={e=>setModuleFilter(e.target.value)}><option value="all">All modules</option>{modules.map(m=><option key={m.id} value={m.id}>Module {m.id} · {m.title}</option>)}</select></label></div><p className="c27-library-results" role="status">{count} {count===1?'resource':'resources'} shown</p>{isAsia&&moduleFilter==='all'&&!tester&&<CanopyStaffHandbooks viewer={viewer} embedded participant/>}{shownGuides.length>0&&<section className="c27-library-section"><h2>Programme essentials</h2><div className="c27-resource-directory">{shownGuides.map(r=><ResourceRow key={r.url} item={r}/>)}</div></section>}{visible.map(m=><section key={m.id} className="c27-library-section"><div className="c27-library-heading"><h2>{m.title}</h2></div><div className="c27-resource-directory">{m.items.map((r,i)=><ResourceRow key={r.url+'-'+i} item={r}/>)}</div></section>)}{count===0&&<div className="c27-library-empty"><h2>No matching resources</h2><p>Try a different search or reset the module filter.</p><button type="button" onClick={()=>{setQuery('');setModuleFilter('all')}}>Clear filters</button></div>}</main>;
}
function LockedArea({title,copy,icon:Icon=Lock}){
 return <main className="canopyCoursePage"><section className="canopyCourseHero"><div><span className="canopyEyebrow">SHE LEADS CLIMATE MENTORSHIP</span><h1>{title}</h1></div></section><section className="canopyLockedState"><Icon/><div><h2>{title}</h2><p>{copy}</p></div></section></main>;
}

function AsiaCertificate({viewer,cohortKey,data,tester}){
 const readiness=useAsiaGraduationReadiness({viewer,cohortKey,tester});
 const [review,setReview]=useState({loading:!tester,info:null,error:''});
 const [refresh,setRefresh]=useState(0);
 useEffect(()=>{let active=true;if(tester)return;setReview({loading:true,info:null,error:''});get2027Graduation(cohortKey,viewer.session).then(info=>{if(!info||typeof info.approved!=='boolean'||typeof info.can_enter!=='boolean')throw Error('Invalid graduation response');if(active)setReview({loading:false,info,error:''})}).catch(()=>{if(active)setReview({loading:false,info:null,error:'WOMATE could not verify your certificate status.'})});return()=>{active=false}},[cohortKey,viewer?.user?.id,viewer?.session?.access_token,tester,refresh]);
 const verified=tester?{lessons:new Set((data.lessons||[]).filter(id=>/^0[1-5][.][1-4]$/.test(id))).size,assignments:0,attendance:0,required_lessons:20,required_assignments:3,required_attendance:3,selection_code_verified:null,active_membership:null,eligible:false}:readiness.data;
 const cert=!tester&&!readiness.loading&&!readiness.error&&verified?.eligible===true&&!review.loading&&!review.error&&review.info?.approved===true&&review.info?.can_enter===true&&review.info?.credential_code&&review.info?.certificate_url?{...data.certificate,drive_url:review.info.certificate_url,credential_code:review.info.credential_code}:null;
 const date=review.info?.graduation_date||data.schedule?.graduation_date||canopyPost2026Runtime(cohortKey)?.graduationDate;
 const dateLabel=date?new Date(date+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}):'To be confirmed';
 const cards=[
  ['LEARNING',verified?.lessons,verified?.required_lessons,'lessons',BookOpen,'Complete all twenty lessons in the course.'],
  ['ASSIGNMENTS',verified?.assignments,verified?.required_assignments,'approved',ClipboardCheck,'At least three approved at 80/100.'],
  ['LIVE ATTENDANCE',verified?.attendance,verified?.required_attendance,'sessions',CalendarCheck,'At least three live sessions, with attendance verified by WOMATE.']
 ];
 const reload=()=>{readiness.refresh();setRefresh(x=>x+1)};
 const checks=[
 ['Selection code',verified?.selection_code_verified===true?'Verified':verified?.selection_code_verified===false?'Pending':'Awaiting verification',verified?.selection_code_verified===true],
 ['Cohort membership',verified?.active_membership===true?'Active':verified?.active_membership===false?'Not active':'Awaiting verification',verified?.active_membership===true],
 ['Final eligibility verification',review.info?.approved?'Verified':review.loading||review.error||tester?'Awaiting verification':'Pending',review.info?.approved===true]
 ];
 return <main className="c27-cert">
 <header className="c27-cert-header"><div><h1>Certificates</h1></div>{!tester&&<button className="c27-cert-refresh" type="button" disabled={readiness.loading||review.loading} onClick={reload}>Refresh</button>}</header>
 {tester&&<p role="status" className="c27-cert-notice">Tester preview · Lesson progress is local. Official eligibility and certificates are not simulated.</p>}
 {!tester&&(readiness.loading||review.loading)&&<p role="status" className="c27-cert-notice">Verifying your records…</p>}
 {!tester&&(readiness.error||review.error)&&<p role="alert" className="c27-cert-notice">{readiness.error||review.error} <button type="button" onClick={reload}>Retry</button></p>}
 <section className="c27-cert-progress" aria-label="Academic progress"><h2>Academic requirements</h2><div className="c27-cert-metrics">{cards.map(([label,actual,total,unit,Icon,copy])=>{const known=Number.isInteger(actual)&&Number.isInteger(total)&&total>0;const done=known&&actual>=total;return <div key={label} className="c27-cert-metric"><div className="c27-cert-metric-label">{done?<Check size={18}/>:<Icon size={18}/>}<span>{label}</span></div><div className="c27-cert-count">{known?<><strong>{actual}<span>/{total}</span></strong><small>{unit}{label==='ASSIGNMENTS'?' · 80/100 minimum':''}</small></>:<small>Awaiting verification</small>}</div>{known&&<progress aria-label={label} value={Math.min(actual,total)} max={total}/>}</div>})}</div></section>
 <section className="c27-cert-checks" aria-label="Verification status"><h2>Verification</h2>{checks.map(([label,status,done])=><div className="c27-cert-check" key={label}><span className="c27-cert-check-name"><ShieldCheck size={18}/>{label}</span><span className={'c27-cert-status'+(done?' is-verified':'')}>{done&&<Check size={15}/>} {status}</span></div>)}</section>
 <section className="c27-cert-graduation"><div className="c27-cert-grad-icon"><GraduationCap size={30}/></div><div><small>GRADUATION</small><h2>{dateLabel}</h2></div><a href="/canopy/graduation" onClick={e=>{e.preventDefault();go('/canopy/graduation')}}>Graduation page <ArrowRight size={17}/></a></section>
 <section className="c27-cert-issued"><Award size={26}/><div>{cert?<><h2>Your certificate is ready.</h2><p>{cert.title||'She Leads Climate Mentorship'} · {cert.issued_at?new Date(cert.issued_at).toLocaleDateString('en-GB'):'Issued by WOMATE'}</p><p>Verification ID: <strong>{cert.credential_code}</strong> · <a href={'/verify?id='+encodeURIComponent(cert.credential_code)}>Verify on WOMATE</a></p><a href={cert.drive_url} target="_blank" rel="noopener noreferrer">View certificate <ExternalLink size={15}/></a></>:<><h2>{tester?'Certificate preview only':readiness.loading||review.loading||readiness.error||review.error?'Certificate status awaiting verification':'No certificate available yet.'}</h2><p>{tester?'No official certificate is issued in tester mode.':'Certificate available after WOMATE approval and graduation.'}</p></>}</div></section>
 </main>;
}

function Certificate({data}){
 const cert=data.certificate;
 return <main className="canopyProgressPage"><div className="canopyPageHead"><span className="canopyEyebrow">CREDENTIAL</span><h1>Certificates</h1></div>{cert?.drive_url?<section className="canopyLockedState"><Award/><div><h2>Your verified certificate is ready.</h2><p>WOMATE has issued your cohort certificate.</p>{cert.credential_code&&<p>Credential ID: <strong>{cert.credential_code}</strong> · <a href={'/verify?id='+encodeURIComponent(cert.credential_code)}>Verify credential</a></p>}<a className="canopyPrimary" href={cert.drive_url} target="_blank" rel="noopener noreferrer">Open certificate <ExternalLink size={15}/></a></div></section>:<section className="canopyLockedState"><GraduationCap/><div><h2>Your certificate will appear here.</h2><p>Complete the programme and continue responding to WOMATE feedback. Certificate decisions are issued after programme review.</p></div></section>}</main>;
}

export default function Canopy2027Learning({viewer,cohortKey,section='overview',path='/canopy/classroom',tester=false}){
 const cohort=getCanopy2027Curriculum(cohortKey),modules=cohort?.modules||[];
 const [data,setData]=useState(null),[error,setError]=useState('');const sequence=useRef(0);const scope=cohortKey+':'+(viewer?.user?.id||'')+':'+tester;const [loadedScope,setLoadedScope]=useState(null);
 const needsDrafts=section==='assignments';
 const needsQuizzes=section==='progress'||/\/quiz$/.test(path);
 const loadScope=scope+':'+needsDrafts+':'+needsQuizzes;
 const testerProgressKey='womate:canopy:tester:lessons:v1:'+scope;
 const testerLessonMemory=useRef({});
 const readTesterLessons=()=>{if(!tester||!viewer?.user?.id)return [];let stored=[];try{const parsed=JSON.parse(sessionStorage.getItem(testerProgressKey)||'[]');if(Array.isArray(parsed))stored=parsed}catch{}const valid=new Set(modules.flatMap(m=>m.lessons.map(l=>l.id)));return [...new Set([...stored,...(testerLessonMemory.current[testerProgressKey]||[])])].filter(id=>valid.has(id))};
 const markTesterLesson=id=>{if(!tester||!viewer?.user?.id||!modules.some(m=>m.lessons.some(l=>l.id===id)))throw new Error('Tester lesson could not be identified.');const lessons=[...new Set([...readTesterLessons(),id])];testerLessonMemory.current[testerProgressKey]=lessons;try{sessionStorage.setItem(testerProgressKey,JSON.stringify(lessons))}catch{}setData(previous=>previous?{...previous,lessons}:previous)};
 const load=async()=>{const id=++sequence.current;if(tester){let schedule={},scheduleError='';try{schedule=await get2027ModuleSchedule(cohortKey,viewer.session)}catch(e){scheduleError='Published schedule could not be retrieved for this tester account.'}if(id!==sequence.current)return;setLoadedScope(loadScope);setError('');setData({lessons:readTesterLessons(),submissions:[],attendance:[],schedule,scheduleError,drafts:[],quizzes:[],programme_open:true,open_modules:modules.map(m=>m.id)});return}try{const [workspace,drafts,quizzes]=await Promise.all([getCohortWorkspace(cohortKey,viewer.session),needsDrafts?getCohortAssignmentDrafts(cohortKey,viewer.session):Promise.resolve([]),needsQuizzes?getPracticeQuizzes(cohortKey,viewer.session):Promise.resolve([])]);if(id!==sequence.current)return;setData({...workspace,drafts,quizzes});setLoadedScope(loadScope);setError('')}catch(e){if(id===sequence.current){setError(e.message);setData(null);setLoadedScope(loadScope)}}};
 useEffect(()=>{load();return()=>{sequence.current++}},[cohortKey,viewer?.user?.id,viewer?.session?.access_token,tester,needsDrafts,needsQuizzes]);
 const done=useMemo(()=>new Set(data?.lessons||[]),[data?.lessons]);
 if(!cohort)return null;
 if(error&&loadedScope===loadScope)return <main className="canopyDashboard"><section className="canopyLockedState"><ShieldCheck/><div><h2>Canopy could not load this cohort.</h2><p>{error}</p><button className="canopySecondary" onClick={load}>Retry</button></div></section></main>;
 if(!data||loadedScope!==loadScope)return <main className="canopyDashboard" role="status"><section className="canopyLockedState"><BookOpen/><div><h2>Loading your cohort workspace…</h2><p>Retrieving your learning records.</p></div></section></main>;
 if(!tester&&data.programme_open===false&&!(cohortKey==='she-leads-asia-c1-2027'&&section==='certificate'))return <Waiting cohort={cohort} data={data} viewer={viewer}/>;
 const match=path.match(/^\/canopy\/course\/she-leads\/([^/]+)\/([^/]+)$/);
 if(match){
   const module=modules.find(m=>m.id===match[1]);
   if(!module)return <LockedArea title="Module not found." copy="Return to the course and choose an available module." icon={BookOpen}/>;
   if(!tester&&!data.open_modules?.includes(module.id))return <LockedArea title="Module not yet open" copy="This module opens on your cohort schedule."/>;
   return match[2]==='quiz'?<Quiz key={module.id} module={module} cohortKey={cohortKey} viewer={viewer} tester={tester} saved={data.quizzes?.find(q=>q.module_id===module.id)} onSaved={q=>setData(d=>({...d,quizzes:[...(d.quizzes||[]).filter(x=>x.module_id!==q.module_id),q]}))}/>:<Lesson key={module.id+':'+match[2]} cohort={cohort} module={module} lessonId={match[2]} data={data} reload={load} tester={tester} session={viewer?.session} userId={viewer?.user?.id} onTesterComplete={markTesterLesson}/>;
 }
 if(section==='course')return <Course cohort={cohort} modules={modules} data={data} done={done} tester={tester}/>;
 if(section==='resources')return <Resources2027 cohortKey={cohortKey} modules={modules} viewer={viewer} tester={tester}/>;
 if(section==='schedule')return <>{data.scheduleError&&<p role="status" className="c27-error">{data.scheduleError} <button type="button" onClick={load}>Retry</button></p>}<Canopy2027ScheduleLearner cohortKey={cohortKey} schedule={data.schedule||{}} attendance={data.attendance||[]} tester={tester}/></>;
 if(section==='canvas')return <CanopyCanvas key={scope} viewer={viewer} cohortKey={cohortKey} tester={tester}/>;
 if(section==='opportunities'||section==='funding')return <LockedArea title={section==='funding'?'Funding & paid work':'Opportunities'} copy="Cohort-specific eligibility and applications are being prepared. Historical programme eligibility is not used here."/>;
 if(section==='assignments')return <Assignments key={scope} cohort={cohort} modules={modules} data={data} reload={load} tester={tester} session={viewer?.session} userId={viewer?.user?.id}/>;
 if(section==='progress')return <Progress modules={modules} data={data} done={done}/>;
 if(section==='portfolio')return <Canopy2027Portfolio key={scope} viewer={viewer} cohort={cohort} modules={modules} data={data} done={done} tester={tester}/>;
 if(section==='missions')return <Canopy2027Mission key={scope} viewer={viewer} cohortKey={cohortKey} tester={tester}/>;
 if(section==='help')return <Canopy2027Help key={scope} viewer={viewer} cohortKey={cohortKey} tester={tester}/>;
 if(section==='graduation')return <Canopy2027Graduation viewer={viewer} cohortKey={cohortKey} tester={tester} data={data}/>;
 if(section==='certificate')return cohortKey==='she-leads-asia-c1-2027'?<AsiaCertificate viewer={viewer} cohortKey={cohortKey} data={data} tester={tester}/>:<Certificate data={data}/>;
 return <Home cohort={cohort} modules={modules} data={data} done={done} tester={tester} viewer={viewer} previewCelebration={tester&&section==='celebration-preview'}/>;
}
