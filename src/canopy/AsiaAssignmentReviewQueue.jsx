import React,{useMemo,useState} from 'react';
import AsiaAssignmentReview from './AsiaAssignmentReview';
import {OperationsSearch,OperationsPages} from './CanopyOperationsUI';
import './Canopy2027Learning.css';
import './Canopy2027AdminTables.css';

export default function AsiaAssignmentReviewQueue({
 rows=[],
 busy=false,
 tester=false,
 onReview
}){

 const [module,setModule]=useState('all');

 const [status,setStatus]=useState('submitted');

 const [search,setSearch]=useState('');

 const [expanded,setExpanded]=useState(null);
 const [limit,setLimit]=useState(0);

 const latest=useMemo(()=>{

  const records=new Map();

  for(const row of rows){

   const identity=String(row.user_id||row.id)
    +':'+String(row.module_id);

   const previous=records.get(identity);

   if(!previous||
      Number(row.attempt||0)>
      Number(previous.attempt||0)){

    records.set(identity,row);

   }

  }

  return Array.from(records.values());

 },[rows]);

 const counts={
  submitted:latest.filter(
   r=>r.status==='submitted'
  ).length,

  approved:latest.filter(
   r=>r.status==='approved'
  ).length,

  needs_revision:latest.filter(
   r=>r.status==='needs_revision'
  ).length,

  rejected:latest.filter(
   r=>r.status==='rejected'
  ).length
 };

 const visible=latest.filter(row=>{

  if(module!=='all'&&
     String(row.module_id)!==module)return false;

  if(status!=='all'&&
     row.status!==status)return false;

  const query=search.trim().toLowerCase();

  return !query||
   String(row.name||'').toLowerCase().includes(query);

 });

 const current=Math.min(limit,Math.max(0,Math.ceil(visible.length/25)-1));
 const label=value=>({

  submitted:'Awaiting review',

  approved:'Passed',

  needs_revision:'Revision requested',

  rejected:'Not approved'

 })[value]||String(value||'Unknown').replaceAll('_',' ');

 return <section className="c27-asiaReviewQueue">

  <header className="c27-listHead"><h2>Assignment reviews</h2><span className="c27-total">{visible.length} of {visible.length} shown · {latest.length} total</span></header>

  {tester&&<p role="status" className="c27-policyNote">

   Read-only tester preview.
   No live assessment records will be changed.

  </p>}

  <div className="c27-statusTabs" role="group" aria-label="Assessment status">{[['all','All',latest.length],['submitted','Awaiting review',counts.submitted],['approved','Passed',counts.approved],['needs_revision','Revision requested',counts.needs_revision],['rejected','Not approved',counts.rejected]].map(([id,title,count])=><button type="button" key={id} className={status===id?'is-selected':''} aria-pressed={status===id} onClick={()=>{setStatus(id);setExpanded(null);setLimit(0)}}>{title}<span>{count}</span></button>)}</div>
  <div className="c27-filterBar">
   <OperationsSearch label="Search learner name" placeholder="Search learner" value={search} disabled={busy} onChange={v=>{setSearch(v);setLimit(0);setExpanded(null)}}/>
   <select aria-label="Module" value={module} disabled={busy} onChange={e=>{setModule(e.target.value);setExpanded(null);setLimit(0)}}><option value="all">All modules</option>{['01','02','03','04','05'].map(id=><option key={id} value={id}>Module {id}</option>)}</select>
  </div>
  <div className="c27-reviewTableHead" aria-hidden="true"><span>Participant / Module</span><span>Status</span><span>Score</span><span>Action</span></div>
  {!visible.length&&<div className="c27-empty" role="status"><strong>{busy?'Loading assignments…':latest.length?'No matching assignments':'No assignments yet'}</strong></div>}
  <div className="c27-reviewQueueRows">

   {visible.slice(current*25,current*25+25).map(row=>

    <section key={row.id} className="c27-reviewQueueRow">

     <div className="c27-reviewQueueSummary">

      <div>

       <strong>{row.name||'Learner'}</strong>

       <small>

        Module {row.module_id}
        {' · Attempt '}
        {row.attempt}
        {' of 3'}

       </small>

      </div>

      <span>{label(row.status)}</span>

      <strong>{row.score==null?'—':row.score+'/100'}</strong>

      <button
       type="button"
       className="canopySecondary"
       disabled={busy}
       aria-expanded={expanded===row.id}
       onClick={()=>setExpanded(
        previous=>previous===row.id?null:row.id
       )}
      >

       {expanded===row.id
        ?'Close'
        :row.status==='submitted'
         ?'Review'
         :'View result'}

      </button>

     </div>

     {expanded===row.id&&

      (row.status==='submitted'?

       <AsiaAssignmentReview
        key={row.id}
        record={row}
        busy={busy||tester}
        onReview={(id,decision,marks,feedback)=>{

         if(tester||busy)return;

         onReview(id,decision,marks,feedback);

        }}
       />

       :<div className="c27-reviewArchived">

        <h3>Assessment result</h3>

        <p>{row.score!=null
         ?row.score+'/100'
         :'No recorded score'}</p>

        <p style={{
         whiteSpace:'pre-wrap',
         overflowWrap:'anywhere'
        }}>

         {String(row.feedback||'No reviewer feedback recorded.').replace(/\[CANOPY_REVISION:[a-z,]+\]\s*/i,'')}

        </p>

        {[ ['Practical evidence',row.evidence_url],['Speaker evidence',row.speaker_url] ].map(([label,url])=>{try{const u=new URL(url);return u.protocol==='https:'&&!u.username&&!u.password?<p key={label}><a href={u.href} target="_blank" rel="noopener noreferrer">{label}</a></p>:null}catch{return null}})}
        <details>

         <summary>Submitted paragraph</summary>

         <p style={{
          whiteSpace:'pre-wrap',
          overflowWrap:'anywhere'
         }}>

          {row.response||'No response available.'}

         </p>

        </details>

       </div>)

     }

    </section>

   )}

  </div>

  <OperationsPages page={current} setPage={v=>{setLimit(v);setExpanded(null)}} total={visible.length}/>

 </section>;

}
