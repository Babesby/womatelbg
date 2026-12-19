import React,{useMemo,useState} from 'react';
import {ChevronDown} from 'lucide-react';
import AsiaAssignmentReview from './AsiaAssignmentReview';
import {OperationsSearch,OperationsPages} from './CanopyOperationsUI';
import './Canopy2027Learning.css';
import './Canopy2027AdminTables.css';
const statuses=[['all','All'],['submitted','Awaiting review'],['approved','Passed'],['needs_revision','Revision required'],['rejected','Not approved']];
const label=s=>statuses.find(([id])=>id===s)?.[1]||String(s||'Unknown').replaceAll('_',' ');
const tone=s=>s==='approved'?'success':s==='submitted'||s==='needs_revision'?'warning':s==='rejected'?'danger':'neutral';
const attempt=r=>Number(r.attempt||1);
const time=r=>Date.parse(r.created_at||'')||0;
function safeLink(value){try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password?u.href:''}catch{return ''}}
export default function AsiaAssignmentReviewQueue({rows=[],members=[],busy=false,tester=false,onReview}){
 const [module,setModule]=useState('all'),[status,setStatus]=useState('all'),[search,setSearch]=useState(''),[country,setCountry]=useState('all'),[tries,setTries]=useState('all'),[sort,setSort]=useState('newest'),[expanded,setExpanded]=useState(null),[page,setPage]=useState(0);
 const memberMap=useMemo(()=>new Map(members.map(m=>[m.user_id,m])),[members]);
 const region=r=>r.country||memberMap.get(r.user_id)?.country||'';
 const latest=useMemo(()=>{const records=new Map();for(const row of rows){const key=String(row.user_id||row.id)+':'+row.module_id;const previous=records.get(key);if(!previous||attempt(row)>attempt(previous)||attempt(row)===attempt(previous)&&time(row)>time(previous))records.set(key,row)}return [...records.values()]},[rows]);
 const modules=['01','02','03','04','05'];
 const scoped=latest.filter(r=>module==='all'||String(r.module_id)===module);
 const history=rows.filter(r=>module==='all'||String(r.module_id)===module);
 const countries=[...new Set(scoped.map(region).filter(Boolean))].sort();
 const q=search.trim().toLowerCase();
 const visible=scoped.filter(r=>(status==='all'||r.status===status)&&(tries==='all'||attempt(r)===Number(tries))&&(country==='all'||region(r)===country)&&(!q||[r.name,region(r)].some(v=>String(v||'').toLowerCase().includes(q)))).sort((a,b)=>sort==='oldest'?time(a)-time(b):sort==='name'?String(a.name||'').localeCompare(String(b.name||'')):time(b)-time(a));
 const current=Math.min(page,Math.max(0,Math.ceil(visible.length/25)-1));
 const change=(setter,value)=>{setter(value);setPage(0);setExpanded(null)};
 const completed=history.filter(r=>['approved','needs_revision','rejected'].includes(r.status)).length;
 const count=id=>id==='all'?scoped.length:scoped.filter(r=>r.status===id).length;
 return <section className="co-workspace co-reviewQueue">
  {tester&&<p className="co-help">Read-only tester preview.</p>}
  <div className="co-metrics"><div><strong>{scoped.length}</strong><span>Current submissions</span></div><div><strong>{history.length}</strong><span>Retained attempts</span></div><div><strong>{completed}</strong><span>Reviewed attempts</span></div><div><strong>{count('approved')}</strong><span>Passed (current)</span></div></div>
  <section className="c27-list">
   <nav className="co-countTabs co-desktopFilters" aria-label="Filter by module">{[['all','All modules'],...modules.map(m=>[m,'Module '+m])].map(([id,title])=><button type="button" key={id} aria-pressed={module===id} onClick={()=>{change(setModule,id);setCountry('all')}}>{title}<b>{id==='all'?latest.length:latest.filter(r=>String(r.module_id)===id).length}</b></button>)}</nav>
   <div className="c27-statusTabs co-filterTabs co-desktopFilters" aria-label="Assessment status">{statuses.map(([id,title])=><button type="button" key={id} className={status===id?'is-selected':''} aria-pressed={status===id} onClick={()=>change(setStatus,id)}>{title}<span>{count(id)}</span></button>)}</div>
   <div className="c27-filterBar">
    <select className="co-mobileFilter" aria-label="Module" value={module} onChange={e=>{change(setModule,e.target.value);setCountry('all')}}><option value="all">All modules ({latest.length})</option>{modules.map(m=><option key={m} value={m}>Module {m} ({latest.filter(r=>String(r.module_id)===m).length})</option>)}</select>
    <select className="co-mobileFilter" aria-label="Assessment status" value={status} onChange={e=>change(setStatus,e.target.value)}>{statuses.map(([id,n])=><option key={id} value={id}>{n} ({count(id)})</option>)}</select>
    <OperationsSearch label="Search learner or country" placeholder="Search learner" value={search} onChange={v=>change(setSearch,v)}/>
    <select aria-label="Country" value={country} onChange={e=>change(setCountry,e.target.value)}><option value="all">All countries</option>{countries.map(c=><option key={c}>{c}</option>)}</select>
    <select aria-label="Attempt" value={tries} onChange={e=>change(setTries,e.target.value)}><option value="all">Latest attempts ({scoped.length})</option>{[1,2,3].map(n=><option value={n} key={n}>{n===1?'1st':n===2?'2nd':'3rd'} attempt ({scoped.filter(r=>attempt(r)===n).length})</option>)}</select>
    <select aria-label="Sort submissions" value={sort} onChange={e=>change(setSort,e.target.value)}><option value="newest">Newest first</option><option value="oldest">Oldest first</option><option value="name">Name A–Z</option></select>
    <button className="co-button" type="button" onClick={()=>{setSearch('');setCountry('all');setTries('all');setStatus('all');setModule('all');setSort('newest');setExpanded(null);setPage(0)}}>Clear</button>
   </div>
   <div className="c27-listTableWrap"><table className="c27-listTable co-responsiveRecords"><thead><tr>{['Participant','Module','Attempt','Status','Score','Action'].map(t=><th key={t}>{t}</th>)}</tr></thead><tbody>
    {visible.slice(current*25,current*25+25).map(r=><React.Fragment key={r.id}><tr className={expanded===r.id?'is-open':''}><td data-label="Participant"><strong>{r.name||'Learner'}</strong><small>{region(r)||'—'}</small></td><td data-label="Module">{r.module_id}</td><td data-label="Attempt">{attempt(r)}/3</td><td data-label="Status"><span className={'c27-badge c27-badge-'+tone(r.status)}>{label(r.status)}</span></td><td data-label="Score">{r.score==null?'—':r.score+'/100'}</td><td className="c27-rowAction"><button type="button" disabled={busy} aria-expanded={expanded===r.id} onClick={()=>setExpanded(expanded===r.id?null:r.id)}>{expanded===r.id?'Close':r.status==='submitted'?'Review':'Details'} <ChevronDown size={15}/></button></td></tr>
    {expanded===r.id&&<tr className="c27-expandedRow"><td colSpan={6}><div className="co-recordDetail">{r.status==='submitted'?<AsiaAssignmentReview key={r.id} record={r} busy={busy||tester} onReview={(id,decision,marks,feedback)=>{if(!tester&&!busy)onReview(id,decision,marks,feedback)}}/>:<><h3>Assessment result · {r.score==null?'No recorded score':r.score+'/100'}</h3><p className="co-message">{String(r.feedback||'No reviewer feedback recorded.').replace(/\[CANOPY_REVISION:[a-z,]+\]\s*/i,'')}</p><div className="co-actions">{[['Practical evidence',r.evidence_url],['Speaker evidence',r.speaker_url]].map(([l,url])=>safeLink(url)?<a className="co-button" key={l} href={safeLink(url)} target="_blank" rel="noopener noreferrer">{l}</a>:null)}</div><details className="co-disclosure"><summary>Submitted paragraph</summary><p className="co-message">{r.response||'No response available.'}</p></details></>}</div></td></tr>}</React.Fragment>)}
    {!visible.length&&<tr className="c27-emptyRow"><td colSpan={6}><div className="c27-empty"><strong>{busy?'Loading submissions…':latest.length?'No matching submissions':'No submissions yet'}</strong></div></td></tr>}
   </tbody></table></div>
   <OperationsPages page={current} setPage={v=>{setPage(v);setExpanded(null)}} total={visible.length}/>
  </section>
  <p className="co-help">Only the latest learner/module attempt is editable. Earlier attempts remain in the history totals.</p>
 </section>;
}
