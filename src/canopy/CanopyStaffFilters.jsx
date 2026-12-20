import React,{useState} from 'react';
import {ChevronDown} from 'lucide-react';
import {OperationsPages,OperationsSearch,countryLabel} from './CanopyOperationsUI';
import './canopyStaffFilters.css';
export function CheckFilter({label,options,values,onChange}){
 return <details className="co-checkFilter"><summary>{label}{values.length>0&&<b>{values.length}</b>}<ChevronDown size={14}/></summary><div className="co-checkOptions"><label><input type="checkbox" checked={!values.length} onChange={()=>onChange([])}/>All</label>{options.map(([id,text])=><label key={id}><input type="checkbox" checked={values.includes(id)} onChange={()=>onChange(values.includes(id)?values.filter(v=>v!==id):[...values,id])}/>{text}</label>)}</div></details>;
}
export function CountryCheckFilter({rows,values,onChange}){
 const options=[...new Set(rows.map(r=>countryLabel(r.country)||'Not recorded'))].sort().map(c=>[c,c]);
 return <CheckFilter label="Country" options={options} values={values} onChange={onChange}/>;
}
export const countryMatches=(r,values)=>!values.length||values.includes(countryLabel(r.country)||'Not recorded');
export function GroupRecipients({members=[],submissions=[],selected,onChange,fixedModule=null}){
 const [countries,setCountries]=useState([]),[modules,setModules]=useState([]),[statuses,setStatuses]=useState([]),[query,setQuery]=useState(''),[page,setPage]=useState(0);
 const active=members.filter(r=>r.status==='active');
 const records=new Map();
 for(const s of submissions){const key=s.user_id+':'+s.module_id,old=records.get(key);if(!old||Number(s.attempt)>Number(old.attempt))records.set(key,s)}
 const visible=active.filter(r=>{
  if(!countryMatches(r,countries)||!String([r.name,r.full_name,r.country].join(' ')).toLowerCase().includes(query.trim().toLowerCase()))return false;
  const scope=modules.length?modules:['01','02','03','04','05'];
  if(fixedModule||!statuses.length&&!modules.length)return true;
  return scope.some(m=>statuses.length?statuses.includes(records.get(r.user_id+':'+m)?.status||'not_submitted'):records.has(r.user_id+':'+m));
 });
 const shown=visible.slice(Math.min(page,Math.max(0,Math.ceil(visible.length/15)-1))*15,Math.min(page,Math.max(0,Math.ceil(visible.length/15)-1))*15+15);
 const visibleIds=visible.map(r=>r.user_id),all=visibleIds.length>0&&visibleIds.every(id=>selected.includes(id));
 const change=(setter,value)=>{setter(value);setPage(0);onChange([])};
 return <div className="co-groupRecipients"><div className="co-groupFilters"><OperationsSearch label="Search recipients" value={query} onChange={v=>change(setQuery,v)}/><CountryCheckFilter rows={active} values={countries} onChange={v=>change(setCountries,v)}/>{fixedModule?<span className="co-moduleScope">Module {fixedModule}</span>:<><CheckFilter label="Module" options={['01','02','03','04','05'].map(m=>[m,'Module '+m])} values={modules} onChange={v=>change(setModules,v)}/><CheckFilter label="Assignment status" options={ [['not_submitted','Not submitted'],['submitted','Awaiting review'],['approved','Approved'],['needs_revision','Revision requested'],['rejected','Rejected']]} values={statuses} onChange={v=>change(setStatuses,v)}/></>}</div>
 <div className="co-groupSelection"><label><input type="checkbox" checked={all} disabled={!visible.length} onChange={()=>onChange(all?[]:visibleIds)}/> Select all matching ({visible.length})</label><strong>{selected.length} selected</strong></div>
 <div className="co-groupRows">{shown.map(r=><label key={r.user_id}><input type="checkbox" checked={selected.includes(r.user_id)} onChange={()=>onChange(selected.includes(r.user_id)?selected.filter(id=>id!==r.user_id):[...selected,r.user_id])}/><span>{r.name||r.full_name||'Learner'}</span><small>{countryLabel(r.country)||'—'}</small></label>)}{!visible.length&&<p>No matching active learners.</p>}</div><OperationsPages page={Math.min(page,Math.max(0,Math.ceil(visible.length/15)-1))} setPage={setPage} total={visible.length} size={15}/></div>;
}
