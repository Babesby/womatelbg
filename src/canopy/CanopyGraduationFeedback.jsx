import React,{useEffect,useRef,useState} from 'react';
import {getGraduationFeedbackStatus,submitGraduationFeedback,getAdminGraduationFeedback} from './canopyLearningApi';
import {OperationsMetrics,OperationsRecords,OperationsCountry,countryLabel} from './CanopyOperationsUI';
import {canopyPost2026Runtime} from './canopyCohortRuntime2027';
import {CheckCircle2,RefreshCw} from 'lucide-react';
import './NativeGraduationFeedback.css';
import {signOut} from './canopyApi';
const questions=[['satisfaction','Overall programme experience'],['relevance','Relevance of the learning content'],['confidence','Confidence applying what you learned'],['support','Support from WOMATE']];
const empty={satisfaction:'',relevance:'',confidence:'',support:'',most_useful:'',improvements:''};
export function FeedbackForm({viewer,cohortKey,tester=false,onComplete=()=>{}}){
 const [form,setForm]=useState(empty),[busy,setBusy]=useState(false),[error,setError]=useState('');
 const update=(k,v)=>setForm(f=>({...f,[k]:v}));
 const ready=questions.every(([k])=>form[k])&&form.most_useful.trim()&&form.improvements.trim();
 async function submit(e){e.preventDefault();if(!ready||busy)return;setBusy(true);setError('');try{if(!tester){const result=await submitGraduationFeedback(cohortKey,form,viewer.session);if(!result?.submitted)throw Error('Feedback has not been recorded. Please retry.')}onComplete()}catch(e){setError(e.message)}finally{setBusy(false)}}
 return <form className="cfb-form" onSubmit={submit}><p>Your honest feedback helps WOMATE improve the programme. Responses are visible to authorised WOMATE administrators.</p>
 {questions.map(([key,label])=><fieldset key={key}><legend>{label}</legend><div className="cfb-rating">{[1,2,3,4,5].map(n=><label key={n}><input type="radio" name={key} value={n} required checked={Number(form[key])===n} onChange={()=>update(key,String(n))}/><span>{n}</span></label>)}</div><div className="cfb-ratingScale"><span>Very low</span><span>Excellent</span></div></fieldset>)}
 <label>What was most useful to you?<textarea rows={3} maxLength={3000} required value={form.most_useful} onChange={e=>update('most_useful',e.target.value)}/></label>
 <label>What could WOMATE improve?<textarea rows={3} maxLength={3000} required value={form.improvements} onChange={e=>update('improvements',e.target.value)}/></label>
 {error&&<p role="alert">{error}</p>}<button type="submit" className="cfb-submit" disabled={!ready||busy}>{busy?'Submitting…':tester?'Submit preview feedback':'Submit feedback'}</button>
 </form>
}
export function FeedbackPreview({viewer,cohortKey}){
 const [submitted,setSubmitted]=useState(false);const modal=useRef(null);
 useEffect(()=>{if(!submitted&&modal.current&&!modal.current.open)modal.current.showModal()},[submitted]);
 return <main className="cfb-preview"><h1>Feedback</h1>{submitted?<><p role="status"><CheckCircle2 size={20}/> Preview complete. No response was stored.</p><button className="co-button" onClick={()=>setSubmitted(false)}>Preview again</button></>:<dialog ref={modal} className="cfb-dialog" onCancel={e=>e.preventDefault()} aria-labelledby="cfb-preview-title"><div className="cfb-dialogBody"><h1 id="cfb-preview-title">Programme feedback</h1><p>Tester preview · no response is stored.</p><FeedbackForm viewer={viewer} cohortKey={cohortKey} tester onComplete={()=>setSubmitted(true)}/></div></dialog>}</main>
}
export function GraduationFeedbackGate({viewer,cohortKey}){
 const runtime=canopyPost2026Runtime(cohortKey),opening=runtime?.graduationDate?Date.parse(runtime.graduationDate+'T00:00:00Z')-2*86400000:Infinity;
 const [state,setState]=useState(null),[error,setError]=useState(''),[retry,setRetry]=useState(0);const dialog=useRef(null);
 useEffect(()=>{let alive=true;let timer;async function check(){let delay=60000;try{const data=await getGraduationFeedbackStatus(cohortKey,viewer.session);if(data?.submitted)delay=null;else if(!data?.required&&data?.opens_at)delay=Math.max(1000,Math.min(3600000,Date.parse(data.opens_at)-Date.now()));if(alive){setState(data);setError('')}}catch(e){if(alive)setError(e.message)}finally{if(alive&&delay!==null)timer=setTimeout(check,delay)}}check();return()=>{alive=false;clearTimeout(timer)}},[cohortKey,viewer?.session?.access_token,retry]);
 const blocking=Boolean(state?.required)||state?.submitted!==true&&Date.now()>=opening&&(!state||Boolean(error));
 useEffect(()=>{if(blocking&&dialog.current&&!dialog.current.open)dialog.current.showModal();if(!blocking&&dialog.current?.open)dialog.current.close()},[blocking]);
 if(!blocking)return null;
 return <dialog ref={dialog} className="cfb-dialog" onCancel={e=>e.preventDefault()} aria-labelledby="cfb-title"><div className="cfb-dialogBody"><h1 id="cfb-title">Programme feedback</h1>{state?.required?<FeedbackForm viewer={viewer} cohortKey={cohortKey} onComplete={()=>setState({submitted:true,required:false})}/>:<><p role={error?'alert':'status'}>{error||'Checking your feedback status…'}</p>{error&&<button type="button" className="cfb-submit" onClick={()=>setRetry(x=>x+1)}>Retry</button>}</>}<button type="button" className="cfb-signout" onClick={async()=>{try{await signOut();window.location.assign('/canopy/login')}catch(e){setError(e.message)}}}>Sign out</button></div></dialog>
}
export function GraduationFeedbackAdmin({viewer,cohortKey}){
 const [rows,setRows]=useState([]),[status,setStatus]=useState('all'),[country,setCountry]=useState('all'),[loading,setLoading]=useState(true),[error,setError]=useState('');
 async function load(){setLoading(true);try{const result=await getAdminGraduationFeedback(cohortKey,viewer.session);setRows(Array.isArray(result)?result:[]);setError('')}catch(e){setError(e.message)}finally{setLoading(false)}}
 useEffect(()=>{load()},[cohortKey,viewer?.session?.access_token]);const submitted=rows.filter(r=>r.submitted_at);
 return <section className="co-compactWorkspace"><OperationsMetrics items={[[ 'Responses',submitted.length],['Awaiting feedback',rows.length-submitted.length],['Overall rating',submitted.length?(submitted.reduce((sum,r)=>sum+Number(r.satisfaction),0)/submitted.length).toFixed(1)+'/5':'—']]}/>{error&&<p role="alert">{error}</p>}<OperationsRecords rows={rows.filter(r=>(status==='all'||(status==='submitted')===Boolean(r.submitted_at))&&(country==='all'||countryLabel(r.country)===country))} loading={loading} columns={[{label:'Learner',key:'name'},{label:'Country',key:'country'},{label:'Status',render:r=>r.submitted_at?'Submitted':'Awaiting feedback'},{label:'Overall rating',render:r=>r.satisfaction?r.satisfaction+'/5':'—'},{label:'Submitted',render:r=>r.submitted_at?new Date(r.submitted_at).toLocaleDateString():'—'}]} filters={<><select aria-label="Feedback status" value={status} onChange={e=>setStatus(e.target.value)}><option value="all">All learners</option><option value="submitted">Submitted</option><option value="pending">Awaiting feedback</option></select><OperationsCountry rows={rows} value={country} onChange={setCountry}/></>} toolbar={<button className="co-button" onClick={load} disabled={loading} aria-label="Refresh feedback"><RefreshCw size={17}/></button>} details={r=>r.submitted_at?<><dl>{questions.map(([k,label])=><React.Fragment key={k}><dt>{label}</dt><dd>{r[k]}/5</dd></React.Fragment>)}</dl><strong>Most useful</strong><p>{r.most_useful}</p><strong>Improvements</strong><p>{r.improvements}</p></>:<p>Feedback not yet submitted.</p>}/></section>
}
