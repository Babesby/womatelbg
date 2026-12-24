import {confirmCanopy} from './canopyDialogs.js';
import React,{useEffect,useState} from 'react';
import {getCanopySimpleInactivity2026,unenrollCanopySimple2026,getCanopyC2StatusIndex,restoreCanopyWithdrawn2026} from './canopyApi';
import {RefreshCw} from 'lucide-react';
import {OperationsSearch,OperationsPages} from './CanopyOperationsUI';
import './Canopy2027AdminTables.css';

const DEFAULT_RESTORE_REASON='Re-enrolled to Cohort 2 following WOMATE administrator review.';
function dueDate(value){
 if(!value)return 'Date unavailable';
 const date=new Date(value);
 return Number.isNaN(date.getTime())?'Date unavailable':date.toLocaleString('en-GB',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',timeZone:'UTC'})+' GMT';
}

export default function CanopySimpleInactivity({viewer}){
 const [active,setActive]=useState([]);
 const [withdrawn,setWithdrawn]=useState([]);
 const [tab,setTab]=useState('active');
 const [query,setQuery]=useState(''),[country,setCountry]=useState('all'),[order,setOrder]=useState('name'),[page,setPage]=useState(0);
 const [busy,setBusy]=useState('');
 const [error,setError]=useState('');
 const [notice,setNotice]=useState('');
 const [restoreUser,setRestoreUser]=useState('');
 const [reason,setReason]=useState(DEFAULT_RESTORE_REASON);

 async function load(){
  setBusy('load');setError('');
  try{
   const [candidateRows,statusRows]=await Promise.all([
    getCanopySimpleInactivity2026(viewer.session),
    getCanopyC2StatusIndex(viewer.session)
   ]);
   setActive(Array.isArray(candidateRows)?candidateRows:[]);
   // Status index is admin-only. Deleted identities are NOT eligible for restoration.
   setWithdrawn((Array.isArray(statusRows)?statusRows:[]).filter(r=>r.status==='unenrolled'));
  }catch(e){setError(e?.message||'Unable to load Cohort 2 learner records.')}
  finally{setBusy('')}
 }
 useEffect(()=>{load()},[viewer?.session?.access_token]);

 async function unenroll(row){
  const name=row.full_name||row.email||'this learner';
  if(!await confirmCanopy('Unenrol '+name+' from Cohort 2? Confirm you have checked the learner\'s attendance forms and other participation evidence. Their account will enter the seven-day withdrawal period.'))return;
  setBusy(row.user_id);setError('');setNotice('');
  try{
   await unenrollCanopySimple2026(viewer.session,row.user_id);
   setNotice(name+' has been unenrolled. The seven-day withdrawal period has started.');
   await load();
  }catch(e){setError(e?.message||'Unenrolment failed. No status change was confirmed.')}
  finally{setBusy('')}
 }
 function startRestore(row){
  setError('');setNotice('');setReason(DEFAULT_RESTORE_REASON);
  setRestoreUser(row.user_id);
 }
 async function restore(row){
  const name=row.full_name||row.email||'this learner';
  const note=reason.trim();
  if(note.length<15){setError('Enter a restoration reason of at least 15 characters.');return}
  if(!await confirmCanopy('Restore '+name+' to active Cohort 2 enrolment? This cancels their pending seven-day deletion.'))return;
  setBusy(row.user_id);setError('');setNotice('');
  try{
   await restoreCanopyWithdrawn2026(viewer.session,row.user_id,note);
   setRestoreUser('');
   setNotice(name+' has been restored to active Cohort 2 enrolment. Their pending deletion has been cancelled.');
   await load();
  }catch(e){setError(e?.message||'Restore access failed. No restoration was confirmed.')}
  finally{setBusy('')}
 }

 const source=tab==='active'?active:withdrawn;
 const countries=[...new Set(source.map(r=>r.country).filter(Boolean))].sort();
 const list=source.filter(row=>(country==='all'||row.country===country)&&[row.full_name,row.email,row.country,row.user_id].join(' ').toLowerCase().includes(query.trim().toLowerCase())).sort((a,b)=>order==='deadline'?(Date.parse(a.action_at||'')||0)-(Date.parse(b.action_at||'')||0):String(a.full_name||'').localeCompare(String(b.full_name||'')));
 const current=Math.min(page,Math.max(0,Math.ceil(list.length/25)-1)),loading=Boolean(busy);
 function changeTab(v){setTab(v);setQuery('');setCountry('all');setPage(0);setOrder('name');setRestoreUser('');setError('')}
 return <main className="canopyManager co-workspace co-inactivity">
  <header className="co-head"><h1>Inactivity</h1><button type="button" className="co-button" onClick={load} disabled={loading} title="Refresh" aria-label="Refresh inactivity"><RefreshCw size={16}/></button></header>
  {error&&<p className="co-feedback" role="alert">{error}</p>}{notice&&<p className="co-feedback" role="status">{notice}</p>}
  <section className="c27-list">
   <nav className="co-countTabs" aria-label="Inactivity status">{[['active','Inactivity candidates',active.length],['withdrawn','Withdrawn',withdrawn.length]].map(([v,l,n])=><button type="button" key={v} aria-pressed={tab===v} onClick={()=>changeTab(v)}>{l}<b>{n}</b></button>)}</nav>
   <div className="c27-filterBar"><OperationsSearch label="Search inactive learners by name, email or country" placeholder="Search learner" value={query} onChange={v=>{setQuery(v);setPage(0);setRestoreUser('')}}/><select aria-label="Country" value={country} onChange={e=>{setCountry(e.target.value);setPage(0);setRestoreUser('')}}><option value="all">All countries</option>{countries.map(c=><option key={c}>{c}</option>)}</select>{tab==='withdrawn'&&<select aria-label="Sort withdrawn learners" value={order} onChange={e=>{setOrder(e.target.value);setPage(0)}}><option value="name">Name A–Z</option><option value="deadline">Deletion deadline</option></select>}<button type="button" className="co-button" onClick={()=>{setCountry('all');setQuery('');setPage(0)}}>Clear</button></div>
   <div className="c27-listTableWrap"><table className="c27-listTable co-responsiveRecords"><thead><tr><th>Participant</th><th>Country</th><th>{tab==='active'?'Recorded activity':'Deletion date'}</th><th className="c27-actionHeader">Action</th></tr></thead><tbody>
   {list.slice(current*25,current*25+25).map(row=><React.Fragment key={row.user_id}><tr><td data-label="Participant"><strong>{row.full_name||'Learner'}</strong><small>{row.email||row.user_id}</small></td><td data-label="Country">{row.country||'—'}</td><td data-label={tab==='active'?'Recorded activity':'Deletion date'}>{tab==='active'?<span className="c27-badge c27-badge-warning">None recorded</span>:dueDate(row.action_at)}</td><td className="c27-rowAction">{tab==='active'?<button className="co-button co-danger" type="button" disabled={loading} onClick={()=>unenroll(row)}>{busy===row.user_id?'Unenrolling…':'Unenrol'}</button>:<button type="button" disabled={loading} aria-expanded={restoreUser===row.user_id} onClick={()=>restoreUser===row.user_id?setRestoreUser(''):startRestore(row)}>{restoreUser===row.user_id?'Close':'Restore access'}</button>}</td></tr>
   {tab==='withdrawn'&&restoreUser===row.user_id&&<tr className="c27-expandedRow"><td colSpan={4}><div className="co-recordDetail"><div className="co-fields"><label className="co-wide">Reason for restoring access<textarea value={reason} onChange={e=>setReason(e.target.value)} maxLength={900} rows={3} disabled={loading}/></label></div><div className="co-actions"><button className="co-button co-primary" type="button" disabled={loading||reason.trim().length<15} onClick={()=>restore(row)}>Confirm restore</button><button className="co-button" type="button" onClick={()=>setRestoreUser('')}>Cancel</button></div></div></td></tr>}</React.Fragment>)}
   {!list.length&&<tr className="c27-emptyRow"><td colSpan={4}><div className="c27-empty"><strong>{loading?'Loading…':'No matching learners'}</strong></div></td></tr>}
   </tbody></table></div><OperationsPages page={current} total={list.length} setPage={v=>{setPage(v);setRestoreUser('')}}/>
  </section>
  <p className="co-help">{tab==='active'?'Confirm participation outside Canopy before unenrolling a learner.':'Restore active access before scheduled deletion. Deleted accounts cannot be restored here.'}</p>
 </main>;
}
