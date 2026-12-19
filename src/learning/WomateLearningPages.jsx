import React,{useState,useEffect} from 'react';
import {Helmet} from 'react-helmet-async';
import {getStoredSession,getViewer} from '../canopy/canopyApi';
import {ArrowUpRight,ArrowRight,ShieldCheck} from 'lucide-react';
import './WomateLearningPages.css';

const cohorts=[
 {year:'2026',number:'02',region:'AFRICA & GLOBAL PARTICIPANTS',title:'She Leads Climate Mentorship · Cohort 2',state:'Current cohort',text:'The existing 2026 programme and learner experience remain in Canopy. Learning records, assignments, graduation and certificates continue in their existing spaces.',focus:['Climate leadership foundations','Gender and climate justice','Community action and mentorship'],href:'/canopy/login',cta:'Open current cohort'},
 {year:'2027',number:'03',region:'AFRICA',title:'She Leads Climate Mentorship · Cohort 3',state:'Upcoming · Free',text:'Applications target mid-September 2027, with five weeks of sessions beginning October 2027. The free cohort retains Cohort 2 learning and certification standards with clearer assignments and better access.',focus:['Applications: mid-September 2027 (planned)','Five weeks: sessions from October 2027 (planned)','Cohort 2 certificate standard: 20 lessons, five assignments, five live sessions'],href:'/she-leads#she-leads-2027-interest',cta:'Explore 2027 interest'},
 {year:'2027',number:'01',region:'ASIA',title:'She Leads Asia · Cohort 1',state:'Upcoming · Free',text:'Applications are expected from mid-March through April 2027. This free five-week programme will hold its learning sessions at dates to be confirmed, with Asian facilitators, regional climate cases and Africa–Asia exchange.',focus:['Applications: mid-March through April 2027 (planned)','Five weeks: exact session dates to be confirmed','South and Southeast Asia plus Africa–Asia learning exchange'],href:'/she-leads',cta:'Explore She Leads'}
];
const ArrowLink=({href,children,className=''})=><a className={'wl-button '+className} href={href}>{children}<ArrowUpRight size={17}/></a>;
const Studio=React.lazy(()=>import('../canopy/CanopyCourses.jsx').then(m=>({default:m.ExpertStudio})));

function TeachingEntry(){
 const [open,setOpen]=useState(()=>window.location.hash==='#teach');
 const [state,setState]=useState({loading:false,viewer:null,error:false});
 useEffect(()=>{
  if(!open)return;
  let live=true;
  const session=getStoredSession();
  if(!session){setState({loading:false,viewer:null,error:false});return;}
  setState({loading:true,viewer:null,error:false});
  getViewer(session).then(viewer=>{if(live)setState({loading:false,viewer,error:false})}).catch(()=>{if(live)setState({loading:false,viewer:null,error:true})});
  return()=>{live=false};
 },[open]);
 const viewer=state.viewer;
 const tester=String(viewer?.user?.email||'').trim().toLowerCase()==='p.viewmultimedia@gmail.com';
 const eligible=viewer&&!viewer.withdrawal?.active&&(tester||viewer.teaching?.allowed);
 return <section className="wl-teach" id="teach">
  <div className="wl-teachIntro"><div><h2>Teach with WOMATE.</h2><p>Share your expertise and build a course. Instructor applications and course materials are reviewed by WOMATE before publication.</p></div><button type="button" className="wl-button" aria-expanded={open} aria-controls="wl-teach-workspace" onClick={()=>setOpen(v=>!v)}>{open?'Close workspace':'Build a course'} <ArrowUpRight size={17}/></button></div>
  {open&&<div className="wl-teachWorkspace" id="wl-teach-workspace">
   {state.loading?<p role="status">Checking your instructor access…</p>:state.error?<p role="status">Unable to verify instructor access. <a href="/canopy/login?next=courses">Sign in again</a>.</p>:!viewer?<div><p>Sign in with your WOMATE account to apply or continue building your course.</p><a className="wl-button" href="/canopy/login?next=courses">Sign in <ArrowUpRight size={17}/></a></div>:!eligible?<p>Course authoring is available to eligible WOMATE graduates and approved or invited experts. Your account does not currently have instructor access.</p>:<React.Suspense fallback={<p role="status">Opening your course-building workspace…</p>}><Studio viewer={viewer} tester={tester} publicMode/></React.Suspense>}
  </div>}
 </section>;
}
function Courses(){
 return <div className="wl-wrap wl-comingPage">
  <header className="wl-hero wl-comingHero"><div className="wl-heroCopy"><h1>Learn something that moves the world forward.</h1><p>Short, applied climate courses designed to build practical skills for climate action.</p></div></header>
  <section className="wl-coming" aria-labelledby="wl-coming-title"><div className="wl-comingInner"><h2 id="wl-coming-title">Coming soon.</h2><div className="wl-battery" aria-hidden="true">{Array.from({length:10},(_,i)=><span key={i} className={i<7?'wl-batteryFilled':'wl-batteryPending'} style={{'--bar-index':i}}/>)}</div><p>New courses are in preparation.</p></div></section>
  <TeachingEntry/>
 </div>;
}
function Cohorts(){
 return <div className="wl-wrap"><header className="wl-hero"><div className="wl-eyebrow">SHE LEADS · COHORT PATHWAYS</div><h1>One mission. Distinct cohorts. A wider world.</h1><p>Continue in the current She Leads cohort or explore the separate free programmes being prepared for Africa and Asia. Specialist WOMATE Courses are a different learning pathway.</p><div className="wl-actions"><ArrowLink href="/courses">Explore short courses</ArrowLink><a className="wl-textLink" href="/she-leads">About She Leads <ArrowRight size={17}/></a></div></header><section className="wl-section"><div className="wl-sectionLabel">COHORT DIRECTORY</div><h2>Choose your programme</h2><div className="wl-cohortGrid">{cohorts.map((item,i)=><article className="wl-cohort" key={item.number+item.region}><div className="wl-cohortTop"><span>{item.region}</span><span>{item.year}</span></div><div className="wl-cohortNo">{item.number}</div><div className="wl-status">{item.state}</div><h3>{item.title}</h3><p>{item.text}</p><ul>{item.focus.map(s=><li key={s}>{s}</li>)}</ul><a href={item.href} className="wl-cardLink">{item.cta}<ArrowUpRight size={17}/></a></article>)}</div></section><div className="wl-note"><ShieldCheck size={22}/><p><strong>Current cohort protected.</strong> The 2026 cohort continues within its existing Canopy records and deadlines. Future cohorts are separate planning spaces; registration dates, places and participant selection will be announced through WOMATE.</p></div></div>;
}
export default function WomateLearningPages({path}){
 const cohortPage=path==='/she-leads';
 const retired=path.startsWith('/courses/');
 useEffect(()=>{if(retired)window.location.replace('/courses')},[retired]);
 const title=cohortPage?'She Leads Cohorts: Africa & Asia | WOMATE':'WOMATE Courses | Specialist Climate Learning';
 const description=cohortPage?'Explore She Leads climate leadership cohorts across Africa and Asia.':'Short, applied climate courses designed to build practical skills for climate action. New courses are coming soon.';
 if(retired)return <div role="status" className="wl-wrap">Opening WOMATE Courses…</div>;
 return <><Helmet><title>{title}</title><meta name="description" content={description}/><link rel="canonical" href={'https://www.womate.org'+(cohortPage?path:'/courses')}/><meta property="og:title" content={title}/><meta property="og:description" content={description}/><meta property="og:type" content="website"/><meta name="robots" content="index,follow"/></Helmet>{cohortPage?<Cohorts/>:<Courses/>}</>;
}
