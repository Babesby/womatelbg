import React from 'react';
import './canopyStaffCharts.css';
const colors=['#d9aa36','#21846b','#db8060','#a63746'];
const states=[['submitted','Awaiting review'],['approved','Approved'],['needs_revision','Revision requested'],['rejected','Rejected']];
const val=x=>Math.max(0,Number(x)||0);
const total=(rows,status)=>rows.filter(r=>r.status===status).reduce((n,r)=>n+val(r.total),0);
export function StaffAssessmentChart({counts=[],learners=null}){
 const values=states.map(([s])=>total(counts,s)),sum=values.reduce((a,b)=>a+b,0);let offset=0;
 const stops=values.map((n,i)=>{const a=offset;offset+=sum?n/sum*100:0;return colors[i]+' '+a+'% '+offset+'%'});
 return <section className="cs-chart cs-chartSummary" aria-label="Assignment status">{learners!==null&&<div className="cs-activeCount"><span>Active learners</span><strong>{learners}</strong></div>}<div className="cs-donut" role="img" aria-label={sum+' submission records'} style={{background:sum?'conic-gradient('+stops.join(',')+')':'#e7eee8'}}><div><strong>{sum}</strong><span>Submissions</span></div></div><div className="cs-chartLegend">{states.map(([s,l],i)=><div key={s}><i style={{background:colors[i]}}/><span>{l}</span><b>{values[i]}</b></div>)}</div></section>;
}
export function StaffModuleChart({counts=[],modules=[],onModule}){
 const values=modules.map(m=>states.map(([s])=>total(counts.filter(r=>r.module_id===m),s)));
 const max=Math.max(1,...values.map(v=>v.reduce((a,b)=>a+b,0)));
 return <div className="cs-moduleChart"><div className="cs-inlineLegend">{states.map(([s,l],i)=><span key={s}><i style={{background:colors[i]}}/>{l}</span>)}</div>{modules.map((m,i)=><div className="cs-moduleRow" key={m}><span>{onModule?<button type="button" onClick={()=>onModule(m)}>Module {m}</button>:'Module '+m}</span><div className="cs-track" role="img" aria-label={states.map(([,label],j)=>label+' '+values[i][j]).join(', ')}>{values[i].map((n,j)=><span key={j} title={states[j][1]+': '+n} style={{width:n/max*100+'%',background:colors[j]}}/>)}</div><b>{values[i].reduce((a,b)=>a+b,0)}</b></div>)}</div>;
}
export function StaffLessonChart({learners=[],modules=[]}){
 const values=modules.map(m=>{const rows=learners.filter(r=>r.module_id===m);return [rows.length,rows.reduce((n,r)=>n+val(r.completed_lessons),0),rows.filter(r=>val(r.completed_lessons)>=4).length]});
 const labels=['Learners with progress','Lessons completed','Completed all 4'],palette=['#74b9a2','#0f6b55','#e0b342'];
 const max=Math.max(1,...values.flat());
 return <div className="cs-moduleChart"><div className="cs-inlineLegend">{labels.map((l,i)=><span key={l}><i style={{background:palette[i]}}/>{l}</span>)}</div>{modules.map((m,i)=><div className="cs-lessonRow" key={m}><span>Module {m}</span><div>{values[i].map((n,j)=><div className="cs-lessonBar" key={j}><div className="cs-track" role="img" aria-label={labels[j]+': '+n}><span style={{width:n/max*100+'%',background:palette[j]}}/></div><b>{n}</b></div>)}</div></div>)}</div>;
}
