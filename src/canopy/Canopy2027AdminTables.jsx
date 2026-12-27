import React,{useEffect,useMemo,useState} from 'react';
import {Search,ChevronDown,ArrowUpRight,UsersRound,CheckCircle2,AlertCircle,ClipboardCheck,CalendarCheck2,Award,SlidersHorizontal} from 'lucide-react';
import './Canopy2027AdminTables.css';
import {OperationsPages,OperationsSearch} from './CanopyOperationsUI';

const clean=x=>String(x??'').toLowerCase().trim();
const label=x=>String(x||'').replaceAll('_',' ');
const accessLabel=x=>({all:'All',active:'Given access',pending:'Pending',paused:'Paused',withdrawn:'Withdrawn',inactive:'Inactive',completed:'Completed'})[x]||label(x);
const badge=status=><span className={'c27-badge c27-badge-'+(status==='active'||status==='approved'||status==='issued'?'success':status==='submitted'||status==='paused'||status==='needs_revision'?'warning':status==='withdrawn'||status==='rejected'?'danger':'neutral')}>{status==='active'?'Given access':label(status)}</span>;
function Empty({title,description}){return <div className="c27-empty"><ClipboardCheck size={27}/><strong>{title}</strong><p>{description}</p></div>}
export function AdminList({title,description,rows=[],kind,cohortKey,busy,onAccess,onReview,onAttendance,onApprove,onIssue,requirements,notes,scores,modules,urls,update}){
 const [query,setQuery]=useState('');
 const [filter,setFilter]=useState('all');
 const [moduleFilter,setModuleFilter]=useState('all');
 const [shown,setShown]=useState(0);
 const [country,setCountry]=useState('all');
 const [expanded,setExpanded]=useState('');
 const [sort,setSort]=useState('name');
 useEffect(()=>{setQuery('');setFilter('all');setModuleFilter('all');setShown(0);setCountry('all');setExpanded('')},[kind,cohortKey]);
 const statuses=kind==='access'?['all','active','pending','paused','withdrawn','inactive','completed']:kind==='reviews'?['all','submitted','approved','needs_revision','rejected']:kind==='certificates'?['all','ready','not_ready','approved','issued']:['all','active','pending','paused','withdrawn','inactive','completed'];
 const getStatus=row=>{
   if(kind==='certificates'){
     if(row.certificate_url)return 'issued';
     if(row.approved_certificate)return 'approved';
     if(Number(row.lessons)>=requirements.lessons&&Number(row.approved_assignments)>=requirements.approved_assignments&&Number(row.attendance)>=requirements.attendance&&Boolean(row.selection_code))return 'ready';
     return 'not_ready';
   }
   return row.status||'unknown';
 };
 const moduleOptions=kind==='reviews'?['all','01','02','03','04','05']:[];
 const countries=[...new Set(rows.map(r=>r.country).filter(Boolean))].sort((a,b)=>a.localeCompare(b));
 const statusCounts=Object.fromEntries(statuses.map(status=>[status,status==='all'?rows.length:rows.filter(r=>getStatus(r)===status).length]));
 const filtered=useMemo(()=>rows.filter(row=>{
  const match=!query||[row.name,row.country,row.status,row.module_id,row.response].some(x=>clean(x).includes(clean(query)));
  const status=filter==='all'||getStatus(row)===filter;
  const mod=moduleFilter==='all'||String(row.module_id||'').padStart(2,'0')===moduleFilter;
  return match&&status&&mod&&(country==='all'||row.country===country);
 }).sort((a,b)=>sort==='recent'&&kind==='reviews'?new Date(b.created_at||0)-new Date(a.created_at||0):String(a.name||'').localeCompare(String(b.name||''))),[rows,query,filter,moduleFilter,sort,kind,requirements,country]);
 const current=Math.min(shown,Math.max(0,Math.ceil(filtered.length/25)-1));const visible=filtered.slice(current*25,current*25+25);
 const rowKey=r=>kind==='reviews'?r.id:r.user_id;
 return <section className="c27-list" aria-label={title}>
  <div className="c27-listHead"><div><h2>{title}</h2></div><span className="c27-total">{visible.length} of {filtered.length} shown · {rows.length} total</span></div>
  <div className="c27-statusTabs" role="group" aria-label="Filter by status">{statuses.map(status=><button type="button" className={filter===status?'is-selected':''} aria-pressed={filter===status} key={status} onClick={()=>{setFilter(status);setShown(0);setExpanded('')}}>{kind==='access'||kind==='attendance'?accessLabel(status):status==='all'?'All':label(status)} <span>{statusCounts[status]}</span></button>)}</div>
  <div className="c27-filterBar" role="search" aria-label={'Filter '+title}>
   <OperationsSearch label="Search learner, country or response" value={query} onChange={v=>{setQuery(v);setShown(0)}}/>
   {(kind==='access'||kind==='attendance')&&<label className="c27-control"><select aria-label="Country" value={country} onChange={e=>{setCountry(e.target.value);setShown(0);setExpanded('')}}><option value="all">All countries</option>{countries.map(c=><option key={c} value={c}>{c}</option>)}</select></label>}
   {moduleOptions.length>0&&<label className="c27-control"><select aria-label="Module" value={moduleFilter} onChange={e=>{setModuleFilter(e.target.value);setShown(0)}}>{moduleOptions.map(m=><option key={m} value={m}>{m==='all'?'All modules':'Module '+m}</option>)}</select></label>}
   <label className="c27-control"><select aria-label="Order" value={sort} onChange={e=>setSort(e.target.value)}><option value="name">Name A–Z</option>{kind==='reviews'&&<option value="recent">Most recent</option>}</select></label>
   {(query||filter!=='all'||moduleFilter!=='all'||country!=='all')&&<button type="button" className="c27-reset" onClick={()=>{setQuery('');setFilter('all');setModuleFilter('all');setCountry('all');setShown(0);setExpanded('')}}>Clear filters</button>}
  </div>
  <div className="c27-listTableWrap"><table className={'c27-listTable'+(['access','attendance'].includes(kind)?' co-fourColumn':'')}>
   <thead><tr><th scope="col">Participant</th>{kind==='reviews'?<><th scope="col">Module</th><th scope="col">Attempt</th></>:kind==='certificates'?<><th scope="col">Lessons</th><th scope="col">Assignments</th><th scope="col">Sessions</th></>:kind==='attendance'?<th scope="col">Country</th>:<th scope="col">Country</th>}<th scope="col">{kind==='access'?'Access':'Status'}</th><th scope="col" className="c27-actionHeader">Action</th></tr></thead>
   <tbody>{visible.length===0&&<tr className="c27-emptyRow"><td colSpan={kind==='certificates'?6:kind==='reviews'?5:4}><Empty title={busy?'Loading records…':rows.length?'No matching records':kind==='access'||kind==='attendance'?'No participants yet':kind==='certificates'?'No eligibility records yet':'No submissions yet'}/></td></tr>}{visible.map(row=>{
    const open=expanded===rowKey(row),status=getStatus(row);
    return <React.Fragment key={rowKey(row)}>
     <tr className={open?'is-open':''}>
      <td><strong>{row.name||'Learner'}</strong>{kind==='reviews'&&<small>{row.created_at?new Date(row.created_at).toLocaleDateString('en-GB'):'Submission'}</small>}</td>
      {kind==='reviews'?<><td>Module {String(row.module_id||'').padStart(2,'0')}</td><td>{row.attempt||1}</td></>:kind==='certificates'?<><td>{Number(row.lessons||0)}/{requirements.lessons}</td><td>{Number(row.approved_assignments||0)}/{requirements.approved_assignments}</td><td>{Number(row.attendance||0)}/{requirements.attendance}</td></>:<td>{row.country||'Not recorded'}</td>}
      <td>{badge(status)}</td>
      <td className="c27-rowAction"><button type="button" aria-expanded={open} aria-label={(open?'Close':'Open')+' controls for '+(row.name||'learner')} onClick={()=>setExpanded(open?'':rowKey(row))}>{open?'Close':'Review'} <ChevronDown size={16} className={open?'rotated':''}/></button></td>
     </tr>
     {open&&<tr className="c27-expandedRow"><td colSpan={kind==='certificates'?6:kind==='reviews'?5:4}>
      <div className="c27-expanded" role="region" aria-label={'Manage '+row.name}>
       {kind==='access'&&<><p className="c27-detailTitle">Learner access · {row.country||'Country not specified'}</p><div className="c27-inlineActions">{['active','paused','withdrawn'].map(s=><button type="button" key={s} disabled={busy||row.status===s} className={s==='withdrawn'?'c27-danger':''} onClick={()=>onAccess(row,s)}>{s==='active'?'Activate':s==='paused'?'Pause':'Withdraw'}</button>)}</div></>}
       {kind==='reviews'&&<><p className="c27-detailTitle">Module {String(row.module_id||'').padStart(2,'0')} · Attempt {row.attempt||1}</p><div className="c27-submissionText">{row.response||'No written response'}</div>{row.evidence_url&&/^https:\/\/[^\s]+$/i.test(row.evidence_url)&&<a href={row.evidence_url} target="_blank" rel="noopener noreferrer" className="c27-evidenceLink">View practical evidence <ArrowUpRight size={15}/></a>}{row.speaker_url&&/^https:\/\/[^\s]+$/i.test(row.speaker_url)&&<a href={row.speaker_url} target="_blank" rel="noopener noreferrer" className="c27-evidenceLink">View speaker challenge <ArrowUpRight size={15}/></a>}{row.feedback&&<p className="c27-oldFeedback"><strong>Recorded feedback:</strong> {row.feedback}</p>}
        {row.status==='submitted'?<div className="c27-editPanel"><label>Score (0–100)<input type="number" min="0" max="100" value={scores[row.id]??''} placeholder="Enter score" required onChange={e=>update('score',row.id,e.target.value===''?null:Number(e.target.value))}/></label><label>Constructive feedback<textarea rows={4} placeholder="What was strong? What needs more evidence? What should they improve?" value={notes[row.id]||''} onChange={e=>update('note',row.id,e.target.value)}/></label><div className="c27-inlineActions">{[['approved','Approve'],['needs_revision','Request revision'],['rejected','Reject']].map(([decision,label])=><button type="button" key={decision} disabled={busy||String(notes[row.id]||'').trim().length<20||!Number.isInteger(scores[row.id])||scores[row.id]<0||scores[row.id]>100} onClick={()=>onReview(row,decision)}>{label}</button>)}</div><small>Feedback of at least 20 characters is required for each decision.</small></div>:<p>Decision recorded. This submission remains available for review history.</p>}
       </>}
       {kind==='attendance'&&<><p className="c27-detailTitle">Verify live attendance</p><p>Five sessions per learner; the graduation requirement is set for each cohort. Choose the actual session before recording attendance.</p><div className="c27-inlineActions"><label>Session<select value={modules[row.user_id]||'01'} onChange={e=>update('module',row.user_id,e.target.value)}>{['01','02','03','04','05'].map(n=><option value={n} key={n}>Module {n}</option>)}</select></label><button type="button" disabled={busy||row.status!=='active'} onClick={()=>onAttendance(row,true)}>Mark attended</button><button type="button" disabled={busy||row.status!=='active'} onClick={()=>onAttendance(row,false)}>Mark absent</button></div></>}
       {kind==='certificates'&&<><div className="c27-eligibility"><span>{Number(row.lessons||0)} / {requirements.lessons} lessons</span><span>{Number(row.approved_assignments||0)} / {requirements.approved_assignments} assignments</span><span>{Number(row.attendance||0)} / {requirements.attendance} sessions</span><span>{row.selection_code?'Selection code confirmed':'Selection code missing'}</span></div>
       {row.credential_code&&<p>Credential ID: <strong>{row.credential_code}</strong> · <a href={'/verify?id='+encodeURIComponent(row.credential_code)} target="_blank" rel="noopener noreferrer">Verification record</a></p>}{row.certificate_url&&<a href={row.certificate_url} target="_blank" rel="noopener noreferrer" className="c27-evidenceLink">View issued certificate <ArrowUpRight size={15}/></a>}
       {!row.certificate_url&&<div className="c27-editPanel"><label>Eligibility review rationale<textarea rows={3} placeholder="Document the evidence reviewed before approving." value={notes[row.user_id]||''} onChange={e=>update('note',row.user_id,e.target.value)}/></label><button type="button" disabled={busy||status!=='ready'||String(notes[row.user_id]||'').trim().length<12} onClick={()=>onApprove(row)}>Approve eligibility</button>{row.approved_certificate&&<><label>Certificate Google Drive link<input type="url" placeholder="https://drive.google.com/..." value={urls[row.user_id]||''} onChange={e=>update('url',row.user_id,e.target.value)}/></label><button type="button" disabled={busy||!/^https:\/\/(drive|docs)\.google\.com\//.test(urls[row.user_id]||'')} onClick={()=>onIssue(row)}>Issue certificate</button></>}</div>}
       </>}
      </div>
     </td></tr>}
    </React.Fragment>
   })}</tbody>
  </table></div>
  <OperationsPages page={current} setPage={p=>{setShown(p);setExpanded('')}} total={filtered.length} size={25}/>
 </section>;
}

export function AdminResourceList({title,description,rows=[],kind='missions',busy=false,onRefresh,loading=false}){
 const [query,setQuery]=useState('');
 const [status,setStatus]=useState('all');
 const [limit,setLimit]=useState(30);
 const options=[...new Set(rows.map(r=>String(kind==='funding'?(r.archived?'archived':r.published?'published':'draft'):(r.status||'not recorded')).toLowerCase()))].sort();
 const filtered=rows.filter(r=>{
  const words=[r.title,r.name,r.group_name,r.status,r.summary,r.description,r.country].map(clean).join(' ');
  const state=kind==='funding'?(r.archived?'archived':r.published?'published':'draft'):String(r.status||'not recorded').toLowerCase();
  return (!query||words.includes(clean(query)))&&(status==='all'||state===status);
 });
 return <section className="c27-list" aria-label={title}>
  <div className="c27-listHead"><div><h2>{title}</h2></div><span className="c27-total">{filtered.length} of {rows.length}</span></div>
  <div className="c27-filterBar"><OperationsSearch label={'Search '+title} value={query} onChange={v=>{setQuery(v);setLimit(30)}}/><label className="c27-control"><span>Status</span><select value={status} onChange={e=>{setStatus(e.target.value);setLimit(30)}}><option value="all">All statuses</option>{options.map(s=><option value={s} key={s}>{label(s)}</option>)}</select></label><button type="button" className="c27-refresh" disabled={busy||loading} onClick={onRefresh}>{loading?'Refreshing…':'Refresh records'}</button></div>
  <div className="c27-listTableWrap"><table className="c27-listTable"><thead><tr><th>{kind==='funding'?'Opportunity':'Mission group'}</th><th>Status</th><th>{kind==='funding'?'Applications':'Cohort'}</th></tr></thead><tbody>{!filtered.length&&<tr className="c27-emptyRow"><td colSpan={3}><Empty title={loading?'Loading records…':rows.length?'No matching records':'No records yet'}/></td></tr>}{filtered.slice(0,limit).map((r,i)=><tr key={r.id||i}><td><strong>{r.title||r.name||r.group_name||'Untitled'}</strong>{r.summary&&<small>{String(r.summary).slice(0,170)}</small>}</td><td>{badge(kind==='funding'?(r.archived?'archived':r.published?'published':'draft'):(r.status||'not recorded'))}</td><td>{kind==='funding'?Number(r.application_count||0):(r.cohort_key||'Selected cohort')}</td></tr>)}</tbody></table></div>
  {limit<filtered.length&&<div className="c27-pagination"><span>Showing {limit} of {filtered.length}</span><button onClick={()=>setLimit(x=>x+30)}>Show more <ChevronDown size={15}/></button></div>}
 </section>;
}
export function AdminMailList({rows=[],busy=false,selected=[],onSelectionChange=null,archived=false,hideHeader=false,renderAction=null}){
 const [query,setQuery]=useState(''),[status,setStatus]=useState('all'),[limit,setLimit]=useState(25);
 const filtered=rows.filter(r=>(status==='all'||r.status===status)&&(!query||clean(r.recipient_email).includes(clean(query))||clean(r.template_key).includes(clean(query))));
 return <section className="c27-list c27-deliveryList" aria-label={archived?"Archived admissions emails":"Recent admissions emails"}>
  {!hideHeader&&<div className="c27-mailHeader"><div className="c27-mailHeadingText"><h2>{archived?'Archived delivery records':'Admissions delivery ledger'}</h2><p>Manage email delivery records for this cohort.</p></div><span className="c27-total">{filtered.length} of {rows.length}</span></div>}
  <div className="c27-mailToolbar">
   <div className="c27-mailFilterRow">
    <label className="c27-mailSearch"><span>Search records</span><input type="search" placeholder="Recipient or message" value={query} onChange={e=>{setQuery(e.target.value);setLimit(25)}}/></label>
    <label className="c27-mailStatus"><span>Delivery status</span><select value={status} onChange={e=>{setStatus(e.target.value);setLimit(25)}}>{['all','pending','sent','failed','retrying','cancelled'].map(s=><option value={s} key={s}>{s==='all'?'All statuses':label(s)}</option>)}</select></label>
   </div>
   {onSelectionChange&&<div className="c27-mailSelectionRow"><label className="c27-mailSelect"><input type="checkbox" checked={filtered.length>0&&filtered.every(r=>selected.includes(r.id))} onChange={e=>onSelectionChange(e.target.checked?[...new Set([...selected,...filtered.map(r=>r.id)])]:selected.filter(id=>!filtered.some(r=>r.id===id)))} disabled={busy||!filtered.length}/> <span>Select all loaded ({filtered.length})</span></label><span className="c27-mailSelectedCount">{selected.length} selected</span></div>}
  </div>
  <div className="c27-listTableWrap"><table className="c27-listTable"><thead><tr>{onSelectionChange&&<th>Select</th>}<th>Recipient</th><th>Message</th><th>Status</th><th>Attempts</th>{renderAction&&<th>Action</th>}</tr></thead><tbody>{!filtered.length&&<tr className="c27-emptyRow"><td colSpan={(onSelectionChange?5:4)+(renderAction?1:0)}><Empty title={rows.length?'No matching messages':'No delivery records'}/></td></tr>}{filtered.slice(0,limit).map(r=><tr key={r.id}>{onSelectionChange&&<td><input type="checkbox" aria-label={"Select delivery record for "+r.recipient_email} checked={selected.includes(r.id)} onChange={e=>onSelectionChange(e.target.checked?[...selected,r.id]:selected.filter(id=>id!==r.id))}/></td>}<td>{r.recipient_email}</td><td>{label(r.template_key)}</td><td>{badge(r.status)}</td><td>{Number(r.attempts||0)}{r.last_error&&<small title={r.last_error}>Delivery error recorded</small>}</td>{renderAction&&<td className="c27-rowAction">{renderAction(r)}</td>}</tr>)}</tbody></table></div>
  {limit<filtered.length&&<div className="c27-pagination"><span>Showing {limit} of {filtered.length}</span><button type="button" onClick={()=>setLimit(n=>n+25)}>Show more <ChevronDown size={16}/></button></div>}
 </section>;
}
