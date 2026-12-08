import React,{useState,useEffect} from 'react';
import {ArrowUpRight,ChevronDown,UsersRound,ShieldCheck,Leaf,CheckCircle2,ThermometerSun,Scale,Sprout,Handshake,Compass,X} from 'lucide-react';
import './she-leads-asia.css';
import {useRecruitmentState,RecruitmentClock,recruitmentLabels} from './RecruitmentDates';
import {canopyPost2026Runtime} from '../canopy/canopyCohortRuntime2027';

const modules=[
 {n:'01',label:'Climate risks',title:'Climate foundations & Asia’s changing risks',summary:'Build a grounded understanding of extreme heat, water insecurity, coastal risk and adaptation.',Icon:ThermometerSun,themes:['Extreme heat','Water insecurity','Coastal adaptation']},
 {n:'02',label:'Justice & leadership',title:'Gender, justice & meaningful leadership',summary:'Explore whose needs and lived experiences shape climate decisions—and whose voices are missing.',Icon:Scale,themes:['Climate justice','Gendered impacts','Inclusive leadership']},
 {n:'03',label:'Resilience & policy',title:'Local resilience, policy & green solutions',summary:'Connect regional evidence to climate-smart agriculture, lower-carbon food systems and coastal livelihoods.',Icon:Sprout,themes:['Climate-smart agriculture','Food systems','Policy pathways']},
 {n:'04',label:'Community exchange',title:'Community practice & Africa–Asia exchange',summary:'Test respectful partnership, stakeholder mapping and a realistic local climate action.',Icon:Handshake,themes:['Stakeholder mapping','Africa–Asia exchange','Community action']},
 {n:'05',label:'Leadership pathways',title:'Leadership pathways & your action plan',summary:'Translate everything you learn into a documented plan that you can carry beyond your final session.',Icon:Compass,themes:['Leadership pathways','Action planning','Next-step roadmap']}
];

function AsiaLearningPillars(){
 const [active,setActive]=useState(null);
 useEffect(()=>{
  if(!active)return;
  const onKey=e=>{if(e.key==='Escape')setActive(null)};
  window.addEventListener('keydown',onKey);
  return()=>window.removeEventListener('keydown',onKey);
 },[active]);
 const current=modules.find(m=>m.n===active);
 return <section className="sia-learning" id="asia-learning">
  <div className="sia-sectionHeading">
   <h2>Start with your community. Lead with a wider perspective.</h2>
   <p>Read the climate realities around you, connect them to the wider region, and build the judgement to act with evidence.</p>
  </div>
  <div className="sia-pillarShell">
   <div className="sia-pillarGrid" aria-label="She Leads Asia learning pillars">
    {modules.map(({n,label,title,Icon})=><button className="sia-pillarCard" type="button" key={n} onClick={()=>setActive(n)} aria-label={`Explore ${title}`}>
     <span className="sia-pillarNo">{n}</span>
     <span className="sia-pillarIcon"><Icon size={29}/></span>
     <strong>{label}</strong>
     <span className="sia-pillarExplore">Explore</span>
    </button>)}
   </div>
  </div>
  {current&&<div className="sia-pillarModal" role="dialog" aria-modal="true" aria-labelledby="sia-pillar-title">
   <button className="sia-pillarBackdrop" type="button" aria-label="Close learning pillar" onClick={()=>setActive(null)}/>
   <div className="sia-pillarDialog">
    <button className="sia-pillarClose" type="button" aria-label="Close" onClick={()=>setActive(null)}><X size={19}/></button>
    <span className="sia-pillarDialogIcon"><current.Icon size={28}/></span>
    <span className="sia-pillarDialogNo">MODULE {current.n}</span>
    <h3 id="sia-pillar-title">{current.title}</h3>
    <p>{current.summary}</p>
    <div className="sia-pillarThemes">{current.themes.map(theme=><span key={theme}>{theme}</span>)}</div>
   </div>
  </div>}
 </section>;
}
export default function SheLeadsAsia(){
 const runtime=canopyPost2026Runtime('she-leads-asia-c1-2027');
 const {phase,seconds,retry}=useRecruitmentState(runtime.cohortKey);
 const explore=()=>document.getElementById('asia-learning')?.scrollIntoView({behavior:'smooth'});
 return <><section className="hero hero-she sheHero sia-hero"><div className="heroTop"><div className="heroCopy"><span className="sia-heroLabel">WOMATE · SHE LEADS ASIA · COHORT 1 · 2027</span><h1>She Leads Asia.</h1><p className="sia-heroLead">A new chapter in climate leadership, shaped by the communities, questions and possibilities of Asia.</p><div className="actions"><a className="pill lime" href="/she-leads/asia/apply">{phase==='open'?'Apply now':'Applications & status'} <ArrowUpRight size={16}/></a><button type="button" className="pill ghost" onClick={explore}>Explore the programme <ChevronDown size={17}/></button></div></div><div className="sia-heroVisual"><img src="/she-leads-asia-2027-hero.svg" alt="Two Asian women discussing climate leadership"/></div></div></section>
 <main className="shePage sia-page"><div className="sia-tabs" aria-label="She Leads region navigation"><a href="/she-leads">Africa · Cohort 3 <ArrowUpRight size={14}/></a><a href="/she-leads/asia" className="active" aria-current="page">Asia · Cohort 1 <span>2027</span></a></div>
 <section className="sia-recruitment" aria-labelledby="sia-recruit-title"><div><span className="sia-recruitKicker">2027 ADMISSIONS · {recruitmentLabels[phase]}</span><h2 id="sia-recruit-title">Your climate leadership journey starts here.</h2><p>A free, competitive-entry programme for undergraduates, recent graduates and emerging women leaders across Asia.</p><a className="pill lime" href="/she-leads/asia/apply">{phase==='open'?'Start your application':'View application information'} <ArrowUpRight size={16}/></a>{phase==='unavailable'&&<button type="button" onClick={retry}>Retry admissions status</button>}</div><div><RecruitmentClock phase={phase} seconds={seconds}/><dl className="sia-recruitFacts"><div><dt>Applications</dt><dd>{runtime.applicationWindow}</dd></div><div><dt>Learning</dt><dd>5 weekly modules · Free</dd></div></dl></div></section>
 <section className="sheIntro sia-intro"><div className="sheIntroMark">SHE<br/>LEADS</div><div><h2>Asia is already living the climate future. Leadership begins where you are.</h2></div><p>Bring what you know of your community, its heat, water, food systems, livelihoods and people. She Leads Asia helps you turn that lived reality into sharper climate judgement, stronger leadership and practical action.</p></section>
 <AsiaLearningPillars/>
 <section className="sia-experience"><div><h2>Learn. Apply. Lead.</h2><p>Build a practical climate action plan with peers and experts.</p></div><div className="sia-features"><article><UsersRound/><h3>Learn together</h3><p>Exchange perspectives.</p></article><article><ShieldCheck/><h3>Stay grounded</h3><p>Use evidence and lived experience.</p></article><article><Leaf/><h3>Take action</h3><p>Leave with a practical next step.</p></article></div></section>
 <section className="sia-recruitInfo" aria-labelledby="sia-dates-title"><div><span className="sia-recruitKicker">YOUR PROGRAMME JOURNEY</span><h2 id="sia-dates-title">Important dates.</h2><dl className="sia-dateList">{[['Applications open','1 January 2027'],['Applications close','15 February 2027'],['Selection announcements','22 February 2027'],['Programme opens','1 March 2027'],['Onboarding deadline','7 March 2027'],['Five weekly modules','8 March – 5 April 2027'],['Graduation','12 April 2027']].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl><p>Application opening and closing dates use UTC. Session times and speakers will be communicated when confirmed.</p></div><div><span className="sia-recruitKicker">BEFORE YOU APPLY</span><h2>Questions answered.</h2>{[['Who is the programme for?','Undergraduates, recent graduates and emerging women leaders across Asia who want to deepen their climate knowledge and leadership.'],['Is there a participation fee?','The standard She Leads Asia 2027 programme is free. Admission is competitive.'],['What is expected of participants?','Commit to the live sessions, learning activities and assignments across all five modules.'],['How do I know if I have been selected?','Keep your application reference and email address. Use the application status page to track your decision. Selected applicants receive an offer email with instructions.'],['How long do I have to accept my offer?','Seven days after the selection email is delivered. Follow the instructions in your offer.']].map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
 <section className="sia-recruitInfo" aria-labelledby="asia-team-heading"><div><span className="sia-recruitKicker">BUILD THE PROGRAMME WITH US</span><h2 id="asia-team-heading">Lead alongside WOMATE.</h2><p>Explore the dedicated Asia 2027 recruitment pathways. Each page shows whether applications are open.</p></div><div>{[['coordinators','Module coordinators'],['speakers','Guest speakers'],['fellows','Learning fellows'],['partners','University and institutional partners']].map(([key,title])=><p key={key}><a className="pill ghost" href={'/she-leads/asia/'+key}>{title} <ArrowUpRight size={16}/></a></p>)}</div></section>
 <section className="sia-applyCta" aria-labelledby="sia-applyHeading"><div><span>SHE LEADS ASIA · COHORT 1 · 2027</span><h2 id="sia-applyHeading">Your next chapter starts here.</h2><p>See the application dates, programme details and application status in one place.</p></div><a href="/she-leads/asia/apply">Applications &amp; status <ArrowUpRight size={18}/></a></section>
 </main></>;
}