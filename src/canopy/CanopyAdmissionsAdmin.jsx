import {confirmCanopy} from './canopyDialogs.js';
import React,{useEffect,useMemo,useState} from 'react';
import {ArrowRight,Clock3,Download,Mail,RefreshCw,UserCheck,ChevronDown,Settings2} from 'lucide-react';
import {OperationsSearch,OperationsPages} from './CanopyOperationsUI';
import './Canopy2027AdminTables.css';
import {
 getAdmissionsState,listCohortApplications,reviewCohortApplication,setCohortAdmissions,
 scoreCohortApplication,promoteWaitlistedApplication,expireCohortOffers,
 getAdmissionsAnalytics,reopenDeclinedOffer
} from './canopyAdmissionsApi';

const labels={submitted:'New',under_review:'Under review',selected:'Selected',waitlisted:'Waitlisted',not_selected:'Not selected',offer_accepted:'Offer accepted',offer_declined:'Offer declined',account_linked:'Account linked',onboarding_complete:'Onboarding complete',withdrawn:'Withdrawn'};
const statusOptions=[['all','All'],['submitted','New'],['under_review','Under review'],['selected','Selected'],['waitlisted','Waitlisted'],['not_selected','Not selected'],['offer_accepted','Accepted'],['account_linked','Account linked'],['onboarding_complete','Onboarded'],['offer_declined','Declined'],['withdrawn','Withdrawn']];
const rubricMeta=[
 ['motivation','Motivation',30],
 ['climate_alignment','Climate alignment',20],
 ['leadership_community','Leadership & community',20],
 ['commitment','Commitment',20],
 ['cohort_contribution','Cohort contribution',10]
];

function csvEscape(v){let s=String(v??'');if(/^[\s]*[=+@-]/.test(s))s="'"+s;return /[",\n]/.test(s)?'"'+s.replaceAll('"','""')+'"':s}
function downloadCsv(rows,cohort){
 const cols=[
  ['reference','Reference'],['full_name','Full name'],['email','Email'],['phone_whatsapp','Phone / WhatsApp'],['gender','Gender'],
  ['nationality','Nationality'],['country','Country'],['city_region','City / region'],['age_range','Age range'],['current_status','Current status'],
  ['university_program','University / programme'],['year_of_study','Year of study'],['heard_about','Heard about WOMATE'],['status','Admissions status'],
  ['review_score','Review score'],['submitted_at','Submitted at'],['decision_email_status','Email status']
 ];
 const head=cols.map(([,h])=>csvEscape(h)).join(',');
 const body=rows.map(r=>cols.map(([k])=>csvEscape(r[k])).join(',')).join('\n');
 const blob=new Blob([head+'\n'+body],{type:'text/csv;charset=utf-8'});
 const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='WOMATE-'+String(cohort||'cohort').replace(/[^a-z0-9]+/gi,'-')+'-admissions.csv';a.click();URL.revokeObjectURL(url);
}

export default function CanopyAdmissionsAdmin({viewer,cohort}){
 const [rows,setRows]=useState([]),[state,setState]=useState(null),[analytics,setAnalytics]=useState(null);
 const [filter,setFilter]=useState('all'),[q,setQ]=useState(''),[busy,setBusy]=useState(''),[msg,setMsg]=useState(''),[drafts,setDrafts]=useState({}),[rubrics,setRubrics]=useState({});
 const [windowForm,setWindowForm]=useState({opens:'',closes:''});
 const [tab,setTab]=useState('applications'),[page,setPage]=useState(0),[expanded,setExpanded]=useState(''),[detail,setDetail]=useState('application'),[country,setCountry]=useState('all'),[order,setOrder]=useState('recent'),[loading,setLoading]=useState(true);
 const size=25;
 const key=cohort?.cohort_key||'';const admissionsEnabled=Boolean(state?.admissions_enabled??state?.is_open);

 const load=async()=>{
  if(!key)return;
  setLoading(true);
  try{
   const [apps,st,an]=await Promise.allSettled([listCohortApplications(key,viewer.session),getAdmissionsState(key),getAdmissionsAnalytics(key,viewer.session)]);
   if(apps.status==='fulfilled')setRows(Array.isArray(apps.value)?apps.value:[]);
   if(st.status==='fulfilled')setState(st.value);
   if(an.status==='fulfilled')setAnalytics(an.value);
   const failed=[apps,st,an].find(r=>r.status==='rejected');if(failed)setMsg(failed.reason?.message||'Unable to load admissions.');
   if(st.status!=='fulfilled')return; const settings=st.value;
   setWindowForm({opens:settings?.application_opens_at?new Date(settings.application_opens_at).toISOString().slice(0,19):'',closes:settings?.application_closes_at?new Date(settings.application_closes_at).toISOString().slice(0,19):''});
  }catch(e){setMsg(e.message)}finally{setLoading(false)}
 };
 useEffect(()=>{load()},[key,viewer?.session?.access_token]);

 const counts=useMemo(()=>Object.fromEntries(['all',...Object.keys(labels)].map(s=>[s,s==='all'?rows.length:rows.filter(x=>x.status===s).length])),[rows]);
 const countries=[...new Set(rows.map(x=>x.country).filter(Boolean))].sort();
 const filtered=rows.filter(x=>(filter==='all'||x.status===filter)&&(country==='all'||x.country===country)&&[x.full_name,x.email,x.country,x.city_region,x.nationality,x.current_status,x.university_program,x.motivation,x.reference].join(' ').toLowerCase().includes(q.trim().toLowerCase())).sort((a,b)=>order==='name'?String(a.full_name||'').localeCompare(String(b.full_name||'')):order==='score'?(b.review_score??-1)-(a.review_score??-1):new Date(b.submitted_at)-new Date(a.submitted_at));
 const currentPage=Math.min(page,Math.max(0,Math.ceil(filtered.length/size)-1));
 const visible=filtered.slice(currentPage*size,(currentPage+1)*size);
 const changeFilter=()=>{setExpanded('');setPage(0)};
 const accepted=(analytics?.funnel?.accepted||0),capacity=Number(state?.seat_capacity||0),available=capacity?Math.max(0,capacity-accepted):null;

 const draft=x=>drafts[x.id]||{status:x.status==='submitted'?'under_review':x.status,score:x.review_score??'',private_note:x.reviewer_note_private||'',public_note:x.decision_note_public||'',offer_expires_at:''};
 const setDraft=(id,patch)=>setDrafts(d=>({...d,[id]:{...draft(rows.find(x=>x.id===id)||{}),...patch}}));
 const rubric=x=>rubrics[x.id]||{motivation:Number(x.rubric_scores?.motivation||0),climate_alignment:Number(x.rubric_scores?.climate_alignment||0),leadership_community:Number(x.rubric_scores?.leadership_community||0),commitment:Number(x.rubric_scores?.commitment||0),cohort_contribution:Number(x.rubric_scores?.cohort_contribution||0)};
 const setRubric=(id,k,v)=>setRubrics(r=>({...r,[id]:{...rubric(rows.find(x=>x.id===id)||{}),[k]:Math.max(0,Number(v||0))}}));
 const rubricTotal=x=>Object.values(rubric(x)).reduce((a,b)=>a+Number(b||0),0);

 const saveRubric=async x=>{setBusy('rubric:'+x.id);setMsg('');try{await scoreCohortApplication(x.id,rubric(x),draft(x).private_note,viewer.session);setMsg('Rubric saved · '+rubricTotal(x)+'/100.');setDraft(x.id,{score:rubricTotal(x)});await load()}catch(e){setMsg(e.message)}finally{setBusy('')}};
 const save=async x=>{const d=draft(x);setBusy(x.id);setMsg('');try{const r=await reviewCohortApplication(x.id,d.status,d.score,d.private_note,d.public_note,null,viewer.session);setMsg(r?.offer_code?'Selected. Offer code generated and queued for WOMATE Gmail delivery.':'Admissions decision saved.');setDrafts(old=>{const next={...old};delete next[x.id];return next});await load()}catch(e){setMsg(e.message)}finally{setBusy('')}};
 const promote=async x=>{setBusy('promote:'+x.id);setMsg('');try{await promoteWaitlistedApplication(x.id,'A place has become available and WOMATE is pleased to offer you admission.',null,viewer.session);setMsg('Waitlisted applicant promoted. Offer email queued.');setDrafts(old=>{const next={...old};delete next[x.id];return next});await load()}catch(e){setMsg(e.message)}finally{setBusy('')}};
 const toggle=async open=>{setBusy('window');setMsg('');try{await setCohortAdmissions(key,open,windowForm.opens?new Date(windowForm.opens+'Z').toISOString():null,windowForm.closes?new Date(windowForm.closes+'Z').toISOString():null,viewer.session);setMsg(open?'Scheduled admissions enabled.':'Admissions paused.');await load()}catch(e){setMsg(e.message)}finally{setBusy('')}};
 const reopen=async x=>{if(!await confirmCanopy('Reopen this declined offer? A new secure selection link will be queued with a 24-hour acceptance window.'))return;setBusy('reopen:'+x.id);setMsg('');try{await reopenDeclinedOffer(x.id,viewer.session);setMsg('Reopening requested. Check the official admissions email queue for delivery status.');await load()}catch(e){setMsg(e.message)}finally{setBusy('')}};
 const expire=async()=>{setBusy('expire');try{const r=await expireCohortOffers(key,viewer.session);setMsg((r?.expired||0)+' expired offer(s) released.');await load()}catch(e){setMsg(e.message)}finally{setBusy('')}};

 const editable=x=>['submitted','under_review','selected','waitlisted','not_selected'].includes(x.status);
 const statusTone=x=>['selected','offer_accepted','account_linked','onboarding_complete'].includes(x.status)?'success':['not_selected','offer_declined','withdrawn'].includes(x.status)?'danger':['under_review','waitlisted'].includes(x.status)?'warning':'neutral';
 const dateText=v=>v?new Date(v).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}):'—';
 return <main className="canopyManager canopyOps canopyAdmissionsAdmin co-workspace">
  <header className="co-head"><h1>Admissions</h1><div className="co-actions"><button type="button" className="co-button" onClick={()=>load()} disabled={loading||Boolean(busy)} aria-label="Refresh applications" title="Refresh applications"><RefreshCw size={16}/></button><button className="co-button" type="button" onClick={()=>downloadCsv(rows,cohort?.display_name)} disabled={!rows.length}><Download size={16}/> Export CSV</button></div></header>
  {msg&&<p className="co-feedback" role="status">{msg}</p>}
  <div className="co-metrics" aria-label="Admissions totals">{[[loading&&!rows.length?'—':counts.all,'Applications'],[accepted,'Accepted'],[capacity||'—','Seat capacity'],[available??'—','Places remaining']].map(([value,label])=><div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
  <div className="co-tabs" role="group" aria-label="Admissions area">
   <button type="button" aria-pressed={tab==='applications'} onClick={()=>setTab('applications')}>Applications</button>
   <button type="button" aria-pressed={tab==='settings'} onClick={()=>setTab('settings')}><Settings2 size={16}/> Admissions settings</button>
   <a className="co-tab-link" href="/canopy/manage/communications#admissions" onClick={e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();const path=e.currentTarget.getAttribute('href');window.history.pushState({},'',path);window.dispatchEvent(new CustomEvent('womate:navigate',{detail:{path}}));window.scrollTo({top:0,behavior:'auto'})}}><Mail size={16}/> Email delivery <ArrowRight size={14}/></a>
  </div>
  {tab==='settings'?<section className="co-surface co-settings">
   <div className="co-sectionHead"><h2>Application window</h2><span className={'c27-badge c27-badge-'+(state?.is_open?'success':admissionsEnabled?'warning':'neutral')}>{state?.is_open?'Open':admissionsEnabled?'Scheduled':state?'Paused':'Unavailable'}</span></div>
   <div className="co-fields"><label>Opens (UTC)<input type="datetime-local" step="1" value={windowForm.opens} onChange={e=>setWindowForm(x=>({...x,opens:e.target.value}))}/></label><label>Closes (UTC)<input type="datetime-local" step="1" value={windowForm.closes} onChange={e=>setWindowForm(x=>({...x,closes:e.target.value}))}/></label></div>
   <div className="co-actions"><button className={admissionsEnabled?'co-button co-danger':'co-button co-primary'} disabled={!state||loading||Boolean(busy)} onClick={()=>toggle(!admissionsEnabled)}>{busy==='window'?'Updating…':admissionsEnabled?'Pause admissions':'Enable admissions'}</button>{admissionsEnabled&&<button className="co-button" disabled={!state||loading||Boolean(busy)} onClick={()=>toggle(true)}>Save dates</button>}</div>
   <dl className="co-definition"><div><dt>Decision date</dt><dd>{state?.decision_date||'—'}</dd></div><div><dt>Offer acceptance</dt><dd>{state?.offer_acceptance_days||7} days after successful email dispatch</dd></div><div><dt>Onboarding deadline</dt><dd>{state?.onboarding_deadline||'—'}</dd></div></dl>
   <div className="co-sectionHead co-sectionDivider"><div><h2>Expired offers</h2><p>Release places held by offers past their acceptance deadline.</p></div><button type="button" className="co-button" disabled={loading||Boolean(busy)} onClick={async()=>{if(await confirmCanopy('Release expired offers in this cohort?'))expire()}}><Clock3 size={16}/> {busy==='expire'?'Releasing…':'Release expired offers'}</button></div>
  </section>:<section className="c27-list co-admissionsList" aria-label="Application review">
   <div className="c27-listHead"><h2>Application review</h2><span className="c27-total">{filtered.length} matching · {rows.length} total</span></div>
   <div className="c27-statusTabs" role="group" aria-label="Application status">{statusOptions.map(([v,l])=><button key={v} type="button" aria-pressed={filter===v} className={filter===v?'is-selected':''} onClick={()=>{setFilter(v);changeFilter()}}>{l}<span>{counts[v]||0}</span></button>)}</div>
   <div className="c27-filterBar">
    <select className="co-mobileStatus" aria-label="Application status" value={filter} onChange={e=>{setFilter(e.target.value);changeFilter()}}>{statusOptions.map(([id,label])=><option key={id} value={id}>{label} ({counts[id]||0})</option>)}</select>
    <OperationsSearch label="Search applicant name, email, country or reference" placeholder="Search applicants" value={q} onChange={v=>{setQ(v);changeFilter()}}/>
    <select aria-label="Country" value={country} onChange={e=>{setCountry(e.target.value);changeFilter()}}><option value="all">All countries</option>{countries.map(c=><option key={c}>{c}</option>)}</select>
    <select aria-label="Sort applications" value={order} onChange={e=>{setOrder(e.target.value);changeFilter()}}><option value="recent">Newest first</option><option value="name">Name A–Z</option><option value="score">Highest score</option></select>
   </div>
   <div className="c27-listTableWrap"><table className="c27-listTable co-admissionsTable"><thead><tr><th>Applicant</th><th>Country</th><th>Submitted</th><th>Status</th><th>Score</th><th className="c27-actionHeader">Action</th></tr></thead><tbody>
    {!visible.length&&<tr className="c27-emptyRow"><td colSpan={6}><div className="c27-empty"><strong>{loading?'Loading applications…':rows.length?'No matching applications':'No applications yet'}</strong></div></td></tr>}
    {visible.map(x=>{const d=draft(x),r=rubric(x),total=rubricTotal(x),open=expanded===x.id;return <React.Fragment key={x.id}>
     <tr className={open?'is-open':''}><td><strong>{x.full_name}</strong><small>{x.reference}</small></td><td>{x.country||'—'}</td><td>{dateText(x.submitted_at)}</td><td><span className={'c27-badge c27-badge-'+statusTone(x)}>{labels[x.status]||x.status}</span></td><td>{x.review_score??'—'}</td><td className="c27-rowAction"><button type="button" aria-expanded={open} onClick={()=>{setExpanded(open?'':x.id);setDetail('application')}}>{open?'Close':editable(x)?'Review':'View'} <ChevronDown size={15} className={open?'rotated':''}/></button></td></tr>
     {open&&<tr className="c27-expandedRow"><td colSpan={6}><div className="co-appDetail">
      <div className="co-sectionHead"><div><h3>{x.full_name}</h3><p>{x.email} · {x.reference}</p></div><span className={'c27-badge c27-badge-'+statusTone(x)}>{labels[x.status]||x.status}</span></div>
      {editable(x)&&<div className="co-tabs co-detailTabs" role="group" aria-label="Applicant details"><button type="button" aria-pressed={detail==='application'} onClick={()=>setDetail('application')}>Application</button><button type="button" aria-pressed={detail==='review'} onClick={()=>setDetail('review')}>Assessment & decision</button></div>}
      {x.status==='offer_declined'&&<div className="co-actions"><button type="button" className="co-button co-primary" disabled={Boolean(busy)} onClick={()=>reopen(x)}>{busy==='reopen:'+x.id?'Reopening…':'Reopen offer · 24 hours'}</button></div>}
      {detail==='application'||!editable(x)?<>
       <dl className="co-definition co-applicationProfile">{[['Profile',[x.gender,x.age_range,x.nationality,x.current_status].filter(Boolean).join(' · ')],['Contact',[x.phone_whatsapp,x.city_region,x.country].filter(Boolean).join(' · ')],['Study',[x.university_program,x.year_of_study].filter(Boolean).join(' · ')],['All sessions & assignments',x.committed_all_sessions?'Yes':'No'],['Heard about WOMATE',x.heard_about]].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v||'—'}</dd></div>)}</dl>
       <dl className="co-answerList">{[['Motivation',x.motivation],['Hopes to gain',x.hopes_to_gain],['Commitment',x.commitment]].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v||'—'}</dd></div>)}</dl>
       {editable(x)&&<button type="button" className="co-button co-primary" onClick={()=>setDetail('review')}>Assess & decide <ArrowRight size={15}/></button>}
      </>:<>
       <div className="co-sectionHead"><h3>Weighted rubric</h3><strong className="co-score">{total}/100</strong></div>
       <div className="co-fields co-rubricFields">{rubricMeta.map(([k,l,max])=><label key={k}>{l} <span>/{max}</span><input type="number" min="0" max={max} value={r[k]} onChange={e=>setRubric(x.id,k,Math.min(max,Number(e.target.value)||0))}/></label>)}</div>
       <div className="co-actions"><button type="button" className="co-button" disabled={Boolean(busy)||total>100} onClick={()=>saveRubric(x)}>{busy==='rubric:'+x.id?'Saving…':'Save rubric'}</button></div>
       <form className="co-decision" onSubmit={e=>{e.preventDefault();save(x)}}>
        <div className="co-fields"><label>Decision<select value={d.status} onChange={e=>setDraft(x.id,{status:e.target.value})}><option value="under_review">Under review</option><option value="selected">Selected</option><option value="waitlisted">Waitlisted</option><option value="not_selected">Not selected</option></select></label><label>Review score /100<input type="number" min="0" max="100" value={d.score} onChange={e=>setDraft(x.id,{score:e.target.value})}/></label><label>Private reviewer note<textarea rows="3" value={d.private_note} onChange={e=>setDraft(x.id,{private_note:e.target.value})}/></label><label>Applicant-facing decision note<textarea rows="3" value={d.public_note} onChange={e=>setDraft(x.id,{public_note:e.target.value})}/></label></div>
        {d.status==='selected'&&<p className="co-help">Offers expire {state?.offer_acceptance_days||7} days after successful email dispatch.</p>}
        <div className="co-actions">{x.status==='waitlisted'&&<button type="button" className="co-button" disabled={Boolean(busy)||available===0} onClick={()=>promote(x)}><UserCheck size={16}/> Promote to selected</button>}<button type="submit" className="co-button co-primary" disabled={Boolean(busy)}>{busy===x.id?'Saving…':'Save decision'} <ArrowRight size={15}/></button></div>
       </form>
      </>}
     </div></td></tr>}
    </React.Fragment>})}
   </tbody></table></div>
   <OperationsPages page={currentPage} setPage={v=>{setPage(v);setExpanded('')}} total={filtered.length} size={size}/>
  </section>}
 </main>;
}
