import React,{useEffect,useState} from 'react';
import {beginCanopyMfa,cancelCanopyMfa,getCanopyMfaStatus,verifyCanopyMfa} from './canopyMfaApi';
import {signOut} from './canopyApi';
export function CanopyMfaSettings(){
 const [status,setStatus]=useState(null),[setup,setSetup]=useState(null),[code,setCode]=useState(''),[busy,setBusy]=useState(false),[message,setMessage]=useState('');
 const reload=async()=>setStatus(await getCanopyMfaStatus());
 useEffect(()=>{reload().catch(e=>setMessage(e.message))},[]);
 const start=async()=>{setBusy(true);setMessage('');try{const current=await getCanopyMfaStatus();setStatus(current);if(current.verified.length){setMessage('An authenticator is already enabled. No new factor was created.');return}if(current.pending.length){setMessage('An unfinished authenticator setup already exists. Cancel that pending setup below before starting again.');return}setSetup(await beginCanopyMfa());setCode('')}catch(e){setMessage(e.message)}finally{setBusy(false)}};
 const resetPending=async()=>{if(!status?.pending?.length||!window.confirm('Cancel the unfinished authenticator setup? Your verified security factors will not be changed.'))return;setBusy(true);setMessage('');try{for(const f of status.pending)await cancelCanopyMfa(f.id);await reload();setMessage('Unfinished setup cancelled. You can start a new authenticator setup.')}catch(e){setMessage(e.message)}finally{setBusy(false)}};
 const verify=async e=>{e.preventDefault();setBusy(true);setMessage('');try{await verifyCanopyMfa(setup.id,code);setSetup(null);setCode('');await reload();setMessage('Two-step verification is now enabled.')}catch(e){setMessage(e.message)}finally{setBusy(false)}};
 const cancel=async()=>{setBusy(true);try{if(setup?.id)await cancelCanopyMfa(setup.id);setSetup(null);setCode('');await reload()}catch(e){setMessage(e.message)}finally{setBusy(false)}};
 const disable=async()=>{if(!window.confirm('Disable authenticator protection for this account?'))return;setBusy(true);setMessage('');try{for(const f of status.verified)await cancelCanopyMfa(f.id);await reload();setMessage('Authenticator protection disabled.')}catch(e){setMessage(e.message)}finally{setBusy(false)}};
 return <section className="canopyProfileSection canopyMfaSection">
  <div className="canopyProfileSectionHead"><div><h2>Multi-factor authentication</h2><p>Protect your sign-in with a code from an authenticator app.</p></div></div>
  {!status?<p role="status">Checking account security…</p>:<div className="canopyMfaStatus"><strong>{status.verified.length?'Authenticator enabled':'Authenticator not enabled'}</strong><span>{status.verified.length?'A verification code is required when you sign in.':'Optional extra protection for your account.'}</span></div>}
  {status&&!setup&&status.pending?.length>0&&<div className="canopyMfaStatus"><span>An unfinished authenticator setup already exists for this account. You can cancel that pending setup and start again; verified factors are unaffected.</span><button type="button" className="canopySecondary" disabled={busy} onClick={resetPending}>Cancel unfinished setup</button></div>}
  {status&&!setup&&(status.verified.length?<button type="button" className="canopySecondary" disabled={busy} onClick={disable}>Disable authenticator</button>:<button type="button" className="canopyPrimary" disabled={busy||status.pending?.length>0} onClick={start}>Set up authenticator</button>)}
  {setup&&<form className="canopyMfaSetup" onSubmit={verify}>
   <p>Scan this code in your authenticator app, then enter its six-digit code.</p>
   {setup.totp?.qr_code&&<img className="canopyMfaQr" src={'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(setup.totp.qr_code)} alt="Authenticator setup QR code"/>}
   <details><summary>Can't scan? Enter a setup key instead</summary><code>{setup.totp?.secret}</code></details>
   <label>Verification code<input inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} required value={code} onChange={e=>setCode(e.target.value.replace(/\D/g,''))}/></label>
   <div className="canopySettingsActions"><button className="canopyPrimary" disabled={busy||code.length!==6}>Verify and enable</button><button className="canopySecondary" type="button" disabled={busy} onClick={cancel}>Cancel</button></div>
  </form>}
  {message&&<p role="status" className="canopyMfaMessage">{message}</p>}
 </section>
}
export function CanopyMfaChallenge({onVerified}){
 const [factor,setFactor]=useState(null),[code,setCode]=useState(''),[busy,setBusy]=useState(false),[message,setMessage]=useState('');
 useEffect(()=>{getCanopyMfaStatus().then(s=>{if(!s.required){onVerified();return}setFactor(s.verified[0])}).catch(e=>setMessage(e.message))},[]);
 const verify=async e=>{e.preventDefault();setBusy(true);setMessage('');try{await verifyCanopyMfa(factor.id,code);onVerified()}catch(e){setMessage(e.message)}finally{setBusy(false)}};
 return <main className="canopyMfaGate"><section className="canopyMfaGateCard"><div className="canopyMfaGateContent"><h1>Verify it's you</h1><p>Enter the six-digit code from your authenticator app to continue to Canopy.</p>
  <form onSubmit={verify}><label>Authentication code<input autoFocus inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} required value={code} onChange={e=>setCode(e.target.value.replace(/\D/g,''))}/></label><button className="canopyPrimary" disabled={!factor||busy||code.length!==6}>{busy?'Verifying…':'Verify and continue'}</button></form>
  {message&&<p role="alert">{message}</p>}
  <div className="canopyMfaGateFooter"><button className="canopySecondary" type="button" onClick={async()=>{await signOut();window.location.assign('/canopy/login')}}>Sign out</button></div></div>
 </section></main>;
}
