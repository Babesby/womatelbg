import React,{useState} from 'react';
import {RefreshCw,SlidersHorizontal} from 'lucide-react';
import {OperationsMetrics,OperationsRecords,OperationsCountry,countryLabel} from './CanopyOperationsUI';
import {useBulkEligibility} from './BulkEligibility';
import {graduateRequirementsMet} from './Canopy2027GraduateRegistry';

const emptyFilters={lessons:'all',assignments:'all',attendance:'all',selection:'all'};
const pass=(value,total,filter)=>filter==='all'||filter==='met'&&Number(value)>=total||filter==='remaining'&&Number(value)<total;
const driveLink=url=>/^https:\/\/(drive|docs)\.google\.com\/[^\s]+$/i.test(String(url||'').trim())&&String(url||'').length<=1000;
export default function Canopy2027CertificateAdmin({viewer,cohortKey,members=[],progress=[],requirements={},busy=false,loading=false,tester=false,notes={},urls={},update,onApprove,onIssue,onRefresh}){
 const [query,setQuery]=useState(''),[status,setStatus]=useState('all'),[country,setCountry]=useState('all'),[filters,setFilters]=useState(emptyFilters),[showFilters,setShowFilters]=useState(false);
 const memberMap=new Map(members.map(r=>[r.user_id,r]));
 const limits={lessons:requirements.lessons??20,assignments:requirements.approved_assignments??5,attendance:requirements.attendance??5};
 const rows=progress.map(p=>{const member=memberMap.get(p.user_id),active=member?.status==='active',ready=active&&graduateRequirementsMet(p,requirements);return {...p,country:member?.country||'',active,ready,state:p.certificate_url?'issued':p.approved_certificate?'approved':ready?'ready':'pending'}});
 const filtered=rows.filter(r=>(status==='all'||r.state===status)&&(country==='all'||countryLabel(r.country)===country)&&pass(r.lessons,limits.lessons,filters.lessons)&&pass(r.approved_assignments,limits.assignments,filters.assignments)&&pass(r.attendance,limits.attendance,filters.attendance)&&(filters.selection==='all'||(filters.selection==='verified')===Boolean(r.selection_code)));
 const labels={issued:'Issued',approved:'Eligibility approved',ready:'Ready for review',pending:'Still progressing'};
 const bulk=useBulkEligibility({rows,cohortKey,viewer,tester,busy,onRefresh});
 const columns=[bulk.column,
  {label:'Learner',render:r=><><strong>{r.name||'Learner'}</strong>{!r.active&&<small>Not active</small>}</>},
  {label:'Country',render:r=>countryLabel(r.country)||'—'},
  {label:'Assignments',render:r=>Number(r.approved_assignments||0)+'/'+limits.assignments},
  {label:'Lessons',render:r=>Number(r.lessons||0)+'/'+limits.lessons},
  {label:'Attendance',render:r=>Number(r.attendance||0)+'/'+limits.attendance},
  {label:'Selection code',render:r=>r.selection_code?'Verified':'Pending'},
  {label:'Status',render:r=><span className={'co-status '+(['approved','issued'].includes(r.state)?'is-good':'')}>{labels[r.state]}</span>}
 ];
 const filterCount=Object.values(filters).filter(x=>x!=='all').length;
 return <section className="co-compactWorkspace co-certificateWorkspace">
 <OperationsMetrics items={[[ 'Learners',rows.length],['Ready for review',rows.filter(r=>r.state==='ready').length],['Eligibility approved',rows.filter(r=>r.approved_certificate).length],['Issued certificates',rows.filter(r=>r.certificate_url).length]]}/>
 {bulk.controls}{bulk.notice}{bulk.error}<OperationsRecords key={status+'|'+country+'|'+JSON.stringify(filters)} rows={filtered} columns={columns} size={15} query={query} onQueryChange={setQuery} loading={loading} empty={rows.length?'No matching learners':'No learners enrolled yet'} searchLabel="Search certificate candidates" searchText={r=>[r.name,r.country,countryLabel(r.country),r.credential_code].join(' ')} className="co-registryRecords" filters={<><OperationsCountry rows={rows} value={country} onChange={setCountry}/><select className="co-filterSelect" aria-label="Certificate status" value={status} onChange={e=>setStatus(e.target.value)}><option value="all">All statuses</option>{Object.entries(labels).map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></>} toolbar={<div className="co-toolbarActions"><button type="button" className="co-button" aria-expanded={showFilters} aria-controls="certificate-progress-filters" onClick={()=>setShowFilters(v=>!v)}><SlidersHorizontal size={16}/>Filters{filterCount>0?' · '+filterCount:''}</button><button type="button" className="co-button co-iconButton" title="Refresh certificates" aria-label="Refresh certificates" onClick={onRefresh} disabled={loading||busy}><RefreshCw size={17}/></button></div>} extraControls={showFilters&&<div className="co-advancedFilters" id="certificate-progress-filters">{[['assignments','Assignments'],['lessons','Lessons'],['attendance','Attendance']].map(([key,label])=><label key={key}>{label}<select aria-label={label+' progress'} value={filters[key]} onChange={e=>setFilters(f=>({...f,[key]:e.target.value}))}><option value="all">All</option><option value="met">Requirement met</option><option value="remaining">Still progressing</option></select></label>)}<label>Selection code<select value={filters.selection} onChange={e=>setFilters(f=>({...f,selection:e.target.value}))}><option value="all">All</option><option value="verified">Verified</option><option value="pending">Pending</option></select></label><button className="co-textAction" type="button" onClick={()=>{setFilters(emptyFilters);setStatus('all');setCountry('all')}}>Clear filters</button></div>} details={r=><div className="co-certificateDetail">
  {r.credential_code&&<p>Credential ID: <strong>{r.credential_code}</strong> · <a href={'/verify?id='+encodeURIComponent(r.credential_code)} target="_blank" rel="noopener noreferrer">Verify</a></p>}
  {r.certificate_url?<>{/^https:\/\//.test(r.certificate_url)&&<a className="co-button" href={r.certificate_url} target="_blank" rel="noopener noreferrer">View issued certificate</a>}</>:r.state==='approved'?<><label>Certificate Google Drive link<input type="url" aria-label={'Certificate link for '+r.name} value={urls[r.user_id]||''} onChange={e=>update('url',r.user_id,e.target.value)}/></label>{!r.ready&&<p className="co-help">Current requirements or active membership are not met.</p>}<button type="button" className="co-button co-primary" disabled={tester||busy||!r.ready||!driveLink(urls[r.user_id])} onClick={()=>onIssue(r)}>Issue certificate</button></>:r.ready?<><label>Eligibility review rationale<textarea rows={3} value={notes[r.user_id]||''} onChange={e=>update('note',r.user_id,e.target.value)}/></label><button type="button" className="co-button co-primary" disabled={tester||busy||String(notes[r.user_id]||'').trim().length<12} onClick={()=>onApprove(r)}>Approve eligibility</button></>:<p className="co-help">Approval becomes available when the learner satisfies the programme requirements.</p>}
 </div>}/>
 </section>;
}
