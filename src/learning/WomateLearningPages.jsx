import React,{useState,useEffect} from 'react';
import {useApplicationReceipt,ApplicationReceipt} from '../components/applicationReceipt';
import {Helmet} from 'react-helmet-async';
import {getStoredSession,getViewer} from '../canopy/canopyApi';
import {ArrowUpRight,ArrowRight,ShieldCheck,ChevronDown} from 'lucide-react';
import './WomateLearningPages.css';

const cohorts=[
 {year:'2026',number:'02',region:'AFRICA & GLOBAL PARTICIPANTS',title:'She Leads Climate Mentorship · Cohort 2',state:'Current cohort',text:'The existing 2026 programme and learner experience remain in Canopy. Learning records, assignments, graduation and certificates continue in their existing spaces.',focus:['Climate leadership foundations','Gender and climate justice','Community action and mentorship'],href:'/canopy/login',cta:'Open current cohort'},
 {year:'2027',number:'03',region:'AFRICA',title:'She Leads Climate Mentorship · Cohort 3',state:'Upcoming · Free',text:'Applications target mid-September 2027, with five weeks of sessions beginning October 2027. The free cohort retains Cohort 2 learning and certification standards with clearer assignments and better access.',focus:['Applications: mid-September 2027 (planned)','Five weeks: sessions from October 2027 (planned)','Cohort 2 certificate standard: 20 lessons, five assignments, five live sessions'],href:'/she-leads#she-leads-2027-interest',cta:'Explore 2027 interest'},
 {year:'2027',number:'01',region:'ASIA',title:'She Leads Asia · Cohort 1',state:'Upcoming · Free',text:'Applications are expected from mid-March through April 2027. This free five-week programme will hold its learning sessions at dates to be confirmed, with Asian facilitators, regional climate cases and Africa–Asia exchange.',focus:['Applications: mid-March through April 2027 (planned)','Five weeks: exact session dates to be confirmed','South and Southeast Asia plus Africa–Asia learning exchange'],href:'/she-leads',cta:'Explore She Leads'}
];
const ArrowLink=({href,children,className=''})=><a className={'wl-button '+className} href={href}>{children}<ArrowUpRight size={17}/></a>;
const Studio=React.lazy(()=>import('../canopy/CanopyCourses.jsx').then(m=>({default:m.ExpertStudio})));

function TeachingEntry({submitForm}){
 const [open,setOpen]=useState(false),[applicationOpen,setApplicationOpen]=useState(false),[status,setStatus]=useState('idle'),[viewer,setViewer]=useState(null);
 useEffect(()=>{let live=true;const session=getStoredSession();if(session)getViewer(session).then(v=>{if(live)setViewer(v)}).catch(()=>{});return()=>{live=false}},[]);
 const {receipt,checking,error,begin,save}=useApplicationReceipt('instructor');
 const [editing,setEditing]=useState(false);
 const showForm=applicationOpen&&(!receipt?.received||editing);
 const submitApplication=async e=>{e.preventDefault();if(status==='sending')return;const payload=Object.fromEntries(new FormData(e.currentTarget));payload.consent=payload.consent==='Yes';setStatus('sending');try{const result=await save(payload,editing);if(!result?.received)throw Error('Application not recorded');setApplicationOpen(false);setEditing(false);setStatus('success')}catch(err){setStatus(err.message||'Unable to send. Please retry.')}};
 const tester=String(viewer?.user?.email||'').trim().toLowerCase()==='p.viewmultimedia@gmail.com';
 const eligible=viewer&&!viewer.withdrawal?.active&&(tester||viewer.teaching?.allowed);
 return <section className="wl-teach" id="teach">
  <div className="wl-teachIntro"><h2>Teach with WOMATE.</h2><div className="wl-teachActions">{!receipt?.received||editing?<button type="button" className="wl-button wl-teachToggle" aria-expanded={applicationOpen} aria-controls="wl-teach-application" onClick={()=>setApplicationOpen(v=>!v)}>{applicationOpen?'Close application':'Build a course'} <ChevronDown size={18}/></button>:null}{eligible&&<button type="button" className="wl-button wl-studioToggle" aria-expanded={open} aria-controls="wl-teach-workspace" onClick={()=>setOpen(v=>!v)}>{open?'Close course builder':'Open course builder'} <ArrowUpRight size={17}/></button>}</div></div>
  {checking?<p role="status">Checking application…</p>:receipt?.received&&!editing?<ApplicationReceipt receipt={receipt} onEdit={()=>{setEditing(true);setApplicationOpen(true)}}/>:null}
  {showForm&&!checking&&<form id="wl-teach-application" className="wl-teachForm" onFocusCapture={begin} onSubmit={submitApplication}>
   <label>Full name<input name="name" defaultValue={editing?(receipt?.fields?.name||''):''} autoComplete="name" required/></label>
   <label>Email address<input name="email" defaultValue={editing?(receipt?.fields?.email||''):''} readOnly={editing} type="email" autoComplete="email" required/></label>
   <label>Country<input name="country" defaultValue={editing?(receipt?.fields?.country||''):''} autoComplete="country-name" required/></label>
   <label>Professional role or area of expertise<input name="expertise" defaultValue={editing?(receipt?.fields?.expertise||''):''} required/></label>
   <label className="wl-wide">Proposed course title<input name="course_title" defaultValue={editing?(receipt?.fields?.course_title||''):''} required/></label>
   <label className="wl-wide">Course proposal<textarea name="message" defaultValue={editing?(receipt?.fields?.message||''):''} rows={4} required placeholder="What would learners learn, and what practical skills would they gain?"/></label>
   <label className="wl-wide">Relevant experience<textarea name="experience" defaultValue={editing?(receipt?.fields?.experience||''):''} rows={3} required/></label>
   <label className="wl-wide">Portfolio or professional profile (optional)<input name="portfolio" defaultValue={editing?(receipt?.fields?.portfolio||''):''} type="url" placeholder="https://"/></label>
   <label className="wl-wide wl-consent"><input type="checkbox" name="consent" value="Yes" defaultChecked={editing&&receipt?.fields?.consent} required/><span>I agree to WOMATE processing my application in accordance with its <a href="/privacy">privacy policy</a>.</span></label>
   <div className="wl-wide"><button className="wl-button" disabled={status==='sending'}>{status==='sending'?'Sending…':editing?'Save changes':'Submit application'} <ArrowUpRight size={17}/></button></div>
   {!['idle','sending','success'].includes(status)&&<p className="wl-wide" role="alert">{status}</p>}
   {editing&&<button type="button" onClick={()=>{setEditing(false);setApplicationOpen(false)}}>Cancel edit</button>}
  </form>}
  {error&&<p role="alert">{error}</p>}
  {eligible&&open&&<div className="wl-teachWorkspace" id="wl-teach-workspace"><React.Suspense fallback={<p role="status">Opening your course-building workspace…</p>}><Studio viewer={viewer} tester={tester} publicMode/></React.Suspense></div>}
 </section>;
}
function Courses({submitForm}){
 return <div className="wl-wrap wl-comingPage">
  <header className="wl-hero wl-comingHero"><div className="wl-heroCopy"><h1>Learn something that moves the world forward.</h1><p>Short, applied climate courses designed to build practical skills for climate action.</p></div></header>
  <section className="wl-coming" aria-labelledby="wl-coming-title"><div className="wl-comingInner"><h2 id="wl-coming-title">Coming soon.</h2><div className="wl-battery" aria-hidden="true">{Array.from({length:10},(_,i)=><span key={i} className={i<7?'wl-batteryFilled':'wl-batteryPending'} style={{'--bar-index':i}}/>)}</div><p>New courses are in preparation.</p></div></section>
  <TeachingEntry submitForm={submitForm}/>
 </div>;
}
function Cohorts(){
 return <div className="wl-wrap"><header className="wl-hero"><div className="wl-eyebrow">SHE LEADS · COHORT PATHWAYS</div><h1>One mission. Distinct cohorts. A wider world.</h1><p>Continue in the current She Leads cohort or explore the separate free programmes being prepared for Africa and Asia. Specialist WOMATE Courses are a different learning pathway.</p><div className="wl-actions"><ArrowLink href="/courses">Explore short courses</ArrowLink><a className="wl-textLink" href="/she-leads">About She Leads <ArrowRight size={17}/></a></div></header><section className="wl-section"><div className="wl-sectionLabel">COHORT DIRECTORY</div><h2>Choose your programme</h2><div className="wl-cohortGrid">{cohorts.map((item,i)=><article className="wl-cohort" key={item.number+item.region}><div className="wl-cohortTop"><span>{item.region}</span><span>{item.year}</span></div><div className="wl-cohortNo">{item.number}</div><div className="wl-status">{item.state}</div><h3>{item.title}</h3><p>{item.text}</p><ul>{item.focus.map(s=><li key={s}>{s}</li>)}</ul><a href={item.href} className="wl-cardLink">{item.cta}<ArrowUpRight size={17}/></a></article>)}</div></section><div className="wl-note"><ShieldCheck size={22}/><p><strong>Current cohort protected.</strong> The 2026 cohort continues within its existing Canopy records and deadlines. Future cohorts are separate planning spaces; registration dates, places and participant selection will be announced through WOMATE.</p></div></div>;
}
export default function WomateLearningPages({path,submitForm}){
 const cohortPage=path==='/she-leads';
 const retired=path.startsWith('/courses/');
 useEffect(()=>{if(retired)window.location.replace('/courses')},[retired]);
 const title=cohortPage?'She Leads Cohorts: Africa & Asia | WOMATE':'WOMATE Courses | Specialist Climate Learning';
 const description=cohortPage?'Explore She Leads climate leadership cohorts across Africa and Asia.':'Short, applied climate courses designed to build practical skills for climate action. New courses are coming soon.';
 if(retired)return <div role="status" className="wl-wrap">Opening WOMATE Courses…</div>;
 return <><Helmet><title>{title}</title><meta name="description" content={description}/><link rel="canonical" href={'https://www.womate.org'+(cohortPage?path:'/courses')}/><meta property="og:title" content={title}/><meta property="og:description" content={description}/><meta property="og:type" content="website"/><meta name="robots" content="index,follow"/></Helmet>{cohortPage?<Cohorts/>:<Courses submitForm={submitForm}/>}</>;
}
