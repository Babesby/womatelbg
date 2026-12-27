import React,{useEffect,useRef,useState} from 'react';
import {CheckCircle2,Copy,Download,Pencil} from 'lucide-react';
import {teamRpc} from './asiaTeamApi';
const tokenKey=(scope,session)=>'womate:application:v1:'+scope+(scope==='team:coordinators'?':'+(session?.user?.id||'guest'):'');
function stored(key){try{return localStorage.getItem(key)||''}catch{return ''}}
function newToken(){return Array.from(crypto.getRandomValues(new Uint8Array(32)),x=>x.toString(16).padStart(2,'0')).join('')}
export function useApplicationReceipt(scope,session=null,enabled=true){
 const key=tokenKey(scope,session), token=useRef(''),pending=useRef(null),generation=useRef(0);
 const [receipt,setReceipt]=useState(null),[checking,setChecking]=useState(true),[error,setError]=useState('');
 const call=async(action,secret,data={})=>{const result=await teamRpc('womate_application_receipt',{p_scope:scope,p_token:secret,p_action:action,p_data:data},session);if(result?.application_error)throw Error(result.application_error);return result};
 useEffect(()=>{const seq=++generation.current;token.current=stored(key);pending.current=null;setReceipt(null);setError('');setChecking(Boolean(enabled&&token.current));if(enabled&&token.current)call('status',token.current).then(r=>{if(generation.current===seq)setReceipt(r)}).catch(e=>{if(generation.current===seq)setError(e.message)}).finally(()=>{if(generation.current===seq)setChecking(false)});return()=>{generation.current++}},[key,enabled,session?.access_token]);
 const start=async()=>{if(!enabled)throw Error('Application is unavailable.');if(!token.current){token.current=stored(key)||newToken();try{localStorage.setItem(key,token.current)}catch{}}if(scope==='she-leads-asia-c1-2027'&&stored(key)!==token.current){const existing=stored(key);if(existing){token.current=existing}else{try{localStorage.setItem(key,token.current)}catch{}if(stored(key)!==token.current)throw Error('Allow site storage in your browser to securely retain your application receipt.')}}if(pending.current)return pending.current;const seq=generation.current;const p=call('start',token.current).then(r=>{if(generation.current===seq){setReceipt(r);setError('')}return r});pending.current=p;try{return await p}finally{if(pending.current===p)pending.current=null}};
 const begin=()=>{if(!receipt?.started&&!pending.current)start().catch(e=>setError(e.message))};
 const save=async(data,editing=false)=>{const r=await start();if(r.received&&!editing)return r;const saved=await call(editing?'edit':'submit',token.current,data);if(saved.received){setReceipt(saved);setError('')}return saved};
 return {receipt,checking,error,begin,save};
}
export function ApplicationReceipt({receipt,onEdit,children}){
 const [copied,setCopied]=useState(false);
 if(!receipt?.received)return null;
 const reference=String(receipt.reference||'').trim();
 const deadline=receipt.edit_until?new Date(receipt.edit_until).toLocaleString(undefined,{dateStyle:'medium',timeStyle:'short'}):'';
 const download=()=>{
  if(!reference)return;
  const lines=['WOMATE — Application reference','', 'Application received.', 'Reference: '+reference,deadline?'Editable until: '+deadline:'','', 'Keep this reference safe to check or edit your application.','WOMATE will contact you after review.'].filter(Boolean).join('\n');
  const url=URL.createObjectURL(new Blob([lines],{type:'text/plain;charset=utf-8'}));
  const link=document.createElement('a');link.href=url;link.download='WOMATE-'+reference+'-reference.txt';document.body.appendChild(link);link.click();link.remove();window.setTimeout(()=>URL.revokeObjectURL(url),1000);
 };
 const copy=async()=>{
  if(!reference)return;
  try{await navigator.clipboard.writeText(reference);setCopied(true)}catch{setCopied(false)}
 };
 return <div role="status" className="womate-application-receipt">
  <CheckCircle2 className="womate-application-receipt__success" size={34} aria-hidden="true"/>
  <strong className="womate-application-receipt__title">Application received.</strong>
  <p>{receipt.already_received?'An application for this email has already been recorded.':children||'WOMATE will contact you after review.'}</p>
  {reference&&<div className="womate-application-receipt__terminal" aria-label={'Application reference '+reference}>
   <div className="womate-application-receipt__terminalHead"><span className="womate-application-receipt__dots" aria-hidden="true"><i/><i/><i/></span><span>APPLICATION REFERENCE</span></div>
   <code>{reference}</code>
  </div>}
  {deadline&&<p className="womate-application-receipt__deadline">Editable until {deadline}.</p>}
  {reference&&<div className="womate-application-receipt__actions">
   <button type="button" onClick={download} aria-label="Download application reference" title="Download application reference"><Download size={20} aria-hidden="true"/></button>
   <button type="button" onClick={copy} aria-label="Copy application reference" title="Copy application reference"><Copy size={20} aria-hidden="true"/></button>
  </div>}
  {copied&&<span className="womate-application-receipt__feedback" aria-live="polite">Reference copied.</span>}
  {receipt.editable&&onEdit&&<button type="button" onClick={onEdit} className="womate-application-receipt__edit"><Pencil size={16} aria-hidden="true"/> Edit application</button>}
  <p className="womate-application-receipt__note">Keep your reference safe. No confirmation email is sent.</p>
 </div>;
}
