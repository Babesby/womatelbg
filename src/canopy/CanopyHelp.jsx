import React,{useEffect,useRef,useState} from 'react';
import {ArrowRight,CheckCircle2,ChevronDown,LifeBuoy,Plus,ShieldCheck,X} from 'lucide-react';
import {getLearnerComplaints,submitLearnerComplaint} from './canopyApi';
import './CanopyHelpLayout.css';

const emptyForm={subject:'',message:''};
const isResolved=item=>['resolved','closed','completed'].includes(String(item.status||'').toLowerCase());
const statusLabel=status=>String(status||'open').replace(/[_-]/g,' ').replace(/^./,c=>c.toUpperCase());
const dateLabel=value=>{
  if(!value)return '';
  const date=new Date(value);
  return Number.isNaN(date.getTime())?'':date.toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'});
};

export function CanopySupportWorkspace({viewer,cohortKey='',tester=false,loadCases,submitCase,minSubject=3,maxSubject=120,minDetails=10,maxDetails=2000}){
  const[complaints,setComplaints]=useState([]);
  const[loading,setLoading]=useState(!tester);
  const[loadError,setLoadError]=useState('');
  const[form,setForm]=useState(emptyForm);
  const[composing,setComposing]=useState(false);
  const[busy,setBusy]=useState(false);
  const[feedback,setFeedback]=useState(null);
  const[filter,setFilter]=useState('all');
  const requestId=useRef(0),subjectRef=useRef(null),submitLock=useRef(false),toggleRef=useRef(null);

  async function loadComplaints(){
    const id=++requestId.current;
    setLoading(true);setLoadError('');
    try{
      const data=tester?[{id:'sample',subject:'Sample support case',message:'An example concern for this preview.',status:'resolved',action_type:'complaint',response_message:'WOMATE will respond here.'}]:await loadCases(viewer.session,cohortKey);
      if(id===requestId.current)setComplaints(Array.isArray(data)?data:[]);
    }catch(err){
      if(id===requestId.current)setLoadError(err?.message||'Your concern history could not be loaded.');
    }finally{
      if(id===requestId.current)setLoading(false);
    }
  }

  useEffect(()=>{
    setComplaints([]);setFeedback(null);setForm(emptyForm);setComposing(false);setFilter('all');
  },[viewer?.user?.id,cohortKey,tester]);
  useEffect(()=>{
    loadComplaints();
    return()=>{requestId.current++};
  },[viewer?.user?.id,viewer?.session?.access_token,cohortKey,tester]);

  useEffect(()=>{if(composing)subjectRef.current?.focus()},[composing]);

  async function submit(e){
    e.preventDefault();
    if(tester||submitLock.current)return;
    const subject=form.subject.trim(),message=form.message.trim();
    if(subject.length<minSubject||message.length<minDetails||subject.length>maxSubject||message.length>maxDetails){
      setFeedback({kind:'error',text:'Enter a subject and enough detail for WOMATE to understand your concern.'});return;
    }
    submitLock.current=true;setBusy(true);setFeedback(null);
    try{
      await submitCase(viewer.session,cohortKey,{subject,message});
      setForm(emptyForm);setComposing(false);setFilter('all');
      setFeedback({kind:'success',text:'Concern submitted. WOMATE will review it and respond here.'});
      await loadComplaints();
      toggleRef.current?.focus();
    }catch(err){
      setFeedback({kind:'error',text:err?.message||'Your concern could not be sent. Please try again.'});
    }finally{submitLock.current=false;setBusy(false)}
  }

  const counts={all:complaints.length,open:complaints.filter(item=>!isResolved(item)).length,resolved:complaints.filter(isResolved).length};
  const visible=complaints.filter(item=>filter==='all'||(filter==='resolved'?isResolved(item):!isResolved(item)));

  return <main className="canopySupportPage">
    <header className="canopySupportHeader">
      <div>
        <h1>Help &amp; support</h1>
        <p>Raise a concern with WOMATE and follow its status and response.</p>
      </div>
      <button ref={toggleRef} type="button" className={'canopySupportAction'+(composing?' is-secondary':'')} aria-expanded={composing} aria-controls="canopy-support-composer" disabled={busy||tester} onClick={()=>{setComposing(v=>!v);setFeedback(null)}}>
        {composing?<X size={18}/>:<Plus size={18}/>} {composing?'Close form':'New concern'}
      </button>
    </header>

    {tester&&<p className="canopySupportPreview"><ShieldCheck size={16}/> Tester preview · no messages are sent.</p>}
    {feedback?.kind==='success'&&<div className="canopySupportNotice" role="status"><CheckCircle2 size={20}/><span>{feedback.text}</span></div>}

    <section id="canopy-support-composer" hidden={!composing} className="canopySupportComposer" aria-labelledby="canopy-support-new-title">
      <h2 id="canopy-support-new-title">Submit a concern</h2>
      <form onSubmit={submit}>
        <label htmlFor="canopy-support-subject">Subject</label>
        <input ref={subjectRef} id="canopy-support-subject" required minLength={minSubject} maxLength={maxSubject} value={form.subject} onChange={e=>setForm(x=>({...x,subject:e.target.value}))} placeholder="What is this about?"/>
        <div className="canopySupportFieldLabel"><label htmlFor="canopy-support-details">Details</label><small>{form.message.length}/{maxDetails}</small></div>
        <textarea id="canopy-support-details" required minLength={minDetails} maxLength={maxDetails} rows={5} value={form.message} onChange={e=>setForm(x=>({...x,message:e.target.value}))} placeholder="Tell us what happened and what support you need."/>
        <p className="canopySupportPrivacy">Only authorised WOMATE staff can review your concern.</p>
        {feedback?.kind==='error'&&<p className="canopySupportError" role="alert">{feedback.text}</p>}
        <div className="canopySupportFormActions">
          <button type="button" className="canopySupportCancel" disabled={busy} onClick={()=>{setComposing(false);setFeedback(null);toggleRef.current?.focus()}}>Cancel</button>
          <button type="submit" className="canopySupportAction" disabled={busy}>{busy?'Sending…':'Submit concern'} <ArrowRight size={17}/></button>
        </div>
      </form>
    </section>

    <section className="canopySupportHistory" aria-labelledby="canopy-support-history-title">
      <div className="canopySupportHistoryHead">
        <h2 id="canopy-support-history-title">{cohortKey?'Your messages and concerns':'Your concerns'}</h2>
        <div className="canopySupportFilters" role="group" aria-label="Filter concerns">
          {[['all','All'],['open','Open'],['resolved','Resolved']].map(([key,label])=><button type="button" key={key} aria-pressed={filter===key} onClick={()=>setFilter(key)}>
            {label} <span>{counts[key]}</span>
          </button>)}
        </div>
      </div>
      {loadError?<div className="canopySupportEmpty" role="alert"><p>{loadError}</p><button className="canopySupportCancel" type="button" onClick={loadComplaints}>Try again</button></div>:loading?<div className="canopySupportEmpty" role="status">Loading your concerns…</div>:visible.length?<div className="canopySupportList">
        {visible.map(item=><details className="canopySupportItem" key={item.id}>
          <summary>
            <div className="canopySupportItemTitle">
              <h3>{item.subject||'Concern'}</h3>
              <span>{item.action_type&&item.action_type!=='complaint'?statusLabel(item.action_type)+(item.created_at?' · ':''):null}{dateLabel(item.created_at)}{item.response_message&&<span className="canopySupportReplyHint"> · WOMATE responded</span>}</span>
            </div>
            <span className={'canopySupportStatus '+(isResolved(item)?'is-resolved':'is-open')}><i aria-hidden="true"/>{statusLabel(item.status)}</span>
            <ChevronDown className="canopySupportChevron" size={18} aria-hidden="true"/>
          </summary>
          <div className="canopySupportItemBody">
            <p>{item.message}</p>
            {item.response_message&&<div className="canopySupportResponse"><h4>WOMATE response</h4><p>{item.response_message}</p></div>}
          </div>
        </details>)}
      </div>:<div className="canopySupportEmpty">
        <LifeBuoy size={26} strokeWidth={1.5} aria-hidden="true"/>
        <h3>{filter==='all'?(cohortKey?'No messages yet':'No concerns yet'):filter==='open'?'No open concerns':'No resolved concerns'}</h3>
        <p>{filter==='all'?'Concerns and responses will appear here.':'Choose another filter to see your other concerns.'}</p>
      </div>}
    </section>
  </main>;
}

const loadLegacy=session=>getLearnerComplaints(session);
const submitLegacy=(session,_cohort,form)=>submitLearnerComplaint(session,form);
export default function CanopyHelp({viewer,tester=false}){return <CanopySupportWorkspace viewer={viewer} tester={tester} loadCases={loadLegacy} submitCase={submitLegacy}/>;}
