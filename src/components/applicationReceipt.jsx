import React,{useEffect,useRef,useState} from 'react';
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
 if(!receipt?.received)return null;
 return <div role="status" className="womate-application-receipt"><strong className="womate-application-receipt__title">Application received.</strong><p>{receipt.already_received?'An application for this email has already been recorded.':children||'WOMATE will contact you after review.'}</p>{receipt.reference&&<p>Reference: <strong>{receipt.reference}</strong></p>}{receipt.editable&&onEdit?<><p className="womate-application-receipt__deadline">Editable until {new Date(receipt.edit_until).toLocaleString()}.</p><button type="button" onClick={onEdit} className="womate-application-receipt__edit">Edit application</button></>:null}</div>
}
