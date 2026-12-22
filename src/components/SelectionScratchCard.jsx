import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import {ArrowRight,CheckCircle2,Copy,ExternalLink,LockKeyhole,Sparkles} from 'lucide-react';
import {revealSelectionScratch,acceptCohortOffer} from '../canopy/canopyAdmissionsApi.js';
import './selection-scratch.css';
const YOUTUBE='https://www.youtube.com/@womategh';
const GROUP='https://chat.whatsapp.com/Dc1FruYOtjy3OQaOxJqlic';
const CHANNEL='https://whatsapp.com/channel/0029Vb8vqDA0rGiKGUnnDA3A';
export default function SelectionScratchCard(){
 const [confirmDecline,setConfirmDecline]=useState(false);const [offer,setOffer]=useState(null),[error,setError]=useState(''),[busy,setBusy]=useState(true),[revealed,setRevealed]=useState(false),[progress,setProgress]=useState(0),[finished,setFinished]=useState(false),[declined,setDeclined]=useState(false),[opened,setOpened]=useState({youtube:false,group:false}),[requirements,setRequirements]=useState({youtube:false,group:false}),[status,setStatus]=useState(''),[copied,setCopied]=useState(false);
 const canvas=useRef(null),painting=useRef(false),lastPoint=useRef(null),lastSample=useRef(0);
 const incomingToken=useRef(new URLSearchParams(window.location.hash.replace(/^#/, '')).get('token')||''),revealRequest=useRef(null);
 useEffect(()=>{
  const token=incomingToken.current;
  window.history.replaceState(window.history.state,'',window.location.pathname);
  let active=true;
  if(!/^[a-f0-9]{64}$/.test(token)){setError('Open the private selection link from your WOMATE email.');setBusy(false);return}
  if(!revealRequest.current)revealRequest.current=revealSelectionScratch(token);
  revealRequest.current.then(x=>{if(!active)return;if(x?.declined){setDeclined(true);setBusy(false);return;}if(x?.ok){setOffer(x);if(x.accepted===true&&!x.preview){if(!x.onboarding_complete)rememberAdmission(x);setFinished(true)}}else setError(x?.message||'We could not verify the selection link.')}).catch(e=>{if(active)setError(e.message)}).finally(()=>{if(active)setBusy(false)});
  return()=>{active=false};
 },[]);
 function rememberAdmission(x){try{localStorage.setItem('womate_admission_reference',x.reference);localStorage.setItem('womate_admission_email',x.email)}catch{}}
 function prepareTesterCohort(x){try{const cohort=x.cohort_key;if(['she-leads-asia-c1-2027','she-leads-climate-c3-2027'].includes(cohort))sessionStorage.setItem('canopy_tester_cohort',cohort)}catch{}}
 function reveal(){painting.current=false;setProgress(100);setRevealed(true)}
 useLayoutEffect(()=>{
  if(!offer||revealed||!canvas.current)return;
  const el=canvas.current;
  const paint=()=>{
   const b=el.getBoundingClientRect(),ratio=Math.min(window.devicePixelRatio||1,2);
   if(!b.width||!b.height)return;
   el.width=Math.round(b.width*ratio);el.height=Math.round(b.height*ratio);
   const ctx=el.getContext('2d',{willReadFrequently:true});ctx.scale(ratio,ratio);
   const gradient=ctx.createLinearGradient(0,0,b.width,b.height);
   gradient.addColorStop(0,'#a8c9bb');gradient.addColorStop(.25,'#eff7e6');gradient.addColorStop(.48,'#a5c1b6');gradient.addColorStop(.7,'#e1efd5');gradient.addColorStop(1,'#93b7a9');
   ctx.fillStyle=gradient;ctx.fillRect(0,0,b.width,b.height);
   ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=1;
   for(let x=-b.height;x<b.width;x+=12){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+b.height,b.height);ctx.stroke()}
   ctx.fillStyle='#174f43';ctx.font='800 16px system-ui, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('Scratch here',b.width/2,b.height/2-9);
   ctx.font='500 11px system-ui, sans-serif';ctx.fillText('Reveal your personal code',b.width/2,b.height/2+15);ctx.setTransform(1,0,0,1,0,0);
   lastPoint.current=null;lastSample.current=0;setProgress(0);
  };
  paint();const resize=new ResizeObserver(()=>{if(el.width!==Math.round(el.getBoundingClientRect().width*Math.min(window.devicePixelRatio||1,2)))paint()});resize.observe(el);return()=>resize.disconnect();
 },[offer,revealed]);
 const scratch=e=>{
  if(!canvas.current||revealed)return;const c=canvas.current,b=c.getBoundingClientRect(),ratio=c.width/b.width;
  const x=e.clientX-b.left,y=e.clientY-b.top,ctx=c.getContext('2d',{willReadFrequently:true}),prev=lastPoint.current||{x,y};
  ctx.save();ctx.scale(ratio,ratio);ctx.globalCompositeOperation='destination-out';ctx.lineWidth=46;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(prev.x,prev.y);ctx.lineTo(x+.001,y+.001);ctx.stroke();ctx.restore();lastPoint.current={x,y};
  if(performance.now()-lastSample.current<75)return;lastSample.current=performance.now();
  const data=ctx.getImageData(0,0,c.width,c.height).data;let empty=0,total=0;
  for(let yy=4;yy<c.height;yy+=12)for(let xx=4;xx<c.width;xx+=12){total++;if(data[(yy*c.width+xx)*4+3]<25)empty++}
  const percent=Math.round(100*empty/Math.max(1,total));setProgress(Math.min(100,Math.round(percent/0.9)));if(percent>=98)reveal();
 };
 const down=e=>{if(e.button!==0&&e.pointerType==='mouse')return;painting.current=true;lastPoint.current=null;e.currentTarget.setPointerCapture(e.pointerId);scratch(e)};
 const stop=()=>{painting.current=false;lastPoint.current=null};
 const asia=offer?.cohort_key!=='she-leads-climate-c3-2027';
 async function decide(accept){
  if(!offer||busy||finished||declined||!revealed||(accept&&(!requirements.youtube||(asia&&!requirements.group))))return;setBusy(true);setStatus('');setError('');
  if(offer.preview){setBusy(false);if(accept){prepareTesterCohort(offer);setFinished(true)}else{setDeclined(true);setStatus('Preview declined. No real admission was affected.')}return;}
  try{const r=await acceptCohortOffer(offer.reference,offer.email,offer.code,accept);
   if(!r?.ok)throw Error(r?.message||'Your response could not be saved');
   if(accept){if(!r.preview)rememberAdmission(offer);setFinished(true)}
   else{setDeclined(true);setStatus('Your decision has been recorded.');}}
  catch(e){setError(e.message)}finally{setBusy(false)}
 }
 async function copyCode(){try{await navigator.clipboard.writeText(offer.code);setCopied(true)}catch{setStatus('Select and copy the code above.')}}
 const expiry=value=>value?new Date(value).toLocaleString(undefined,{dateStyle:'long',timeStyle:'short'}):'';
 const requirement=(key,link,heading,confirmation)=><div className="wsc-requirement">
  <a href={link} target="_blank" rel="noopener noreferrer" onClick={()=>setOpened(v=>({...v,[key]:true}))}>{heading}<ExternalLink size={14}/></a>
  <label><input type="checkbox" checked={requirements[key]} disabled={!opened[key]||finished||declined} onChange={e=>setRequirements(v=>({...v,[key]:e.target.checked}))}/><span>{confirmation}</span></label>
 </div>;
 return <main className="wsc-shell"><section className="wsc-panel" aria-labelledby="wsc-title">
  <header className="wsc-header"><a href="/" className="wsc-brand" aria-label="WOMATE home"><img src="/assets/img/womate-email-logo.png" alt="WOMATE"/></a></header>
  <div className="wsc-body">
  <h1 id="wsc-title">{finished&&revealed?'Your place is confirmed.':'Your selection card'}</h1>
  {busy&&!offer&&<p role="status">Verifying your invitation…</p>}
  {declined&&<section className="wsc-declinedOutcome" role="status"><span className="wsc-declinedMark" aria-hidden="true">✓</span><h2>{offer?.preview?'Test preview: declined':'Your decision has been recorded'}</h2>{offer?.preview&&<p className="wsc-previewNote">No real admission was affected.</p>}<p>You have declined your admission offer to the WOMATE Climate Leadership Programme.</p><p>Your offer is no longer active, and Canopy access is unavailable. If this was a mistake, contact the Admissions Team to request that your offer be reopened.</p><a className="wsc-primary" href="mailto:womatead@gmail.com?subject=Request%20to%20Reopen%20Declined%20WOMATE%20Admission%20Offer">Contact Admissions Team</a></section>}
  {error&&<p className="wsc-error" role="alert">{error}</p>}
  {offer&&!declined&&<>{offer.preview&&<p className="wsc-previewNote">Test preview · No real admission</p>}
   {finished&&revealed?<div className="wsc-success" role="status"><p>{offer.onboarding_complete?'Your onboarding is complete. Sign in with the same email address to open your Canopy workspace.':'Sign in to Canopy using the same email address as your application. If onboarding is still required, complete it there.'}</p>{offer.preview&&<p className="wsc-previewNote">Test acceptance only. Sign in with your existing Canopy tester account to preview the {asia?'Asia':'Africa'} workspace.</p>}<a href="/canopy/login" className="wsc-primary">Continue to Canopy <ArrowRight size={16}/></a></div>:<p className="wsc-greeting">Congratulations, {offer.name?.split(' ')[0]||'participant'}!</p>}
   <div className={'wsc-card'+(revealed?' is-revealed':'')}><div className="wsc-card-head"><span>Selection code</span><Sparkles size={21}/></div>
    <div className="wsc-reveal"><strong aria-hidden={!revealed} aria-label={revealed?'Your selection code':undefined}>{offer.code}</strong>{!revealed&&<canvas ref={canvas} className="wsc-canvas" aria-label="Scratch to reveal your selection code" onPointerDown={down} onPointerMove={e=>{if(painting.current)scratch(e)}} onPointerUp={stop} onPointerCancel={stop} onLostPointerCapture={stop}/>}</div>
    {!revealed?<><div className="wsc-progress" aria-hidden="true"><span style={{width:progress+'%'}}/></div><p className="wsc-scratchHelp">Scratch the surface to reveal your private selection code.</p></>:<div className="wsc-revealed-actions"><span role="status"><CheckCircle2 size={16}/> Revealed · Keep private</span><button type="button" onClick={copyCode}><Copy size={15}/> {copied?'Copied':'Copy code'}</button></div>}
   </div>
   {!finished&&!declined&&<div className="wsc-expiry"><LockKeyhole size={17}/> <span>Accept by <strong>{expiry(offer.expires_at)}</strong></span></div>}
   {revealed&&!declined&&<><a href="/selected" className="wsc-card-link">Create my selection graphic <ArrowRight size={17}/></a>
   {!finished&&<><section className="wsc-requirements"><h2>Before accepting</h2>
    {requirement('youtube',YOUTUBE,'Subscribe on YouTube','I have subscribed.')}
    {asia?requirement('group',GROUP,'Join the Asia WhatsApp group','I have joined.'): <p>WOMATE will share your Africa cohort group invitation separately.</p>}
    <p className="wsc-verify-note">Open each required link, complete the action, then confirm. WOMATE will verify your participation.</p>
    <a className="wsc-optional" href={CHANNEL} target="_blank" rel="noopener noreferrer">Follow WOMATE’s WhatsApp channel <ExternalLink size={13}/> <span>Optional</span></a>
   </section>
   <div className="wsc-actions"><button type="button" disabled={busy||!requirements.youtube||(asia&&!requirements.group)} onClick={()=>decide(true)} className="wsc-primary">Accept my offer <ArrowRight size={17}/></button><button type="button" disabled={busy} className="wsc-decline" onClick={()=>setConfirmDecline(true)}>Decline offer</button></div></>}
   </>}
   {confirmDecline&&!finished&&!declined&&<div className="wsc-declineConfirm" role="group" aria-label="Confirm decline"><h2>Decline this offer?</h2><p>A real declined offer cannot be accepted again without WOMATE admissions reviewing and reopening it. If you clicked by mistake, contact admissions for assistance.</p><div><button type="button" onClick={()=>setConfirmDecline(false)}>Keep my offer</button><button type="button" disabled={busy} onClick={()=>{setConfirmDecline(false);decide(false)}}>Confirm decline</button></div></div>}
   {status&&<p role="status">{status}</p>}
  </>}
  </div>
 </section></main>
}
