import React,{useEffect,useState} from 'react';
import {CheckCircle2,CreditCard,ShieldCheck,UsersRound} from 'lucide-react';
import {getAdmin2027Portfolio} from './canopyApi';

const modelLabel=value=>value==='paid'?'Paid':'Free';

function CohortCard({cohort}){
  const paid=cohort.access_model==='paid'||cohort.accessModel==='paid';
  const name=cohort.display_name||cohort.name;
  const region=cohort.region||'Global';
  const status=cohort.status||'planning';
  const key=cohort.cohort_key||cohort.cohortKey;
  return <article className="canopy2027Card">
    <header><div><small>{region} · 2027</small><h2>{name}</h2></div><span className={`canopy2027Pill ${paid?'isPaid':'isFree'}`}>{modelLabel(paid?'paid':'free')}</span></header>
    <div className="canopy2027Meta">
      <span><ShieldCheck size={15}/> {String(status).replaceAll('_',' ')}</span>
      <span><UsersRound size={15}/> Competitive entry</span>
      {paid&&<span><CreditCard size={15}/> Installments enabled</span>}
    </div>
    {key==='she-leads-advanced-c1-2027'&&<p>Premium track for experienced professionals, with Masters/PhD-level profiles and equivalent senior experience prioritised. It will use distinct advanced assignments, premium speakers and direct feedback.</p>}
    {key==='she-leads-asia-c1-2027'&&<p>Free regional cohort designed for Asia-led delivery: Asian speakers, coordinators and regional examples, with WOMATE coordinating standards, systems and quality.</p>}
    {key==='she-leads-climate-c3-2027'&&<p>Free flagship cohort for undergraduates, recent graduates, early-career participants and emerging women climate leaders.</p>}
  </article>
}

export function CanopyAdmin2027Portfolio({viewer}){
  const[data,setData]=useState([]);const[busy,setBusy]=useState(true);const[msg,setMsg]=useState('');
  useEffect(()=>{let live=true;(async()=>{try{const rows=await getAdmin2027Portfolio(viewer?.session);if(live)setData(Array.isArray(rows)?rows.filter(c=>['she-leads-climate-c3-2027','she-leads-asia-c1-2027'].includes(c.cohort_key)):[])}catch(e){if(live)setMsg(e.message||'Unable to load the 2027 cohort portfolio.')}finally{if(live)setBusy(false)}})();return()=>{live=false}},[viewer?.session?.access_token]);
  return <main className="canopyManager canopy2027Portfolio">
    <div className="canopyPageHead"><span className="canopyEyebrow">WOMATE · 2027 PORTFOLIO</span><h1>Two upcoming free cohorts. One Canopy.</h1><p>This control view is cohort-aware and does not change Cohort 2 records.</p></div>
    {msg&&<p className="canopyFormMsg error">{msg}</p>}
    {busy?<section className="canopy2027Loading">Loading 2027 portfolio…</section>:<section className="canopy2027Grid">{data.map(c=><CohortCard key={c.cohort_key} cohort={c}/>)}</section>}
    <section className="canopy2027RoutingNote"><CheckCircle2/><div><h2>Routing model</h2><p>Learners do not choose a cohort at sign-in. WOMATE assigns the cohort after selection. Canopy reads the authenticated account's active cohort membership and opens the correct cohort workspace.</p></div></section>
  </main>
}

