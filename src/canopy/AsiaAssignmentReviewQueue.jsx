import React,{useMemo,useState} from 'react';
import AsiaAssignmentReview from './AsiaAssignmentReview';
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
 const [limit,setLimit]=useState(30);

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

 const label=value=>({

  submitted:'Awaiting review',

  approved:'Passed',

  needs_revision:'Revision requested',

  rejected:'Not approved'

 })[value]||String(value||'Unknown').replaceAll('_',' ');

 return <section className="c27-asiaReviewQueue">

  <header className="c27-listHead"><h2>Assignment reviews</h2><span className="c27-total">{Math.min(limit,visible.length)} of {visible.length} shown · {latest.length} total</span></header>

  {tester&&<p role="status" className="c27-policyNote">

   Read-only tester preview.
   No live assessment records will be changed.

  </p>}

  <div className="c27-reviewQueueMetrics">

   {[
    ['Awaiting review',counts.submitted],
    ['Passed',counts.approved],
    ['Revision requested',counts.needs_revision],
    ['Not approved',counts.rejected]
   ].map(([title,value])=>

    <div key={title}>
     <strong>{value}</strong>
     <span>{title}</span>
    </div>

   )}

  </div>

  <div className="c27-reviewQueueFilters">

   <label>

    Module

    <select
     value={module}
     disabled={busy}
     onChange={event=>{

      setModule(event.target.value);

      setExpanded(null);setLimit(30);

     }}
    >

     <option value="all">All modules</option>

     {['01','02','03','04','05'].map(id=>

      <option key={id} value={id}>
       Module {id}
      </option>

     )}

    </select>

   </label>

   <label>

    Assessment status

    <select
     value={status}
     disabled={busy}
     onChange={event=>{

      setStatus(event.target.value);

      setExpanded(null);

     }}
    >

     <option value="submitted">Awaiting review</option>

     <option value="approved">Passed</option>

     <option value="needs_revision">Revision requested</option>

     <option value="rejected">Not approved</option>

     <option value="all">All statuses</option>

    </select>

   </label>

   <label>

    Find a learner

    <input
     type="search"
     value={search}
     disabled={busy}
     onChange={event=>{setSearch(event.target.value);setLimit(30);setExpanded(null)}}
     placeholder="Search learner name"
    />

   </label>

  </div>

  <div className="c27-reviewTableHead" aria-hidden="true"><span>Participant / Module</span><span>Status</span><span>Score</span><span>Action</span></div>
  {!visible.length&&<div className="c27-empty" role="status"><strong>{busy?'Loading assignments…':latest.length?'No matching assignments':'No assignments yet'}</strong></div>}
  <div className="c27-reviewQueueRows">

   {visible.slice(0,limit).map(row=>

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

  <div className="c27-pagination"><span>Showing {Math.min(limit,visible.length)} of {visible.length}</span><button type="button" disabled={limit>=visible.length} onClick={()=>setLimit(n=>n+30)}>Show 30 more</button></div>

 </section>;

}
