import React,{useEffect,useState} from 'react';
import {Search,ChevronRight,ClipboardCheck,BookOpen,GraduationCap,UsersRound,Globe2,BriefcaseBusiness,ShieldCheck,BarChart3,Layers} from 'lucide-react';
import './CanopyAdminNavigation.css';
const groups=[
 ['Programme operations',ClipboardCheck,['','admissions','schedule-2027','access']],
 ['Academic management',BookOpen,['reviews','attendance','communications','reminders','complaints','inactivity-2026','inactivity-2027']],
 ['Graduation & alumni',GraduationCap,['certificates','credentials','graduation-2026','graduation-2027','alumni-checkins','graduate-placements']],
 ['Talent Discovery',UsersRound,['talent','talent-collaborations','talent-finance','spotlight']],
 ['Climate Missions',Globe2,['missions','mission-mentorship']],
 ['Opportunities & funding',BriefcaseBusiness,['opportunities','funding']],
 ['Team management',ShieldCheck,['team-access','asia-team-recruitment','selection-codes']],
 ['Learning & growth',Layers,['courses','asia-interest','rollover-2027']],
 ['Reports',BarChart3,['reports']]
];
const url=s=>'/canopy/manage'+(s?'/'+s:'');
export default function CanopyAdminNavigation({items,path,onNavigate}){
 const [query,setQuery]=useState('');
 const [expanded,setExpanded]=useState({});
 const known=new Set(groups.flatMap(g=>g[2].map(url)));
 const extra=items.filter(([p])=>!known.has(p));
 const sections=[...groups.map(([label,Icon,keys])=>({label,Icon,links:keys.map(k=>items.find(([p])=>p===url(k))).filter(Boolean)})),{label:'Other operations',Icon:Layers,links:extra}].filter(g=>g.links.length);
 useEffect(()=>{const current=sections.find(g=>g.links.some(([p])=>p===path));if(current)setExpanded(x=>({...x,[current.label]:true}))},[path]);
 const q=query.trim().toLowerCase();
 const visible=sections.map(g=>({...g,links:g.links.filter(([,n])=>!q||g.label.toLowerCase().includes(q)||n.toLowerCase().includes(q))})).filter(g=>g.links.length);
 return <div className="ca-admin-navigation">
 <label className="ca-admin-search"><Search size={15} aria-hidden="true"/><input type="search" aria-label="Find an administration function" placeholder="Find a function" value={query} onChange={e=>setQuery(e.target.value)}/></label>
 {visible.map(({label,Icon,links})=>{const active=links.some(([p])=>p===path);const opened=Boolean(q)||Boolean(expanded[label]??active);return <section className={'ca-admin-group'+(active?' current':'')} key={label}><button type="button" className="ca-admin-group-toggle" aria-expanded={opened} onClick={()=>setExpanded(x=>({...x,[label]:!opened}))}><Icon size={17}/><span>{label}</span><ChevronRight size={14} className={opened?'is-open':''}/></button>{opened&&<div className="ca-admin-group-links">{links.map(([p,n,I])=><button type="button" key={p} aria-current={path===p?'page':undefined} className={path===p?'active':''} onClick={()=>{setQuery('');onNavigate(p)}}><I size={15}/><span>{n}</span></button>)}</div>}</section>})}
 {!visible.length&&<p role="status">No matching functions.</p>}
 </div>;
}
