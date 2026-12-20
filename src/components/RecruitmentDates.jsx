import React,{useEffect,useState} from 'react';
import {getAdmissionsState} from '../canopy/canopyAdmissionsApi';
export function useRecruitmentState(cohort){
 const [state,setState]=useState(null),[error,setError]=useState(false),[attempt,setAttempt]=useState(0),[now,setNow]=useState(null);
 useEffect(()=>{let live=true;setState(null);setError(false);
 const load=()=>getAdmissionsState(cohort).then(s=>{if(live){setState(s);setError(false);setNow(Date.now())}}).catch(()=>{if(live){setError(true);setState(null)}});
 load();const timer=setInterval(()=>{if(document.visibilityState==='visible')load()},60000);
 const tick=setInterval(()=>setNow(Date.now()),1000);
 return()=>{live=false;clearInterval(timer);clearInterval(tick)}
 },[cohort,attempt]);
 const opens=Date.parse(state?.application_opens_at||''),closes=Date.parse(state?.application_closes_at||'');
 const phase=error?'unavailable':!state||now===null?'loading':Number.isFinite(closes)&&now>closes?'closed':!state.admissions_enabled?'paused':Number.isFinite(opens)&&now<opens?'upcoming':state.is_open?'open':'paused';
 const target=phase==='upcoming'?opens:phase==='open'?closes:null;
 const seconds=target?Math.max(0,Math.floor((target-now)/1000)):0;
 return {state,error,phase,seconds,retry:()=>setAttempt(v=>v+1)};
}
export const recruitmentLabels={loading:'Checking admissions',unavailable:'Admissions status unavailable',closed:'Applications closed',paused:'Applications currently paused',upcoming:'Applications opening soon',open:'Applications open'};
export function RecruitmentClock({phase,seconds,showLabel=true}){
 if(!['upcoming','open'].includes(phase))return null;
 const values=[Math.floor(seconds/86400),Math.floor(seconds/3600)%24,Math.floor(seconds/60)%60,seconds%60];
 return <div className="sia-recruitClock" aria-label={phase==='upcoming'?'Time until applications open':'Time until applications close'}>{showLabel&&<p>{phase==='upcoming'?'Opening countdown':'Closing countdown'} · UTC</p>}<div>{values.map((v,i)=><span key={i}><strong>{String(v).padStart(2,'0')}</strong><small>{['Days','Hours','Minutes','Seconds'][i]}</small></span>)}</div></div>
}
