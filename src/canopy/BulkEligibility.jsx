import {confirmCanopy} from './canopyDialogs.js';
import React,{useState} from 'react';
import {CheckCheck} from 'lucide-react';
import {bulkApproveCohortEligibility} from './canopyLearningApi';
export function useBulkEligibility({rows,cohortKey,viewer,tester=false,busy=false,onRefresh}){
 const [selected,setSelected]=useState([]),[working,setWorking]=useState(false),[notice,setNotice]=useState(''),[error,setError]=useState('');
 const eligible=rows.filter(r=>r.ready&&!r.approved_certificate&&!r.certificate_url),ids=new Set(eligible.map(r=>r.user_id)),chosen=selected.filter(id=>ids.has(id));
 const toggle=id=>setSelected(v=>v.includes(id)?v.filter(x=>x!==id):[...v,id]);
 async function approve(){if(working||busy||tester||!chosen.length)return;if(!await confirmCanopy('Verify eligibility for '+chosen.length+' selected learners? This does not issue certificates.'))return;setWorking(true);setError('');setNotice('');try{const result=await bulkApproveCohortEligibility(cohortKey,chosen,viewer.session);setNotice((result?.approved||0)+' approved · '+(result?.skipped||0)+' skipped. No certificates issued.');if(result?.failures?.length)setError(result.failures.length+' records did not pass server verification. Refresh eligibility before retrying.');setSelected([]);await onRefresh?.()}catch(e){setError(e.message)}finally{setWorking(false)}}
 const column={label:'Select',render:r=>r.ready&&!r.approved_certificate&&!r.certificate_url?<input type="checkbox" className="co-eligibilityCheck" aria-label={'Select '+r.name} checked={chosen.includes(r.user_id)} disabled={working||busy||tester} onChange={()=>toggle(r.user_id)}/>:null};
 const controls=<div className="co-bulkEligibility"><button type="button" className="co-button" disabled={working||busy||tester||!eligible.length} onClick={()=>setSelected(eligible.map(r=>r.user_id))}>Select all eligible ({eligible.length})</button>{chosen.length>0&&<button type="button" className="co-button" disabled={working} onClick={()=>setSelected([])}>Clear selection</button>}<button type="button" className="co-button co-primary" disabled={working||busy||tester||!chosen.length} onClick={approve}><CheckCheck size={16}/> {working?'Verifying…':'Approve selected ('+chosen.length+')'}</button></div>;
 return {column,controls,notice:notice&&<p role="status">{notice}</p>,error:error&&<p role="alert">{error}</p>};
}
