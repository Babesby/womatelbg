import React,{useState,useEffect,useRef}from'react';
import{flushSync}from'react-dom';
import{createRoot}from'react-dom/client';
import{Helmet,HelmetProvider}from'react-helmet-async';
import { ArrowUpRight, Menu, X, ChevronRight, ChevronDown, ChevronLeft, Leaf, Users, Award, Microscope, Quote, Sparkles, ShieldCheck, Brain, MoveRight, Play, Heart, Radio, Globe2, BookOpen, Search, FileCheck, PenTool, Files, Target, Equal, Cpu, Handshake, GraduationCap } from 'lucide-react';
import'./style.css';
import'./homepagePremiumPreview.css';
import WomateHeroBackdrop from './components/WomateHeroBackdrop.jsx';
const CanopyApp=React.lazy(()=>import('./canopy/CanopyApp.jsx'));
const VerifyCertificate=React.lazy(()=>import('./verification/VerifyCertificate.jsx'));

const PublicationsPage=React.lazy(()=>import('./publications/PublicationsPage.jsx'));
const PublicTalentDiscovery=React.lazy(()=>import('./talent/PublicTalentDiscovery.jsx'));
const WomateLearningPages=React.lazy(()=>import('./learning/WomateLearningPages.jsx'));

import NewsletterSignupPopup from './components/NewsletterSignupPopup.jsx';
import {VolunteerApplication,HonoursNomination,submitNativeIntake,getIntakeReceipt,saveIntakeReceipt,IntakeReceipt} from './components/NativeIntakeForms.jsx';
const SelectionScratchCard=React.lazy(()=>import('./components/SelectionScratchCard.jsx'));

const SheLeadsAsia=React.lazy(()=>import('./components/SheLeadsAsia.jsx'));
import SheLeadsHeroMedia from './components/SheLeadsHeroMedia.jsx';
const AsiaTeamRecruitment=React.lazy(()=>import('./components/AsiaTeamRecruitment.jsx'));
const AsiaContribute=React.lazy(()=>import('./components/AsiaContribute.jsx'));
const SheLeadsApplication=React.lazy(()=>import('./components/SheLeadsApplication.jsx'));
import LearnerTestimonials from './components/LearnerTestimonials.jsx';
import {VoicesShowcase,VoicesDrawer,VoicesImpactPage} from './components/VoicesImpact.jsx';
// WOMATE_SELECTED_ROUTE_GATE
const __WOMATE_SELECTED_ROUTE__ = window.location.pathname.replace(/\/$/,'') === '/selected';

if(__WOMATE_SELECTED_ROUTE__){
  import('./selected/selectedStandalone.jsx');
}else{

const pages={
'/':{k:'WOMATE',title:'Women leading climate action.',accent:'Driving inclusive climate action with technology.',intro:'Rooted in Africa and expanding across Asia, we equip women to understand climate systems, lead resilient communities and shape the institutions building our shared future.',type:'home'},
'/she-leads/asia':{k:'SHE LEADS ASIA',title:'She Leads Asia · Cohort 1 (2027)',accent:'A new chapter in climate leadership.',intro:'A free five-week climate leadership programme for emerging women leaders across Asia. Applications run from 1 January to 15 February 2027.',type:'asia'},
'/voices-impact':{k:'VOICES & IMPACT',title:'Real women. Real reflections.',accent:'The voices behind She Leads.',intro:'First-person reflections from the WOMATE She Leads Africa 2026 programme evaluation.',type:'voices'},
'/she-leads':{k:'SHE LEADS',title:'She Leads Africa.',accent:'Climate knowledge. Leadership. Agency.',intro:'A learning and leadership pathway designed for young African women ready to move from climate concern to credible action.',type:'she'},
'/wok-action':{k:'WoK Action',title:'Women’s local knowledge for climate adaptation.',accent:'Knowledge held by women is climate infrastructure.',intro:'We document, protect and activate women’s community knowledge as living evidence for locally grounded adaptation.',type:'wok'},
'/circle':{k:'THE WOMATE CIRCLE',title:'A climate community for women.',accent:'Belong. Build. Lead.',intro:'A professional and community network where women access opportunities, peers, learning, visibility and long-term climate leadership support.',type:'circle'},
'/publications':{k:'PUBLICATIONS',title:'Ideas worth sharing.',accent:'Research and perspectives from the WOMATE community.',intro:'Published articles, research papers and other knowledge products.',type:'publications'},
'/research':{k:'RESEARCH',title:'We Research. You Lead.',accent:'Evidence built for better climate decisions.',intro:'Gender-responsive climate intelligence, programme design and evidence support for institutions working across Africa.',type:'research'},
'/resilient-minds':{k:'RESILIENT MINDS',title:'To See What Is Hidden.',accent:'Climate resilience must include mental health.',intro:'Support, research and care pathways addressing the emotional and psychological costs of climate disruption.',type:'minds'},
'/honours':{k:'CLIMATE HONOURS',title:'Amplify the Untold.',accent:'Recognising women moving Africa’s climate future forward.',intro:'An annual platform documenting, celebrating and connecting women whose climate leadership deserves to be seen.',type:'honours'},
'/leadership':{k:'LEADERSHIP',title:'Driving Inclusive Climate Action with Technology.',accent:'Women-led. Africa-rooted. Future-facing.',intro:'A multidisciplinary leadership team connecting climate science, technology, research, community practice and storytelling.',type:'leadership'},
'/funding':{k:'FUNDING SUPPORT',title:'2027 Climate Funding Readiness',accent:'Build a stronger case for climate capital.',intro:'Grant-readiness support for African women founders building credible climate initiatives.',type:'funding'},
'/womateer':{k:'WOMATEER',title:'Elevate Your Impact as a WOMATEER',accent:'Volunteer talent. Serious climate impact.',intro:'Contribute professional skill to a women-led climate organisation building knowledge, visibility and resilience across Africa.',type:'volunteer'},
'/merchandise':{k:'THE VAULT',title:'Wear the work.',accent:'WOMATE objects for climate community.',intro:'Limited pieces that carry the identity, conversations and conviction of women leading climate action.',type:'merch'},
'/donate':{k:'DONATE',title:'Back women-led climate leadership.',accent:'Give access. Grow leadership.',intro:'Support research, climate, health and leadership programmes for women across Africa.',type:'donate'},
'/privacy':{k:'LEGAL',title:'Privacy Policy',accent:'How WOMATE handles personal information.',intro:'This policy explains what we collect, why we use it, how we protect it and the choices available to you.',type:'privacy'},
'/terms':{k:'LEGAL',title:'Terms of Service',accent:'The terms for using WOMATE websites, programmes and digital services.',intro:'These terms set out the rules that apply when you access or use WOMATE services.',type:'terms'}
};

const seo={
'/she-leads/asia':{title:"She Leads Climate Mentorship Programme – Asia | WOMATE",description:"Explore She Leads Asia, the Asian edition of WOMATE's She Leads Climate Mentorship Programme for emerging women climate leaders."},
'/':{title:"WOMATE | Women Leading Climate Action",description:"Rooted in Africa and expanding across Asia, WOMATE advances women's climate leadership through technology, mentorship, research and community."},
'/voices-impact':{title:"Voices & Impact | She Leads Stories | WOMATE",description:"Explore first-hand participant reflections, programme evaluations and experiences from WOMATE She Leads Africa."},
'/she-leads':{title:"She Leads Climate Mentorship Programme – Africa | WOMATE",description:"Explore She Leads Africa, the African edition of WOMATE's She Leads Climate Mentorship Programme for emerging women climate leaders."},
'/wok-action':{title:'WoK Action | Women’s Climate Knowledge | WOMATE',description:"WoK Action documents, protects and activates women's local and indigenous climate knowledge for community resilience and adaptation."},
'/circle':{title:"The WOMATE Circle | Climate Community for Women",description:"Connect with a professional climate community for women, access learning and opportunities, and build long-term leadership networks."},
'/publications':{title:"Publications | Climate Research & Stories | WOMATE",description:"Read original climate research, articles, policy perspectives and women-led climate action stories from WOMATE."},
'/research':{title:'Climate Research & Gender Intelligence | WOMATE',description:'WOMATE provides gender-responsive climate research, evidence, programme design, MEL and strategic intelligence for institutions working across Africa.'},
'/resilient-minds':{title:'Resilient Minds | Climate, Wellbeing & Women | WOMATE',description:'Resilient Minds connects climate resilience with mental health, care, restoration and pathways to dignity for vulnerable young women.'},
'/honours':{title:'Climate Honours Africa | Women Climate Leaders & Advocates | WOMATE',description:'Meet women recognised through WOMATE Climate Honours for contributions to climate action, advocacy, sustainability and leadership across Africa.'},
'/leadership':{title:"About WOMATE | Our Organisation & Leadership",description:"Meet WOMATE, an Africa-rooted organisation advancing women's climate leadership through technology, research, programmes and community."},
'/funding':{title:'2027 Climate Funding Readiness | WOMATE',description:'WOMATE supports African women founders to strengthen climate funding applications, grant readiness, documentation and competitive positioning.'},
'/womateer':{title:'Become a WOMATEER | Volunteer with WOMATE',description:'Contribute your professional skills to WOMATE and help advance women-led climate action, research, technology and community impact across Africa.'},
'/merchandise':{title:'The Vault | WOMATE Merchandise',description:'Explore WOMATE merchandise created for the community of women, allies and leaders advancing climate action across Africa.'},
'/donate':{title:"Donate | Support Women in Climate | WOMATE",description:"Support WOMATE's women-led climate programmes, research, technology, training and community action."},
'/privacy':{title:'Privacy Policy | WOMATE',description:'Read the WOMATE Privacy Policy, including how personal information is collected, used, protected and shared.'},
'/terms':{title:'Terms of Service | WOMATE',description:'Read the terms that govern use of WOMATE websites, programmes, communities, applications, payments and digital services.'}
};

const WOMATE_OG_IMAGE='https://www.womate.org/og-womate.png?v=20261229-1';

const organizationSchema={
'@id':'https://www.womate.org/#organization',
'@context':'https://schema.org',
'@type':'Organization',
name:'WOMATE',
alternateName:'Women in Climate',
url:'https://www.womate.org/',
logo:'https://www.womate.org/favicon.png',
image:WOMATE_OG_IMAGE,
email:'womatead@gmail.com',
slogan:'Driving inclusive climate action with technology',
description:"Rooted in Africa and expanding across Asia, WOMATE equips women with technology, training and community support to move from climate participation to climate leadership.",
areaServed:['Africa','Asia'],
sameAs:[
'https://www.instagram.com/women_in_climate',
'https://web.facebook.com/people/Womate/61593879721366/',
'https://www.linkedin.com/company/womeninclimategh'
]
};

const womateWebsiteSchema={
 "@context":"https://schema.org",
 "@type":"WebSite",
 "@id":"https://www.womate.org/#website",
 name:"WOMATE",
 alternateName:"Women in Climate",
 url:"https://www.womate.org/",
 description:"Driving inclusive climate action with technology.",
 publisher:{
  "@id":"https://www.womate.org/#organization"
 }
};

function PageSEO({path}){
const data=seo[path]||seo['/'];
const canonical=`https://www.womate.org${path==='/'?'/':path}`;
return <Helmet>
<title>{data.title}</title>
<meta name="description" content={data.description}/>
<link rel="canonical" href={canonical}/>
<meta property="og:type" content="website"/>
<meta property="og:site_name" content="WOMATE"/>
<meta property="og:title" content={data.title}/>
<meta property="og:description" content={data.description}/>
<meta property="og:url" content={canonical}/>
<meta property="og:image" content={WOMATE_OG_IMAGE}/>
<meta property="og:image:alt" content="WOMATE · Women leading climate action"/>
<meta name="twitter:card" content="summary_large_image"/>
<meta name="twitter:title" content={data.title}/>
<meta name="twitter:description" content={data.description}/>
<meta name="twitter:image" content={WOMATE_OG_IMAGE}/>
<script type="application/ld+json">{JSON.stringify(organizationSchema)}</script>
{path==='/'&&<script type="application/ld+json">{JSON.stringify(womateWebsiteSchema)}</script>}
</Helmet>
}

const nav=[['She Leads','/she-leads'],['WoK Action','/wok-action'],['Circle','/circle'],['Research','/research'],['Publications','/publications'],['Resilient Minds','/resilient-minds'],['Honours','/honours']];
function Link({to,children,className='',onClick,...props}){return <a {...props} className={className} href={to} onClick={onClick}>{children}</a>}
function Header(){
 const[open,setOpen]=useState(false);
 const close=()=>setOpen(false);
 return <>
  <header className="globalHeader">
   <Link to="/" className="brand" onClick={close}><img src="/assets/img/logo.svg" alt="WOMATE"/></Link>
   <nav className="desktopNav">
    <div className="navGroup"><button className="navTrigger" type="button" aria-haspopup="true">Our work <ChevronDown size={15}/></button><div className="megaMenu workMenu"><div className="megaIntro"><span>WOMATE ECOSYSTEM</span><strong>Women leading climate action.</strong></div><div className="megaLinks"><div><span className="megaLabel">LEARN & LEAD</span><Link to="/she-leads"><b>She Leads Africa</b><small>Climate Mentorship Programme · Cohort 3</small></Link><Link to="/she-leads/asia"><b>She Leads Asia</b><small>Climate Mentorship Programme · Cohort 1</small></Link><Link to="/courses"><b>Courses</b><small>Upcoming specialist learning</small></Link><Link to="/talent-discovery"><b>Talent Discovery</b><small>WOMATE verified climate talent</small></Link><Link to="/voices-impact"><b>Voices & Impact</b><small>Participant experiences & evaluation</small></Link><Link to="/circle"><b>The WOMATE Circle</b><small>Community & professional network</small></Link></div><div><span className="megaLabel">KNOWLEDGE & CARE</span><Link to="/wok-action"><b>WoK Action</b><small>Women’s local climate knowledge</small></Link><Link to="/research"><b>Research</b><small>Gender-responsive evidence</small></Link><Link to="/resilient-minds"><b>Resilient Minds</b><small>Climate & mental-health support</small></Link></div></div><Link to="/honours" className="megaFeature"><span>CLIMATE HONOURS</span><strong>Amplify the Untold.</strong><ArrowUpRight size={18}/></Link></div></div>
    <Link to="/honours" className="desktopDirect">Climate Honours</Link>
     <Link to="/publications" className="desktopDirect">Publications</Link>

    <div className="navGroup"><button className="navTrigger" type="button" aria-haspopup="true">Organisation <ChevronDown size={15}/></button><div className="megaMenu orgMenu"><div className="megaIntro"><span>ABOUT WOMATE</span><strong>Africa-rooted. Future-facing.</strong></div><div className="orgLinks"><Link to="/leadership"><b>About WOMATE</b><small>Leadership & institutional direction</small></Link><Link to="/funding"><b>Funding support</b><small>Grant application programme</small></Link><Link to="/womateer"><b>WOMATEER</b><small>Volunteer your professional skill</small></Link><Link to="/merchandise"><b>The Vault</b><small>WOMATE merchandise</small></Link></div></div></div>
   </nav>
   <div className="headright"><Link to="/donate" className="headerJoin">Donate <ArrowUpRight size={16}/></Link></div>
   <button className="menu" type="button" aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
  </header>
  {open&&<nav className="mobileNav mobileNavCategorised mobileNavAccordion" aria-label="Mobile navigation">
   <div className="mobileNavTop"><span>Explore WOMATE</span><button type="button" onClick={close} aria-label="Close navigation"><X size={20}/></button></div>
   <Link onClick={close} className="mobileNavFeatured" to="/voices-impact"><Quote size={19}/> Voices & Impact <ArrowUpRight size={16}/></Link>
   <details className="mobileNavFold" name="womate-mobile-groups"><summary>Learn & community <ChevronDown size={18}/></summary><div className="mobileNavGroup"><Link onClick={close} to="/she-leads">She Leads Africa <ChevronRight size={16}/></Link><Link onClick={close} to="/she-leads/asia">She Leads Asia · 2027 <ChevronRight size={16}/></Link><Link onClick={close} to="/courses">Courses <ChevronRight size={16}/></Link><Link onClick={close} to="/talent-discovery">Talent Discovery <ChevronRight size={16}/></Link><Link onClick={close} to="/circle">The WOMATE Circle <ChevronRight size={16}/></Link></div></details>
   <details className="mobileNavFold" name="womate-mobile-groups"><summary>Knowledge & care <ChevronDown size={18}/></summary><div className="mobileNavGroup"><Link onClick={close} to="/wok-action">WoK Action <ChevronRight size={16}/></Link><Link onClick={close} to="/research">Research <ChevronRight size={16}/></Link><Link onClick={close} to="/publications">Publications <ChevronRight size={16}/></Link><Link onClick={close} to="/resilient-minds">Resilient Minds <ChevronRight size={16}/></Link><Link onClick={close} to="/honours">Climate Honours <ChevronRight size={16}/></Link></div></details>
   <details className="mobileNavFold" name="womate-mobile-groups"><summary>Organisation <ChevronDown size={18}/></summary><div className="mobileNavGroup"><Link onClick={close} to="/leadership">About WOMATE <ChevronRight size={16}/></Link><Link onClick={close} to="/funding">Funding support <ChevronRight size={16}/></Link><Link onClick={close} to="/womateer">WOMATEER <ChevronRight size={16}/></Link><Link onClick={close} to="/merchandise">The Vault <ChevronRight size={16}/></Link></div></details>
   <Link onClick={close} to="/donate" className="mobileDonate">Donate to WOMATE <ArrowUpRight size={17}/></Link>
  </nav>}
 </>;
}

const heroAssets={
home:'/assets/hero/home-africa-map.png',
she:'/assets/hero/she-leads-africa-new.webp',
wok:'/assets/hero/wok-action-seed-keepers.webp',
circle:'/assets/hero/circle-mentorship.webp',
research:'/assets/hero/research.png',
minds:'/assets/hero/resilient-minds.png',
honours:'/assets/hero/climate-honours-hero.webp',
leadership:'/assets/hero/leadership.png',
funding:'/assets/hero/funding.png',
volunteer:'/assets/hero/womateer.png',
merch:'/assets/img/merch/13.png'
};

const DEFAULT_STATS=[];
// Last database-verified snapshot is rendered immediately. Live records supersede it when available.
const VERIFIED_IMPACT_SNAPSHOT={graduates:428,countries:37,learners:799,publications:2};
const IMPACT_KEYS=['graduates','countries','learners','publications'];
async function fetchPublicImpactMetrics(){
 const base=(import.meta.env.VITE_CANOPY_SUPABASE_URL||'https://bwnwhsvssgponrzvwlpt.supabase.co').replace(/[/]+$/,'');
 const key=import.meta.env.VITE_CANOPY_SUPABASE_ANON_KEY||'';
 if(!key)throw Error('Public metrics key is unavailable');
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),12000);
 try{
  const r=await fetch(base+'/rest/v1/rpc/womate_public_impact_stats',{method:'POST',headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json'},body:'{}',signal:controller.signal});
  if(!r.ok)throw Error('Metrics service returned '+r.status);
  const next=await r.json();
  if(!next||!IMPACT_KEYS.every(k=>Number.isSafeInteger(next[k])&&next[k]>=0))throw Error('Metrics response is invalid');
  return next;
 }finally{clearTimeout(timeout)}
}
function LiveImpactStats(){
 const [data,setData]=useState(VERIFIED_IMPACT_SNAPSHOT);
 useEffect(()=>{let live=true;
  const load=()=>fetchPublicImpactMetrics().then(next=>{if(live)setData(next)}).catch(e=>console.warn('Using last verified WOMATE impact figures; refresh pending.',e));
  load();const timer=setInterval(load,300000);
  return()=>{live=false;clearInterval(timer)};
 },[]);
 const metrics=[{value:data.graduates,label:'Graduates',Icon:GraduationCap},{value:data.countries,label:'Countries',Icon:Globe2},{value:data.learners,label:'Learners',Icon:Users},{value:data.publications,label:'Publications',Icon:BookOpen}];
 return <section className="statbar" aria-label="WOMATE verified impact">{metrics.map(m=><AnimatedStat key={m.label} {...m}/>)}</section>;
}
function AnimatedStat({value,label,Icon}){
 const ref=useRef(null),shown=useRef(0);
 const [count,setCount]=useState(0),[started,setStarted]=useState(false);
 useEffect(()=>{
  const el=ref.current;
  if(!el)return;
  if(typeof IntersectionObserver==='undefined'||window.matchMedia('(prefers-reduced-motion: reduce)').matches){setStarted(true);return}
  const observer=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){setStarted(true);observer.disconnect()}},{threshold:.25});
  observer.observe(el);
  return()=>observer.disconnect();
 },[]);
 useEffect(()=>{
  if(!started)return;
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){shown.current=value;setCount(value);return}
  let frame;
  const from=shown.current,delta=value-from,duration=1050,start=performance.now();
  if(!delta)return;
  const tick=now=>{
   const progress=Math.min(1,(now-start)/duration);
   const next=Math.round(from+delta*(1-Math.pow(1-progress,3)));
   shown.current=next;setCount(next);
   if(progress<1)frame=requestAnimationFrame(tick);
  };
  frame=requestAnimationFrame(tick);
  return()=>cancelAnimationFrame(frame);
 },[started,value]);
 return <div ref={ref} className="animatedStat" role="group" aria-label={value.toLocaleString()+' '+label}>
  {Icon&&<Icon className="impactMetricIcon" size={20} strokeWidth={1.65} aria-hidden="true" focusable="false"/>}
  <strong aria-hidden="true">{count.toLocaleString()}</strong>
  <span aria-hidden="true">{label}</span>
 </div>;
}
function ImpactReportStats(){
 const[data,setData]=useState(VERIFIED_IMPACT_SNAPSHOT);
 useEffect(()=>{let live=true;const load=()=>fetchPublicImpactMetrics().then(next=>{if(live)setData(next)}).catch(e=>console.warn('Annual impact report is using the last verified WOMATE impact snapshot.',e));load();const timer=setInterval(load,300000);return()=>{live=false;clearInterval(timer)}},[]);
 const metrics=[
  {value:data.graduates,label:'Graduates'},
  {value:data.countries,label:'Countries'},
  {value:data.learners,label:'Learners'},
  {value:data.publications,label:'Publications'}
 ];
 return <div className="legacyGrid impactCurrentGrid" aria-label="Current WOMATE impact figures">{metrics.map(m=><div key={m.label}><b>{Number(m.value).toLocaleString()}</b><span>{m.label}</span></div>)}</div>;
}
const programs=[
['She Leads','Our flagship Climate Mentorship Programme for women, with regional editions in Africa and Asia.','/she-leads',<Users size={22}/>,'/assets/hero/she-leads-home-static.png'],
['WoK Action','Women’s local knowledge as living climate infrastructure.','/wok-action',<Leaf size={22}/>,heroAssets?.wok],
['The WOMATE Circle','A professional climate community built around women.','/circle',<Globe2 size={22}/>,heroAssets?.circle],
['Research','Gender-responsive climate evidence for better decisions.','/research',<Microscope size={22}/>,heroAssets?.research],
['Resilient Minds','Climate resilience that includes mental health and care.','/resilient-minds',<Brain size={22}/>,heroAssets?.minds],
['Climate Honours','Recognition for women moving Africa’s climate future forward.','/honours',<Award size={22}/>,heroAssets?.honours]
];

const impactReportPages=[
{n:'01',kind:'cover',content:<><span className="reportEst">EST. 2025</span><div className="reportWordmark">WOMATE</div><h2>ANNUAL<br/>IMPACT REPORT</h2><div className="reportRule"/><h3>DRIVING INCLUSIVE CLIMATE ACTION WITH TECHNOLOGY</h3><div className="reportCoverFoot"><span>AFRICA · WOMEN · CLIMATE · TECHNOLOGY</span><span>2026</span></div></>},
{n:'02',kind:'blueprint',content:<><span className="reportKicker">THE BLUEPRINT</span><blockquote>“To build a world where women lead climate action through innovative, tech-driven solutions.”</blockquote><p>We equip women with the technology, training, and community support required to flip the script on climate leadership.</p><div className="legacyTitle">2026 IMPACT TO DATE</div><ImpactReportStats/></>},
{n:'03',kind:'pillars',content:<><span className="reportKicker">HOW WOMATE MOVES</span><div className="reportPillars"><article><b>01.</b><h3>Community</h3><p>Digital communities for mentorship, peer exchange, opportunity sharing and professional collaboration.</p></article><article><b>02.</b><h3>Storytelling</h3><p>Publishing and visibility that document the work, ideas and leadership of women in climate.</p></article><article><b>03.</b><h3>Capacity Building</h3><p>Applied climate learning, mentorship and leadership pathways designed to move women from knowledge to action.</p></article><article><b>04.</b><h3>Advocacy</h3><p>Evidence, partnerships and community-led perspectives that strengthen gender-responsive climate action.</p></article></div></>},
{n:'04',kind:'technology',content:<><span className="reportKicker">TECH INTEGRATION</span><h2>Local climate intelligence.<br/><em>Digital possibility.</em></h2><p>We use digital platforms to connect learning, climate knowledge, professional visibility, collaboration and community action across borders.</p><blockquote>“Putting the mic, the power, and the future in the hands of women.”</blockquote><div className="whyPanel"><span>THE WHY</span><h3>Women experience climate impacts differently and need meaningful influence in the decisions shaping resilience.</h3><strong>WOMATE is built around participation, practical leadership and visibility—not token inclusion.</strong></div></>},
{n:'05',kind:'sdg',content:<><span className="reportKicker">GLOBAL ALIGNMENT</span><h2>Five goals.<br/>One connected future.</h2><p>WOMATE's 2026 ecosystem contributes to five interconnected UN Sustainable Development Goals.</p><div className="sdgGrid"><div><span className="sdgIcon"><Equal size={21} strokeWidth={1.8}/></span><b>SDG 5</b><small>Gender Equality</small></div><div><span className="sdgIcon"><Cpu size={21} strokeWidth={1.8}/></span><b>SDG 9</b><small>Industry, Innovation & Tech</small></div><div><span className="sdgIcon"><Leaf size={21} strokeWidth={1.8}/></span><b>SDG 13</b><small>Climate Action</small></div><div><span className="sdgIcon"><Handshake size={21} strokeWidth={1.8}/></span><b>SDG 17</b><small>Partnerships for the Goals</small></div><div><span className="sdgIcon"><GraduationCap size={21} strokeWidth={1.8}/></span><b>SDG 4</b><small>Quality Education & Training</small></div></div><div className="reportConnect"><div><span>BRIDGE THE GAP</span><h3>Let's align for the SDGs.</h3><p>We welcome partners building credible, inclusive climate action.</p></div><a href="https://www.linkedin.com/company/womeninclimategh" target="_blank" rel="noreferrer">Connect with us <ArrowUpRight size={17}/></a></div></>}
];
function ImpactReport({open,onClose}){const[page,setPage]=useState(0);useEffect(()=>{if(!open)return;setPage(0);const key=e=>{if(e.key==='Escape')onClose();if(e.key==='ArrowRight')setPage(v=>Math.min(impactReportPages.length-1,v+1));if(e.key==='ArrowLeft')setPage(v=>Math.max(0,v-1))};document.addEventListener('keydown',key);document.body.classList.add('reportOpen');return()=>{document.removeEventListener('keydown',key);document.body.classList.remove('reportOpen')}},[open,onClose]);if(!open)return null;const p=impactReportPages[page];return <div className="reportOverlay" role="dialog" aria-modal="true" aria-label="WOMATE 2026 Annual Impact Report"><button className="reportBackdrop" onClick={onClose} aria-label="Close report"/><div className="reportShell"><div className="reportTopbar"><div><BookOpen size={17}/><span>WOMATE · ANNUAL IMPACT REPORT · 2026</span></div><button onClick={onClose} aria-label="Close report"><X/></button></div><div className={'reportPage report-'+p.kind} key={page}>{p.content}<span className="reportPageNo">{p.n} / 05</span></div><div className="reportControls"><button onClick={()=>setPage(v=>Math.max(0,v-1))} disabled={page===0}><ChevronLeft/> Previous</button><div className="reportDots">{impactReportPages.map((_,i)=><button key={i} className={i===page?'active':''} onClick={()=>setPage(i)} aria-label={'Go to report page '+(i+1)}/>)}</div><button onClick={()=>setPage(v=>Math.min(impactReportPages.length-1,v+1))} disabled={page===impactReportPages.length-1}>Next <ChevronRight/></button></div></div></div>}

function HeroVisual({type}){let src=heroAssets[type]||heroAssets.home;const optimized=/^\/assets\/hero\/.*\.png$/.test(src)&&!import.meta.env.DEV&&!['localhost','127.0.0.1'].includes(window.location.hostname);return <div className={'heroVisual hv-'+type}><img className="heroCharacter" src={optimized?'/_vercel/image?url='+encodeURIComponent(src)+'&w=960&q=75':src} alt={type==='wok'?'Three generations of women sharing seeds and documenting plant knowledge':''} fetchPriority="high" loading="eager" decoding={type==='home'?'auto':'async'} onError={optimized?(event)=>{const img=event.currentTarget;if(!img.dataset.originalFallback){img.dataset.originalFallback='1';img.src=src}}:undefined}/>{type==='home'&&<div className="communityOverlay"><div className="communityPulse"><Radio size={14}/><span>WOMATE CIRCLE · LIVE COMMUNITY</span></div><div className="communityRow"><div className="communityAvatars"><img src="/assets/img/team/asaa.jpeg" alt="WOMATE community member"/><img src="/assets/img/testi/19.svg" alt="WOMATE community member"/></div><div><strong>Connecting women across Africa & Asia · 102 countries in focus</strong><small>WhatsApp mentorship · peer exchange · opportunities</small></div></div></div>}</div>}
function Hero({p,onExplore}){return <section className={'hero hero-'+p.type}>{p.type==='home'&&<WomateHeroBackdrop/>}<div className="heroTop"><div className="heroCopy"><h1>{p.type==='home'?<><span className="wmHeroLine">Women leading</span><span className="wmHeroLine">climate action.</span></>:p.title}</h1><div className="actions">{onExplore?<button type="button" onClick={onExplore} className="pill lime heroExplore">Explore the work <BookOpen size={16}/></button>:<a href="#content" className="pill lime">Explore the work <ArrowUpRight size={16}/></a>}<Link to="/circle" className="pill ghost">Join the community</Link></div>{p.type==='home'&&<LiveImpactStats/>}</div><HeroVisual type={p.type}/></div></section>}

const testimonials=[
['The programme deepened my understanding of climate change, resilience and advocacy, and strengthened my commitment to women and youth engagement.','Betty Mulenga','2025 She Leads Alumni · Zambia','/assets/img/testi/19.svg'],
['The mentorship strengthened my confidence and commitment to keep championing women-led climate solutions in my community and beyond.','Mariam Hamza','2025 She Leads Alumni · Ghana','/assets/img/testi/21.svg'],
['I now feel more equipped to engage in community-based climate action and advocate for inclusive, gender-responsive climate policy.','Zainab Kamara','2025 She Leads Alumni · Sierra Leone','/assets/img/testi/22.svg'],
['I am better equipped to be a climate advocate wherever I find myself · not just in title, but in action.','Makaria Dadzie','2025 She Leads Alumni · Ghana','/assets/img/testi/18.svg'],
['The mentorship, sisterhood and shared purpose reminded me that small actions can create lasting impact.','Ethel Eyram Ahorlu','2025 She Leads Alumni · Ghana','/assets/img/testi/20.svg'],
['The programme is valuable for both climate beginners and experienced advocates, especially women learning to use their voices for action.','Mary Kimani','2025 She Leads Alumni · Kenya','/assets/img/testi/17.svg']
];
function Voices(){const cards=[...testimonials,...testimonials];return <section className="voices voicesLive"><div className="voicesHead"><div><span className="voicesKicker">WORDS OF TRANSFORMATION</span><h3>Leadership sounds different when women are given room to own it.</h3></div><div className="voicesMeta"><strong>06</strong><span>voices from the<br/>WOMATE network</span></div></div><div className="voiceViewport"><div className="voiceTrack">{cards.map(([q,n,r,img],i)=><article className="voiceCard" key={i}><div className="voiceCardTop"><img src={img} alt={n+' · WOMATE She Leads alumna'} loading="lazy"/><Quote size={24}/></div><p>{q}</p><div className="voicePerson"><strong>{n}</strong><span>{r}</span></div></article>)}</div></div><div className="voiceHint"><span/> Hover to pause · alumni voices across Africa</div></section>}

function ClimateActorsFilm(){
 const videoRef=useRef(null),userPaused=useRef(false),inView=useRef(false);
 const [playing,setPlaying]=useState(false);
 useEffect(()=>{
  const video=videoRef.current;
  if(!video)return;
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  const sync=()=>{
   if(inView.current&&!motion.matches&&!userPaused.current){
    video.muted=true;
    video.play().catch(()=>{});
   }else video.pause();
  };
  const motionChanged=()=>sync();
  motion.addEventListener?.('change',motionChanged);
  let observer;
  if(typeof IntersectionObserver!=='undefined'){
   observer=new IntersectionObserver(([entry])=>{inView.current=entry.isIntersecting;sync()},{threshold:0.15});
   observer.observe(video);
  }else{inView.current=true;sync()}
  return()=>{observer?.disconnect();motion.removeEventListener?.('change',motionChanged);video.pause()};
 },[]);
 const toggle=()=>{
  const video=videoRef.current;
  if(!video)return;
  if(video.paused){userPaused.current=false;video.muted=true;video.play().catch(()=>{})}
  else{userPaused.current=true;video.pause()}
 };
 return <section className="climateActorsSection" aria-labelledby="climate-actors-heading">
  <div className="climateActorsInner">
   <header className="climateActorsHead"><h2 id="climate-actors-heading">Not beneficiaries. <em>Climate actors.</em></h2></header>
   <figure className="climateActorsMedia">
    <video ref={videoRef} playsInline muted loop preload="none" width="1920" height="1080" poster="/assets/home/climate-actors.webp" aria-label="WOMATE Climate Actors campaign film" onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onEnded={()=>setPlaying(false)}><source src="/assets/home/climate-actors.mp4" type="video/mp4"/>Your browser does not support video playback.</video>
    <button type="button" className="climateActorsPlayback" onClick={toggle} aria-label={playing?'Pause Climate Actors film':'Play Climate Actors film'}>{playing?<span aria-hidden="true">Ⅱ</span>:<Play size={16} fill="currentColor" aria-hidden="true"/>}</button>
   </figure>
  </div>
 </section>;
}
function Home(){const[reportOpen,setReportOpen]=useState(false);return <><Hero p={pages['/']} onExplore={()=>setReportOpen(true)}/><main id="content">
<section className="manifesto"><div><h3>We don't believe in token inclusion. We believe in full leadership.</h3></div><div><p className="lead">Rooted in Africa and expanding across Asia, WOMATE equips women with technology, training and community support to move from climate participation to climate leadership.</p><div className="pulseLine"><span/>Community · Storytelling · Capacity building · Advocacy</div></div></section>
<section className="programGrid">{programs.map((p,i)=><Link to={p[2]} className={'program p'+i} key={p[0]}><img className="programArt" src={p[4]} alt="" aria-hidden="true" loading="lazy"/><div className="programShade"/><div className="programTop"><div className="ico">{p[3]}</div><span>0{i+1}</span></div><div className="programCopy"><h4>{p[0]}</h4><p>{p[1]}</p><ArrowUpRight className="go"/></div></Link>)}</section>
<section className="impactScene"><div className="impactPhoto"><img src="/assets/img/womate-fieldwork.webp" alt="Women participating in WOMATE climate field work" loading="lazy"/><div className="impactBadge"><Leaf/><span><b>WoK Action</b>Living climate knowledge</span></div></div><div className="impactCopy"><h3>What women know about land, water and survival should not disappear between generations.</h3><p>WoK Action creates a living archive of women’s climate knowledge while supporting communities to translate that intelligence into resilience, enterprise and local adaptation.</p><Link to="/wok-action" className="textlink">Enter WoK Action <MoveRight/></Link></div></section>
<ClimateActorsFilm/>
<LearnerTestimonials/>
<Honours/></main><ImpactReport open={reportOpen} onClose={()=>setReportOpen(false)}/></>}
function Honours(){return <section className="honours"><div className="honourCopy"><h3>Amplify the Untold.</h3><p>Nominate a woman whose climate leadership is changing a community, field or institution.</p><Link to="/honours" className="pill lime">Nominate a leader <ArrowUpRight/></Link><div className="honourCount">18+ <span>women already documented</span></div></div><div className="honourSymbol"><img src="/assets/hero/climate-honour-trophy.webp" alt="Handcrafted-style WOMATE Climate Honours trophy"/></div></section>}
const FORM_ENDPOINT='https://formspree.io/f/mykkzrdp';

async function submitWomateForm(event,source,setStatus){
event.preventDefault();
const form=event.currentTarget;
setStatus('sending');
const data=new FormData(form);
data.set('source',source);
try{
const response=await fetch(FORM_ENDPOINT,{method:'POST',body:data,headers:{Accept:'application/json'}});
if(!response.ok)throw new Error('Submission failed');
form.reset();
setStatus('success');
}catch(error){
setStatus('error');
}
}

const details={
she:{items:['Climate foundations','Gender and climate justice','Governance and policy','Advocacy and storytelling','Leadership and community engagement','Climate careers'],title:'Six pillars. One leadership trajectory.',aside:'2026 cohort registration'},
wok:{items:['Indigenous sovereignty','Impact visibility','Economic empowerment','Collective inquiry','Community wealth','Living archives'],title:'Community knowledge, protected and put to work.',aside:'Community-project funding'},
circle:{items:['Membership activation','Member pathways','Community access','Climate Honours access','Peer opportunities','Professional visibility'],title:'A network designed to compound women’s climate agency.',aside:'Registration & payment'},
research:{items:['Climate & gender intelligence','MEL and impact analysis','Evidence support','Community co-creation','Programme design','Knowledge management','Wellbeing & protection','Institutional capacity'],title:'Research made useful, legible and actionable.',aside:'Commission research'},
minds:{items:['Rescue','Restore','Resilience','Peer support pathways','Climate wellbeing research','Guardianship contribution'],title:'The human nervous system belongs in climate strategy.',aside:'Support the programme'},
honours:{items:['The Spotlight','The Circle','The Honour','2025 archive · 18 women','2026 nominations','Journey to October 2026'],title:'Recognition that creates memory, credibility and connection.',aside:'Submit a nomination'},
funding:{items:['Professional application review','Application streamlining','Grant-writing webinar','Technical capacity building','WOMATE community access','Competitive positioning'],title:'Chief Operating Officer (COO)',aside:'2027 interest register'},
volunteer:{items:['Visual Strategist','Digital Systems Lead','Impact Storyteller','Community Impact Lead','Research support','Programme operations'],title:'Bring your professional edge to climate work that matters.',aside:'Apply to volunteer'},
merch:{items:['Signature WOMATE T-shirt','Climate action edition','Circle member edition','Limited programme drops'],title:'The Vault',aside:'Shop WOMATE'},
leadership:{items:['Phillipa Aidoo','Asaa Gyebi-Adjei, PhD','Ruby Damenshie-Brown','Hamza Abubakar'],title:'Board Member',aside:'Partnership invitation'}};
const pageGallery={she:['/assets/img/she.png','/assets/img/cert.svg'],wok:['/assets/img/wok/17.svg','/assets/img/wok/20.svg'],circle:['/assets/img/testi/19.svg','/assets/img/testi/20.svg'],research:['/assets/img/oo.png','/assets/img/featured-img.svg'],minds:['/assets/img/team/asaa.jpeg','/assets/img/oo1.png'],honours:['/assets/img/CH/NEW.png','/assets/img/CH/c4444.png','/assets/img/CH/c1.png'],leadership:['/assets/img/team/asaa.jpeg','/assets/img/team/h.jpg'],funding:['/assets/img/cert.svg'],volunteer:['/assets/img/team/asaa.jpeg'],merch:['/assets/img/merch/13.png','/assets/img/merch/14.png','/assets/img/merch/12.png']};
const shePillars=[
['01','Climate Change Foundations','Understanding climate change science, causes, and impacts at local, regional, and global levels.'],
['02','Gender & Climate Justice','Examining how climate change affects women and marginalised communities and how equity-centred solutions drive impact.'],
['03','Climate Governance & Policy','Learning how climate institutions, policies, and decision-making spaces function—and how women can engage and lead.'],
['04','Advocacy, Storytelling & Comms','Building skills to communicate climate issues clearly, influence change, and mobilise communities.'],
['05','Leadership & Community Engagement','Strengthening leadership confidence, collaboration, and community-based climate action.'],
];
const shePillarIcons=[Globe2,ShieldCheck,BookOpen,Quote,Users];
const shePillarLabels=['Foundations','Justice','Policy','Advocacy','Leadership'];
const SHE_FORM = "https://forms.gle/bfvyE7TryQ76LsLEA";

const sheTestimonialSlides=["/assets/img/she.png","/assets/she-leads/testimonials/testimonial-3.png","/assets/she-leads/testimonials/testimonial-4.png","/assets/she-leads/testimonials/testimonial-5.png","/assets/she-leads/testimonials/testimonial-6.png","/assets/she-leads/testimonials/testimonial-7.png","/assets/she-leads/testimonials/testimonial-8.png","/assets/she-leads/testimonials/testimonial-9.png","/assets/she-leads/testimonials/testimonial-10.png","/assets/she-leads/testimonials/testimonial-11.png"];
function SheTestimonialSlider(){const[index,setIndex]=useState(0);useEffect(()=>{const id=setInterval(()=>setIndex(i=>(i+1)%sheTestimonialSlides.length),6500);return()=>clearInterval(id)},[]);return <div className="sheTestimonialSlider" aria-label="She Leads Africa Cohort 1 testimonials"><div className="sheTestimonialStage">{sheTestimonialSlides.map((src,i)=><img key={src} src={src} alt={i===0?'She Leads Climate outstanding fellows':`She Leads fellow testimonial ${i}`} className={i===index?'active':''} loading={i===0?'eager':'lazy'}/>)}</div><div className="sheTestimonialDots" aria-label="Choose testimonial">{sheTestimonialSlides.map((_,i)=><button type="button" key={i} className={i===index?'active':''} onClick={()=>setIndex(i)} aria-label={`Show testimonial ${i+1}`}/>)}</div></div>}
function SheLeads(){
const[formOpen,setFormOpen]=useState(false);
const[selectedPillar,setSelectedPillar]=useState(null);
const scrollPillars=()=>document.getElementById('she-pillars')?.scrollIntoView({behavior:'smooth',block:'start'});
useEffect(()=>{if(!formOpen&&!selectedPillar)return;const onKey=e=>{if(e.key==='Escape'){setFormOpen(false);setSelectedPillar(null)}};window.addEventListener('keydown',onKey);document.body.style.overflow='hidden';return()=>{window.removeEventListener('keydown',onKey);document.body.style.overflow=''}},[formOpen,selectedPillar]);
return <>
<section className="hero hero-she sheHero"><div className="heroTop"><div className="heroCopy"><p className="sheProgrammeEyebrow">Climate Mentorship Programme</p><h1>She Leads <em className="sheRegionAccent">Africa.</em></h1><div className="actions"><a className="pill lime" href="/she-leads/apply">Applications & status <ArrowUpRight size={16}/></a><button className="pill ghost" onClick={scrollPillars}>Explore <ChevronDown size={17}/></button></div></div><SheLeadsHeroMedia region="africa"/></div></section>
<main id="content" className="shePage">
<nav className="sia-tabs" aria-label="She Leads regional pathways"><a className="active" aria-current="page" href="/she-leads"><span className="sia-tabLabel">Africa · Cohort 3</span><span className="sia-tabMeta">Upcoming</span></a><a href="/she-leads/asia"><span className="sia-tabLabel">Asia · Cohort 1</span><span className="sia-tabMeta">2027</span></a></nav>
<section className="sheIntro"><div className="sheIntroMark">SHE<br/>LEADS</div><div><h2>Where young women gain the knowledge, skills and courage to lead climate action.</h2></div><p>She Leads Africa is the African edition of the She Leads Climate Mentorship Programme. Climate leadership is not a title. It is the ability to understand the system, find your voice, build with others and enter decision-making spaces prepared.</p></section>


<style>{`
.sheCohortClosed{margin:clamp(28px,4vw,48px) clamp(18px,5vw,72px) clamp(56px,7vw,92px);padding:clamp(28px,4vw,48px);border-radius:32px;background:#083f3e;color:#fff;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:28px;align-items:center;box-shadow:0 24px 70px rgba(6,58,55,.16);overflow:hidden;position:relative}.sheCohortClosed:before{content:'';position:absolute;left:0;top:0;bottom:0;width:6px;background:#c6ff52}.sheCohortClosedCopy{max-width:760px}.sheCohortClosedCopy>span{display:block;margin-bottom:12px;color:#c6ff52;font-size:10px;font-weight:850;letter-spacing:.18em}.sheCohortClosedCopy h2{margin:0;max-width:18ch;color:#fff;font-size:clamp(30px,4.2vw,58px);line-height:.98;letter-spacing:-.045em;text-wrap:balance}.sheCohortClosedCopy p{margin:18px 0 0;max-width:62ch;color:rgba(255,255,255,.78);font-size:clamp(15px,1.25vw,18px);line-height:1.65}.sheCohortClosed .pill{white-space:nowrap}@media(max-width:760px){.sheCohortClosed{grid-template-columns:1fr;align-items:start;border-radius:25px}.sheCohortClosed .pill{width:100%;justify-content:center}}


/* Compact icon navigation · WoK Action + Research */
.iconPillarSection{padding:clamp(54px,6vw,82px) clamp(18px,5vw,72px)!important}
.iconPillarHead{display:block!important;max-width:1100px!important;margin:0 auto clamp(28px,4vw,44px)!important;text-align:center!important}
.iconPillarHead>span{display:block!important;margin-bottom:10px!important;font-size:10px!important;font-weight:800!important;letter-spacing:.17em!important;color:#6c8b89!important}
.iconPillarHead h2{margin:0 auto!important;max-width:19ch!important;font-family:inherit!important;font-size:clamp(32px,4.2vw,58px)!important;line-height:1!important;letter-spacing:-.043em!important;font-weight:700!important;color:#0e4d4a!important;text-wrap:balance!important}
.iconPillarTray{max-width:1240px;margin:0 auto;padding:clamp(16px,2vw,24px);border:1px solid rgba(14,77,74,.08);border-radius:34px;background:rgba(255,255,255,.82);box-shadow:0 20px 60px rgba(6,58,55,.06)}
.iconPillarGrid{display:grid;gap:8px}.iconPillarGrid.six{grid-template-columns:repeat(6,minmax(0,1fr))}.iconPillarGrid.eight{grid-template-columns:repeat(8,minmax(0,1fr))}
.iconPillarCard{position:relative;min-width:0;min-height:142px;padding:18px 8px 15px;border:0;border-radius:22px;background:transparent;color:#0e4d4a;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;transition:transform .2s var(--ease-womate),background .2s var(--ease-womate)}
.iconPillarCard:hover,.iconPillarCard:focus-visible{transform:translateY(-2px);background:rgba(14,77,74,.035)}
.iconPillarNo{position:absolute;top:11px;left:12px;font-size:9px;font-weight:850;letter-spacing:.14em;color:#78918f}
.iconPillarGlyph{width:66px;height:66px;border-radius:21px;display:grid;place-items:center;background:#edf5f1;color:#0e4d4a;box-shadow:0 9px 25px rgba(6,58,55,.065);transition:transform .2s var(--ease-womate),background .2s var(--ease-womate)}
.iconPillarCard:nth-child(2n) .iconPillarGlyph{background:#f1edf8}.iconPillarCard:nth-child(3n) .iconPillarGlyph{background:#f7efe4}.iconPillarCard:nth-child(4n) .iconPillarGlyph{background:#e8f2f2}
.iconPillarCard:hover .iconPillarGlyph,.iconPillarCard:focus-visible .iconPillarGlyph{transform:scale(1.04);background:#c6ff52}
.iconPillarCard strong{font-size:13px;line-height:1.08;letter-spacing:-.015em;max-width:12ch}.iconPillarHint{display:block;margin:16px auto 0;text-align:center;font-size:9px;letter-spacing:.13em;text-transform:uppercase;color:#78918f}
.iconPillarModal{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:18px}.iconPillarBackdrop{position:absolute;inset:0;border:0;background:rgba(2,30,29,.78);backdrop-filter:blur(12px)}
.iconPillarDialog{position:relative;z-index:1;width:min(700px,94vw);padding:clamp(32px,5vw,58px);border-radius:32px;background:#083f3e;color:#fff;box-shadow:0 36px 100px rgba(0,0,0,.4);animation:shePop .22s cubic-bezier(.2,.75,.25,1);border:1px solid rgba(198,255,82,.18)}
.iconPillarDialog:before{content:'';position:absolute;left:0;top:36px;width:5px;height:68px;border-radius:0 5px 5px 0;background:#c6ff52}.iconPillarDialog>button{position:absolute;top:16px;right:16px;width:42px;height:42px;border-radius:50%;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.07);color:#fff;display:grid;place-items:center;cursor:pointer}
.iconPillarDialogIcon{width:58px;height:58px;border-radius:18px;display:grid;place-items:center;background:#c6ff52;color:#083f3e;margin-bottom:22px}.iconPillarDialog>span{font-size:11px;font-weight:850;letter-spacing:.16em;color:#c6ff52}.iconPillarDialog h3{margin:14px 46px 18px 0;font-size:clamp(34px,6vw,58px);line-height:.96;letter-spacing:-.045em;max-width:14ch}.iconPillarDialog p{margin:0;max-width:54ch;font-size:clamp(15px,1.6vw,18px);line-height:1.7;color:rgba(255,255,255,.82)}
.iconPillarDialogTags{display:flex;flex-wrap:wrap;gap:8px;margin-top:24px}.iconPillarDialogTags em{font-style:normal;font-size:10px;font-weight:750;letter-spacing:.06em;padding:8px 11px;border:1px solid rgba(198,255,82,.25);border-radius:999px;color:#dfffa0}
@media(max-width:1100px){.iconPillarGrid.six,.iconPillarGrid.eight{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media(max-width:760px){.iconPillarHead{text-align:left!important;margin-bottom:24px!important}.iconPillarHead h2{margin-left:0!important;font-size:clamp(30px,8vw,42px)!important}.iconPillarTray{padding:11px;border-radius:25px}.iconPillarGrid.six,.iconPillarGrid.eight{grid-template-columns:repeat(2,minmax(0,1fr));gap:5px}.iconPillarCard{min-height:116px;border-radius:18px}.iconPillarGlyph{width:56px;height:56px;border-radius:17px}.iconPillarDialog{padding:30px 23px 28px;border-radius:25px}}

/* WoK + Research icon sections · lock to the proven She Leads visual system */
.wokPillars.iconPillarSection,
.researchServices.iconPillarSection{
  display:block!important;
  padding:clamp(54px,6vw,82px) clamp(18px,5vw,72px) clamp(60px,7vw,92px)!important;
  background:linear-gradient(180deg,#f5f8f6 0%,#fff 100%)!important;
}
.wokPillars.iconPillarSection .iconPillarHead,
.researchServices.iconPillarSection .iconPillarHead{
  display:block!important;
  width:100%!important;
  max-width:1100px!important;
  margin:0 auto clamp(28px,4vw,44px)!important;
  padding:0!important;
  text-align:center!important;
  grid-template-columns:none!important;
  grid-template-rows:none!important;
}
.wokPillars.iconPillarSection .iconPillarHead>span,
.researchServices.iconPillarSection .iconPillarHead>span{
  display:block!important;
  margin:0 0 10px!important;
  padding:0!important;
  font-family:inherit!important;
  font-size:10px!important;
  line-height:1.2!important;
  font-weight:800!important;
  letter-spacing:.17em!important;
  text-transform:uppercase!important;
  color:#6c8b89!important;
}
.wokPillars.iconPillarSection .iconPillarHead h2,
.researchServices.iconPillarSection .iconPillarHead h2{
  display:block!important;
  margin:0 auto!important;
  padding:0!important;
  max-width:15ch!important;
  font-family:inherit!important;
  font-size:clamp(40px,5.1vw,70px)!important;
  line-height:.98!important;
  letter-spacing:-.048em!important;
  font-weight:700!important;
  color:#0e4d4a!important;
  text-wrap:balance!important;
}
.wokPillars.iconPillarSection .iconPillarTray,
.researchServices.iconPillarSection .iconPillarTray{
  display:block!important;
  width:100%!important;
  max-width:1240px!important;
  margin:0 auto!important;
  padding:clamp(18px,2vw,26px)!important;
  border:1px solid rgba(14,77,74,.08)!important;
  border-radius:34px!important;
  background:rgba(255,255,255,.78)!important;
  box-shadow:0 20px 60px rgba(6,58,55,.065)!important;
  backdrop-filter:blur(12px);
}
.wokPillars.iconPillarSection .iconPillarGrid,
.researchServices.iconPillarSection .iconPillarGrid{
  display:grid!important;
  width:100%!important;
  gap:10px!important;
}
.wokPillars.iconPillarSection .iconPillarGrid.six{grid-template-columns:repeat(6,minmax(0,1fr))!important}
.researchServices.iconPillarSection .iconPillarGrid.eight{grid-template-columns:repeat(8,minmax(0,1fr))!important}
.wokPillars.iconPillarSection .iconPillarCard,
.researchServices.iconPillarSection .iconPillarCard{
  appearance:none!important;
  -webkit-appearance:none!important;
  position:relative!important;
  min-width:0!important;
  width:auto!important;
  min-height:150px!important;
  margin:0!important;
  padding:18px 10px 16px!important;
  border:0!important;
  outline:0;
  border-radius:24px!important;
  background:transparent!important;
  color:#0e4d4a!important;
  box-shadow:none!important;
  cursor:pointer!important;
  display:flex!important;
  flex-direction:column!important;
  align-items:center!important;
  justify-content:center!important;
  gap:13px!important;
  text-align:center!important;
  font:inherit!important;
  line-height:1!important;
  overflow:visible!important;
}
.wokPillars.iconPillarSection .iconPillarCard:hover,
.wokPillars.iconPillarSection .iconPillarCard:focus-visible,
.researchServices.iconPillarSection .iconPillarCard:hover,
.researchServices.iconPillarSection .iconPillarCard:focus-visible{
  transform:translateY(-3px)!important;
  background:rgba(14,77,74,.035)!important;
  box-shadow:none!important;
}
.wokPillars.iconPillarSection .iconPillarNo,
.researchServices.iconPillarSection .iconPillarNo{
  position:absolute!important;
  top:11px!important;
  left:12px!important;
  display:block!important;
  font-size:9px!important;
  line-height:1!important;
  font-weight:850!important;
  letter-spacing:.14em!important;
  color:#78918f!important;
}
.wokPillars.iconPillarSection .iconPillarGlyph,
.researchServices.iconPillarSection .iconPillarGlyph{
  width:66px!important;
  height:66px!important;
  flex:0 0 66px!important;
  border-radius:21px!important;
  display:grid!important;
  place-items:center!important;
  background:#edf5f1!important;
  color:#0e4d4a!important;
  box-shadow:0 9px 25px rgba(6,58,55,.065)!important;
}
.wokPillars.iconPillarSection .iconPillarCard:nth-child(2n) .iconPillarGlyph,
.researchServices.iconPillarSection .iconPillarCard:nth-child(2n) .iconPillarGlyph{background:#f1edf8!important}
.wokPillars.iconPillarSection .iconPillarCard:nth-child(3n) .iconPillarGlyph,
.researchServices.iconPillarSection .iconPillarCard:nth-child(3n) .iconPillarGlyph{background:#edf5f1!important}
.wokPillars.iconPillarSection .iconPillarCard:nth-child(4n) .iconPillarGlyph,
.researchServices.iconPillarSection .iconPillarCard:nth-child(4n) .iconPillarGlyph{background:#f7efe4!important}
.wokPillars.iconPillarSection .iconPillarCard:hover .iconPillarGlyph,
.wokPillars.iconPillarSection .iconPillarCard:focus-visible .iconPillarGlyph,
.researchServices.iconPillarSection .iconPillarCard:hover .iconPillarGlyph,
.researchServices.iconPillarSection .iconPillarCard:focus-visible .iconPillarGlyph{
  transform:scale(1.04)!important;
  background:#c6ff52!important;
}
.wokPillars.iconPillarSection .iconPillarCard strong,
.researchServices.iconPillarSection .iconPillarCard strong{
  display:block!important;
  margin:0!important;
  padding:0!important;
  max-width:12ch!important;
  font-family:inherit!important;
  font-size:13px!important;
  line-height:1.08!important;
  font-weight:700!important;
  letter-spacing:-.015em!important;
  color:#0e4d4a!important;
}
.wokPillars.iconPillarSection .iconPillarHint,
.researchServices.iconPillarSection .iconPillarHint{
  display:block!important;
  margin:16px auto 0!important;
  padding:0!important;
  text-align:center!important;
  font-size:9px!important;
  line-height:1.2!important;
  font-weight:600!important;
  letter-spacing:.13em!important;
  text-transform:uppercase!important;
  color:#78918f!important;
}
@media(max-width:1100px){
 .wokPillars.iconPillarSection .iconPillarGrid.six,
 .researchServices.iconPillarSection .iconPillarGrid.eight{grid-template-columns:repeat(4,minmax(0,1fr))!important}
}
@media(max-width:760px){
 .wokPillars.iconPillarSection .iconPillarHead,
 .researchServices.iconPillarSection .iconPillarHead{text-align:left!important;margin-bottom:24px!important}
 .wokPillars.iconPillarSection .iconPillarHead h2,
 .researchServices.iconPillarSection .iconPillarHead h2{margin-left:0!important;font-size:clamp(30px,8vw,42px)!important;max-width:18ch!important}
 .wokPillars.iconPillarSection .iconPillarTray,
 .researchServices.iconPillarSection .iconPillarTray{padding:11px!important;border-radius:25px!important}
 .wokPillars.iconPillarSection .iconPillarGrid.six,
 .researchServices.iconPillarSection .iconPillarGrid.eight{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:5px!important}
 .wokPillars.iconPillarSection .iconPillarCard,
 .researchServices.iconPillarSection .iconPillarCard{min-height:116px!important;border-radius:18px!important;padding:15px 8px 12px!important}
 .wokPillars.iconPillarSection .iconPillarGlyph,
 .researchServices.iconPillarSection .iconPillarGlyph{width:56px!important;height:56px!important;flex-basis:56px!important;border-radius:17px!important}
}



/* WOMATEER open pathways · lock to the same proven icon UI as She Leads / WoK / Research */
.womateerRoles.iconPillarSection{
  display:block!important;
  padding:clamp(54px,6vw,82px) clamp(18px,5vw,72px) clamp(60px,7vw,92px)!important;
  background:linear-gradient(180deg,#f5f8f6 0%,#fff 100%)!important;
}
.womateerRoles.iconPillarSection .iconPillarHead{
  display:block!important;
  width:100%!important;
  max-width:1100px!important;
  margin:0 auto clamp(28px,4vw,44px)!important;
  padding:0!important;
  text-align:center!important;
  grid-template-columns:none!important;
  grid-template-rows:none!important;
}
.womateerRoles.iconPillarSection .iconPillarHead>span{
  display:block!important;
  margin:0 0 10px!important;
  padding:0!important;
  font-family:inherit!important;
  font-size:10px!important;
  line-height:1.2!important;
  font-weight:800!important;
  letter-spacing:.17em!important;
  text-transform:uppercase!important;
  color:#6c8b89!important;
}
.womateerRoles.iconPillarSection .iconPillarHead h2{
  display:block!important;
  margin:0 auto!important;
  padding:0!important;
  max-width:15ch!important;
  font-family:inherit!important;
  font-size:clamp(40px,5.1vw,70px)!important;
  line-height:.98!important;
  letter-spacing:-.048em!important;
  font-weight:700!important;
  color:#0e4d4a!important;
  text-wrap:balance!important;
}
.womateerRoles.iconPillarSection .iconPillarTray{
  display:block!important;
  width:100%!important;
  max-width:920px!important;
  margin:0 auto!important;
  padding:clamp(18px,2vw,26px)!important;
  border:1px solid rgba(14,77,74,.08)!important;
  border-radius:34px!important;
  background:rgba(255,255,255,.78)!important;
  box-shadow:0 20px 60px rgba(6,58,55,.065)!important;
  backdrop-filter:blur(12px);
}
.womateerRoles.iconPillarSection .iconPillarGrid{
  display:grid!important;
  width:100%!important;
  grid-template-columns:repeat(4,minmax(0,1fr))!important;
  gap:10px!important;
}
.womateerRoles.iconPillarSection .iconPillarCard{
  appearance:none!important;
  -webkit-appearance:none!important;
  position:relative!important;
  min-width:0!important;
  width:auto!important;
  min-height:150px!important;
  margin:0!important;
  padding:18px 10px 16px!important;
  border:0!important;
  outline:0;
  border-radius:24px!important;
  background:transparent!important;
  color:#0e4d4a!important;
  box-shadow:none!important;
  cursor:pointer!important;
  display:flex!important;
  flex-direction:column!important;
  align-items:center!important;
  justify-content:center!important;
  gap:13px!important;
  text-align:center!important;
  font:inherit!important;
  line-height:1!important;
  overflow:visible!important;
}
.womateerRoles.iconPillarSection .iconPillarCard:hover,
.womateerRoles.iconPillarSection .iconPillarCard:focus-visible{
  transform:translateY(-3px)!important;
  background:rgba(14,77,74,.035)!important;
  box-shadow:none!important;
}
.womateerRoles.iconPillarSection .iconPillarNo{
  position:absolute!important;
  top:11px!important;
  left:12px!important;
  display:block!important;
  font-size:9px!important;
  line-height:1!important;
  font-weight:850!important;
  letter-spacing:.14em!important;
  color:#78918f!important;
}
.womateerRoles.iconPillarSection .iconPillarGlyph{
  width:66px!important;
  height:66px!important;
  flex:0 0 66px!important;
  border-radius:21px!important;
  display:grid!important;
  place-items:center!important;
  background:#edf5f1!important;
  color:#0e4d4a!important;
  box-shadow:0 9px 25px rgba(6,58,55,.065)!important;
}
.womateerRoles.iconPillarSection .iconPillarCard:nth-child(2n) .iconPillarGlyph{background:#f1edf8!important}
.womateerRoles.iconPillarSection .iconPillarCard:nth-child(3n) .iconPillarGlyph{background:#edf5f1!important}
.womateerRoles.iconPillarSection .iconPillarCard:nth-child(4n) .iconPillarGlyph{background:#f7efe4!important}
.womateerRoles.iconPillarSection .iconPillarCard:hover .iconPillarGlyph,
.womateerRoles.iconPillarSection .iconPillarCard:focus-visible .iconPillarGlyph{
  transform:scale(1.04)!important;
  background:#c6ff52!important;
}
.womateerRoles.iconPillarSection .iconPillarCard strong{
  display:block!important;
  margin:0!important;
  padding:0!important;
  max-width:12ch!important;
  font-family:inherit!important;
  font-size:13px!important;
  line-height:1.08!important;
  font-weight:700!important;
  letter-spacing:-.015em!important;
  color:#0e4d4a!important;
}
.womateerRoles.iconPillarSection .iconPillarHint{
  display:block!important;
  margin:16px auto 0!important;
  padding:0!important;
  text-align:center!important;
  font-size:9px!important;
  line-height:1.2!important;
  font-weight:600!important;
  letter-spacing:.13em!important;
  text-transform:uppercase!important;
  color:#78918f!important;
}
@media(max-width:760px){
 .womateerRoles.iconPillarSection .iconPillarHead{text-align:left!important;margin-bottom:24px!important}
 .womateerRoles.iconPillarSection .iconPillarHead h2{margin-left:0!important;font-size:clamp(30px,8vw,42px)!important;max-width:18ch!important}
 .womateerRoles.iconPillarSection .iconPillarTray{padding:11px!important;border-radius:25px!important}
 .womateerRoles.iconPillarSection .iconPillarGrid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:5px!important}
 .womateerRoles.iconPillarSection .iconPillarCard{min-height:116px!important;border-radius:18px!important;padding:15px 8px 12px!important}
 .womateerRoles.iconPillarSection .iconPillarGlyph{width:56px!important;height:56px!important;flex-basis:56px!important;border-radius:17px!important}
}

/* WOMATEER open pathways · icon-first, detail on intent */
.womateerPathwayTray{max-width:920px}
.womateerPathwayGrid{grid-template-columns:repeat(4,minmax(0,1fr))}
.womateerPathwayCard{min-height:150px}
.womateerPathwayDialog .womateerPathwayApply{position:static;width:auto;height:auto;margin-top:28px;padding:12px 18px;border-radius:999px;border:0;background:#c6ff52;color:#083f3e;display:inline-flex;font-weight:800}
@media(max-width:760px){.womateerPathwayGrid{grid-template-columns:repeat(2,minmax(0,1fr))}.womateerPathwayCard{min-height:116px}}

.shePillars{padding:clamp(54px,6vw,82px) clamp(18px,5vw,72px) clamp(60px,7vw,92px);background:linear-gradient(180deg,#f5f8f6 0%,#fff 100%)}
.shePillars header{display:block!important;width:100%!important;max-width:1100px!important;margin:0 auto clamp(28px,4vw,44px)!important;padding:0!important;text-align:center!important;grid-template-columns:none!important;grid-template-rows:none!important}
.shePillars header>span{display:block!important;margin:0 0 10px!important;padding:0!important;font-family:inherit!important;font-size:10px!important;line-height:1.2!important;font-weight:800!important;letter-spacing:.17em!important;text-transform:uppercase!important;color:#6c8b89!important}
.shePillars header h2{display:block!important;margin:0 auto!important;padding:0!important;font-family:inherit!important;font-size:clamp(40px,5.1vw,70px)!important;line-height:.98!important;letter-spacing:-.048em!important;font-weight:700!important;color:#0e4d4a!important;text-wrap:balance!important;max-width:15ch!important}
.shePillarTray{max-width:1240px;margin:0 auto;padding:clamp(18px,2vw,26px);border:1px solid rgba(14,77,74,.08);border-radius:34px;background:rgba(255,255,255,.78);box-shadow:0 20px 60px rgba(6,58,55,.065);backdrop-filter:blur(12px)}
.shePillarGrid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px}
.shePillarCard{position:relative;min-width:0;min-height:150px;padding:18px 10px 16px;border:0;border-radius:24px;background:transparent;color:#0e4d4a;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:13px;text-align:center;box-shadow:none;overflow:visible}
.shePillarCard:hover,.shePillarCard:focus-visible{transform:translateY(-3px);background:rgba(14,77,74,.035);box-shadow:none}
.shePillarNo{position:absolute;top:12px;left:14px;font-size:9px;font-weight:850;letter-spacing:.15em;color:#77918f}
.shePillarIcon{width:70px;height:70px;border-radius:22px;display:grid;place-items:center;background:#edf5f1;color:#0e4d4a;box-shadow:0 10px 28px rgba(6,58,55,.07);transition:transform .22s var(--ease-womate),background .22s var(--ease-womate),box-shadow .22s var(--ease-womate)}
.shePillarCard:nth-child(2) .shePillarIcon{background:#f1edf8}.shePillarCard:nth-child(3) .shePillarIcon{background:#eaf4ec}.shePillarCard:nth-child(4) .shePillarIcon{background:#f7efe4}.shePillarCard:nth-child(5) .shePillarIcon{background:#e8f2f2}.shePillarCard:nth-child(6) .shePillarIcon{background:#eff6df}
.shePillarCard:hover .shePillarIcon,.shePillarCard:focus-visible .shePillarIcon{transform:scale(1.06);background:#c6ff52;box-shadow:0 14px 32px rgba(6,58,55,.12)}
.shePillarCard h3{margin:0;font-size:14px;line-height:1.08;letter-spacing:-.02em;font-weight:700;max-width:13ch}
.shePillarHint{display:block;margin:18px auto 0;text-align:center;font-size:10px;letter-spacing:.13em;text-transform:uppercase;color:#78918f}
.shePillarModal{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:18px}
.shePillarBackdrop{position:absolute;inset:0;border:0;background:rgba(2,30,29,.78);backdrop-filter:blur(12px)}
.shePillarDialog{position:relative;z-index:1;width:min(680px,94vw);padding:clamp(32px,5vw,58px);border-radius:32px;background:#083f3e;color:#fff;box-shadow:0 36px 100px rgba(0,0,0,.4);animation:shePop .22s cubic-bezier(.2,.75,.25,1);border:1px solid rgba(198,255,82,.18)}
.shePillarDialog:before{content:'';position:absolute;left:0;top:36px;width:5px;height:68px;border-radius:0 5px 5px 0;background:#c6ff52}
.shePillarDialog>button{position:absolute;top:16px;right:16px;width:42px;height:42px;border-radius:50%;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.07);color:#fff;display:grid;place-items:center;cursor:pointer}
.shePillarDialogIcon{width:58px;height:58px;border-radius:18px;display:grid;place-items:center;background:#c6ff52;color:#083f3e;margin-bottom:22px}
.shePillarDialog span{font-size:11px;font-weight:850;letter-spacing:.16em;color:#c6ff52}
.shePillarDialog h3{margin:14px 46px 18px 0;font-size:clamp(34px,6vw,58px);line-height:.96;letter-spacing:-.045em;max-width:13ch}
.shePillarDialog p{margin:0;max-width:50ch;font-size:clamp(15px,1.6vw,18px);line-height:1.7;color:rgba(255,255,255,.82)}
@media(max-width:1050px){.shePillarGrid{grid-template-columns:repeat(6,minmax(0,1fr))}.shePillarCard{grid-column:span 2;min-height:140px}.shePillarCard:nth-child(4){grid-column:2 / span 2}.shePillarCard:nth-child(5){grid-column:4 / span 2}}
@media(max-width:680px){.shePillars{padding:46px 15px 56px}.shePillars header{margin-bottom:24px!important;text-align:left!important}.shePillars header h2{font-size:clamp(36px,10.5vw,52px)!important;max-width:12ch!important;margin-left:0!important}.shePillarTray{padding:12px;border-radius:26px}.shePillarGrid{grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.shePillarCard{min-height:126px;border-radius:20px;padding:17px 8px 13px}.shePillarIcon{width:58px;height:58px;border-radius:18px}.shePillarCard h3{font-size:13px}.shePillarHint{font-size:9px;margin-top:13px}.shePillarDialog{padding:30px 23px 28px;border-radius:25px}.shePillarDialog h3{font-size:clamp(32px,10vw,46px)}}
@keyframes shePop{from{opacity:0;transform:scale(.94) translateY(8px)}to{opacity:1;transform:scale(1) translateY(0)}}
@media(max-width:900px){.shePillars header h2{font-size:clamp(30px,5vw,42px)!important}.shePillarGrid{grid-template-columns:repeat(2,minmax(0,1fr))}.shePillarGrid .shePillarCard{grid-column:auto;min-height:112px}.shePillarGrid .shePillarCard:last-child{grid-column:1 / -1}}
@media(max-width:580px){.shePillars{padding:38px 15px 48px}.shePillars header{margin-bottom:18px!important}.shePillars header>span{font-size:9px!important;margin-bottom:7px!important}.shePillars header h2{font-size:clamp(28px,8.5vw,36px)!important;line-height:1.04!important;letter-spacing:-.03em!important}.shePillarGrid{grid-template-columns:1fr;gap:9px}.shePillarCard{min-height:92px;padding:14px 15px 13px;border-radius:16px;grid-template-columns:auto 1fr auto;column-gap:12px;row-gap:7px}.shePillarCard h3{font-size:18px;line-height:1.05;max-width:none}.shePillarOpen{width:30px;height:30px}.shePillarDialog{padding:32px 24px 30px;border-radius:24px}.shePillarDialog h3{font-size:clamp(32px,10vw,46px)}}
`}</style>
<section id="she-pillars" className="shePillars"><header><h2>Five Core Learning Pillars</h2></header><div className="shePillarTray"><div className="shePillarGrid">{shePillars.map(([n,t,d],i)=>{const Icon=shePillarIcons[i];return <button type="button" className="shePillarCard" key={n} onClick={()=>setSelectedPillar({n,t,d,i})} aria-label={`${t}. Open full description`}><span className="shePillarNo">{n}</span><span className="shePillarIcon" aria-hidden="true"><Icon size={27} strokeWidth={1.8}/></span><h3>{shePillarLabels[i]}</h3></button>})}</div><span className="shePillarHint">Select a pillar to explore</span></div></section>
<section className="shePrestige"><div className="prestigeCopy"><h2>The Prestige Awaits You.</h2><div className="prestigeProof"><ShieldCheck size={18}/> Credential · leadership evidence · professional signal</div></div><div className="prestigeCert"><img loading="lazy" decoding="async" src="/assets/img/she-leads-certificate-reveal.png" alt="WOMATE She Leads certificate in an emerald and gold presentation envelope"/></div></section>
<VoicesShowcase/>
<section className="sheFellows"><div><span>SHE LEADS AFRICA · COHORT 1</span><h2>The cohort becomes a network.</h2><p>Women leave with climate knowledge, a shared language for leadership, peers across African countries and a community that continues beyond the programme.</p><p>Hear from the pioneering women of our first cohort, whose experiences reflect the lasting connections built through She Leads.</p></div><figure><SheTestimonialSlider/></figure></section>
</main>
{selectedPillar&&(()=>{const PillarIcon=shePillarIcons[selectedPillar.i];return <div className="shePillarModal" role="dialog" aria-modal="true" aria-labelledby="she-pillar-title"><button className="shePillarBackdrop" aria-label="Close pillar description" onClick={()=>setSelectedPillar(null)}/><article className="shePillarDialog"><button type="button" aria-label="Close" onClick={()=>setSelectedPillar(null)}><X size={20}/></button><div className="shePillarDialogIcon" aria-hidden="true"><PillarIcon size={28} strokeWidth={1.8}/></div><span>{selectedPillar.n} · SHE LEADS LEARNING PILLAR</span><h3 id="she-pillar-title">{selectedPillar.t}</h3><p>{selectedPillar.d}</p></article></div>})()}
{formOpen&&<div className="formModal" role="dialog" aria-modal="true" aria-label="Join the next She Leads cohort"><button className="formBackdrop" aria-label="Close form" onClick={()=>setFormOpen(false)}/><div className="formPanel"><div className="formPanelHead"><div><span>SHE LEADS · 2027</span><strong>Expression of interest</strong></div><button onClick={()=>setFormOpen(false)} aria-label="Close"><X size={22}/></button></div><iframe src={SHE_FORM} title="She Leads cohort interest form" loading="lazy">Loading</iframe></div></div>}
</>}


const wokPillars=[
['01','DOCUMENTATION','Indigenous Sovereignty','Preserving women’s local and indigenous knowledge systems, traditions, and climate adaptation practices before they are lost.'],
['02','ANALYSIS','Impact Visibility','Examining how climate change reshapes women’s livelihoods, health, and everyday wellbeing across communities.'],
['03','RESILIENCE','Economic Alchemy','Identifying practical skills, trades, and income pathways that strengthen women’s economic and climate resilience.'],
['04','PARTICIPATION','Collective Inquiry','Using participatory research, focus groups, and interviews so women co-lead knowledge creation and decision-making.'],
['05','MOBILIZATION','Community Wealth','Mobilising resources collaboratively to support women-led solutions, skills training, and local adaptation initiatives.'],
['06','STORYTELLING','Living Archives','Documenting insights through storytelling, reports, and shared learning to elevate women’s voices in climate discourse.']
];
const wokPillarIcons=[BookOpen,Microscope,ShieldCheck,Users,Sparkles,Quote];
const wokPillarLabels=['Sovereignty','Visibility','Resilience','Inquiry','Community','Archives'];
function WokAction(){const[selectedWokPillar,setSelectedWokPillar]=useState(null);const goPillars=()=>document.getElementById('wok-pillars')?.scrollIntoView({behavior:'smooth',block:'start'});return <>
<section className="hero hero-wok wokHeroClassic"><div className="heroTop"><div className="heroCopy"><h1>WoK Action</h1><div className="actions"><Link className="pill lime" to="/donate">Support WOMATE <ArrowUpRight size={16}/></Link><button className="pill ghost" onClick={goPillars}>Explore Research</button></div></div><HeroVisual type="wok"/></div></section>
<main className="wokPage">
<section className="wokTheme"><div className="wokThemeMeta"><span>2025 ACTIVE THEME</span><strong>WOMATE · COMMUNITY RESEARCH</strong></div><div><h2>“Rising Together: How Women’s Local Wisdom and Everyday Leadership Shape Adaptation.”</h2><p>Bridging the gap between lived experience and practical solutions through a documented storytelling approach.</p></div></section>
<section id="wok-pillars" className="wokPillars iconPillarSection"><div className="wokSectionHead iconPillarHead"><span>THE ACTION PILLARS</span><h2>Knowledge becomes infrastructure when communities can use it.</h2></div><div className="iconPillarTray"><div className="iconPillarGrid six">{wokPillars.map(([n,k,t,d],i)=>{const Icon=wokPillarIcons[i];return <button type="button" className="iconPillarCard" key={n} onClick={()=>setSelectedWokPillar({n,k,t,d,i})} aria-label={`${t}. Open full description`}><span className="iconPillarNo">{n}</span><span className="iconPillarGlyph"><Icon size={27} strokeWidth={1.8}/></span><strong>{wokPillarLabels[i]}</strong></button>})}</div><span className="iconPillarHint">Select a pillar to explore</span></div></section>
<section className="wokEvidence"><div className="wokEvidenceLead"><span>FIELD DOCUMENTATION</span><h2>Research with women. Not research about women.</h2><p>WoK Action treats communities as knowledge holders and co-creators. Interviews, focus groups, observation and storytelling are used to document adaptation practices while keeping women visible in the evidence.</p></div><figure className="wokCollage"><img loading="lazy" decoding="async" src="/assets/img/wok/19.svg" alt="WoK Action community field documentation"/><figcaption>Community documentation · Okere District</figcaption></figure><div className="wokEvidenceTiles"><figure><img loading="lazy" decoding="async" src="/assets/img/wok/17.svg"/><span>LOCAL KNOWLEDGE</span></figure><figure><img loading="lazy" decoding="async" src="/assets/img/wok/20.svg"/><span>PARTICIPATORY RESEARCH</span></figure></div></section>
<section className="wokProof"><div><b>2025</b><span>Launch year</span></div><div><b>Okere</b><span>Active district</span></div><div><b>100%</b><span>Community led</span></div><blockquote>“To care about climate change, you only need to be one thing · a person living on planet Earth who wants a better future.<cite>Katharine Hayhoe · Climate scientist & author</cite></blockquote></section>

{selectedWokPillar&&(()=>{const Icon=wokPillarIcons[selectedWokPillar.i];return <div className="iconPillarModal" role="dialog" aria-modal="true" aria-labelledby="wok-pillar-title"><button className="iconPillarBackdrop" aria-label="Close" onClick={()=>setSelectedWokPillar(null)}/><article className="iconPillarDialog"><button type="button" aria-label="Close" onClick={()=>setSelectedWokPillar(null)}><X size={20}/></button><div className="iconPillarDialogIcon"><Icon size={28} strokeWidth={1.8}/></div><span>{selectedWokPillar.n} · {selectedWokPillar.k}</span><h3 id="wok-pillar-title">{selectedWokPillar.t}</h3><p>{selectedWokPillar.d}</p></article></div>})()}
</main></>}



const CIRCLE_WHATSAPP=import.meta.env.VITE_CIRCLE_WHATSAPP_URL||'';
function CirclePage(){
 const openWhatsApp=()=>{if(CIRCLE_WHATSAPP)window.open(CIRCLE_WHATSAPP,'_blank','noopener,noreferrer');else alert('The WOMATE Circle WhatsApp link is temporarily unavailable. Please try again later.');};
 return <>
<section className="hero hero-circle"><div className="heroTop"><div className="heroCopy"><h1>A climate community for women.</h1><div className="actions"><button className="pill lime" onClick={openWhatsApp}>Join the Circle <ArrowUpRight size={16}/></button></div></div><HeroVisual type="circle"/></div></section>
<main className="circlePage">
<section className="circleIntro circleIntroWithWhatsApp"><span>THE INNER RING OF CLIMATE LEADERSHIP</span><div className="circleIntroCopy"><h2>Influence grows faster when women do not have to build alone.</h2><p>The WOMATE Circle is a specialised ecosystem for women architects of sustainability: a place to exchange intelligence, access opportunity, build professional visibility and turn peer connection into collective power.</p></div><CircleWhatsAppWidget/></section>
<section className="circlePromise"><div className="circleSectionHead"><span>FOSTERING VISIBILITY</span><h2>More than a network. A growth accelerator.</h2></div><div className="circlePromiseGrid"><article><b>01 · SHARED LEARNING</b><h3>Stay current together.</h3><p>Capacity-building exchanges, resource sharing and peer intelligence for women navigating climate and sustainability work.</p></article><article><b>02 · DIRECT ACCESS</b><h3>See opportunity sooner.</h3><p>Curated fellowships, grants, projects and speaking opportunities selected for women building credible climate careers.</p></article><article><b>03 · COMMUNITY</b><h3>Build with others.</h3><p>Connect with women working across climate, research, technology, advocacy, health and community leadership.</p></article></div></section>
<section className="circlePath"><div className="circlePathCopy"><h2>The WOMATE Circle is free to join.</h2><p>Enter the community, introduce yourself and connect to learning, opportunities and peers.</p></div><div className="circleSteps"><div><b>01</b><strong>Join the community</strong><p>Use the direct WhatsApp route to enter the WOMATE Circle.</p></div><div><b>02</b><strong>Introduce yourself</strong><p>Share who you are, where you are based and the climate space you are building in.</p></div><div><b>03</b><strong>Participate</strong><p>Access learning, resources, opportunities and peer exchange.</p></div></div></section>

</main>
</>}

const researchServices=[
['01','RESEARCH & POLICY','Climate & Gender Intel','Gender-responsive research informing policy and community action. Vulnerability assessments, resilience studies, and indigenous knowledge documentation.',['Vulnerability Mapping','Policy Briefs','Stakeholder Consultation']],
['02','MEASUREMENT','MEL & Impact Analysis','Measuring results and strengthening accountability through comprehensive Monitoring, Evaluation, and Learning frameworks.',['Impact Frameworks','SDG Integration','Adaptive Management']],
['03','DATA SCIENCE','Evidence Support','Translating complex quantitative and qualitative data into actionable dashboards and visualizations for strategic planning.',['Data Dashboards','Economic Analysis','Synthesis Reports']],
['04','PARTICIPATORY','Community Co-Creation','Participatory approaches that centre women and youth as co-creators of climate solutions and ownership.',['Needs Assessment','Youth Mapping','Participatory Action']],
['05','OPERATIONS','Programme Design','Support across the full project cycle: Theory of Change, implementation, grant management, donor reporting, and risk management.',['Theory of Change','Implementation','Grant Management']],
['06','ADVOCACY','Knowledge Management','Amplifying women’s voices through strategic communications and digital platforms that strengthen visibility and influence.',['Advocacy Campaigns','Learning Products','Multimedia Content']],
['07','SPECIALIZED','Wellbeing & Protection','Research at the intersection of climate impacts, psychosocial mental health, and gender-based social protection.',['Psychosocial Design','Outreach Support','Stigma Reduction']],
['08','TRAINING','Institutional Capacity','Bespoke workshops and mentorship design for organisations strengthening climate and gender leadership.',['Curriculum Design','Leadership Mentorship','Digital Literacy']]
];

const researchServiceIcons=[Microscope,Award,Globe2,Users,BookOpen,Quote,Heart,Sparkles];
const researchServiceLabels=['Research','Measurement','Evidence','Co-Creation','Design','Knowledge','Wellbeing','Capacity'];function ResearchPage(){const[status,setStatus]=useState(()=>getIntakeReceipt('research')?'success':'idle');const[selectedResearchService,setSelectedResearchService]=useState(null);const goInquiry=()=>document.getElementById('research-inquiry')?.scrollIntoView({behavior:'smooth',block:'start'});return <>
<section className="hero hero-research"><div className="heroTop"><div className="heroCopy"><h1>We Research. You Lead.</h1><div className="actions"><button className="pill lime" onClick={goInquiry}>Inquire <ArrowUpRight size={16}/></button></div></div><HeroVisual type="research"/></div></section>
<main className="researchPage">
<section className="researchIntro"><div className="researchIntroLabel">STRATEGIC INSIGHT & RESEARCH</div><div><h2>Evidence that can survive the boardroom and still make sense on the ground.</h2><p>WOMATE provides organisations and donors with the analytical depth to design, implement and assess gender-responsive climate initiatives across African contexts.</p></div></section>
<section className="researchServices iconPillarSection"><div className="researchSectionHead iconPillarHead"><span>WHAT WE DO</span><h2>From climate intelligence to institutional capacity.</h2></div><div className="iconPillarTray"><div className="iconPillarGrid eight">{researchServices.map(([n,k,t,d,tags],i)=>{const Icon=researchServiceIcons[i];return <button type="button" className="iconPillarCard" key={n} onClick={()=>setSelectedResearchService({n,k,t,d,tags,i})} aria-label={`${t}. Open full description`}><span className="iconPillarNo">{n}</span><span className="iconPillarGlyph"><Icon size={27} strokeWidth={1.8}/></span><strong>{researchServiceLabels[i]}</strong></button>})}</div><span className="iconPillarHint">Select a service to explore</span></div></section>
<section className="researchBridge"><div><span>HOW WOMATE WORKS</span><h2>Lived experience in. Decision-grade evidence out.</h2></div><div className="researchBridgeSteps"><div><b>01</b><strong>Listen</strong><p>Start with communities, context and the questions decision-makers actually need answered.</p></div><div><b>02</b><strong>Analyse</strong><p>Combine qualitative insight, quantitative evidence and gender-responsive interpretation.</p></div><div><b>03</b><strong>Translate</strong><p>Turn findings into useful briefs, frameworks, dashboards, learning products and programme decisions.</p></div></div></section>
<section className="researchVisual"><figure><img src="/assets/hero/research-field.png" alt="WOMATE climate researcher"/></figure><div><span>RESEARCH THAT MOVES</span><h2>Not research for the shelf.</h2><p>Our work is designed to strengthen programmes, shape policy conversations, improve accountability and make women’s lived climate realities harder to ignore.</p><div className="researchSignals"><span>Gender-responsive</span><span>Participatory</span><span>Evidence-led</span><span>Actionable</span></div></div></section>
<section id="research-inquiry" className="researchInquiry"><div className="researchInquiryCopy"><span>BRIDGE THE GAP</span><h2>Integrate lived experience with policy relevance.</h2><p>Tell us what you are designing, evaluating, researching or trying to understand. WOMATE will review the brief and follow up on the right research or strategic consultation pathway.</p></div>{status==='success'?<IntakeReceipt title="Research inquiry received" message="Thank you. Your research inquiry has been sent to the WOMATE team." reference={getIntakeReceipt('research')?.reference}/>:<form onSubmit={async e=>{e.preventDefault();setStatus('sending');const form=e.currentTarget;try{const id=await submitNativeIntake('research',{...Object.fromEntries(new FormData(form)),full_name:form.elements.name.value});saveIntakeReceipt('research',id);setStatus('success');form.reset()}catch{setStatus('error')}}}><input type="hidden" name="source" value="Research inquiry"/><label>Full name<input required name="name" placeholder="Name Surname"/></label><label>Professional email<input required name="email" type="email" placeholder="email@domain.com"/></label><label>Organisation<input name="organisation" placeholder="Organisation / institution"/></label><label>How can we collaborate?<textarea required name="message" placeholder="Tell us about the research, programme, evaluation or evidence need."/></label><label className="researchBriefLink"><span>Research or collaboration brief <b>*</b></span><input required type="url" name="research_brief_link" inputMode="url" pattern="https://.*" placeholder="https://drive.google.com/..." aria-describedby="research-brief-help"/><small id="research-brief-help">Paste a viewable Google Drive, OneDrive or Dropbox link. Please make sure anyone with the link can view it.</small></label><button className="pill lime" disabled={status==='sending'}>{status==='sending'?'Sending':'Send inquiry'} {status!=='sending'&&<ArrowUpRight size={16}/>}</button>{status==='success'&&<p role="status">Thank you. Your research inquiry has been sent to the WOMATE team.</p>}{status==='error'&&<p role="alert">We could not send your inquiry. Please try again or email womatead@gmail.com.</p>}</form>}</section>
{selectedResearchService&&(()=>{const Icon=researchServiceIcons[selectedResearchService.i];return <div className="iconPillarModal" role="dialog" aria-modal="true" aria-labelledby="research-service-title"><button className="iconPillarBackdrop" aria-label="Close" onClick={()=>setSelectedResearchService(null)}/><article className="iconPillarDialog"><button type="button" aria-label="Close" onClick={()=>setSelectedResearchService(null)}><X size={20}/></button><div className="iconPillarDialogIcon"><Icon size={28} strokeWidth={1.8}/></div><span>{selectedResearchService.n} · {selectedResearchService.k}</span><h3 id="research-service-title">{selectedResearchService.t}</h3><p>{selectedResearchService.d}</p><div className="iconPillarDialogTags">{selectedResearchService.tags.map(x=><em key={x}>{x}</em>)}</div></article></div>})()}
</main></>}


function ResilientMinds(){
 const goDonate=()=>{window.location.href='/donate'};
 return <>
  <section className="hero hero-minds"><div className="heroTop"><div className="heroCopy"><h1>To See What Is Hidden.</h1></div><HeroVisual type="minds"/></div></section>
  <main className="healPage">
   <section className="healIntro"><span>RESILIENT MINDS · RESILIENT WOMEN</span><div><h2>Climate justice must make room for the mind.</h2><p>Climate shocks, displacement, poverty and social exclusion can compound mental-health distress for women already living in vulnerable conditions. Resilient Minds is WOMATE’s restoration initiative for young women who need more than awareness: medical care, safety, psychosocial support, skills and a credible route back to dignity.</p></div></section>
   <section className="healPath"><div className="healSectionHead"><span>THE RESTORATION PATH</span><h2>Rescue. Restore. Resilience.</h2></div><div className="healPathGrid"><article><b>01</b><div className="healIcon"><Heart size={26}/></div><h3>Rescue</h3><p>Identifying and compassionately moving young women from isolation and street vulnerability into a safer environment for immediate support.</p></article><article><b>02</b><div className="healIcon"><Brain size={26}/></div><h3>Restore</h3><p>Professional psychiatric assessment, clinical care, psychosocial support, nutrition and structured recovery that rebuild the foundations of self.</p></article><article><b>03</b><div className="healIcon"><Leaf size={26}/></div><h3>Resilience</h3><p>Vocational pathways—from tailoring to catering and other practical arts—supporting independence, agency and a future beyond survival.</p></article></div></section>
   <section className="healWhy"><div className="healWhyVisual"><img src="/assets/hero/resilient-minds.png" alt="Resilient Minds · women, care and climate resilience"/></div><div className="healWhyCopy"><span>THE OVERLOOKED INTERSECTION</span><h2>Environmental crisis can become a mental-health crisis.</h2><p>When homes, incomes, food systems and community ties are disrupted, the psychological cost can be profound. WOMATE treats care as part of resilience—not as an afterthought.</p><div className="healSignals"><span>Medical care</span><span>Safe accommodation</span><span>Psychosocial support</span><span>Vocational skills</span></div></div></section>
   <section className="healGuardianStory"><div><span>CARE THAT LASTS</span><h2>Support that stays long enough to matter.</h2></div><div><p>WOMATE is building continuity across rescue, clinical restoration, safe living and skills-building so support does not end at the first intervention, we are inviting hospitals, clinicians, safe-house partners, vocational trainers, donors and organisations to support.</p><button className="pill lime" onClick={goDonate}>Donate to WOMATE <ArrowUpRight size={16}/></button></div></section>
  </main>
 </>;
}

const HONOURS_FORM=import.meta.env.VITE_HONOURS_NOMINATION_FORM_URL||'https://form.jotform.com/260154019157048';
const honoursArchiveByYear={
  2025:[
    {image:'c1.png',name:'Judith Singibala',location:'Tanzania',profile:'Social activist and founder of TUPO Foundation, advancing inclusive development for women, youth and children with disabilities while leading community-based climate justice, tree-planting and land-rights advocacy.',linkedin:'https://www.linkedin.com/in/judithsingibala/'},
    {image:'c2.png',name:'Nouran Aly Farouk',location:'Egypt',profile:'Physician, social entrepreneur and co-founder of Dosy, Egypt’s first tech-based platform empowering women to ride scooters and bicycles. Her work connects sustainable mobility, healthcare, climate resilience and gender equity.',linkedin:'https://www.linkedin.com/in/nouran-aly-farouk-msc-mbbs-31637b195/'},
    {image:'c3.png',name:'Rabiatu Abdul-Aziz',location:'Ghana',profile:'Founder of HerGuided Tours & Cultural Experiences, preserving Northern Ghana’s cultural heritage while building inclusive, climate-smart livelihood opportunities for rural women, including disability-friendly shea processing.',linkedin:'https://www.linkedin.com/in/rabiatu-abdul-aziz-749a98219/'},
    {image:'c5.png',name:'Vanessa Wemekor',location:'Ghana',profile:'Climate activist, social entrepreneur and co-founder of Glassroot Innovations Ghana, transforming discarded glass into sustainable products while training young people in circular-economy entrepreneurship.',linkedin:'https://www.linkedin.com/in/vanessa-wemekor/'},
    {image:'c6.png',name:'Millicent Olale',location:'Kenya',profile:'Youth leader, entrepreneur and environmental champion working across climate activism, policy advocacy, research and programmes that empower children and young people.',linkedin:'https://www.linkedin.com/in/millicent-olale-29b978239/'},
    {image:'c9.png',name:'Judith Mwangi',location:'Kenya',profile:'Water engineer and sustainability advocate advancing climate resilience through sustainable infrastructure, circular-economy training, food security, ecosystem restoration and youth participation in water and climate policy.',linkedin:'https://www.linkedin.com/in/jmwangi01/'},
    {image:'c10.png',name:'Dr Kelly Masoto',location:'Botswana',profile:'Academic, researcher and industry professional combining environmental science, business strategy, geomatics, GIS and remote sensing to support sustainable infrastructure and climate-resilient development.',linkedin:'https://www.linkedin.com/in/dr-kelly-masoto-baa451358/'},
    {image:'c12.png',name:'Ethel Eyram Ahorlu',location:'Ghana',profile:'Renewable Energy Engineering student and founder of EcoVerde, developing climate-smart biodegradable products from agricultural waste while advancing clean energy, circular economy and youth climate education.',linkedin:'https://www.linkedin.com/in/ethel-ahorlu/'},
    {image:'NEW.png',name:'Mwaka Christinah Shivula',location:'Namibia',profile:'Lecturer, youth leader and climate advocate championing environmental awareness, sustainable agriculture, climate resilience and the inclusion of young African voices in global sustainability conversations.',linkedin:'https://www.linkedin.com/in/mwaka-christinah-shivula-b00a35141/'},
    {image:'ch1.jpg',name:'Miradouce Mekwago',location:'Cameroon',profile:'Geographer, geomatics specialist, educator and public servant strengthening climate literacy, responsible land management, environmental governance and the use of geospatial technologies for sustainable development.',linkedin:'https://www.linkedin.com/in/miradouce-mekwago-0a9136247/'},
    {image:'ch2.jpg',name:'Dr Irene Opoku-Ntim',location:'Ghana',profile:'Research scientist whose work connects nuclear science, environmental monitoring, public health and climate change, including research on how climate variability influences radon exposure and radiation risk.',linkedin:'https://www.linkedin.com/in/irene-opoku-ntim-phd-minstp-80473750/'},
    {image:'ch3.jpg',name:'Marese Oduro-Boateng',location:'Ghana',profile:'Meteorology and Climate Science graduate and climate advocate focused on climate justice, women’s leadership, youth engagement and building resilience for women and children in vulnerable communities.',linkedin:'https://www.linkedin.com/in/marese-oduro-boateng-5b8164288/'},
    {image:'66.jpg',name:'Abonia Ellen',location:'Ghana',profile:'Teacher, entrepreneur and climate-change lead connecting education, climate-smart agriculture, local value addition and girl-child empowerment through community-centred action.',linkedin:'https://www.linkedin.com/in/abonia-ellen-35360b325/'},
    {image:'CC.png',name:'Mary Akua Attah',location:'Ghana',profile:'Certified climate activist and Sustainable Development student focused on climate awareness, environmental sustainability, gender equity, youth empowerment and sustainability education.',linkedin:'https://www.linkedin.com/in/mary-akua-attah-15a9752b4/'},
    {image:'36.png',name:'Zelda Gadegbeku',location:'Ghana',profile:'Biodiversity conservation and environmental sustainability advocate working across climate research, community-centred conservation, knowledge sharing and climate-induced non-economic loss and damage.',linkedin:'https://www.linkedin.com/in/zelda-gad/'},
    {image:'c44.png',name:'Carine Esinam Gliku',location:'Ghana',profile:'Renewable Energy student and sustainable-building specialist advancing solar energy, energy-efficient buildings, building energy auditing and low-carbon, climate-resilient infrastructure.',linkedin:'https://www.linkedin.com/in/carine-esinam-gliku/'},
    {image:'c4444.png',name:'Sylvia Hagan',location:'Ghana',profile:'Industrial and Organisational Psychologist and researcher exploring the intersections of climate change, mental health, organisational behaviour, worker well-being and resilient workplaces.',linkedin:'https://www.linkedin.com/in/sylvia-hagan-a1a02317a/'},
    {image:'CHJ.png',name:'Rebecca Jovial Hargo Tetteh',location:'Ghana',profile:'Climate advocate, spoken-word artist and youth leader using climate education, creative expression, mentorship and community leadership to make sustainability more relatable and actionable for young people.',linkedin:'https://www.linkedin.com/in/hargotetteh/'}
  ],
  2026:[
    {image:'2026/souha-bejaoui.webp',name:'Souha Bejaoui',location:'Tunisia',profile:'Founder and CEO of ProVerdy. Her AI-enabled dashboard makes organisational carbon-footprint calculation and sustainability reporting more accessible.',linkedin:''},
    {image:'2026/sokayna.webp',name:'Sokayna Bellam',location:'Morocco',profile:'Co-founder of Jodoor, a social enterprise developing climate-smart hydroponic systems for water-stressed agriculture. Selected for the Bayer Foundation Women Entrepreneurs Award 2026.',linkedin:''},
    {image:'2026/amara.webp',name:'Amara Nwuneli',location:'Nigeria',profile:'Founder of Preserve Our Roots. Her youth-led environmental work combines waste recovery, public-space transformation, tree planting and film, including transforming a former waste site into a playground using discarded tyres.',linkedin:''},
    {image:'2026/fatima.webp',name:'Fatima Z. Mustapha',location:'Nigeria',profile:'Working through Future Prowess Foundation in Borno State, she equips women and young people with digital skills and climate-smart farming practices, including tree planting and improved planting materials.',linkedin:''},
    {image:'2026/nabeela.webp',name:'Nabeela Abubakari',location:'Ghana',profile:'Founder of CircularTech / GOTO Initiative, advancing recognition for informal waste workers and clearer visibility of waste availability and worker contributions across plastic and textile value chains.',linkedin:''},
    {image:'2026/marina.webp',name:'Marina Kamanzi',location:'Zambia',profile:'Founder and Managing Director of Kagezi Seed Company, Zambia. She is building an integrated seed-to-table enterprise focused on adapted, organically grown seed and climate-resilient farmer livelihoods.',linkedin:''},
    {image:'2026/fatou.webp',name:'Fatou Jeng',location:'The Gambia',profile:'Founder of Clean Earth Gambia, connecting community-based climate education, tree planting and coastal action in Banjul with international climate and gender advocacy.',linkedin:''},
    {image:'2026/rutto.webp',name:'Cherotich Rutto',location:'Kenya',profile:'Founder and CEO of Tawi Fresh, a B2B marketplace connecting smallholder farmers directly with commercial buyers to strengthen market access, reduce loss and improve farmer margins.',linkedin:''},
    {image:'2026/doreen.webp',name:'Doreen Jean Nsasiirwe',location:'Uganda',profile:'Managing Director at Westlink Delicacy Api Group, connecting ecosystem protection with rural livelihoods through beekeeping and natural products.',linkedin:''},
    {image:'2026/moesi.webp',name:'Mmakwena Moesi',location:'Botswana',profile:'Co-founder and CEO of Viva Organica, converting organic waste into biofertilisers through vermicomposting to support soil recovery, smallholder productivity and food security.',linkedin:''}
  ]
};
const honoursYears=[2025,2026];
function HonoursPage(){
 const [archiveYear,setArchiveYear]=useState(2026);
 const[formOpen,setFormOpen]=useState(false);
 const[selectedHonouree,setSelectedHonouree]=useState(null);
 const[selectedHonoursPathway,setSelectedHonoursPathway]=useState(null);
 const archiveRef=useRef(null);
 useEffect(()=>{if(!selectedHonouree)return;const onKey=e=>e.key==='Escape'&&setSelectedHonouree(null);window.addEventListener('keydown',onKey);document.body.style.overflow='hidden';return()=>{window.removeEventListener('keydown',onKey);document.body.style.overflow=''}},[selectedHonouree]);
 const openForm=()=>setFormOpen(true);
 const goArchive=()=>archiveRef.current?.scrollIntoView({behavior:'smooth',block:'start'});
 return <><style>{`
.honoursArchivePerson{display:block;width:100%;padding:0;border:0;background:transparent;color:inherit;text-align:left;cursor:pointer;border-radius:24px}
.honoursArchivePerson figure{height:100%;margin:0;transition:transform .25s ease}
.honoursArchivePerson2026 figure>img{display:block;width:100%;height:auto;aspect-ratio:1/1;object-fit:contain;background:#073b39}
.honoursArchivePerson:hover figure,.honoursArchivePerson:focus-visible figure{transform:translateY(-5px)}
.honoursArchivePerson:focus-visible{outline:3px solid #c6ff52;outline-offset:5px}
.honoursArchivePerson figcaption{display:grid;grid-template-columns:auto 1fr;gap:3px 12px;align-items:center}
.honoursArchivePerson figcaption span{grid-row:1/3}
.honoursArchivePerson figcaption small{font-size:11px;text-transform:uppercase;letter-spacing:.12em;opacity:.62}
.honoureeModal{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:24px}
.honoureeModalBackdrop{position:absolute;inset:0;border:0;background:rgba(2,28,27,.84);backdrop-filter:blur(12px);cursor:pointer}
.honoureeProfileCard{position:relative;z-index:1;width:min(980px,94vw);max-height:min(820px,92vh);display:grid;grid-template-columns:minmax(300px,.9fr) minmax(340px,1.1fr);overflow:hidden;border-radius:30px;background:#083f3e;color:#fff;box-shadow:0 36px 100px rgba(0,0,0,.38);border:1px solid rgba(198,255,82,.18)}
.honoureeProfileClose{position:absolute;z-index:4;top:18px;right:18px;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;border:1px solid rgba(255,255,255,.22);background:rgba(4,45,43,.76);color:#fff;cursor:pointer}
.honoureeProfileImage{min-height:540px;background:#062f2e;overflow:hidden}
.honoureeProfileImage img{display:block;width:100%;height:100%;object-fit:contain;background:#073b39}
.honoureeProfileCopy{padding:clamp(32px,5vw,64px);display:flex;flex-direction:column;justify-content:center;align-items:flex-start}
.honoureeProfileCopy>span{font-size:11px;font-weight:800;letter-spacing:.16em;color:#c6ff52}
.honoureeProfileCopy h2{margin:14px 0 5px;font-size:clamp(34px,5vw,64px);line-height:.96;letter-spacing:-.045em}
.honoureeProfileCopy>small{font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.62)}
.honoureeProfileCopy p{margin:26px 0 30px;max-width:52ch;font-size:clamp(15px,1.5vw,18px);line-height:1.68;color:rgba(255,255,255,.78)}
@media(max-width:760px){
 .honoureeModal{padding:10px;align-items:end}
 .honoureeProfileCard{width:100%;max-height:94vh;grid-template-columns:1fr;overflow:auto;border-radius:24px 24px 12px 12px}
 .honoureeProfileImage{min-height:0;height:min(44vh,390px)}
 .honoureeProfileImage img{object-position:center top}
 .honoureeProfileCopy{padding:28px 22px 30px}
 .honoureeProfileCopy h2{font-size:clamp(34px,10vw,48px)}
 .honoureeProfileCopy p{margin:20px 0 24px}
 .honoureeProfileClose{top:14px;right:14px}
}
`}</style>
  <section className="hero hero-honours"><div className="heroTop"><div className="heroCopy"><h1>Amplify the Untold.</h1><div className="actions"><button className="pill lime" onClick={openForm}>NOMINATE A LEADER</button><Link to="/circle" className="pill ghost">Join the community</Link></div></div><HeroVisual type="honours"/></div></section>
  <main className="honoursPage">
   <section className="honoursIntro"><span>CLIMATE HONOURS · 2026</span><div><h2>African women aren't waiting for climate solutions. They are engineering them</h2><p>Following the legacy of 18 featured leaders in 2025, WOMATE is documenting the next generation of women whose leadership is changing communities, fields and institutions across Africa.</p></div><aside><b>18</b><span>Voices elevated in 2025</span><button onClick={goArchive}>View the archive</button></aside></section>
   <section className="honoursJourney"><div className="honoursSectionHead"><h2 className="honoursJourneyTitle">THE JOURNEY TO OCTOBER 2026</h2></div><div className="honoursJourneyGrid"><article><b>01</b><h3>Nomination</h3><p>Name a woman whose climate work deserves wider recognition or submit your own story.</p></article><article><b>02</b><h3>Editorial review</h3><p>WOMATE reviews each story for clarity, credibility, impact and relevance to women-led climate action.</p></article><article><b>03</b><h3>Spotlight</h3><p>Selected leaders are documented through WOMATE’s Digital Magazine and Global Spotlight storytelling.</p></article><article><b>04</b><h3>October 2026</h3><p>The next cohort of climate leaders is elevated into the Honours ecosystem and connected to future opportunities.</p></article></div></section>
   <section className="honoursArchive" ref={archiveRef}><div className="honoursArchiveSymbol" aria-hidden="true"><img src="/assets/hero/climate-honour-trophy.webp" alt=""/></div><div className="honoursArchiveHead"><div><span>CLIMATE HONOURS ARCHIVE</span><h2>{archiveYear===2025?'18 pioneers. One growing record of African climate leadership.':archiveYear+' Climate Honours'}</h2></div><p>The archive is evidence that women’s climate work is happening, scaling and shaping the continent.</p></div><div className="honoursYearTabs" role="tablist" aria-label="Climate Honours archive years">{honoursYears.map(y=><button key={y} role="tab" aria-selected={archiveYear===y} className={archiveYear===y?'active':''} onClick={()=>setArchiveYear(y)}>{y}{y===2026&&<small>10 honourees</small>}</button>)}</div><div className="honoursArchiveGrid">{honoursArchiveByYear[archiveYear].map((person,i)=><button type="button" className={'honoursArchivePerson '+(archiveYear===2026?'honoursArchivePerson2026':'')} key={archiveYear+'-'+person.image} onClick={()=>setSelectedHonouree({...person,year:archiveYear})} aria-label={'Open profile for '+person.name}><figure><img src={'/assets/img/CH/'+person.image} alt={person.name+' · WOMATE Climate Honours '+archiveYear} loading="lazy"/><figcaption><span>{String(i+1).padStart(2,'0')}</span><b>{person.name}</b><small>View profile</small></figcaption></figure></button>)}</div></section>
   <section className="honoursPathways iconPillarSection"><div className="honoursSectionHead iconPillarHead"><span>IS THE STORY YOURS TO TELL?</span><h2>Visibility is only the first layer.</h2><p>Whether it is your own innovation or a woman leading in your community, WOMATE turns recognition into access.</p></div><div className="iconPillarTray honoursPathwayTray"><div className="iconPillarGrid honoursPathwayIconGrid">{[
 {label:'The Spotlight',copy:'Be featured through WOMATE’s editorial storytelling and Global Spotlight series.',Icon:Sparkles},
 {label:'The Circle',copy:'Be welcomed into the WOMATE Circle, connecting with women across climate, leadership and related fields.',Icon:Users},
 {label:'The Honor',copy:'Join a growing record of women whose climate leadership WOMATE is committed to recognising and amplifying over time.',Icon:Award}
].map((item,i)=><button type="button" className="iconPillarCard" key={item.label} onClick={()=>setSelectedHonoursPathway({...item,index:i})} aria-label={'Explore '+item.label}><span className="iconPillarNo">{String(i+1).padStart(2,'0')}</span><span className="iconPillarGlyph"><item.Icon size={28} strokeWidth={1.7}/></span><strong>{item.label}</strong></button>)}</div><small className="iconPillarHint">SELECT AN ICON TO EXPLORE</small></div></section>
   <section className="honoursBenefits"><div><span>BEYOND RECOGNITION</span><h2>Recognition should open doors.</h2></div><div className="honoursBenefitList"><div><strong>Visibility that travels</strong><p>Selected leaders are amplified through WOMATE’s platforms and storytelling.</p></div><div><strong>Connections that matter</strong><p>Build relationships with women working across climate, leadership, research and related fields.</p></div><div><strong>Access to opportunity</strong><p>Receive relevant invitations to WOMATE programmes, events, collaborations and opportunities as they become available.</p></div><div><strong>A community beyond the spotlight</strong><p>Stay connected to the WOMATE Circle and a growing network of women shaping climate action across Africa.</p></div></div></section>
   <section className="honoursNominate"><div><span>AMPLIFY THE UNTOLD</span><h2>Know a woman rewriting Africa’s climate future?</h2><p>Nominate her or submit your own climate leadership story for consideration in the 2026 Climate Honours.</p></div><button className="pill lime" onClick={openForm}>NOMINATE A LEADER</button></section>

  </main>
  {selectedHonoursPathway&&<div className="iconPillarModal" role="dialog" aria-modal="true" aria-labelledby="honours-pathway-title"><button className="iconPillarBackdrop" aria-label="Close" onClick={()=>setSelectedHonoursPathway(null)}/><article className="iconPillarDialog"><button type="button" aria-label="Close" onClick={()=>setSelectedHonoursPathway(null)}><X size={20}/></button><div className="iconPillarDialogIcon"><selectedHonoursPathway.Icon size={28} strokeWidth={1.7}/></div><span>{String(selectedHonoursPathway.index+1).padStart(2,'0')} · CLIMATE HONOURS</span><h3 id="honours-pathway-title">{selectedHonoursPathway.label}</h3><p>{selectedHonoursPathway.copy}</p></article></div>}
   {selectedHonouree&&<div className="honoureeModal" role="dialog" aria-modal="true" aria-labelledby="honouree-profile-name"><button className="honoureeModalBackdrop" aria-label="Close profile" onClick={()=>setSelectedHonouree(null)}/><article className="honoureeProfileCard"><button className="honoureeProfileClose" aria-label="Close profile" onClick={()=>setSelectedHonouree(null)}><X/></button><div className="honoureeProfileImage"><img src={'/assets/img/CH/'+selectedHonouree.image} alt={selectedHonouree.name}/></div><div className="honoureeProfileCopy"><span>WOMATE CLIMATE HONOURS · {selectedHonouree.year||2025}</span><h2 id="honouree-profile-name">{selectedHonouree.name}</h2><small>{selectedHonouree.location}</small><p>{selectedHonouree.profile}</p>{selectedHonouree.linkedin&&<a className="pill lime" href={selectedHonouree.linkedin} target="_blank" rel="noreferrer">View LinkedIn profile <ArrowUpRight size={17}/></a>}</div></article></div>}
   {formOpen&&<div className="honoursModal" role="dialog" aria-modal="true"><button className="honoursModalBackdrop" onClick={()=>setFormOpen(false)} aria-label="Close nomination form"/><div className="honoursModalPanel"><div className="honoursModalHead"><div><span>WOMATE CLIMATE HONOURS</span><h2>Nominate a leader</h2></div><button onClick={()=>setFormOpen(false)} aria-label="Close"><X/></button></div><HonoursNomination onClose={()=>setFormOpen(false)}/></div></div>}
 </>
}


function LeadershipPage(){
 const team=[
  {name:'Ruby Damenshie-Brown',role:'Chief Executive Officer (CEO)',unit:'PROGRAMS',image:'/assets/img/team/ruby-damenshie-brown.jpg',linkedin:'https://gh.linkedin.com/in/ruby-damenshie-brown-she-her-582b7287',bio:'Operations Specialist focused on community engagement, programme delivery and the regional scaling of climate initiatives.'},
  {name:'Phillipa Aidoo',role:'Chief Operating Officer (COO)',unit:'TECHNOLOGY',image:'/assets/img/team/phillipa-aidoo.png',linkedin:'https://gh.linkedin.com/in/phillipa-aidoo',bio:"Chief Strategist & Full-stack Developer. Architect of WOMATE’s integrated climate-tech ecosystem and the organisation’s strategic direction."},
  {name:'Asaa Gyebi-Adjei, PhD',role:'Board Member',unit:'RESEARCH',image:'/assets/img/team/asaa.jpeg',linkedin:'https://gh.linkedin.com/in/asaa-gyebi-adjei-902a03111',bio:'Economist and Policy Analyst. Leads data analysis and research thinking for high-impact adaptation projects.'},
  {name:'Hamza Abubakar',role:'Chief Communications Officer (CCO)',unit:'ADVOCACY',image:'/assets/img/team/h.jpg',linkedin:'https://gh.linkedin.com/in/hamza-abubakar-537852214',bio:'UN Climate Champion advancing global communication, advocacy and public engagement for planetary stewardship.'}
];
 const [status,setStatus]=useState('');
 const endpoint=import.meta.env.VITE_LEADERSHIP_INQUIRY_ENDPOINT||'';
 const submit=async e=>{e.preventDefault();setStatus('sending');const f=new FormData(e.currentTarget);const payload=Object.fromEntries(f.entries());try{if(endpoint){const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});if(!r.ok)throw new Error('Request failed');setStatus('sent');e.currentTarget.reset()}else{const subject=encodeURIComponent('WOMATE leadership partnership enquiry');const body=encodeURIComponent(`Name / Organisation: ${payload.name}\nEmail: ${payload.email}\nInterest: ${payload.interest}\n\n${payload.message||''}`);window.location.href=`mailto:womatead@gmail.com?subject=${subject}&body=${body}`;setStatus('sent')}}catch(err){setStatus('error')}};
 const goTeam=()=>document.getElementById('leadership-team')?.scrollIntoView({behavior:'smooth'});
 const goPartner=()=>document.getElementById('leadership-partner')?.scrollIntoView({behavior:'smooth'});
 return <><section className="hero hero-leadership"><div className="heroTop"><div className="heroCopy"><h1>Driving Inclusive Climate Action with Technology.</h1><div className="actions"><button className="pill lime" onClick={goTeam}>Meet the leadership</button><button className="pill ghost" onClick={goPartner}>Partner with WOMATE</button></div></div><HeroVisual type="leadership"/></div></section><main id="content" className="leadershipPage">
  <section className="leadershipMandate"><div><span>STRATEGIC OVERSIGHT · 2026</span><h2>Leadership built to connect community wisdom with scalable climate systems.</h2></div><div><p>WOMATE drives women-led climate adaptation across Africa by connecting technology, research, programmes and advocacy into one operating ecosystem.</p><p>That means leadership is not ceremonial. Each executive discipline is tied directly to how knowledge is created, programmes are delivered, communities are represented and climate action is scaled.</p></div></section>
  <section className="leadershipTeam" id="leadership-team"><div className="leadershipSectionHead"><span>EXECUTIVE UNIT</span><h2>Four disciplines. One climate mandate.</h2><p>The leadership team combines technical building, research intelligence, programme operations and public advocacy.</p></div><div className="leadershipProfileGrid">{team.map((m,i)=><article className="leadershipProfile" key={m.name}><figure><img src={m.image} alt={m.name}/><figcaption><span>{String(i+1).padStart(2,'0')}</span><b>{m.unit}</b></figcaption></figure><div className="leadershipProfileCopy"><span>{m.role}</span><h3>{m.name}</h3><p>{m.bio}</p><a className="leadershipLinkedin" href={m.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15}/></a></div></article>)}</div></section>
  <section className="leadershipDisciplines"><div className="leadershipSectionHead compact"><span>HOW LEADERSHIP OPERATES</span><h2>Institutional strength comes from connected disciplines.</h2></div><div className="leadershipDisciplineGrid"><article><b>01</b><h3>Technology</h3><p>Translate climate challenges into useful digital systems, accessible tools and scalable infrastructure.</p></article><article><b>02</b><h3>Research</h3><p>Ground decisions in gender-responsive evidence, economics, community data and measurable learning.</p></article><article><b>03</b><h3>Programs</h3><p>Turn strategy into credible learning, community and adaptation programmes that women can use and sustain.</p></article><article><b>04</b><h3>Advocacy</h3><p>Move women’s climate leadership into public narratives, policy conversations and global partnership spaces.</p></article></div></section>
  <section className="leadershipImpact"><div><span>INSTITUTIONAL IMPACT</span><h2>Scaling women-led research and adaptation into wider climate influence.</h2></div><div className="leadershipImpactProof"><article><strong>Knowledge</strong><p>Community intelligence is documented, analysed and protected.</p></article><article><strong>Systems</strong><p>Technology makes access, coordination and evidence easier to scale.</p></article><article><strong>Leadership</strong><p>Women move from programme participation into visible decision-making roles.</p></article><article><strong>Partnership</strong><p>Institutions can plug into a credible women-led climate ecosystem.</p></article></div></section>
  <section className="leadershipPartner" id="leadership-partner"><div><span>PARTNERSHIP INVITATION</span><h2>Build with WOMATE.</h2><p>Partner with us to strengthen women-led climate leadership, research, technology and community action across Africa.</p><a href="mailto:womatead@gmail.com">womatead@gmail.com</a></div><form onSubmit={submit}><label>Name / organisation<input name="name" required/></label><label>Email address<input name="email" required type="email" autoComplete="email"/></label><select name="interest" defaultValue=""><option value="" disabled>Area of interest</option><option>Strategic partnership</option><option>Research collaboration</option><option>Programme partnership</option><option>Technology collaboration</option><option>Funding / investment</option><option>Speaking / advocacy</option></select><textarea name="message" placeholder="What would you like to build with WOMATE?"/><label className="leadershipBriefLink">
    <span>Supporting document / partnership brief <b>*</b></span>
    <input required type="url" name="partnership_brief_link" inputMode="url" pattern="https://.*" placeholder="https://drive.google.com/..." aria-describedby="leadership-brief-help"/>
    <small id="leadership-brief-help">Paste a viewable Google Drive, OneDrive or Dropbox link. Please make sure anyone with the link can view it.</small>
  </label><button className="pill lime" disabled={status==='sending'}>{status==='sending'?'Sending':'Initiate partnership'}</button>{status==='sent'&&<small>Thank you. Your enquiry is ready for the WOMATE team.</small>}{status==='error'&&<small className="formError">We could not send this yet. Please email womatead@gmail.com.</small>}</form></section>
 </main></>
}



const WOMATEER_FORM=import.meta.env.VITE_WOMATEER_FORM_EMBED_URL||'https://docs.google.com/forms/d/e/1FAIpQLSe6MZY9sqaYTHzYu1-gm53MbHQIwh8UiA40akKWjubQhXDFpw/viewform?embedded=true';
const WOMATEER_INQUIRY_ENDPOINT=import.meta.env.VITE_WOMATEER_INQUIRY_ENDPOINT||'';
const womateerRoles=[
 {n:'01',title:'Visual Strategist',role:'Graphic Designer',desc:'Shape the visual language of the movement. Translate purpose, dignity and impact into compelling design that strengthens WOMATE’s identity and amplifies women’s voices.',skills:['Brand systems','Campaign design','Editorial storytelling']},
 {n:'02',title:'Digital Systems Lead',role:'Developer',desc:'Design and maintain the digital platforms that power our programmes. Build accessible, reliable infrastructure that connects communities, partners and ideas.',skills:['Web systems','Accessibility','Digital operations']},
 {n:'03',title:'Impact Storyteller',role:'Social Media & Video Lead',desc:'Craft narratives that move beyond awareness into action. Produce ethical, high-quality content that communicates WOMATE’s mission clearly and globally.',skills:['Social media','Video','Impact narratives']},
 {n:'04',title:'Community Impact Lead',role:'Community Engagement Coordinator',desc:'Serve as the bridge between strategy and grassroots action. Coordinate programmes, partnerships and outreach that translate vision into measurable impact.',skills:['Community engagement','Coordination','Partnership delivery']}
];
const womateerRoleIcons=[Sparkles,Globe2,Radio,Users];
const womateerRoleLabels=['Design','Digital','Storytelling','Community'];
function WomateerPage(){
 const rolesRef=useRef(null);const[applyOpen,setApplyOpen]=useState(false);const[selectedWomateerRole,setSelectedWomateerRole]=useState(null);const[status,setStatus]=useState('');
 const goRoles=()=>rolesRef.current?.scrollIntoView({behavior:'smooth',block:'start'});
 const submitInquiry=async(e)=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.currentTarget));setStatus('sending');try{if(!WOMATEER_INQUIRY_ENDPOINT){window.location.href=`mailto:womatead@gmail.com?subject=${encodeURIComponent('WOMATEER enquiry · '+(data.name||''))}&body=${encodeURIComponent(`Name: ${data.name||''}\nEmail: ${data.email||''}\nRole: ${data.role||''}\n\n${data.message||''}`)}`;setStatus('ready');return}const r=await fetch(WOMATEER_INQUIRY_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,source:'WOMATEER'})});if(!r.ok)throw new Error();setStatus('sent');e.currentTarget.reset()}catch{setStatus('error')}};
 return <>
  <section className="hero hero-volunteer"><div className="heroTop"><div className="heroCopy"><h1>Elevate Your Impact as a WOMATEER</h1><div className="actions"><button className="pill lime" onClick={()=>setApplyOpen(true)}>Apply to become a WOMATEER</button><button className="pill ghost" onClick={goRoles}>Explore roles</button></div></div><HeroVisual type="volunteer"/></div></section>
  <main className="womateerPage">
   <section className="womateerIntro"><span>WOMATEER · 2026 COHORT</span><div><h2>Where purpose meets professional excellence.</h2><p>WOMATEER is WOMATE’s skill-driven volunteer ecosystem for professionals who want their expertise to create measurable climate and social impact. It is structured contribution; designers, developers, storytellers and community coordinators working alongside a women-led climate organisation.</p></div></section>
   <style>{`
.wmPathways{padding:clamp(54px,6vw,82px) clamp(18px,5vw,72px) clamp(60px,7vw,92px);background:linear-gradient(180deg,#f5f8f6 0%,#fff 100%)}
.wmPathwaysHead{max-width:980px;margin:0 auto clamp(28px,4vw,42px);text-align:center}
.wmPathwaysHead>span{display:block;margin:0 0 10px;font-size:10px;line-height:1.2;font-weight:800;letter-spacing:.17em;text-transform:uppercase;color:#6c8b89}
.wmPathwaysHead h2{margin:0 auto;max-width:16ch;font:700 clamp(34px,4.4vw,58px)/1 inherit;letter-spacing:-.043em;color:#0e4d4a;text-wrap:balance}
.wmPathwaysTray{max-width:900px;margin:0 auto;padding:18px;border:1px solid rgba(14,77,74,.08);border-radius:32px;background:rgba(255,255,255,.84);box-shadow:0 20px 60px rgba(6,58,55,.065)}
.wmPathwaysGrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.wmPathwayButton{-webkit-appearance:none;appearance:none;position:relative;min-width:0;min-height:142px;margin:0;padding:18px 10px 15px;border:0!important;border-radius:22px!important;background:transparent!important;color:#0e4d4a!important;box-shadow:none!important;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;cursor:pointer;font:inherit!important}
.wmPathwayButton:hover,.wmPathwayButton:focus-visible{transform:translateY(-2px);background:rgba(14,77,74,.035)!important}
.wmPathwayNo{position:absolute;top:11px;left:12px;font-size:9px;font-weight:850;letter-spacing:.14em;color:#78918f}
.wmPathwayIcon{width:66px;height:66px;flex:0 0 66px;border-radius:21px;display:grid;place-items:center;background:#edf5f1;color:#0e4d4a;box-shadow:0 9px 25px rgba(6,58,55,.065)}
.wmPathwayButton:nth-child(2) .wmPathwayIcon{background:#f1edf8}.wmPathwayButton:nth-child(3) .wmPathwayIcon{background:#e8f2f2}.wmPathwayButton:nth-child(4) .wmPathwayIcon{background:#f7efe4}
.wmPathwayButton:hover .wmPathwayIcon,.wmPathwayButton:focus-visible .wmPathwayIcon{background:#c6ff52;transform:scale(1.04)}
.wmPathwayButton strong{font-size:13px;line-height:1.08;letter-spacing:-.015em;max-width:12ch}
.wmPathwaysHint{display:block;margin:16px auto 0;text-align:center;font-size:9px;letter-spacing:.13em;text-transform:uppercase;color:#78918f}
.wmPathwayModal{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:18px}.wmPathwayBackdrop{position:absolute;inset:0;border:0;background:rgba(2,30,29,.78);backdrop-filter:blur(12px)}
.wmPathwayDialog{position:relative;z-index:1;width:min(700px,94vw);padding:clamp(32px,5vw,58px);border-radius:32px;background:#083f3e;color:#fff;box-shadow:0 36px 100px rgba(0,0,0,.4);border:1px solid rgba(198,255,82,.18)}
.wmPathwayClose{position:absolute;top:16px;right:16px;width:42px;height:42px;border-radius:50%!important;border:1px solid rgba(255,255,255,.16)!important;background:rgba(255,255,255,.07)!important;color:#fff!important;display:grid;place-items:center;cursor:pointer}
.wmPathwayDialogIcon{width:58px;height:58px;border-radius:18px;display:grid;place-items:center;background:#c6ff52;color:#083f3e;margin-bottom:22px}.wmPathwayMeta{font-size:11px;font-weight:850;letter-spacing:.16em;color:#c6ff52}.wmPathwayDialog h3{margin:14px 46px 18px 0;font-size:clamp(34px,6vw,58px);line-height:.96;letter-spacing:-.045em;max-width:14ch}.wmPathwayDialog p{margin:0;max-width:54ch;font-size:clamp(15px,1.6vw,18px);line-height:1.7;color:rgba(255,255,255,.82)}
.wmPathwayTags{display:flex;flex-wrap:wrap;gap:8px;margin-top:24px}.wmPathwayTags em{font-style:normal;font-size:10px;font-weight:750;letter-spacing:.06em;padding:8px 11px;border:1px solid rgba(198,255,82,.25);border-radius:999px;color:#dfffa0}.wmPathwayApply{margin-top:26px}
@media(max-width:760px){.wmPathwaysHead{text-align:left;margin-bottom:24px}.wmPathwaysHead h2{margin-left:0;font-size:clamp(30px,8vw,42px);max-width:18ch}.wmPathwaysTray{padding:11px;border-radius:25px}.wmPathwaysGrid{grid-template-columns:repeat(2,minmax(0,1fr));gap:5px}.wmPathwayButton{min-height:116px;border-radius:18px!important;padding:15px 8px 12px}.wmPathwayIcon{width:56px;height:56px;flex-basis:56px;border-radius:17px}.wmPathwayDialog{padding:30px 23px 28px;border-radius:25px}}
`}</style>
<section className="wmPathways" ref={rolesRef}><div className="wmPathwaysHead"><span>OPEN PATHWAYS</span><h2>Four disciplines. One shared mission.</h2></div><div className="wmPathwaysTray"><div className="wmPathwaysGrid">{womateerRoles.map((r,i)=>{const Icon=womateerRoleIcons[i];return <button type="button" className="wmPathwayButton" key={r.n} onClick={()=>setSelectedWomateerRole({...r,i})} aria-label={`${r.title}. Open pathway details`}><span className="wmPathwayNo">{r.n}</span><span className="wmPathwayIcon"><Icon size={27} strokeWidth={1.8}/></span><strong>{womateerRoleLabels[i]}</strong></button>})}</div><span className="wmPathwaysHint">Select a pathway to explore</span></div></section>
   <section className="womateerStandard"><div><span>WHAT COMMITMENT LOOKS LIKE</span><h2>Bring the skill. Bring the discipline.</h2></div><div className="womateerCommitGrid"><article><b>01</b><h3>Professional contribution</h3><p>You are joining to apply an existing or developing professional skill to live organisational work—not simply observe.</p></article><article><b>02</b><h3>Remote readiness</h3><p>The application checks remote-work comfort and access to a working laptop because collaboration happens across locations.</p></article><article><b>03</b><h3>Reliable availability</h3><p>Applicants identify weekly availability and preferred commitment period so responsibilities can be matched realistically.</p></article><article><b>04</b><h3>Values alignment</h3><p>Strong WOMATEERs combine technical quality with dignity, inclusion, responsible storytelling and respect for communities.</p></article></div></section>
   <section className="womateerJourney"><div className="womateerSectionHead"><span>THE JOURNEY</span><h2>Apply with intention.</h2></div><div className="womateerJourneyGrid"><div><b>01</b><strong>Choose your role</strong><p>Identify where your strongest skill can create value.</p></div><div><b>02</b><strong>Submit your application</strong><p>Share your experience, availability and practical working preferences.</p></div><div><b>03</b><strong>Alignment review</strong><p>WOMATE reviews fit across skills, needs, commitment and values.</p></div><div><b>04</b><strong>Contribute to live work</strong><p>Selected WOMATEERs join a collaborative, values-led working ecosystem.</p></div></div><button className="pill lime" onClick={()=>setApplyOpen(true)}>Express interest for 2027</button></section>
   <section className="womateerWhy"><div className="womateerWhyMark">W</div><div><span>WHY WOMATEER</span><h2>Meaningful work should leave evidence.</h2><p>Your contribution should strengthen a programme, system, story, campaign or community process. WOMATEER is designed around work that can be seen, used and built upon.</p></div><div className="womateerProof"><span>Climate resilience</span><span>Women’s empowerment</span><span>Social equity</span><span>Community leadership</span></div></section>

  </main>
  {selectedWomateerRole&&(()=>{const Icon=womateerRoleIcons[selectedWomateerRole.i];return <div className="wmPathwayModal" role="dialog" aria-modal="true" aria-labelledby="womateer-pathway-title"><button className="wmPathwayBackdrop" aria-label="Close" onClick={()=>setSelectedWomateerRole(null)}/><article className="wmPathwayDialog"><button type="button" className="wmPathwayClose" aria-label="Close" onClick={()=>setSelectedWomateerRole(null)}><X size={20}/></button><div className="wmPathwayDialogIcon"><Icon size={28} strokeWidth={1.8}/></div><span className="wmPathwayMeta">{selectedWomateerRole.n} · {selectedWomateerRole.role}</span><h3 id="womateer-pathway-title">{selectedWomateerRole.title}</h3><p>{selectedWomateerRole.desc}</p><div className="wmPathwayTags">{selectedWomateerRole.skills.map(x=><em key={x}>{x}</em>)}</div><button className="pill lime wmPathwayApply" onClick={()=>{setSelectedWomateerRole(null);setApplyOpen(true)}}>Apply for this pathway</button></article></div>})()}
  {applyOpen&&<div className="womateerModal" role="dialog" aria-modal="true" aria-label="WOMATEER application"><button className="womateerBackdrop" onClick={()=>setApplyOpen(false)} aria-label="Close application"/><div className="womateerModalPanel"><div className="womateerModalHead"><div><span>WOMATEER 2026</span><h2>Apply with Intention</h2><p>Complete the secure WOMATE volunteer recruitment form.</p></div><button onClick={()=>setApplyOpen(false)} aria-label="Close"><X/></button></div><VolunteerApplication onClose={()=>setApplyOpen(false)}/></div></div>}
 </>
}

const FUNDING_INTEREST_ENDPOINT=import.meta.env.VITE_FUNDING_INTEREST_ENDPOINT||'';
function FundingPage(){
 const[showFundingGoogleForm,setShowFundingGoogleForm]=useState(false);
 const[selectedFundingPathway,setSelectedFundingPathway]=useState(null);
 const[open,setOpen]=useState(false),[status,setStatus]=useState(()=>getIntakeReceipt('funding')?'sent':'');
 const submit=async e=>{e.preventDefault();const form=e.currentTarget;setStatus('sending');try{const id=await submitNativeIntake('funding',Object.fromEntries(new FormData(form)));saveIntakeReceipt('funding',id);setStatus('sent');form.reset()}catch{setStatus('error')}};
 return <><section className="hero fundingHero"><div className="heroTop"><div className="heroCopy"><h1>Build a stronger case for climate capital.</h1><p>Grant-readiness support for African women founders building credible climate initiatives.</p><div className="actions"><button className="pill lime" onClick={()=>setOpen(true)}>{status==='sent'?'Already registered · 2027':'Register interest · 2027'}</button><button className="pill ghost" onClick={()=>document.getElementById('funding-support')?.scrollIntoView({behavior:'smooth'})}>Explore support</button></div></div><div className="fundingOrb fundingHeroArtwork"><img src="/assets/hero/funding.png" alt="WOMATE funding support"/></div></div></section>
 <main className="fundingPage">
 <section className="fundingClosed"><b>2026 CYCLE · CLOSED</b><p>The 2026 support programme has concluded.</p></section>
 <section className="fundingSupportGrid iconPillarSection">
  <div className="iconPillarTray fundingPathwayTray">
    <div className="iconPillarGrid six fundingPathwayIconGrid">
      {[
        {title:'READINESS DIAGNOSTIC',label:'Readiness',copy:'Understand what is fundable now, what evidence is missing, and what to strengthen before a call opens.',Icon:Search},
        {title:'APPLICATION REVIEW',label:'Review',copy:'Improve clarity, alignment, completeness and competitive positioning before submission.',Icon:FileCheck},
        {title:'GRANT WRITING CAPACITY',label:'Grant Writing',copy:'Frame the problem, solution, outcomes, budget logic and evidence with greater confidence.',Icon:PenTool},
        {title:'DOCUMENTATION',label:'Documents',copy:'Prepare reusable materials funders repeatedly request instead of rebuilding from zero.',Icon:Files},
        {title:'FOUNDER POSITIONING',label:'Positioning',copy:'Connect climate impact, gender responsiveness, traction and implementation capacity into one credible case.',Icon:Target},
        {title:'COMMUNITY ACCESS',label:'Community',copy:'Learn alongside women building climate solutions and exchange useful funding intelligence and peer support.',Icon:Users}
      ].map((item,i)=>
        <button type="button" className="iconPillarCard" key={item.title} onClick={()=>setSelectedFundingPathway({...item,index:i})} aria-label={'Explore '+item.title}>
          <span className="iconPillarNo">{String(i+1).padStart(2,'0')}</span>
          <span className="iconPillarGlyph"><item.Icon size={28} strokeWidth={1.7}/></span>
          <strong>{item.label}</strong>
        </button>
      )}
    </div>
    <small className="iconPillarHint">SELECT A PATHWAY TO EXPLORE</small>
  </div>
</section>
{selectedFundingPathway&&<div className="iconPillarModal" role="dialog" aria-modal="true" aria-labelledby="funding-pathway-title">
  <button className="iconPillarBackdrop" aria-label="Close" onClick={()=>setSelectedFundingPathway(null)}/>
  <article className="iconPillarDialog">
    <button type="button" aria-label="Close" onClick={()=>setSelectedFundingPathway(null)}><X size={20}/></button>
    <div className="iconPillarDialogIcon"><selectedFundingPathway.Icon size={28} strokeWidth={1.7}/></div>
    <span>{String(selectedFundingPathway.index+1).padStart(2,'0')} · FUNDING SUPPORT</span>
    <h3 id="funding-pathway-title">{selectedFundingPathway.title}</h3>
    <p>{selectedFundingPathway.copy}</p>
  </article>
</div>}
 <section className="fundingRegister"><div><span>THE 2027 REGISTER</span><h2>Register now. Apply when the right opportunity opens.</h2></div><div className="fundingSteps"><p><b>01 · SIGNAL INTEREST</b><br/>Tell WOMATE what you are building and what kind of capital you are preparing for.</p><p><b>02 · BUILD READINESS</b><br/>Use the waiting period to strengthen evidence, documentation and your funding narrative.</p><p><b>03 · RECEIVE CONFIRMED UPDATES</b><br/>WOMATE can contact registered founders when relevant 2027 support or opportunities are confirmed.</p></div></section>
 <section className="fundingCTA"><span>2027 · REGISTER OF INTEREST</span><h2>Do not wait for the deadline to start getting ready.</h2><p>This is an interest register, not a grant application and not a promise of funding.</p><button className="pill lime" onClick={()=>setOpen(true)}>Register interest</button></section>
 </main>
 {open&&<div className="formModal" role="dialog" aria-modal="true"><button className="formBackdrop" onClick={()=>setOpen(false)} aria-label="Close"/><div className="fundingForm" style={{maxHeight:'88vh',overflowY:'auto'}}><button className="fundingClose" onClick={()=>setOpen(false)} aria-label="Close">×</button><span>WOMATE · 2027</span><h2>Funding interest registration</h2><p>Leave the essentials so WOMATE can share confirmed 2027 funding support information when available.</p>{status==='sent'?<IntakeReceipt title="Your funding interest has been received." message="You are already registered for WOMATE 2027 funding support updates." reference={getIntakeReceipt('funding')?.reference}/>:(<form onSubmit={submit} className="nativeFundingForm" style={{display:'grid',gap:15}}><label>Full name *<input required name="full_name" maxLength={180}/></label><label>Email address *<input required name="email" type="email"/></label><label>Phone / WhatsApp number *<input required name="phone" type="tel"/></label><label>Nationality *<input required name="nationality"/></label><label>Venture / project stage *<select required name="stage" defaultValue=""><option value="">Select stage</option>{['Idea / Pre-launch','Early Stage','Operating / Revenue','Growth Stage','Community or Non-profit Project'].map(x=><option key={x}>{x}</option>)}</select></label><label>Climate focus *<textarea required name="climate_focus" rows={3}/></label><label>What are you preparing to fund? *<textarea required name="funding_purpose" rows={4}/></label><label>Anything else you would like us to know?<textarea name="additional_information" rows={3}/></label><input name="website" className="nativeIntakeTrap" tabIndex={-1} autoComplete="off" aria-hidden="true"/>{status==='error'&&<p role="alert">Unable to submit. Please retry.</p>}<button className="pill lime" disabled={status==='sending'}>{status==='sending'?'Submitting…':'Submit funding interest'}</button></form>)}</div></div>}
 </>}
function Standard({p}){const d=details[p.type],g=pageGallery[p.type]||pageGallery.she;return <><Hero p={p}/><main id="content"><section className="programmeIntro"><div><h3>{d.title}</h3></div><div><p className="lead">Built for credibility in the room and usefulness on the ground. WOMATE combines rigorous thinking with accessible delivery so women can move from participation to influence.</p><div className="miniProof"><ShieldCheck/> Africa-rooted · evidence-led · community-built</div></div></section><section className="galleryTriptych" style={g.length<3?{gridTemplateColumns:g.length===1?"minmax(0,1fr)":"repeat(2,minmax(0,1fr))"}:undefined}>{g.map((asset,i)=><figure key={asset} className={i===0?"gBig":""} style={g.length<3?{gridColumn:"auto",minWidth:0}:undefined}><img src={asset} alt={`${p.k} programme visual ${i+1}`} loading={i===0?"eager":"lazy"}/>{i===0&&<figcaption>WOMATE · {p.k}</figcaption>}</figure>)}</section><section className="featureList">{d.items.map((x,i)=><div className="feature" key={x}><span>0{i+1}</span><h4>{x}</h4><ArrowUpRight/></div>)}</section>{p.type==='she'&&<section className="certificateScene"><div><h3>Learning should leave women with proof, practice and a stronger next step.</h3><p>Structured learning, applied reflection and visible evidence of completion.</p></div><img loading="lazy" decoding="async" src="/assets/img/cert.svg"/></section>}{p.type==='leadership'&&<LeadershipFaces/>}{p.type==='honours'&&<Honours/>}{p.type==='merch'&&<Store/>}<section className="ctaBand"><div><h3>{d.aside}</h3></div><Link to="/circle" className="pill lime">Start here <ArrowUpRight/></Link></section>{['funding','volunteer','honours','circle'].includes(p.type)&&<Application type={p.type}/>}</main></>}
function LeadershipFaces(){return <section className="leadershipFaces">{[['phillipa-aidoo.png','Phillipa Aidoo'],['asaa.jpeg','Asaa Gyebi-Adjei, PhD'],['ruby-damenshie-brown.jpg','Ruby Damenshie-Brown'],['h.jpg','Hamza Abubakar']].map(([im,n])=><article key={n}><img src={'/assets/img/team/'+im}/><div><span>WOMATE LEADERSHIP</span><h4>{n}</h4></div></article>)}</section>}
const MERCH_CHECKOUT_URL=import.meta.env.VITE_MERCH_CHECKOUT_URL||'';
const MERCH_ORDER_ENDPOINT=import.meta.env.VITE_MERCH_ORDER_ENDPOINT||'';
const merchProducts=[
 {id:'core-white',name:'Core White',price:60,front:'/assets/img/merch/12.png',back:'/assets/img/merch/15.png',copy:'A clean white WOMATE tee carrying the Women in Climate identity across the chest and the climate-action statement across the back.'},
 {id:'deep-green',name:'Deep Green',price:60,front:'/assets/img/merch/13.png',back:'/assets/img/merch/14.png',copy:'The deep-green WOMATE tee: a stronger field colour with the core identity in front and the climate-action statement behind.'}
];
function MerchandisePage(){
 const [product,setProduct]=useState(merchProducts[0]);
 const [view,setView]=useState('front');
 const [size,setSize]=useState('M');
 const [qty,setQty]=useState(1);
 const [checkoutOpen,setCheckoutOpen]=useState(false);
 const [status,setStatus]=useState('idle');
 const total=product.price*qty;
 const choose=(p)=>{setProduct(p);setView('front');setQty(1)};
 const pay=()=>{
   if(MERCH_CHECKOUT_URL){const u=new URL(MERCH_CHECKOUT_URL,window.location.origin);u.searchParams.set('product',product.name);u.searchParams.set('size',size);u.searchParams.set('quantity',String(qty));u.searchParams.set('amount',String(total));window.open(u.toString(),'_blank','noopener,noreferrer');return}
   setCheckoutOpen(true);
 };
 const submit=async(e)=>{e.preventDefault();const form=new FormData(e.currentTarget);const payload=Object.fromEntries(form.entries());Object.assign(payload,{product:product.name,size,quantity:qty,total});
   if(!MERCH_ORDER_ENDPOINT){const subject=encodeURIComponent('WOMATE Vault order · '+product.name);const body=encodeURIComponent(`Product: ${product.name}\nSize: ${size}\nQuantity: ${qty}\nTotal: GHS ${total}\n\nName: ${payload.name}\nPhone: ${payload.phone}\nDelivery location: ${payload.location}`);window.location.href=`mailto:womatead@gmail.com?subject=${subject}&body=${body}`;setStatus('ready');return}
   try{setStatus('sending');const r=await fetch(MERCH_ORDER_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});if(!r.ok)throw new Error();setStatus('sent')}catch{setStatus('error')}
 };
 return <>
  <section className="hero merchHero"><div className="heroTop"><div className="heroCopy"><h1>The Vault.</h1><div className="actions"><button className="pill lime" onClick={()=>document.getElementById('vault-shop')?.scrollIntoView({behavior:'smooth'})}>SHOP THE VAULT</button></div></div><div className="merchHeroStack"><img src="/assets/img/merch/12.png"/><img src="/assets/img/merch/13.png"/></div></div></section>
  <main className="merchPage" id="vault-shop">
   <section className="merchIntro"><span>WOMATE MERCHANDISE</span><div><h2>Wear the work.</h2><p>The Vault carries a small collection of WOMATE objects designed to make the community visible. The first release begins with two signature tees in the organisation’s core colours.</p></div><aside><b>GHS 60</b><small>per T-shirt</small></aside></section>
   <section className="vaultShop">
    <div className="vaultStage"><div className={'vaultImage '+(product.id==='deep-green'?'greenStage':'whiteStage')}><img src={view==='front'?product.front:product.back} alt={`${product.name} WOMATE T-shirt ${view}`}/><span>{view.toUpperCase()}</span></div><div className="vaultViewToggle"><button className={view==='front'?'active':''} onClick={()=>setView('front')}>Front</button><button className={view==='back'?'active':''} onClick={()=>setView('back')}>Back</button></div></div>
    <div className="vaultBuy"><span>THE VAULT · 01</span><h2>WOMATE T-SHIRT</h2><div className="vaultVariants">{merchProducts.map(p=><button key={p.id} className={product.id===p.id?'active':''} onClick={()=>choose(p)}><img src={p.front}/><div><b>{p.name}</b><small>GHS {p.price}</small></div></button>)}</div><p>{product.copy}</p><div className="vaultOption"><label>Size</label><div>{['S','M','L','XL','2XL'].map(x=><button key={x} className={size===x?'active':''} onClick={()=>setSize(x)}>{x}</button>)}</div></div><div className="vaultQty"><label>Quantity</label><div><button onClick={()=>setQty(Math.max(1,qty-1))}>-</button><strong>{qty}</strong><button onClick={()=>setQty(qty+1)}>+</button></div></div><div className="vaultTotal"><span>Total</span><strong>GHS {total}</strong></div><button className="pill lime vaultCheckout" onClick={pay}>BUY NOW <ArrowUpRight size={17}/></button><small className="vaultNote">Final fulfilment and delivery details are confirmed during checkout.</small></div>
   </section>
   <section className="vaultDetails"><article><span>01</span><h3>Two colours. One statement.</h3><p>Core White and Deep Green carry the same WOMATE identity with contrasting front and back treatments.</p></article><article><span>02</span><h3>Made to represent.</h3><p>For members, alumni, partners and supporters who want to carry the work beyond an event or programme.</p></article><article><span>03</span><h3>Small-batch release.</h3><p>The Vault starts deliberately small. Availability can be managed from your live fulfilment and payment workflow.</p></article></section>
  </main>
  {checkoutOpen&&<div className="vaultModal" role="dialog" aria-modal="true"><button className="vaultModalBackdrop" onClick={()=>setCheckoutOpen(false)} aria-label="Close"/><div className="vaultModalPanel"><div className="vaultModalHead"><div><span>THE VAULT</span><h2>Purchase request</h2></div><button onClick={()=>setCheckoutOpen(false)}><X/></button></div><div className="vaultOrderSummary"><img src={product.front}/><div><b>{product.name}</b><span>Size {size} · Qty {qty}</span><strong>GHS {total}</strong></div></div><form onSubmit={submit}><label>Full name<input name="name" required autoComplete="name"/></label><label>Email address<input name="email" type="email" required autoComplete="email"/></label><label>Phone / WhatsApp number<input name="phone" required autoComplete="tel"/></label><label>Delivery city / location<input name="location" required autoComplete="address-level2"/></label><textarea name="note" placeholder="Order note (optional)"/><button className="pill darkbtn" disabled={status==='sending'}>{status==='sending'?'Sending':'Continue order'}</button>{status==='sent'&&<small>Order request received.</small>}{status==='ready'&&<small>Your email app has been opened with the order details.</small>}{status==='error'&&<small>Could not send the order. Please try again.</small>}</form></div></div>}
 </>
}
function Store(){return null}
function DonationPage(){
 const donateUrl='https://paystack.shop/pay/donateadollar';
 const impact=[
 ['01','Research','Support women-centred climate research, evidence and knowledge that can shape better decisions.'],
 ['02','Climate','Keep foundational climate learning, community action and practical leadership opportunities accessible.'],
 ['03','Health','Strengthen programmes that connect climate resilience with wellbeing, care and dignity.'],
 ['04','Leadership','Help women access training, mentorship, visibility, professional pathways and opportunities to lead.']
 ];
 return <main className="donatePage">
  <section className="donateHero">
    <div className="donateHeroCopy">
      <h1>Back women-led climate leadership.</h1>
      <p>Support research, climate action, health and leadership programmes designed around women as actors, builders and decision-makers.</p>
      <div className="donateHeroActions">
        <a className="pill lime" href={donateUrl} target="_blank" rel="noreferrer">Make a donation <ArrowUpRight size={17}/></a>
        <a className="donateTextLink" href="#donate-impact">See where support goes</a>
      </div>
    </div>
    <div className="donateHeroVisual" aria-label="Women-led climate action">
      <img src="/assets/donate/fund-hero.png" alt="African woman holding a living climate landscape"/>
    </div>
  </section>
  <section className="donateStatement"><span>WHY GIVE</span><h2>Support that keeps access open and turns learning into leadership.</h2></section>
  <section className="donateImpactGrid" id="donate-impact">{impact.map(([n,title,copy])=><article key={n}><b>{n}</b><div><h3>{title}</h3><p>{copy}</p></div></article>)}</section>

  <section className="donateFinal"><div><span>BACK WOMEN-LED CLIMATE ACTION</span><h2>Help keep the first door open.</h2><p>Support research, climate action, health and leadership programmes designed around women as actors, builders and decision-makers.</p></div><a className="pill lime" href={donateUrl} target="_blank" rel="noreferrer">Make a donation <ArrowUpRight size={17}/></a></section>

<section className="donateFaq">
  <div className="donateFaqIntro"><span>DONATION FAQ</span><h2>Before you give.</h2><p>Clear answers about supporting WOMATE.</p></div>
  <div className="donateFaqList">
    <details><summary>What does my donation support?</summary><p>Donations support WOMATE’s work across climate learning, research, women’s leadership, wellbeing and community programmes.</p></details>
    <details><summary>Can I choose how much to give?</summary><p>Yes. You can choose an amount that is comfortable for you through WOMATE’s secure donation checkout.</p></details>
    <details><summary>Can organisations or partners support WOMATE?</summary><p>Yes. Organisations interested in larger, programme or strategic support can contact WOMATE through the partnership pathway.</p></details>
    <details><summary>Is a small donation still useful?</summary><p>Yes. Small contributions add up and help WOMATE widen access to programmes, learning and community resources.</p></details>
  </div>
</section>
<aside className="donateMicroCampaign" aria-label="Small donations matter">
  <span>START SMALL</span>
  <strong>Even GHC5 can join a bigger impact.</strong>
  <p>Small contributions, combined, help widen access to WOMATE programmes and resources.</p>
  <a href="https://paystack.shop/pay/donateadollar" target="_blank" rel="noreferrer">Give to WOMATE <ArrowUpRight size={15}/></a>
</aside></main>
}

function Application({type}){const[status,setStatus]=useState('idle');return <section className="application"><div><h3>{type==='honours'?'Tell us whose work deserves to be seen.':'Your next step starts here.'}</h3><p>Complete the short form. WOMATE will review your submission and follow up through the contact details you provide.</p></div><form className="premiumForm" onSubmit={e=>submitWomateForm(e,`${type} interest`,setStatus)}><label>Full name<input required name="name" autoComplete="name"/></label><label>Email address<input required name="email" type="email" autoComplete="email"/></label><label>Country<input name="country" autoComplete="country-name"/></label><label>Tell us briefly about your interest<textarea name="message"/></label><button className="pill darkbtn" disabled={status==='sending'}>{status==='sending'?'Sending':'Submit'} {status!=='sending'&&<ArrowUpRight/>}</button>{status==='success'&&<p role="status">Thank you. Your submission has been sent.</p>}{status==='error'&&<p role="alert">We could not send this. Please try again or email womatead@gmail.com.</p>}</form></section>}

function CircleWhatsAppWidget(){
 const[open,setOpen]=useState(true);
 const[choice,setChoice]=useState('');
 const options=[
  {label:'Join the community',message:'I would like to join the WOMATE Circle community.'},
  {label:'Access support',message:'I need help accessing a WOMATE Circle opportunity or resource.'},
  {label:'Professional enquiry',message:'I am contacting WOMATE about a professional or partnership enquiry.'}
 ];
 const launch=()=>{if(!choice)return;window.open('https://wa.me/233596430557?text='+encodeURIComponent(choice),'_blank','noopener,noreferrer')};
 return <div className={'circleWaShell '+(open?'isOpen':'')}>
 {open?<aside className="circleWaPanel" aria-label="WOMATE Circle Community Admin">
  <div className="circleWaHead"><div className="circleWaAvatar"><img src="/assets/circle/community-admin.png" alt="Community Admin"/></div><div><strong>Community Admin</strong><span>WOMATE Circle · WhatsApp</span></div><button type="button" className="circleWaClose" onClick={()=>setOpen(false)} aria-label="Close"></button></div>
  <div className="circleWaBody"><span className="circleWaToday">Today</span><div className="circleWaBubble">Hi, welcome to the WOMATE Circle. Please choose the reason you are contacting us.</div><span className="circleWaTime">Community Admin</span></div>
  <div className="circleWaCompose circleWaChoices"><div className="circleWaChoiceList">{options.map((o,i)=><button type="button" key={o.message} className={'circleWaChoice '+(choice===o.message?'active':'')} onClick={()=>setChoice(o.message)}><span>{String(i+1).padStart(2,'0')}</span><strong>{o.label}</strong></button>)}</div><button type="button" className="circleWaStart" disabled={!choice} onClick={launch}>Send on WhatsApp</button></div>
 </aside>:<button type="button" className="circleWaFab" onClick={()=>setOpen(true)} aria-label="Open WhatsApp"><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M19.11 17.21c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.19 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35z"/><path fill="currentColor" d="M16.02 3C8.84 3 3 8.82 3 15.98c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.75a13 13 0 0 0 6.33 1.61h.01C23.2 28.86 29 23.04 29 15.88 29 8.72 23.2 3 16.02 3zm0 23.67h-.01a10.8 10.8 0 0 1-5.51-1.51l-.4-.24-3.96 1.04 1.06-3.86-.26-.4a10.75 10.75 0 0 1-1.66-5.72c0-5.93 4.83-10.76 10.77-10.76 5.94 0 10.77 4.83 10.77 10.76 0 5.94-4.85 10.69-10.8 10.69z"/></svg></button>}
 </div>
}


function LegalPage({kind}){
const isPrivacy=kind==='privacy';
return <main className="legalPage" id="content">
<section className="legalHero">
 <div><span>WOMATE · LEGAL</span><h1>{isPrivacy?'Privacy Policy':'Terms of Service'}</h1></div>
 <div className="legalHeroMeta"><span>Effective</span><strong>12 September 2026</strong><span>Last updated</span><strong>12 September 2026</strong></div>
</section>
{isPrivacy?<PrivacyPolicy/>:<TermsOfService/>}
</main>
}

function PrivacyPolicy(){return <div className="legalLayout">
<aside className="legalAside"><span>PRIVACY AT WOMATE</span><p>We use personal information to run our programmes, communities, research, applications and digital services responsibly.</p><a href="mailto:womatead@gmail.com">Privacy enquiries</a></aside>
<article className="legalArticle">
<section><h2>1. About this policy</h2><p>This Privacy Policy explains how WOMATE (“WOMATE”, “we”, “us” or “our”) collects, uses, stores and shares personal information when you visit womate.org, use Canopy or other WOMATE digital services, apply to or participate in a programme, join a community, submit a nomination, volunteer, make a donation or payment, contact us, or otherwise interact with WOMATE.</p><p>WOMATE operates from Ghana and serves a wider African and global community. We aim to handle personal information fairly, transparently and only for legitimate purposes connected to our work.</p></section>
<section><h2>2. Information we may collect</h2><p>Depending on how you interact with WOMATE, we may collect your name, email address, telephone number, country or location, age or eligibility information, professional or educational information, organisation or role, application and programme responses, account details, learning progress, assignments, certificates, communications, nominations, volunteer information, feedback, photographs or other content you choose to submit.</p><p>We may also receive technical information such as browser and device information, IP address, pages visited, timestamps, referral information and basic security or diagnostic data generated when our website or digital services are used.</p></section>
<section><h2>3. How we use information</h2><p>We may use personal information to operate and improve WOMATE; assess applications and nominations; administer programmes, learning, certificates and communities; provide participant or member support; communicate programme, event and organisational information; process donations or payments; prevent misuse and protect our systems; maintain records; measure programme reach and impact; respond to enquiries; and comply with legal or regulatory obligations.</p><p>Where we use stories, photographs, testimonials or identifiable participant material publicly, we will rely on the permission, programme terms or other appropriate basis applicable to that use.</p></section>
<section><h2>4. Payments and Paystack</h2><p>Where a payment or donation is processed through Paystack or another authorised payment provider, payment information is handled through that provider’s systems. WOMATE may receive transaction information such as your name, email address, amount, payment status, reference and date so that we can reconcile the transaction and provide the relevant service or acknowledgement.</p><p>WOMATE does not intentionally collect or store your full payment-card number or card security code on its own website when the transaction is processed by the payment provider.</p></section>
<section><h2>5. When we share information</h2><p>We do not sell personal information. We may share information only where reasonably necessary with service providers that help us operate our website, communications, forms, learning systems, payment processing, cloud infrastructure or programme delivery; with authorised WOMATE team members and programme personnel who need it for their role; with partners where a programme requires it and appropriate safeguards apply; or where disclosure is required by law, regulation, a lawful request or the protection of people, rights and systems.</p><p>Some service providers may process information outside Ghana. Where this occurs, we take reasonable steps to use reputable providers and appropriate protections for the information involved.</p></section>
<section><h2>6. Canopy and programme information</h2><p>Canopy may store account information, enrolment status, module progress, quiz and assignment activity, submissions, feedback, communications, certificates and support or complaint records required to deliver the learning experience. Access is limited according to the responsibilities of learners and authorised WOMATE programme personnel.</p></section>
<section><h2>7. Cookies and similar technologies</h2><p>Our website and third-party services may use cookies, local storage or similar technologies that are necessary for sign-in, security, preferences, forms, embedded services or basic website operation. Where non-essential analytics or similar technologies are introduced, WOMATE will use them in accordance with applicable requirements.</p></section>
<section><h2>8. Retention</h2><p>We retain personal information only for as long as reasonably necessary for the purpose for which it was collected, programme administration, safeguarding legitimate organisational records, dispute resolution, financial or compliance obligations, or other lawful requirements. Retention periods may therefore differ by record type. Information that is no longer required may be deleted, anonymised or securely archived as appropriate.</p></section>
<section><h2>9. Security</h2><p>We use reasonable administrative, organisational and technical measures designed to protect personal information against unauthorised access, alteration, disclosure, loss or misuse. No internet or storage system can be guaranteed to be completely secure, so users should also protect their passwords and account access.</p></section>
<section><h2>10. Your choices and rights</h2><p>Subject to applicable law and the circumstances of the request, you may ask us to confirm whether we hold personal information about you, request access or correction, object to or ask us to restrict certain uses, withdraw consent where processing depends on consent, or request deletion where there is no continuing lawful reason for us to retain the information.</p><p>To make a privacy request, email <a href="mailto:womatead@gmail.com">womatead@gmail.com</a>. We may need to verify your identity before acting on a request. You may also have the right to raise a concern with Ghana’s Data Protection Commission.</p></section>
<section><h2>11. Children and eligibility</h2><p>WOMATE programmes may have their own age and eligibility requirements. Where a service is intended for adults, users must meet the stated requirement. If a programme permits participation by a minor, WOMATE may require appropriate parent, guardian or institutional consent where applicable.</p></section>
<section><h2>12. External links and services</h2><p>WOMATE pages may link to or embed services operated by third parties. Their privacy practices are governed by their own policies. We encourage you to review those policies before providing information directly to a third-party service.</p></section>
<section><h2>13. Changes to this policy</h2><p>We may update this Privacy Policy as our programmes, technology or legal obligations change. The current version will be published on this page with its effective or last-updated date. Material changes may also be communicated through an appropriate WOMATE channel.</p></section>
<section><h2>14. Contact</h2><p>For privacy questions or requests, contact WOMATE at <a href="mailto:womatead@gmail.com">womatead@gmail.com</a>. WOMATE is based in Accra, Ghana and works with communities and participants across Africa and beyond.</p></section>
</article></div>}

function TermsOfService(){return <div className="legalLayout">
<aside className="legalAside"><span>USING WOMATE</span><p>These terms apply to WOMATE websites, Canopy, programmes, applications, communities, donations and other digital services.</p><a href="mailto:womatead@gmail.com">Terms enquiries</a></aside>
<article className="legalArticle">
<section><h2>1. Acceptance of these terms</h2><p>These Terms of Service (“Terms”) govern your access to and use of womate.org, Canopy and other websites, applications, programme portals, communities and digital services operated by WOMATE (“Services”). By accessing or using a Service, creating an account, submitting an application or nomination, joining a programme or community, or completing a transaction through WOMATE, you agree to these Terms and any additional terms clearly presented for the relevant programme or transaction.</p><p>If you do not agree, you should not use the affected Service.</p></section>
<section><h2>2. About WOMATE</h2><p>WOMATE is a women-led climate organisation based in Accra, Ghana. Our work includes climate learning and leadership, community, research, women’s local climate knowledge, wellbeing, recognition, volunteering, funding-readiness support and related initiatives.</p></section>
<section><h2>3. Eligibility, applications and selection</h2><p>Some Services are open to the public while others have eligibility, application, selection, invitation, cohort, age, location or capacity requirements. Submission of an application, nomination, registration or expression of interest does not guarantee selection, funding, admission, certification, recognition, partnership or any other outcome.</p><p>You are responsible for providing accurate and current information. WOMATE may reject, withdraw or cancel access where eligibility requirements are not met, material information is false or misleading, programme integrity is compromised, or continued participation would create a safety, legal or operational concern.</p></section>
<section><h2>4. Accounts and Canopy</h2><p>Where an account is required, you are responsible for safeguarding your sign-in credentials and for activity carried out through your account. You must not share restricted accounts, impersonate another person, attempt to obtain another user’s access, or bypass programme, module, assessment or role restrictions.</p><p>Canopy learning access, module availability, assignment windows, assessment, feedback, certification and staff permissions may be governed by the published rules and schedule of the relevant cohort. Completion of individual activities does not by itself guarantee a certificate unless all applicable programme requirements are satisfied.</p></section>
<section><h2>5. Acceptable use</h2><p>You must use WOMATE Services lawfully and respectfully. You must not harass or threaten others; upload unlawful, deceptive, infringing or malicious material; interfere with the security or operation of a Service; scrape or harvest personal information without authorisation; attempt unauthorised access; distribute malware; misuse programme communities for spam or fraud; or use WOMATE branding in a way that falsely suggests endorsement, employment, partnership, selection or certification.</p></section>
<section><h2>6. Programme conduct and communities</h2><p>WOMATE may establish community, safeguarding, learning or event rules for particular programmes. Participants are expected to engage respectfully, protect confidential or sensitive information shared by others, and follow reasonable instructions from authorised programme personnel. WOMATE may moderate, restrict or remove access where conduct materially breaches these Terms or applicable programme rules.</p></section>
<section><h2>7. Your submissions and content</h2><p>You retain ownership of original content you submit to WOMATE unless a separate written agreement says otherwise. You confirm that you have the right to submit that content and that it does not unlawfully infringe another person’s rights.</p><p>Where you submit content for programme delivery, assessment, nomination, publication, campaign participation or community activity, you give WOMATE the limited permission reasonably necessary to receive, store, review, display and use that content for the stated purpose. Public use of identifiable stories, photographs, testimonials or creative work may be subject to additional consent, programme terms or an agreed release.</p></section>
<section><h2>8. WOMATE intellectual property</h2><p>WOMATE names, logos, programme identities, website design, original publications, learning materials, graphics and other original WOMATE content are owned by or licensed to WOMATE and are protected by applicable intellectual-property laws. You may use materials for the personal or programme purpose for which they are supplied, but may not commercially reproduce, sell, misrepresent, remove attribution from or create unauthorised derivative products from protected WOMATE materials.</p></section>
<section><h2>9. Payments, donations and pricing</h2><p>Where WOMATE charges a fee or accepts a donation, the applicable amount, currency and purpose will be shown before payment. Payments may be processed by Paystack or another authorised payment provider, and the provider may apply its own terms and security processes.</p><p>You are responsible for checking transaction details before confirming payment. A payment is considered successful only when the relevant payment provider and WOMATE records confirm the transaction.</p></section>
<section><h2>10. Cancellations and refunds</h2><p>Any programme-specific cancellation or refund conditions displayed at the point of registration or payment form part of these Terms. Unless a different policy is stated for a paid service, requests relating to an accidental duplicate charge, an incorrect amount, or a service WOMATE is unable to provide should be sent promptly to <a href="mailto:womatead@gmail.com">womatead@gmail.com</a> with the transaction reference.</p><p>Voluntary donations are generally final once successfully processed, except where a duplicate or erroneous transaction is verified, a refund is required by applicable law, or WOMATE determines that a refund is appropriate. Approved refunds will ordinarily be returned through the original payment method where practicable.</p></section>
<section><h2>11. Third-party services</h2><p>WOMATE may use or link to third-party platforms for payments, forms, communications, video, social media, learning or other functions. Those services are operated independently and may have their own terms and privacy policies. WOMATE is not responsible for third-party services outside its reasonable control.</p></section>
<section><h2>12. Availability and changes</h2><p>We work to keep our Services reliable, but we do not promise uninterrupted or error-free availability. WOMATE may maintain, improve, suspend, replace or discontinue a feature, programme or Service where reasonably necessary. Programme dates, speakers, delivery arrangements or content may also change where circumstances require, and material changes will be communicated through an appropriate channel.</p></section>
<section><h2>13. Educational and informational nature</h2><p>WOMATE learning, research, community and informational content is provided for education, capacity building and general information. Unless expressly agreed in writing, it is not legal, medical, financial, investment or other regulated professional advice, and participation does not guarantee employment, funding, income, accreditation or a particular professional outcome.</p></section>
<section><h2>14. Responsibility and limitation</h2><p>Nothing in these Terms excludes or limits liability that cannot lawfully be excluded. To the extent permitted by applicable law, WOMATE is not responsible for indirect or consequential loss arising from use of a Service, third-party systems, user-provided content, events outside our reasonable control, or reliance on general educational information. You remain responsible for your own decisions, devices, connectivity and lawful use of the Services.</p></section>
<section><h2>15. Suspension and termination</h2><p>WOMATE may suspend or terminate access where reasonably necessary to protect users, programme integrity, systems or legal compliance, including for serious or repeated breach of these Terms, fraud, misuse, unauthorised access or harmful conduct. Where appropriate, we may provide notice or an opportunity to address the issue.</p></section>
<section><h2>16. Privacy</h2><p>Our <Link to="/privacy">Privacy Policy</Link> explains how WOMATE handles personal information and forms part of the framework governing use of our Services.</p></section>
<section><h2>17. Governing law</h2><p>These Terms are governed by the laws of the Republic of Ghana, without limiting any mandatory rights you may have under applicable consumer or data-protection law. Where a dispute arises, the parties should first attempt in good faith to resolve it through direct communication before pursuing other remedies available under law.</p></section>
<section><h2>18. Changes and contact</h2><p>WOMATE may update these Terms when our Services, programmes or legal obligations change. The current version will be published here with the effective or last-updated date. For questions about these Terms, contact <a href="mailto:womatead@gmail.com">womatead@gmail.com</a>.</p></section>
</article></div>}

function Footer({compact=false}){return <footer className="globalFooter">{!compact&&<div className="footerLead"><div className="footerIdentity"><img src="/assets/img/logo.svg" alt="WOMATE"/><h3>Driving inclusive climate action with technology.</h3></div><div className="footerAction"><span>ABOUT WOMATE</span><p>Meet the Africa-rooted, women-led organisation connecting climate knowledge, technology, research, community and leadership across Africa and Asia.</p><Link to="/leadership" className="footerCta">About WOMATE <ArrowUpRight size={18}/></Link></div></div>}<div className="footerDirectory"><div className="footerOffice"><span className="footerLabel">GLOBAL NETWORK</span><strong>Accra, Ghana<br/>Africa · connected globally</strong><a href="mailto:womatead@gmail.com">womatead@gmail.com</a><a href="https://www.linkedin.com/company/womeninclimategh" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13}/></a></div><div><span className="footerLabel">PROGRAMMES</span><Link to="/she-leads">She Leads Africa</Link><Link to="/talent-discovery">Talent Discovery</Link><Link to="/voices-impact">Voices &amp; Impact</Link><Link to="/she-leads/asia">She Leads Asia · 2027</Link><Link to="/courses">Courses</Link><Link to="/wok-action">WoK Action</Link><Link to="/circle">The WOMATE Circle</Link><Link to="/research">Research</Link><Link to="/publications">Publications</Link><Link to="/resilient-minds">Resilient Minds</Link><Link to="/honours">Climate Honours</Link></div><div><span className="footerLabel">ORGANISATION</span><Link to="/leadership">About WOMATE</Link><Link to="/funding">Funding support</Link><Link to="/womateer">WOMATEER</Link><Link to="/merchandise">The Vault</Link></div><div><span className="footerLabel">TAKE PART</span><Link to="/donate">Donate</Link><Link to="/circle">Join the community</Link><Link to="/honours">Nominate a leader</Link><Link to="/womateer">Volunteer</Link></div></div><div className="footerBottom"><span>© 2026 WOMATE · Women in Climate</span><div><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms of Service</Link></div><span>Women leading climate action.</span></div></footer>}
const uiPolish=`
:root{--motion-fast:180ms;--motion-ui:260ms;--motion-scene:420ms;--ease-womate:cubic-bezier(.2,.75,.25,1);--focus:#c6ff52;--field-h:50px}
html{scroll-behavior:smooth}body{overflow-x:hidden}button,a,input,select,textarea{transition:border-color var(--motion-fast) var(--ease-womate),background-color var(--motion-fast) var(--ease-womate),color var(--motion-fast) var(--ease-womate),transform var(--motion-fast) var(--ease-womate),box-shadow var(--motion-fast) var(--ease-womate)}
button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:3px solid var(--focus);outline-offset:3px}
button,.pill,.navTrigger,.menu{min-height:44px}.pill:active,button:active{transform:translateY(1px)}
img{max-width:100%}.premiumForm,label{min-width:0}.premiumForm label,.partner form label,.circleInquiry form label,.healInquiry form label,.healNativeGuardian>label:not(.guardianConsent),.leadershipPartner form label,.womateerInquiry form label,.fundingForm form>label:not(.fundingConsent),.vaultModalPanel form label{display:grid;gap:8px;font-size:12px;font-weight:750;letter-spacing:.055em}
input,select,textarea{width:100%;min-height:var(--field-h);font:inherit}textarea{min-height:118px;resize:vertical}
.megaIntro p{display:none}.megaMenu small{line-height:1.35}.megaMenu a{min-height:44px}
.program,.voiceCard,.sheRecruitCard,.circleTier,.healTier{transition:transform var(--motion-ui) var(--ease-womate),box-shadow var(--motion-ui) var(--ease-womate)}
@media(hover:hover){.program:hover,.sheRecruitCard:hover{transform:translateY(-4px)}.voiceCard:hover{transform:translateY(-2px)}}
@media(max-width:768px){.heroTop{min-height:auto}.actions{gap:10px}.actions .pill{min-height:48px}.programGrid,.circleTierGrid,.healTierGrid,.fundingSupportGrid{grid-template-columns:1fr!important}.partner,.researchInquiry,.healInquiry,.leadershipPartner,.womateerInquiry{grid-template-columns:1fr!important}.megaMenu{display:none!important}}
@media(max-width:430px){.heroCopy h1{font-size:clamp(42px,13vw,64px)}.actions{width:100%;align-items:stretch}.actions .pill{width:100%;justify-content:center}.statbar{grid-template-columns:repeat(2,1fr)!important}.footerDirectory{grid-template-columns:1fr!important}.footerBottom{gap:14px;align-items:flex-start!important}}


/* GLOBAL · WoK + Research icon navigation. Kept outside route components so styles render on every page. */
.wokPillars.iconPillarSection,
.researchServices.iconPillarSection{
  padding:clamp(54px,6vw,82px) clamp(18px,5vw,72px) clamp(60px,7vw,92px)!important;
  background:linear-gradient(180deg,#f5f8f6 0%,#fff 100%)!important;
}
.wokPillars.iconPillarSection .iconPillarHead,
.researchServices.iconPillarSection .iconPillarHead{
  display:block!important;width:100%!important;max-width:1100px!important;
  margin:0 auto clamp(28px,4vw,44px)!important;padding:0!important;
  text-align:center!important;grid-template-columns:none!important;
}
.wokPillars.iconPillarSection .iconPillarHead>span,
.researchServices.iconPillarSection .iconPillarHead>span{
  display:block!important;margin:0 0 10px!important;padding:0!important;
  font-family:inherit!important;font-size:10px!important;line-height:1.2!important;
  font-weight:800!important;letter-spacing:.17em!important;text-transform:uppercase!important;color:#6c8b89!important;
}
.wokPillars.iconPillarSection .iconPillarHead h2,
.researchServices.iconPillarSection .iconPillarHead h2{
  display:block!important;margin:0 auto!important;padding:0!important;
  max-width:15ch!important;font-family:inherit!important;
  font-size:clamp(40px,5.1vw,70px)!important;line-height:.98!important;
  letter-spacing:-.048em!important;font-weight:700!important;color:#0e4d4a!important;
  text-wrap:balance!important;
}
.wokPillars.iconPillarSection .iconPillarTray,
.researchServices.iconPillarSection .iconPillarTray{
  width:100%!important;max-width:1240px!important;margin:0 auto!important;
  padding:clamp(18px,2vw,26px)!important;border:1px solid rgba(14,77,74,.08)!important;
  border-radius:34px!important;background:rgba(255,255,255,.82)!important;
  box-shadow:0 20px 60px rgba(6,58,55,.065)!important;backdrop-filter:blur(12px)!important;
}
.wokPillars.iconPillarSection .iconPillarGrid,
.researchServices.iconPillarSection .iconPillarGrid{
  display:grid!important;width:100%!important;gap:10px!important;
}
.wokPillars.iconPillarSection .iconPillarGrid.six{grid-template-columns:repeat(6,minmax(0,1fr))!important}
.researchServices.iconPillarSection .iconPillarGrid.eight{grid-template-columns:repeat(8,minmax(0,1fr))!important}
.wokPillars.iconPillarSection button.iconPillarCard,
.researchServices.iconPillarSection button.iconPillarCard{
  appearance:none!important;-webkit-appearance:none!important;
  position:relative!important;min-width:0!important;width:100%!important;min-height:150px!important;
  margin:0!important;padding:18px 10px 16px!important;border:0!important;outline:0!important;
  border-radius:24px!important;background:transparent!important;color:#0e4d4a!important;
  box-shadow:none!important;cursor:pointer!important;display:flex!important;flex-direction:column!important;
  align-items:center!important;justify-content:center!important;gap:13px!important;text-align:center!important;
  font:inherit!important;line-height:1!important;overflow:visible!important;
}
.wokPillars.iconPillarSection button.iconPillarCard:hover,
.wokPillars.iconPillarSection button.iconPillarCard:focus-visible,
.researchServices.iconPillarSection button.iconPillarCard:hover,
.researchServices.iconPillarSection button.iconPillarCard:focus-visible{
  transform:translateY(-3px)!important;background:rgba(14,77,74,.035)!important;box-shadow:none!important;
}
.wokPillars.iconPillarSection .iconPillarNo,
.researchServices.iconPillarSection .iconPillarNo{
  position:absolute!important;top:12px!important;left:14px!important;display:block!important;
  font-size:9px!important;line-height:1!important;font-weight:850!important;letter-spacing:.15em!important;color:#77918f!important;
}
.wokPillars.iconPillarSection .iconPillarGlyph,
.researchServices.iconPillarSection .iconPillarGlyph{
  width:70px!important;height:70px!important;flex:0 0 70px!important;border-radius:22px!important;
  display:grid!important;place-items:center!important;background:#edf5f1!important;color:#0e4d4a!important;
  box-shadow:0 10px 28px rgba(6,58,55,.07)!important;
}
.wokPillars.iconPillarSection .iconPillarCard:nth-child(2) .iconPillarGlyph,
.researchServices.iconPillarSection .iconPillarCard:nth-child(2) .iconPillarGlyph{background:#f1edf8!important}
.wokPillars.iconPillarSection .iconPillarCard:nth-child(3) .iconPillarGlyph,
.researchServices.iconPillarSection .iconPillarCard:nth-child(3) .iconPillarGlyph{background:#eaf4ec!important}
.wokPillars.iconPillarSection .iconPillarCard:nth-child(4) .iconPillarGlyph,
.researchServices.iconPillarSection .iconPillarCard:nth-child(4) .iconPillarGlyph{background:#f7efe4!important}
.wokPillars.iconPillarSection .iconPillarCard:nth-child(5) .iconPillarGlyph,
.researchServices.iconPillarSection .iconPillarCard:nth-child(5) .iconPillarGlyph{background:#e8f2f2!important}
.wokPillars.iconPillarSection .iconPillarCard:nth-child(6) .iconPillarGlyph,
.researchServices.iconPillarSection .iconPillarCard:nth-child(6) .iconPillarGlyph{background:#eff6df!important}
.wokPillars.iconPillarSection button.iconPillarCard:hover .iconPillarGlyph,
.wokPillars.iconPillarSection button.iconPillarCard:focus-visible .iconPillarGlyph,
.researchServices.iconPillarSection button.iconPillarCard:hover .iconPillarGlyph,
.researchServices.iconPillarSection button.iconPillarCard:focus-visible .iconPillarGlyph{
  transform:scale(1.06)!important;background:#c6ff52!important;box-shadow:0 14px 32px rgba(6,58,55,.12)!important;
}
.wokPillars.iconPillarSection button.iconPillarCard strong,
.researchServices.iconPillarSection button.iconPillarCard strong{
  display:block!important;margin:0!important;padding:0!important;max-width:13ch!important;
  font-family:inherit!important;font-size:14px!important;line-height:1.08!important;font-weight:700!important;
  letter-spacing:-.02em!important;color:#0e4d4a!important;
}
.wokPillars.iconPillarSection .iconPillarHint,
.researchServices.iconPillarSection .iconPillarHint{
  display:block!important;margin:18px auto 0!important;padding:0!important;text-align:center!important;
  font-size:10px!important;line-height:1.2!important;font-weight:600!important;letter-spacing:.13em!important;
  text-transform:uppercase!important;color:#78918f!important;
}
.iconPillarModal{position:fixed!important;inset:0!important;z-index:9999!important;display:grid!important;place-items:center!important;padding:18px!important}
.iconPillarBackdrop{position:absolute!important;inset:0!important;border:0!important;background:rgba(2,30,29,.78)!important;backdrop-filter:blur(12px)!important}
.iconPillarDialog{position:relative!important;z-index:1!important;width:min(700px,94vw)!important;padding:clamp(32px,5vw,58px)!important;border-radius:32px!important;background:#083f3e!important;color:#fff!important;box-shadow:0 36px 100px rgba(0,0,0,.4)!important;border:1px solid rgba(198,255,82,.18)!important}
.iconPillarDialog:before{content:'';position:absolute;left:0;top:36px;width:5px;height:68px;border-radius:0 5px 5px 0;background:#c6ff52}
.iconPillarDialog>button{position:absolute!important;top:16px!important;right:16px!important;width:42px!important;height:42px!important;min-height:42px!important;padding:0!important;border-radius:50%!important;border:1px solid rgba(255,255,255,.16)!important;background:rgba(255,255,255,.07)!important;color:#fff!important;display:grid!important;place-items:center!important}
.iconPillarDialogIcon{width:58px!important;height:58px!important;border-radius:18px!important;display:grid!important;place-items:center!important;background:#c6ff52!important;color:#083f3e!important;margin-bottom:22px!important}
.iconPillarDialog>span{font-size:11px!important;font-weight:850!important;letter-spacing:.16em!important;color:#c6ff52!important}
.iconPillarDialog h3{margin:14px 46px 18px 0!important;font-size:clamp(34px,6vw,58px)!important;line-height:.96!important;letter-spacing:-.045em!important;max-width:14ch!important;color:#fff!important}
.iconPillarDialog p{margin:0!important;max-width:54ch!important;font-size:clamp(15px,1.6vw,18px)!important;line-height:1.7!important;color:rgba(255,255,255,.82)!important}
.iconPillarDialogTags{display:flex!important;flex-wrap:wrap!important;gap:8px!important;margin-top:24px!important}
.iconPillarDialogTags span{padding:8px 11px!important;border-radius:999px!important;background:rgba(255,255,255,.08)!important;border:1px solid rgba(255,255,255,.12)!important;color:#fff!important;font-size:11px!important;letter-spacing:.02em!important}
@media(max-width:1100px){
 .wokPillars.iconPillarSection .iconPillarGrid.six,
 .researchServices.iconPillarSection .iconPillarGrid.eight{grid-template-columns:repeat(4,minmax(0,1fr))!important}
}
@media(max-width:760px){
 .wokPillars.iconPillarSection,.researchServices.iconPillarSection{padding:46px 16px 58px!important}
 .wokPillars.iconPillarSection .iconPillarHead,.researchServices.iconPillarSection .iconPillarHead{text-align:left!important;margin-bottom:24px!important}
 .wokPillars.iconPillarSection .iconPillarHead h2,.researchServices.iconPillarSection .iconPillarHead h2{margin-left:0!important;font-size:clamp(34px,9vw,48px)!important;max-width:16ch!important}
 .wokPillars.iconPillarSection .iconPillarTray,.researchServices.iconPillarSection .iconPillarTray{padding:11px!important;border-radius:25px!important}
 .wokPillars.iconPillarSection .iconPillarGrid.six,.researchServices.iconPillarSection .iconPillarGrid.eight{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:5px!important}
 .wokPillars.iconPillarSection button.iconPillarCard,.researchServices.iconPillarSection button.iconPillarCard{min-height:116px!important;border-radius:18px!important;padding:15px 8px 12px!important}
 .wokPillars.iconPillarSection .iconPillarGlyph,.researchServices.iconPillarSection .iconPillarGlyph{width:56px!important;height:56px!important;flex-basis:56px!important;border-radius:17px!important}
 .wokPillars.iconPillarSection button.iconPillarCard strong,.researchServices.iconPillarSection button.iconPillarCard strong{font-size:12px!important}
 .iconPillarDialog{border-radius:24px!important;padding:28px 22px 30px!important}
}

@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}.voiceTrack{animation:none!important}}
`;
function UIPolish(){return <style>{uiPolish}</style>}


const deepRepairStyles=`
@media(max-width:900px){
.mobileNavCategorised{position:fixed!important;inset:0!important;z-index:9998!important;background:#f8faf8!important;padding:18px 20px 28px!important;overflow-y:auto!important;display:block!important}
.mobileNavTop{display:flex;align-items:center;justify-content:space-between;padding:4px 0 18px;border-bottom:1px solid rgba(14,77,74,.13)}
.mobileNavTop>span{font-size:10px;font-weight:850;letter-spacing:.16em;color:#6d8886}
.mobileNavTop button{width:38px;height:38px;border:1px solid rgba(14,77,74,.14);border-radius:50%;background:#fff;color:#0e4d4a;display:grid;place-items:center}
.mobileNavGroup{padding:20px 0 10px;border-bottom:1px solid rgba(14,77,74,.11)}
.mobileNavLabel{display:block;margin:0 0 8px;font-size:9px;font-weight:850;letter-spacing:.16em;color:#819694}
.mobileNavGroup a{display:flex!important;align-items:center!important;justify-content:space-between!important;padding:10px 0!important;border:0!important;font-size:17px!important;font-weight:700!important;letter-spacing:-.02em!important;color:#0e4d4a!important;text-decoration:none!important}
.mobileNavGroup a svg{opacity:.45}.mobileDonate{display:flex!important;align-items:center!important;justify-content:space-between!important;margin-top:22px!important;padding:15px 18px!important;border-radius:999px!important;background:#c6ff52!important;color:#0e4d4a!important;font-weight:850!important;text-decoration:none!important}
}
.donatePage{background:#f6f5ef;color:#103f3c;min-height:70vh}
.donateHero{min-height:76vh;padding:clamp(120px,14vw,190px) clamp(24px,6vw,96px) 80px;background:#0E4D4A;color:#fff;display:grid;grid-template-columns:minmax(0,1.35fr) minmax(300px,.65fr);gap:clamp(44px,8vw,120px);align-items:end}
.donateHeroCopy{max-width:850px}.donateHeroCopy>span,.donatePromise>span,.donateStatement>span,.donateModel>div>span,.donateFinal span{font-size:11px;letter-spacing:.18em;font-weight:800}
.donateHero h1{font-size:clamp(48px,7vw,102px);line-height:.94;letter-spacing:-.055em;margin:18px 0 28px;max-width:980px}.donateHeroCopy>p{font-size:clamp(18px,2vw,24px);line-height:1.55;max-width:760px;color:rgba(255,255,255,.82)}
.donateHeroActions{display:flex;align-items:center;gap:24px;flex-wrap:wrap;margin-top:34px}.donateTextLink{color:#fff;display:inline-flex;align-items:center;gap:5px;font-weight:750;text-decoration:none}
.donatePromise{border-top:1px solid rgba(255,255,255,.45);padding-top:22px}.donatePromise strong{font-size:clamp(28px,3vw,43px);line-height:1.08;display:block;margin:18px 0}.donatePromise p{color:rgba(255,255,255,.72);line-height:1.65}
.donateStatement{padding:100px clamp(24px,6vw,96px) 58px;display:grid;grid-template-columns:.45fr 1.55fr;gap:40px}.donateStatement h2{font-size:clamp(38px,5vw,72px);line-height:1.02;letter-spacing:-.045em;margin:0;max-width:1050px}
.donateImpactGrid{padding:0 clamp(24px,6vw,96px) 110px;display:grid;grid-template-columns:repeat(2,1fr);border-top:1px solid rgba(14,77,74,.18)}.donateImpactGrid article{display:grid;grid-template-columns:60px 1fr;gap:22px;padding:38px 26px 38px 0;border-bottom:1px solid rgba(14,77,74,.18)}.donateImpactGrid article:nth-child(odd){border-right:1px solid rgba(14,77,74,.18)}.donateImpactGrid article:nth-child(even){padding-left:32px}.donateImpactGrid h3{font-size:clamp(24px,2.4vw,36px);margin:0 0 12px}.donateImpactGrid p{margin:0;line-height:1.7;color:#466b68}
.donateModel{padding:110px clamp(24px,6vw,96px);background:#C6FF52;display:grid;grid-template-columns:.7fr 1.3fr;gap:70px}.donateModel h2{font-size:clamp(40px,5vw,72px);line-height:1;letter-spacing:-.045em;margin:18px 0 0}.donateModelRail{border-top:1px solid rgba(14,77,74,.35)}.donateModelRail article{display:grid;grid-template-columns:100px 1fr 1fr;gap:20px;padding:24px 0;border-bottom:1px solid rgba(14,77,74,.35)}.donateModelRail h3{margin:0}.donateModelRail p{margin:0;color:#315c58}
.donateFinal{padding:90px clamp(24px,6vw,96px);background:#072f2d;color:#fff;display:grid;grid-template-columns:1.2fr .8fr;gap:60px;align-items:end}.donateFinal h2{font-size:clamp(48px,6vw,86px);line-height:.98;letter-spacing:-.05em;margin:14px 0 18px}.donateFinal p{color:rgba(255,255,255,.72);font-size:18px}
@media(max-width:850px){.donateHero,.donateStatement,.donateModel,.donateFinal{grid-template-columns:1fr}.donateImpactGrid{grid-template-columns:1fr}.donateImpactGrid article:nth-child(odd){border-right:0}.donateImpactGrid article:nth-child(even){padding-left:0}.donateModelRail article{grid-template-columns:80px 1fr}.donateModelRail p{grid-column:2}}
`;
function DeepRepairStyles(){return <style>{deepRepairStyles}</style>}
class CanopyRuntimeBoundary extends React.Component {
 constructor(props){super(props);this.state={error:null};}
 static getDerivedStateFromError(error){return {error};}
 componentDidCatch(error,info){console.error('WOMATE Canopy rendering failed:',error,info);}
 componentDidUpdate(previousProps){
  if(previousProps.path!==this.props.path&&this.state.error)this.setState({error:null});
 }
 render(){
  if(!this.state.error)return this.props.children;
  return <main role="alert" style={{minHeight:'70vh',display:'grid',placeItems:'center',padding:'32px 20px',background:'#f8fbf8',color:'#073b39'}}>
   <section style={{maxWidth:520,width:'100%',padding:32,borderRadius:20,background:'#fff',boxShadow:'0 12px 48px #073b3914'}}>
    <h1 style={{fontSize:28,margin:'0 0 12px'}}>Canopy couldn't finish opening.</h1>
    <p style={{lineHeight:1.6}}>Your account and learning records are safe. Refresh the page to reload the learning workspace, or return to sign in.</p>
    <p style={{fontSize:13,opacity:.8,overflowWrap:'anywhere'}}>Error: {String(this.state.error?.message||'Unexpected loading error')}</p>
    <div style={{display:'flex',flexWrap:'wrap',gap:12,marginTop:20}}>
     <button type="button" onClick={()=>window.location.reload()} style={{padding:'12px 18px',background:'#073b39',color:'#fff',border:'none',borderRadius:10,cursor:'pointer'}}>Reload Canopy</button>
     <a href="/canopy/login" style={{padding:'12px 18px',color:'#073b39'}}>Go to sign in</a>
    </div>
   </section>
  </main>;
 }
}
function PublicRouteLoading(){return <main role="status" aria-live="polite" style={{minHeight:'45vh',display:'grid',placeItems:'center',color:'#0E4D4A'}}>Opening page…</main>}
class PublicRouteBoundary extends React.Component{
 constructor(props){super(props);this.state={failed:false}}
 static getDerivedStateFromError(){return {failed:true}}
 render(){return this.state.failed?<main role="alert" style={{padding:'3rem 1rem',textAlign:'center'}}><h2>Page could not load.</h2><button className="pill lime" onClick={()=>window.location.reload()}>Reload page</button></main>:this.props.children}
}
function PublicRouteReady({path}){useEffect(()=>{if(!window.location.hash)return;const id=requestAnimationFrame(()=>{try{document.getElementById(decodeURIComponent(window.location.hash.slice(1)))?.scrollIntoView({block:'start',behavior:'auto'})}catch{}});return()=>cancelAnimationFrame(id)},[path]);return null}
function App(){
const normalizePath=()=>window.location.pathname.replace(/\/$/,'')||'/';
const[path,setPath]=useState(normalizePath);

useEffect(()=>{
 const commitRoute=nextPath=>{
  const next=new URL(nextPath||normalizePath(),window.location.origin).pathname.replace(/\/$/,'')||'/';
  flushSync(()=>setPath(current=>current===next?current:next));
 };

 const handlePopState=()=>commitRoute();
 const handleAppNavigate=e=>commitRoute(e?.detail?.path||normalizePath());
 const handlePageShow=()=>commitRoute(normalizePath());
 const handleVisibility=()=>{if(document.visibilityState==='visible')commitRoute(normalizePath())};

 const handleInternalNavigation=e=>{
  if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  const anchor=e.target?.closest?.('a[href]');
  if(!anchor||anchor.hasAttribute('download'))return;
  const target=anchor.getAttribute('target');
  if(target&&target!=='_self')return;

  const href=anchor.getAttribute('href');
  if(!href||href.startsWith('#')||href.startsWith('mailto:')||href.startsWith('tel:')||href.startsWith('javascript:'))return;

  let url;
  try{url=new URL(anchor.href,window.location.href)}catch{return}
  if(url.origin!==window.location.origin)return;

  const nextPath=(url.pathname.replace(/\/$/,'')||'/');
  // /selected has its own standalone boot path and must perform a real document navigation.
  if(nextPath==='/selected'||nextPath==='/talent-profiles.html')return;

  e.preventDefault();

  const next=url.pathname+url.search+url.hash;
  const current=window.location.pathname+window.location.search+window.location.hash;
  if(next!==current)window.history.pushState({},'',next);

  // Commit the destination during the click itself so the previous page never
  // gets a paint cycle after the URL has already changed.
  commitRoute(nextPath);

  if(url.hash){
   requestAnimationFrame(()=>requestAnimationFrame(()=>{
    const el=document.getElementById(decodeURIComponent(url.hash.slice(1)));
    if(el)el.scrollIntoView({behavior:'smooth',block:'start'});
   }));
  }else{
   window.scrollTo({top:0,left:0,behavior:'auto'});
  }
 };

 const previousRestoration=window.history.scrollRestoration;
 window.history.scrollRestoration='manual';
 window.addEventListener('popstate',handlePopState);
 window.addEventListener('pageshow',handlePageShow);
 document.addEventListener('visibilitychange',handleVisibility);
 window.addEventListener('womate:navigate',handleAppNavigate);
 // Capture-phase interception prevents the browser or a nested router from
 // briefly rendering an intermediate route first.
 document.addEventListener('click',handleInternalNavigation,true);
 return()=>{
  window.history.scrollRestoration=previousRestoration;
  window.removeEventListener('popstate',handlePopState);
  window.removeEventListener('pageshow',handlePageShow);
  document.removeEventListener('visibilitychange',handleVisibility);
  window.removeEventListener('womate:navigate',handleAppNavigate);
  document.removeEventListener('click',handleInternalNavigation,true);
 };
},[]);

useEffect(()=>{
 if(!window.location.hash)window.scrollTo({top:0,left:0,behavior:'auto'});
},[path]);

let p=path.startsWith('/publications/')?pages['/publications']:(pages[path]||pages['/']);
if(path==='/she-leads/asia/contribute')return <PublicRouteBoundary key={path}><React.Suspense fallback={<PublicRouteLoading/>}><AsiaContribute/></React.Suspense></PublicRouteBoundary>;
if(path==='/she-leads/selection-card')return <PublicRouteBoundary key={path}><React.Suspense fallback={<PublicRouteLoading/>}><SelectionScratchCard/></React.Suspense></PublicRouteBoundary>;
if(path==='/verify')return <React.Suspense fallback={<div role='status'>Opening WOMATE verification…</div>}><VerifyCertificate/></React.Suspense>;
if(path==='/canopy'||path.startsWith('/canopy/'))return <CanopyRuntimeBoundary path={path}><React.Suspense fallback={<main role='status' aria-live='polite' style={{minHeight:'65vh',display:'grid',placeItems:'center',color:'#0E4D4A'}}>Loading Canopy...</main>}><CanopyApp path={path}/></React.Suspense></CanopyRuntimeBoundary>;
const publicTalent=path==='/talent'||path==='/talent-discovery'||path.startsWith('/talent/');
const publicLearning=path==='/courses'||path.startsWith('/courses/');
const teamPathRole=path.startsWith('/she-leads/asia/')?path.split('/')[3]:'';
const teamRole=teamPathRole==='host'?'hosts':teamPathRole;
const retiredAsiaFellow=path==='/she-leads/asia/fellows';
const publicTeam=['coordinators','speakers','hosts','partners'].includes(teamRole)&&path==='/she-leads/asia/'+teamPathRole;
const publicAdmissions=path==='/she-leads/asia/apply'||path==='/she-leads/asia/application'||path==='/she-leads/apply'||path==='/she-leads/application';
const publicationDetail=path.startsWith('/publications/');
return <>
{!publicTalent&&!publicLearning&&!publicationDetail&&!publicTeam&&<PageSEO path={path}/>}<UIPolish/><DeepRepairStyles/>
<Header/>
<PublicRouteBoundary key={path}><React.Suspense fallback={<PublicRouteLoading/>}>
{retiredAsiaFellow?<main className="atr-page"><section className="atr-hero"><div><h1>Learning Fellow recruitment has closed.</h1><p>The role is now combined with Learning Experience Coordinator for verified WOMATE alumni.</p><a href="/she-leads/asia/coordinators">Internal alumni pathway</a></div></section></main>:publicTeam?<AsiaTeamRecruitment key={teamRole} role={teamRole}/>:publicTalent?<PublicTalentDiscovery/>:publicLearning?<WomateLearningPages key={path} path={path} submitForm={submitWomateForm}/>:publicAdmissions?<SheLeadsApplication key={path.startsWith('/she-leads/asia')?'asia':'africa'} cohortKey={path.startsWith('/she-leads/asia')?'she-leads-asia-c1-2027':'she-leads-climate-c3-2027'}/>:p.type==='voices'?<VoicesImpactPage/>:p.type==='home'?<Home/>:p.type==='she'?<SheLeads/>:p.type==='asia'?<SheLeadsAsia HeroVisual={HeroVisual}/>:p.type==='wok'?<WokAction/>:p.type==='research'?<ResearchPage/>:p.type==='publications'?<PublicationsPage/>:p.type==='circle'?<CirclePage/>:p.type==='minds'?<ResilientMinds/>:p.type==='honours'?<HonoursPage/>:p.type==='leadership'?<LeadershipPage/>:p.type==='volunteer'?<WomateerPage/>:p.type==='merch'?<MerchandisePage/>:p.type==='funding'?<FundingPage/>:p.type==='donate'?<DonationPage/>:p.type==='privacy'?<LegalPage kind="privacy"/>:p.type==='terms'?<LegalPage kind="terms"/>:<Standard p={p}/>}
<PublicRouteReady path={path}/></React.Suspense></PublicRouteBoundary>
{(path==='/'||path==='/she-leads')&&<VoicesDrawer/>}
<Footer compact={path==='/she-leads/asia'}/>
<NewsletterSignupPopup enabled={!publicTeam&&!publicAdmissions&&!publicationDetail&&path!=='/privacy'&&path!=='/terms'}/>
</>
}

createRoot(document.getElementById('root')).render(
<React.StrictMode>
<HelmetProvider>
<App/>
</HelmetProvider>
</React.StrictMode>
);







}
