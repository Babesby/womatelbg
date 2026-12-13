import React,{useEffect,useMemo,useRef,useState} from 'react';
import {ArrowLeft,ArrowRight,Award,BookOpen,Check,CheckCircle2,ClipboardCheck,ExternalLink,FileText,Globe2,GraduationCap,Leaf,Lock,ShieldCheck,Sparkles,Volume2,Square,Pause,Play} from 'lucide-react';
import {CanopyLessonActivity} from './CanopyExperience';
import CanopyModuleGames from './CanopyModuleGames';
import {LessonHero,LessonStepper,PracticeComplete,usePracticeCompletion,ProgressiveLesson} from './CanopyLessonFocus';
import {asiaReviewNotes} from './asiaAcademic08';
import CanopyCanvas from './CanopyCanvas';
import Canopy2027Graduation from './Canopy2027Graduation';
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

const go=path=>{const target=String(path||'/canopy/classroom');const current=window.location.pathname+window.location.search+window.location.hash;if(current!==target)window.history.pushState({},'',target);window.dispatchEvent(new CustomEvent('womate:navigate',{detail:{path:target}}));window.scrollTo({top:0,left:0,behavior:'auto'})};
const fmt=value=>{if(!value)return'Scheduled';const d=new Date(value+'T00:00:00Z');return d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})};
const stageLabels=['Understand','Empathise','Influence','Advocate','Lead'];

function Journey({modules,done}){
 return <section className="cx-journey is-compact" aria-label="She Leads progress"><div className="cx-journey-track">{modules.map((m,index)=>{const count=m.lessons.filter(l=>done.has(l.id)).length;const complete=count===m.lessons.length;const active=!complete&&count>0;return <div className={'cx-journey-stop '+(complete?'is-complete':active?'is-active':'')} key={m.id}><div className="cx-journey-node">{complete?<Check size={15}/>:String(index+1).padStart(2,'0')}</div><strong>{stageLabels[index]||('Module '+(index+1))}</strong></div>})}</div></section>;
}

function Waiting({cohort,data}){
 return <main className="canopyDashboard cx-dashboard"><section className="canopyWelcome cx-welcome"><div><span className="canopyEyebrow">MY CANOPY · {cohort.cohortKey==='she-leads-asia-c1-2027'?'ASIA 2027':'AFRICA 2027'}</span><h1>Welcome.</h1><p>Your place in {cohort.name} is confirmed.</p></div><div className="canopyProgressRing" style={{'--p':'0deg'}}><div><strong>0%</strong><span>complete</span></div></div></section><section className="canopyLockedState"><Lock/><div><h2>Awaiting programme opening</h2><p>Learning access opens {fmt(data?.schedule?.programme_open_date)}. Your course will then open week by week with the cohort.</p></div></section></main>;
}

function Home({cohort,modules,data,done,tester}){
 const completed=modules.flatMap(m=>m.lessons).filter(x=>done.has(x.id)).length,total=modules.reduce((n,m)=>n+m.lessons.length,0),pct=total?Math.round(completed/total*100):0;
 const open=new Set(tester?modules.map(m=>m.id):(data.open_modules||[]));
 const available=modules.filter(m=>open.has(m.id));const current=available.find(m=>m.lessons.some(l=>!done.has(l.id)))||available.at(-1)||null;
 const next=current?.lessons.find(l=>!done.has(l.id))||null;
 const submission=current?(data.submissions||[]).filter(s=>s.module_id===current.id).sort((a,b)=>b.attempt-a.attempt)[0]:null;
 const session=current?data.schedule?.live_sessions?.[current.id]:null;
 const speakerAt=current?data.schedule?.speaker_unlock_dates?.[current.id]:null;
 const due=current?data.schedule?.assignment_due_dates?.[current.id]:null;
 const [clock,setClock]=useState(Date.now());
 useEffect(()=>{const id=window.setInterval(()=>setClock(Date.now()),60000);return()=>window.clearInterval(id)},[]);
 const until=session?.starts_at?Math.max(0,Date.parse(session.starts_at)-clock):0;
 const countdown=until>0?Math.floor(until/86400000)+'d '+String(Math.floor(until%86400000/3600000)).padStart(2,'0')+'h '+String(Math.floor(until%3600000/60000)).padStart(2,'0')+'m':null;
 const fmtDate=date=>date?new Date(date).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',timeZone:'UTC'})+' GMT':'To be announced';
 return <main className="canopyDashboard cx-dashboard">
  <section className="canopyWelcome cx-welcome"><div><span className="canopyEyebrow">MY CANOPY</span><h1>Welcome back.</h1><p>Continue where you left off.</p></div><div className="canopyProgressRing" style={{'--p':`${pct*3.6}deg`}}><div><strong>{pct}%</strong><span>complete</span></div></div></section>
  {current?<section className="cx-week"><header><span>THIS WEEK</span><strong>Module {current.id}</strong></header><div className="cx-week-list"><div className="cx-week-row"><small>LEARN</small><strong>{next?next.title:'Module complete'}</strong><button className="cx-text-action" onClick={()=>go(next?`/canopy/course/she-leads/${current.id}/${next.id}`:'/canopy/course/she-leads')}>{next?'Continue':'Open course'} <ArrowRight size={14}/></button></div><div className="cx-week-row"><small>ASSIGNMENT</small><strong>{submission?String(submission.status||'submitted').replaceAll('_',' '):'Open with this module'}</strong><button className="cx-text-action" onClick={()=>go('/canopy/assignments')}>Open <ArrowRight size={14}/></button></div><div className="cx-week-row"><small>LIVE SESSION</small><strong>{session?fmtDate(session.starts_at):'Speaker & time to be announced'}{session?.speaker_name?' · '+session.speaker_name:''}</strong><button className="cx-text-action" onClick={()=>go('/canopy/schedule')}>Details <ArrowRight size={14}/></button></div></div>
  {session&&<section className="cx-live c27-liveSession" aria-label="Confirmed weekly live session"><style>{`.c27-liveSession{min-width:0!important;max-width:100%;box-sizing:border-box!important;min-height:0!important}.c27-liveSession .cx-live-body{display:flex!important;flex-wrap:wrap;align-items:center;gap:14px!important;min-width:0;padding:clamp(16px,3vw,28px)!important}.c27-liveSession .cx-live-copy{flex:1 1 230px;min-width:0}.c27-liveSession .cx-live-copy h3{font-size:clamp(18px,2.5vw,26px)!important;line-height:1.25!important;overflow-wrap:anywhere}.c27-liveSession .cx-countdown{flex:0 0 auto;min-width:0!important;width:auto!important;white-space:nowrap!important;padding:8px 0!important}.c27-liveSession .cx-countdown strong{font-size:clamp(18px,3vw,30px)!important;white-space:nowrap!important;line-height:1.3}.c27-liveSession .cx-live-poster{max-width:100%;height:auto;object-fit:contain}.c27-liveSession .cx-link{white-space:normal;max-width:100%}.cx-week,.cx-week-list,.cx-week-row{min-width:0!important}.cx-week-row strong{overflow-wrap:anywhere}@media(max-width:650px){.cx-week-row{display:grid!important;grid-template-columns:1fr auto!important;gap:8px!important}.cx-week-row small{grid-column:1/-1}.c27-liveSession .cx-live-body{display:grid!important;grid-template-columns:minmax(0,1fr)!important}.c27-liveSession .cx-countdown{justify-self:start}.c27-liveSession .cx-live-pulse{display:none}.c27-liveSession .cx-live-copy{min-width:0}.c27-liveSession .cx-link{justify-self:start}.c27-weekInfo{overflow-wrap:anywhere}}`}</style>
    {session.poster&&<img className="cx-live-poster" src={session.poster} alt={'Module '+current.id+' session with '+session.speaker_name} loading="lazy"/>}
    <div className="cx-live-body"><div className="cx-live-pulse" aria-hidden="true"><span/></div><div className="cx-live-copy"><small>{countdown?'NEXT LIVE SESSION':'LIVE SESSION / REPLAY'}</small><h3>Module {current.id} · {current.title}</h3><p>{fmtDate(session.starts_at)} · {session.speaker_name}{session.speaker_role?' · '+session.speaker_role:''}</p></div>
    {countdown&&<div className="cx-countdown" aria-label={'Session begins in '+countdown}><strong>{countdown}</strong></div>}
    {session.url&&<a className="cx-link" href={session.url} target="_blank" rel="noopener noreferrer">{countdown?'View scheduled session':'Open live session / replay'} <ExternalLink size={14}/></a>}</div>
   </section>}
   {speakerAt&&<p className="c27-weekInfo">Speaker challenge opens {fmtDate(speakerAt)}{due?' · Assignment due '+fmtDate(due):''}</p>}
  </section>:<section className="canopyLockedState"><Lock/><div><h2>Your first module is coming up.</h2><p>Canopy releases learning week by week so everyone moves through the programme together.</p></div></section>}
  <section className="canopyDashStrip"><div className="canopyDashProgress"><small>YOUR PROGRESS</small><strong>{completed} of {total} lessons complete</strong><div className="canopyLine" role="progressbar" aria-label="Lesson completion" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}><span style={{width:`${pct}%`}}/></div></div><div className="canopyDashActions"><button className="canopyPrimary" disabled={!current} onClick={()=>current&&go(next?`/canopy/course/she-leads/${current.id}/${next.id}`:'/canopy/course/she-leads')}>{next?'Continue learning':'Open course'} <ArrowRight size={15}/></button></div></section>
  <Journey modules={modules} done={done}/>
 </main>;
}

function Course({cohort,modules,data,done,tester}){
 const open=new Set(tester?modules.map(m=>m.id):(data.open_modules||[]));
 const releases=data?.schedule?.module_release_dates||{};
 const total=modules.reduce((n,m)=>n+m.lessons.length,0);
 return <main className="canopyCoursePage"><section className="canopyCourseHero"><div><span className="canopyEyebrow">SHE LEADS · {cohort.region.toUpperCase()} · 2027</span><h1>From Climate Knowledge to Climate Leadership</h1><div className="canopyCourseMetaLine"><span>{modules.length} modules</span><span>{total} lessons</span></div></div></section><Journey modules={modules} done={done}/><section className="canopyCurriculum"><div className="canopySectionHead"><span>COURSE</span><h2>Modules</h2></div>{modules.map(m=>{const n=m.lessons.filter(l=>done.has(l.id)).length;const complete=n===m.lessons.length;const locked=!open.has(m.id);return <article key={m.id}><button className="canopyModuleRow" disabled={locked&&!tester} onClick={()=>!locked||tester?go(`/canopy/course/she-leads/${m.id}/${m.lessons[0].id}`):null}><span className="canopyModuleNo" aria-label={complete?`Module ${m.id} completed`:`Module ${m.id}`}>{complete?<Check aria-hidden="true"/>:m.id}</span><div><small>Week {Number(m.id)}</small><h3>{m.title}</h3><span>{n}/{m.lessons.length} complete</span></div><div className="canopyModuleArrow">{locked&&!tester?<><span className="canopyModuleOpenDate">Opens {fmt(releases[m.id])}</span><Lock/></>:<ArrowRight/>}</div></button></article>})}</section></main>;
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
function Lesson({cohort,module,lessonId,data,reload,tester,session}){
 const [saving,setSaving]=useState(false),[saveError,setSaveError]=useState(''),[started,setStarted]=useState(false);
 const done=new Set(data.lessons||[]);
 const open=new Set(tester?[module.id]:(data.open_modules||[]));
 if(!open.has(module.id)&&!tester)return <main className="canopyLockedModule"><Lock/><h1>This module opens with the cohort.</h1><p>Canopy releases learning week by week so everyone moves through the programme together. This module opens {fmt(data?.schedule?.module_release_dates?.[module.id])}.</p><button className="canopySecondary" onClick={()=>go('/canopy/course/she-leads')}>Back to course</button></main>;
 const index=module.lessons.findIndex(l=>l.id===lessonId),lesson=module.lessons[index];
 if(!lesson)return <main className="canopyLockedModule"><BookOpen/><h1>Lesson not found.</h1><button className="canopySecondary" onClick={()=>go('/canopy/course/she-leads')}>Back to course</button></main>;
 const next=module.lessons[index+1],prev=module.lessons[index-1];
 const activity=getCanopy2027LessonActivity(cohort.cohortKey,lesson);
 const complete=async()=>{if(saving)return;if(tester||done.has(lesson.id)){go(next?`/canopy/course/she-leads/${module.id}/${next.id}`:`/canopy/course/she-leads/${module.id}/quiz`);return;}setSaveError('');setSaving(true);try{await completeCohortLesson(cohort.cohortKey,lesson.id,session);await reload();if(next)go(`/canopy/course/she-leads/${module.id}/${next.id}`);else go(`/canopy/course/she-leads/${module.id}/quiz`)}catch(e){setSaveError(e?.message||'Progress could not be saved. Please try again.')}finally{setSaving(false)}};
 const isAsia=cohort.cohortKey==='she-leads-asia-c1-2027';const total=getCanopy2027Curriculum(cohort.cohortKey)?.modules?.reduce((n,m)=>n+m.lessons.length,0)||module.lessons.length;
 const practiceScope=!tester&&session?.user?.id?session.user.id+':'+cohort.cohortKey+':'+lesson.id:null;
 return <main className="canopyLesson c27-premium clf-lesson"><div className="canopyLessonCrumb"><button onClick={()=>go('/canopy/course/she-leads')}><ArrowLeft/> Course</button><span>Module {module.id}</span></div><div className="canopyLessonLayout clf-layout"><article>{!started&&<><LessonHero onStart={()=>{setStarted(true);window.scrollTo(0,0)}} moduleId={module.id} moduleTitle={module.title} lesson={lesson} index={index} lessonCount={total} completedCount={done.size} art={isAsia?<AsiaArt key={module.id} asset={asiaModuleArt[module.id]} eager/>:null}><LessonReadAloud key={lesson.id} lesson={lesson}/></LessonHero><LessonStepper lessons={module.lessons} currentId={lesson.id} completed={id=>done.has(id)} onLesson={id=>go(`/canopy/course/she-leads/${module.id}/${id}`)} onQuiz={()=>go(`/canopy/course/she-leads/${module.id}/quiz`)}/></>}{started&&<div style={{padding:'20px clamp(16px,4vw,56px) 0'}}><LessonReadAloud key={lesson.id} lesson={lesson}/></div>}<ProgressiveLesson lessonKey={lesson.id} started={started} onBack={()=>{setStarted(false);window.scrollTo(0,0)}} heading={lesson.title} finalAction={<div className="c27-completionAction">{saveError&&<p role="alert">{saveError}</p>}<button className="clf-start" type="button" disabled={saving} onClick={complete}>{saving?'Saving…':tester||done.has(lesson.id)?next?'Next lesson':'Knowledge check':'Complete lesson'} <ArrowRight size={18}/></button></div>}>{index===0&&<ModuleIntroduction cohort={cohort} module={module}/>}{lesson.body.map((p,i)=><React.Fragment key={i}>{lesson.richBody?<RichLessonBlock text={p}/>:<p className={p.startsWith("Practice:")?"c27-practice":p.startsWith("Learning objective:")?"c27-objective":""}>{p}</p>}{cohort.cohortKey==='she-leads-asia-c1-2027'&&((lesson.id==='01.1'&&p.startsWith('### 2. Weather'))?<AsiaArt asset={asiaLessonArt['01.1'][1]}/>:lesson.id==='01.1'&&p.startsWith('### 3. The three building blocks')?<AsiaArt asset={asiaLessonArt['01.1'][2]}/>:lesson.id==='01.1'&&p.startsWith('### 4. Back')?<AsiaArt asset={asiaLessonArt['01.1'][0]}/>:i===1&&['01.3','01.4'].includes(lesson.id)?<AsiaArt asset={asiaLessonArt[lesson.id][0]}/>:null)}{cohort.cohortKey==='she-leads-asia-c1-2027'&&i===1&&(asiaUploadedArt[lesson.id]?<AsiaArt key={lesson.id} asset={asiaUploadedArt[lesson.id]}/>:asiaExtraArt[lesson.id]?<AsiaArt key={lesson.id} asset={asiaExtraArt[lesson.id]} direct/>:null)}{index===0&&((!lesson.richBody&&i===1)||(lesson.richBody&&(module.id==='01'?p.startsWith('### 3. The three building blocks'):p.startsWith('### 3. '))))&&<ConceptDiagram key={module.id} module={module}/>} </React.Fragment>)}<div className="canopyTakeaway c27-takeaway"><Leaf aria-hidden="true"/><div><span>KEY TAKEAWAY</span><p>{lesson.keyIdea}</p></div></div>{cohort.cohortKey!=='she-leads-asia-c1-2027'||lesson.id.endsWith('.2')?<CanopyLessonActivity key={lesson.id} moduleId={module.id} lessonId={lesson.id} activityOverride={activity}/>:null}{cohort.cohortKey==='she-leads-asia-c1-2027'&&lesson.id.endsWith('.3')&&<AsiaMatching key={lesson.id} moduleId={module.id} storageKey={practiceScope?practiceScope+':matching':null}/>} {cohort.cohortKey==='she-leads-asia-c1-2027'&&<CanopyModuleGames key={lesson.id} moduleId={module.id} lessonIndex={index} storageKey={practiceScope}/>}</ProgressiveLesson></article></div></main>;
}

function Quiz({module,cohortKey,viewer,tester,saved,onSaved}){
 const [answers,setAnswers]=useState({}),[result,setResult]=useState(saved||null),[busy,setBusy]=useState(false),[error,setError]=useState('');
 const questions=module.lessons.map(l=>l.check);
 const submit=async e=>{e.preventDefault();if(busy||Object.keys(answers).length!==questions.length)return;setError('');primeCanopyFeedbackAudio();let score=0;questions.forEach((q,i)=>{if(Number(answers[i])===q.answer)score++});const next={score,total:questions.length,review:{...answers}};setBusy(true);try{if(!tester){await savePracticeQuiz(cohortKey,module.id,score,questions.length,viewer.session);onSaved?.({...next,module_id:module.id});}setResult(next);if(score===questions.length)playCanopyCorrectSound();else playCanopyErrorSound()}catch(e){setError(e.message||'Could not save practice result. Try again.')}finally{setBusy(false)}};
 return <main className="canopyQuiz"><button className="canopyBack" onClick={()=>go(`/canopy/course/she-leads/${module.id}/${module.lessons.at(-1).id}`)}><ArrowLeft/> Back to module</button><section><span className="canopyEyebrow">MODULE {module.id} · KNOWLEDGE CHECK</span><h1>{module.title}</h1><p>Check your understanding. You can review the module and try again.</p><form onSubmit={submit}>{questions.map((q,i)=><fieldset key={i}><legend>{i+1}. {q.question}</legend>{q.options.map((o,j)=><label key={o}><input type="radio" name={`q${i}`} value={j} checked={String(answers[i])===String(j)} onChange={e=>setAnswers({...answers,[i]:e.target.value})}/><span>{o}</span></label>)}</fieldset>)}<button className="canopyPrimary" disabled={busy||Object.keys(answers).length!==questions.length}>{busy?'Saving…':'Check answers'}</button></form>{error&&<p role="alert">{error}</p>}{tester&&<p>Tester practice only. Results are not saved.</p>}{result&&<div className="canopyQuizResult"><strong>{result.score}/{result.total}</strong><div><h3>{result.score===result.total?'Strong work.':'Keep building the foundation.'}</h3><p>{result.score===result.total?'You answered every question correctly.':'Review any concepts you missed, then try again when ready.'}</p>{cohortKey==='she-leads-asia-c1-2027'&&result.review&&<details><summary>Review your answers</summary>{questions.map((q,i)=><p key={i}><strong>{Number(result.review[i])===q.answer?'Correct':'Review'} · {q.question}</strong> — {q.explanation}</p>)}</details>}<button type="button" className="canopySecondary" disabled={busy} onClick={()=>{setAnswers({});setResult(null);setError('')}}>Try again</button><button className="canopyTextBtn" onClick={()=>go('/canopy/assignments')}>Go to assignments <ArrowRight/></button></div></div>}</section></main>;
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

function Assignments({cohort,modules,data,reload,tester,session}){
 const preview=tester&&cohort.cohortKey==='she-leads-asia-c1-2027';
 const [scenario,setScenario]=useState('open'),[sample,setSample]=useState({}),[clock,setClock]=useState(Date.now());
 useEffect(()=>{const t=setInterval(()=>setClock(Date.now()),15000);return()=>clearInterval(t)},[]);
 const scenarios=[['open','Actual assignments · open'],['graded','Deadline passed · marks allocated'],['passed','All modules passed'],['missing','Nothing submitted · deadline passed'],['grace','Grace period open'],['revision','Revision required'],['closed','Closed · approaching graduation']];
 const dirty=useRef(new Set());const [drafts,setDrafts]=useState({}),[busy,setBusy]=useState(''),[message,setMessage]=useState('');
 const open=new Set(tester?modules.map(m=>m.id):(data.open_modules||[])),releases=data?.schedule?.module_release_dates||{};
 const speakerDates=data?.schedule?.speaker_unlock_dates||{},dueDates=data?.schedule?.assignment_due_dates||{};
 useEffect(()=>{
  setDrafts(old=>({...Object.fromEntries((data.drafts||[]).map(d=>[d.module_id,{paragraph_response:d.paragraph_response||'',evidence_url:d.evidence_url||'',speaker_url:d.speaker_url||''}])),...Object.fromEntries(Object.entries(old).filter(([id])=>dirty.current.has(id)))}));
 },[cohort.cohortKey,data.drafts]);
 const latest=id=>{if(!preview)return (data.submissions||[]).filter(s=>s.module_id===id).sort((a,b)=>b.attempt-a.attempt)[0];if(sample[id])return sample[id];const i=Number(id)-1,marks=[88,92,85,96,90];if(scenario==='passed'||(scenario==='graded'&&i<2)||(scenario==='closed'&&i<3))return {status:'approved',score:marks[i],attempt:1,feedback:'Strong application of the module concepts with clear practical evidence.'};if(scenario==='graded'&&i===2)return {status:'submitted',attempt:1};if(scenario==='revision'&&i===0)return {status:'revision_required',attempt:1,score:65,feedback:'Strengthen your analysis with a specific community example and explain how your response addresses the identified climate risk.',paragraph_response:'My initial response identifies the climate risk and proposes a local adaptation response.'};return null};
 const draftOf=id=>{const s=latest(id);return drafts[id]||(['needs_revision','revision_required'].includes(s?.status)?{paragraph_response:s.paragraph_response||'',evidence_url:s.evidence_url||'',speaker_url:s.speaker_url||''}:{paragraph_response:'',evidence_url:'',speaker_url:''})};
 const change=(id,field,value)=>{dirty.current.add(id);setDrafts(old=>({...old,[id]:{...draftOf(id),[field]:value}}))};
 const wordCount=id=>String(draftOf(id).paragraph_response||'').trim().split(/\s+/).filter(Boolean).length;
 const validUrl=x=>{try{const url=new URL(String(x||''));return url.protocol==='https:'}catch{return false}};
 const save=async m=>{
  if(preview){setMessage('Preview draft saved in this session only.');return}if(tester||busy)return;setBusy('save-'+m.id);setMessage('');
  try{await saveCohortAssignmentDraft(cohort.cohortKey,m.id,draftOf(m.id),session);setMessage('Progress saved. Your draft does not use a submission attempt.')}
  catch(e){setMessage('Could not save: '+(e?.message||'Please retry.'))}finally{setBusy('')}
 };
 const send=async m=>{
  if((tester&&!preview)||busy)return;const d=draftOf(m.id);setMessage('');
  if(wordCount(m.id)<80){setMessage('Write at least 80 words in Part 01.');return}
  if(!validUrl(d.evidence_url)||!validUrl(d.speaker_url)){setMessage('Add valid HTTPS links for Parts 02 and 03.');return}
  if(preview){setSample(x=>({...x,[m.id]:{...d,status:'submitted',attempt:(latest(m.id)?.attempt||0)+1}}));setMessage('Preview submission received. No live records changed.');return}if(!speakerDates[m.id]||!dueDates[m.id]){setMessage('WOMATE has not yet published this week’s speaker challenge and submission deadline. You can save your progress.');return}
  setBusy('send-'+m.id);
  try{await submitCohortAssignmentV2(cohort.cohortKey,m.id,d,session);await reload();setMessage('Assignment submitted to WOMATE for review.')}
  catch(e){setMessage(e?.message||'Submission could not be saved. Please retry.')}finally{setBusy('')}
 };
 return <section className="ca-page">
  <div className="ca-head"><h1>Assignments</h1>{cohort.cohortKey==='she-leads-asia-c1-2027'?<div className="c27-marking-summary"><span>Paragraph <strong>25</strong></span><span>Practical <strong>25</strong></span><span>Speaker challenge <strong>50</strong></span><span>Pass mark <strong>80/100</strong></span></div>:<p>Complete your paragraph response, practical evidence and speaker challenge.</p>}</div>
  {preview&&<div className="ca-feedback" style={{display:'flex',gap:12,alignItems:'center',flexWrap:'wrap'}}><label>Asia tester scenario <select value={scenario} onChange={e=>{dirty.current.clear();setDrafts({});setSample({});setScenario(e.target.value);setMessage('')}}>{scenarios.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></label><small>Actual assignment interface · local preview only</small></div>}
  {preview&&scenario==='passed'&&<div className="ca-feedback ca-complete-locked"><h2>Congratulations — all five modules passed!</h2><p>Graduation remains subject to WOMATE confirmation.</p></div>}
  <div className="ca-stack">{modules.map(m=>{
   const unlocked=open.has(m.id),sub=latest(m.id),d=draftOf(m.id);
   if(!unlocked&&!tester)return <article className="ca-card" key={m.id}><div className="ca-card-head"><div><small>MODULE {m.id}</small><h2>{m.assignment.title}</h2></div><div className="ca-dates"><span>Opens {fmt(releases[m.id])}</span><strong>Locked</strong></div></div><p className="ca-locked">This assignment opens with Module {Number(m.id)}.</p></article>;
   const approved=sub?.status==='approved'||sub?.status==='completed';
   const revision=sub?.status==='needs_revision'||sub?.status==='revision_required';
   const speakerScheduled=Boolean(speakerDates[m.id]&&dueDates[m.id]);
   const speakerOpen=preview||speakerScheduled&&clock>=Date.parse(speakerDates[m.id]);const deadline=data?.schedule?.assignment_grace_dates?.[m.id]||dueDates[m.id];const expired=preview?['graded','missing','closed'].includes(scenario):Boolean(deadline&&clock>Date.parse(deadline));const grace=preview?scenario==='grace':Boolean(dueDates[m.id]&&deadline&&clock>Date.parse(dueDates[m.id])&&clock<=Date.parse(deadline));const canWrite=(!tester||preview)&&!expired&&(!sub||(revision&&sub.attempt<3));const parts=[wordCount(m.id)>=80,validUrl(d.evidence_url),speakerOpen&&validUrl(d.speaker_url)];const count=parts.filter(Boolean).length;const ready=canWrite&&wordCount(m.id)>=80&&String(d.paragraph_response||'').length<=10000&&validUrl(d.evidence_url)&&validUrl(d.speaker_url)&&speakerOpen&&!expired;
   if(approved&&sub.score!=null)return <article className="ca-card ca-archive-row ca-result-card" key={m.id}><div className="ca-archive-title ca-result-title"><small>MODULE {m.id}</small><h2>{m.title}</h2><span className="ca-result-ready">Your result is ready · Passed</span></div><div className="ca-archive-score ca-result-score"><span>FINAL SCORE</span><strong>{sub.score}/100</strong></div><div className="ca-archive-remark ca-result-remark"><span>REMARKS</span><p>{sub.feedback||'Reviewed and approved by WOMATE.'}</p></div><div className="ca-archive-celebration ca-result-gif"><iframe loading="lazy" title={'Celebrating your Module '+m.id+' result'} src={cohortResultCelebrationGif(m.id)} allow="fullscreen"/></div><details style={{gridColumn:'1/-1'}}><summary>View assignment brief</summary><p>{m.assignment.prompt}</p><p>{m.assignment.practical}</p></details></article>;
   if(expired&&!sub)return <article className="ca-card ca-result-card ca-missed-result-card" key={m.id}><div className="ca-result-title"><small>MODULE {m.id}</small><h2>{m.title}</h2><span className="ca-result-ready">Submission window closed</span></div><div className="ca-missed-result-note"><strong>No submission received</strong><p>The deadline has passed. No reviewed score is available.</p></div><details style={{gridColumn:'1/-1'}}><summary>View assignment brief</summary><p>{m.assignment.prompt}</p><p>{m.assignment.practical}</p></details></article>;
   return <article className="ca-card" key={m.id}>
    <div className="ca-card-head"><div><small>MODULE {m.id}</small><h2>{m.assignment.title}</h2></div><div className="ca-dates"><span>{dueDates[m.id]?'Due '+new Date(dueDates[m.id]).toLocaleString('en-GB',{timeZone:'UTC'})+' GMT':'Week '+Number(m.id)}</span>{sub&&<strong>Attempt {sub.attempt} of 3</strong>}</div></div>
    {grace&&<div className="ca-feedback ca-revision"><span>Grace period open</span><strong>Submit before the published grace deadline: {deadline?new Date(deadline).toLocaleString('en-GB',{timeZone:'UTC'})+' GMT':'Not published'}. {preview?'Simulated lifecycle state.':''}</strong></div>}
    <div className="ca-threefold">
     <div><b>01</b><h3>Paragraph response</h3><p>{m.assignment.prompt}</p></div>
     <div><b>02</b><h3>{m.assignment.practicalTitle||'Practical challenge'}</h3><p>{m.assignment.practical||'Complete your module-specific applied task. Keep evidence of your work and share it using a viewable HTTPS file or project link.'}</p>{m.assignment.practicalInstructions&&<p className="c27-practical-instructions">{m.assignment.practicalInstructions}</p>}{m.assignment.practicalHref&&<button type="button" className="canopySecondary" onClick={()=>go(m.assignment.practicalHref)}>{m.assignment.practicalActionLabel||'Open activity'}</button>}</div>
     <div><b>03</b><h3>Speaker challenge</h3><p>Follow the challenge set by the approved speaker for this module. Share a viewable link to the required work after WOMATE publishes the instructions.</p></div>
    </div>
    {cohort.cohortKey!=='she-leads-asia-c1-2027'&&m.assignment.reviewGuide&&<details className="ca-feedback"><summary>Submission quality checklist</summary><ul>{m.assignment.reviewGuide.map(item=><li key={item}>{item}</li>)}</ul><p>Use this guidance to review your work. Official assessment rules remain unchanged.</p></details>}
    {sub&&!approved&&<div className="ca-status"><div><span>Status</span><strong>{String(sub.status||'submitted').replaceAll('_',' ')}</strong></div>{sub.score!=null&&<div><span>Score</span><strong>{sub.score}/100</strong></div>}{sub.feedback&&<div className="ca-feedback"><span>Reviewer remarks</span><strong>{sub.feedback}</strong></div>}</div>}
    {approved&&sub.score!=null&&<section className="ca-archive-row ca-result-card" aria-label={'Module '+m.id+' reviewed result'}>
     <div className="ca-archive-title ca-result-title"><small>MODULE {m.id}</small><h2>{m.title}</h2><span className="ca-result-ready">Your result is ready</span></div>
     <div className="ca-archive-score ca-result-score"><span>FINAL SCORE</span><strong>{sub.score}/100</strong></div>
     <div className="ca-archive-remark ca-result-remark"><span>REMARKS</span><p>{sub.feedback||sub.score_band||'Your assignment has been reviewed and completed by WOMATE.'}</p></div>
     <div className="ca-archive-celebration ca-result-gif" aria-label="Celebration"><iframe loading="lazy" title={'Celebrating your Module '+m.id+' result'} src={cohortResultCelebrationGif(m.id)} allow="fullscreen"/></div>
    </section>}
    {canWrite||(tester&&!preview)?<div className="ca-form c27-assignmentForm"><div className="ca-assignment-progress"><div className="ca-assignment-progress-head"><strong>{count} of 3 required parts ready</strong><span>{3-count} remaining</span></div><div className="ca-assignment-progress-track" role="progressbar" aria-valuenow={count} aria-valuemin={0} aria-valuemax={3}><span style={{width:count/3*100+'%'}}/></div><div className="ca-assignment-progress-parts">{['Paragraph','Practical task','Speaker challenge'].map((p,i)=><span key={p} className={parts[i]?'ready':i===2&&!speakerOpen?'locked':''}>{parts[i]?'✓':i===2&&!speakerOpen?'LOCKED':String(i+1).padStart(2,'0')} {p}</span>)}</div></div>
     <label>Part 01 · Paragraph response <span>{wordCount(m.id)} words</span>
       <textarea rows="8" maxLength={10000} value={d.paragraph_response||''} disabled={tester&&!preview} onChange={e=>change(m.id,'paragraph_response',e.target.value)} placeholder="Write your response to this week's approved module prompt…"/>
     </label>
     <label>Part 02 · {m.assignment.practicalLinkLabel||'Practical evidence link'}
       <input type="url" maxLength={1000} value={d.evidence_url||''} disabled={tester&&!preview} onChange={e=>change(m.id,'evidence_url',e.target.value)} placeholder="https://drive.google.com/…"/>
     </label>
     <label>Part 03 · Speaker challenge link
       <input type="url" maxLength={1000} value={d.speaker_url||''} disabled={(tester&&!preview)||!speakerOpen} onChange={e=>change(m.id,'speaker_url',e.target.value)} placeholder="https://…"/>
     </label>
     {speakerScheduled&&!speakerOpen&&<p role="status">You can save a draft now. Final submission opens with the speaker challenge.</p>}{expired&&<p role="status">The submission deadline has passed. Contact WOMATE support for guidance.</p>}{!speakerScheduled&&<p className="ca-awaiting-review">Speaker challenge pending. You can save a draft.</p>}
     {speakerDates[m.id]&&<p className="ca-assignment-progress-note">Speaker challenge opens {new Date(speakerDates[m.id]).toLocaleString('en-GB',{timeZone:'UTC'})} GMT.</p>}
     {dueDates[m.id]&&<p className="ca-assignment-progress-note">Due {new Date(dueDates[m.id]).toLocaleString('en-GB',{timeZone:'UTC'})} GMT.</p>}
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
 return <main className="canopyProgressPage"><div className="canopyPageHead"><span className="canopyEyebrow">YOUR LEARNING RECORD</span><h1>Progress</h1></div><section className="canopyProgressHero"><div><strong>{pct}%</strong><span>lesson completion</span></div><div><strong>{completed}/{total}</strong><span>lessons</span></div><div><strong>{submitted.size}/{modules.length}</strong><span>assignments submitted</span></div></section><Journey modules={modules} done={done}/><section className="canopyProgressModules">{modules.map(m=>{const n=m.lessons.filter(l=>done.has(l.id)).length,mp=Math.round(n/m.lessons.length*100);return <article key={m.id}><span>{m.id}</span><div><h3>{m.title}</h3><div className="canopyLine"><span style={{width:`${mp}%`}}/></div><small>{n}/{m.lessons.length} lessons · {submitted.has(m.id)?'assignment submitted':'assignment pending'}{data.quizzes?.find(q=>q.module_id===m.id)?' · Practice quiz '+data.quizzes.find(q=>q.module_id===m.id).score+'/'+data.quizzes.find(q=>q.module_id===m.id).total:''}</small></div><strong>{mp}%</strong></article>})}</section></main>;
}

function Impact({modules,data,done}){
 return <main className="canopyProgressPage"><div className="canopyPageHead"><span className="canopyEyebrow">MY CANOPY</span><h1>Impact profile</h1><p>Your evidence grows as your WOMATE work is reviewed.</p></div><Journey modules={modules} done={done}/><section className="canopyProgressModules">{modules.map(m=>{const n=m.lessons.filter(l=>done.has(l.id)).length;const sub=(data.submissions||[]).filter(s=>s.module_id===m.id).sort((a,b)=>b.attempt-a.attempt)[0];return <article key={m.id}><span>{m.id}</span><div><h3>{m.title}</h3><div className="canopyLine"><span style={{width:`${Math.round(n/m.lessons.length*100)}%`}}/></div><small>{n}/{m.lessons.length} lessons · {sub?.status==='approved'?'reviewed evidence approved':sub?'assignment '+String(sub.status).replaceAll('_',' '):'evidence pending'}</small></div><strong>{sub?.status==='approved'?<CheckCircle2/>:''}</strong></article>})}</section></main>;
}

function Resources2027({cohortKey,modules}){
 const [query,setQuery]=useState(''),[moduleFilter,setModuleFilter]=useState('all');
 const groups=modules.map(m=>({...m,items:getCanopy2027LessonSources(cohortKey,m.id)}));
 const isAsia=cohortKey==='she-leads-asia-c1-2027';
 const term=query.trim().toLowerCase();
 const matches=r=>!term||[r.title,r.type,r.note,r.author].some(v=>String(v||'').toLowerCase().includes(term));
 const visible=groups.filter(m=>moduleFilter==='all'||m.id===moduleFilter).map(m=>({...m,items:m.items.filter(matches)})).filter(m=>m.items.length);
 const total=groups.reduce((sum,m)=>sum+m.items.length,0);
 const guides=isAsia?[{title:'Participant handbook',type:'Programme guide',note:'Your programme journey, expectations and participation guidance.',url:'/assets/canopy/asia/participant-handbook.html'},{title:'Academic review and assessment guide',type:'Editorial draft',note:'Lesson review notes and formative assessment guidance. Specialist approval remains pending.',url:'/assets/canopy/asia/academic-review.html'}]:[];
 const shownGuides=moduleFilter==='all'?guides.filter(matches):[];
 const count=visible.reduce((sum,m)=>sum+m.items.length,0)+shownGuides.length;
 function ResourceRow({item}){return <li><a href={item.url} target="_blank" rel="noopener noreferrer"><span>{item.title}</span><ExternalLink size={15} aria-hidden="true"/><span className="c27-library-sr"> (opens in a new tab)</span></a></li>}
 return <main className="canopyResources c27-library c27-library-compact"><header className="c27-library-hero"><div><h1>Learning resources.</h1></div><div className="c27-library-count"><strong>{total+guides.length}</strong><span>Resources · {modules.length} modules</span></div></header><div className="c27-library-tools"><label>Search the library<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search titles, topics or sources"/></label><label>Filter by module<select value={moduleFilter} onChange={e=>setModuleFilter(e.target.value)}><option value="all">All modules</option>{modules.map(m=><option key={m.id} value={m.id}>Module {m.id} · {m.title}</option>)}</select></label></div><p className="c27-library-results" role="status">{count} {count===1?'resource':'resources'} shown</p>{shownGuides.length>0&&<section className="c27-library-section"><h2>Programme essentials</h2><ul className="c27-library-rows">{shownGuides.map(r=><ResourceRow key={r.url} item={r}/>)}</ul></section>}{visible.map(m=><section key={m.id} className="c27-library-section"><div className="c27-library-heading"><h2>{m.title}</h2></div><ul className="c27-library-rows">{m.items.map((r,i)=><ResourceRow key={r.url+'-'+i} item={r}/>)}</ul></section>)}{count===0&&<div className="c27-library-empty"><h2>No matching resources</h2><p>Try a different search or reset the module filter.</p><button type="button" onClick={()=>{setQuery('');setModuleFilter('all')}}>Clear filters</button></div>}</main>;
}
function LockedArea({title,copy,icon:Icon=Lock}){
 return <main className="canopyCoursePage"><section className="canopyCourseHero"><div><span className="canopyEyebrow">SHE LEADS CLIMATE MENTORSHIP</span><h1>{title}</h1></div></section><section className="canopyLockedState"><Icon/><div><h2>{title}</h2><p>{copy}</p></div></section></main>;
}

function Certificate({data}){
 const cert=data.certificate;
 return <main className="canopyProgressPage"><div className="canopyPageHead"><span className="canopyEyebrow">CREDENTIAL</span><h1>Certificates</h1></div>{cert?.drive_url?<section className="canopyLockedState"><Award/><div><h2>Your verified certificate is ready.</h2><p>WOMATE has issued your cohort certificate.</p>{cert.credential_code&&<p>Credential ID: <strong>{cert.credential_code}</strong> · <a href={'/verify?id='+encodeURIComponent(cert.credential_code)}>Verify credential</a></p>}<a className="canopyPrimary" href={cert.drive_url} target="_blank" rel="noopener noreferrer">Open certificate <ExternalLink size={15}/></a></div></section>:<section className="canopyLockedState"><GraduationCap/><div><h2>Your certificate will appear here.</h2><p>Complete the programme and continue responding to WOMATE feedback. Certificate decisions are issued after programme review.</p></div></section>}</main>;
}

export default function Canopy2027Learning({viewer,cohortKey,section='overview',path='/canopy/classroom',tester=false}){
 const cohort=getCanopy2027Curriculum(cohortKey),modules=cohort?.modules||[];
 const [data,setData]=useState(null),[error,setError]=useState('');const sequence=useRef(0);const scope=cohortKey+':'+(viewer?.user?.id||'')+':'+tester;const [loadedScope,setLoadedScope]=useState(null);
 const load=async()=>{const id=++sequence.current;if(tester){let schedule={},scheduleError='';try{schedule=await get2027ModuleSchedule(cohortKey,viewer.session)}catch(e){scheduleError='Published schedule could not be retrieved for this tester account.'}if(id!==sequence.current)return;setLoadedScope(scope);setError('');setData({lessons:[],submissions:[],attendance:[],schedule,scheduleError,drafts:[],quizzes:[],programme_open:true,open_modules:modules.map(m=>m.id)});return}try{const [workspace,drafts,quizzes]=await Promise.all([getCohortWorkspace(cohortKey,viewer.session),getCohortAssignmentDrafts(cohortKey,viewer.session),getPracticeQuizzes(cohortKey,viewer.session)]);if(id!==sequence.current)return;setData({...workspace,drafts,quizzes});setLoadedScope(scope);setError('')}catch(e){if(id===sequence.current){setError(e.message);setData(null);setLoadedScope(scope)}}};
 useEffect(()=>{load();return()=>{sequence.current++}},[cohortKey,viewer?.user?.id,viewer?.session?.access_token,tester]);
 const done=useMemo(()=>new Set(data?.lessons||[]),[data?.lessons]);
 if(!cohort)return null;
 if(error&&loadedScope===scope)return <main className="canopyDashboard"><section className="canopyLockedState"><ShieldCheck/><div><h2>Canopy could not load this cohort.</h2><p>{error}</p><button className="canopySecondary" onClick={load}>Retry</button></div></section></main>;
 if(!data||loadedScope!==scope)return <main className="canopyDashboard" role="status"><section className="canopyLockedState"><BookOpen/><div><h2>Loading your cohort workspace…</h2><p>Retrieving your learning records.</p></div></section></main>;
 if(!tester&&data.programme_open===false)return <Waiting cohort={cohort} data={data}/>;
 const match=path.match(/^\/canopy\/course\/she-leads\/([^/]+)\/([^/]+)$/);
 if(match){
   const module=modules.find(m=>m.id===match[1]);
   if(!module)return <LockedArea title="Module not found." copy="Return to the course and choose an available module." icon={BookOpen}/>;
   if(!tester&&!data.open_modules?.includes(module.id))return <LockedArea title="Module not yet open" copy="This module opens on your cohort schedule."/>;
   return match[2]==='quiz'?<Quiz key={module.id} module={module} cohortKey={cohortKey} viewer={viewer} tester={tester} saved={data.quizzes?.find(q=>q.module_id===module.id)} onSaved={q=>setData(d=>({...d,quizzes:[...(d.quizzes||[]).filter(x=>x.module_id!==q.module_id),q]}))}/>:<Lesson key={module.id+':'+match[2]} cohort={cohort} module={module} lessonId={match[2]} data={data} reload={load} tester={tester} session={viewer?.session}/>;
 }
 if(section==='course')return <Course cohort={cohort} modules={modules} data={data} done={done} tester={tester}/>;
 if(section==='resources')return <Resources2027 cohortKey={cohortKey} modules={modules}/>;
 if(section==='schedule')return <>{data.scheduleError&&<p role="status" className="c27-error">{data.scheduleError} <button type="button" onClick={load}>Retry</button></p>}<Canopy2027ScheduleLearner cohortKey={cohortKey} schedule={data.schedule||{}} attendance={data.attendance||[]} tester={tester}/></>;
 if(section==='canvas')return <CanopyCanvas key={scope} viewer={viewer} cohortKey={cohortKey} tester={tester}/>;
 if(section==='opportunities'||section==='funding')return <LockedArea title={section==='funding'?'Funding & paid work':'Opportunities'} copy="Cohort-specific eligibility and applications are being prepared. Historical programme eligibility is not used here."/>;
 if(section==='assignments')return <Assignments key={scope} cohort={cohort} modules={modules} data={data} reload={load} tester={tester} session={viewer?.session}/>;
 if(section==='progress')return <Progress modules={modules} data={data} done={done}/>;
 if(section==='portfolio')return <Canopy2027Portfolio key={scope} viewer={viewer} cohort={cohort} modules={modules} data={data} done={done} tester={tester}/>;
 if(section==='missions')return <Canopy2027Mission key={scope} viewer={viewer} cohortKey={cohortKey} tester={tester}/>;
 if(section==='help')return <Canopy2027Help key={scope} viewer={viewer} cohortKey={cohortKey} tester={tester}/>;
 if(section==='graduation')return <Canopy2027Graduation viewer={viewer} cohortKey={cohortKey} tester={tester} data={data}/>;
 if(section==='certificate')return <Certificate data={data}/>;
 return <Home cohort={cohort} modules={modules} data={data} done={done} tester={tester}/>;
}
