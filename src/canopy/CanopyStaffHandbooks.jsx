import React,{useEffect,useState} from 'react';
import {BookOpen} from 'lucide-react';
import {getAsiaStaffHandbooks} from './canopyLearningApi';

function Inline({value}){return <>{String(value).split(/(\*\*[^*]+\*\*)/g).map((part,i)=>part.startsWith('**')?<strong key={i}>{part.slice(2,-2)}</strong>:<React.Fragment key={i}>{part}</React.Fragment>)}</>}
export default function CanopyStaffHandbooks({viewer,embedded=false}){
 const [state,setState]=useState({loading:true,rows:[],error:''}),[selected,setSelected]=useState(''),[retry,setRetry]=useState(0);
 useEffect(()=>{let active=true;setState({loading:true,rows:[],error:''});setSelected('');getAsiaStaffHandbooks(viewer.session).then(rows=>{if(active){if(!Array.isArray(rows))throw Error('Invalid handbook response');setState({loading:false,rows,error:''});setSelected(rows[0]?.role||'')}}).catch(e=>{if(active)setState({loading:false,rows:[],error:e.message})});return()=>{active=false}},[viewer?.user?.id,viewer?.session?.access_token,retry]);
 const current=state.rows.find(r=>r.role===selected);
 const Tag=embedded?'section':'main';
 return <Tag className={embedded?'c27-staffOperations':'canopyManager canopyOps'}><div className="canopyPageHead"><span className="canopyEyebrow">ASIA 2027 · STAFF RESOURCES</span><h1><BookOpen size={24} aria-hidden="true"/> Staff handbooks</h1><p>Role-specific operational guidance. Review drafts; final programme approvals remain pending.</p></div>{state.loading?<p role="status">Loading authorised handbooks…</p>:state.error?<div role="alert"><p>{state.error}</p><button className="canopySecondary" onClick={()=>setRetry(n=>n+1)}>Retry</button></div>:!current?<p role="status">No handbook is available for your active staff role.</p>:<><nav className="sc27-tabs" aria-label="Available staff handbooks">{state.rows.map(row=><button key={row.role} type="button" aria-pressed={row.role===selected} onClick={()=>setSelected(row.role)}>{row.title}</button>)}</nav><section className="canopyTeamAdminSection" aria-label={current.title}><h2>{current.title}</h2>{current.body.split('\n').filter(line=>line.trim()).map((line,i)=>line.startsWith('## ')?<h3 key={i}>{line.slice(3)}</h3>:line.startsWith('- ')?<p key={i}>• <Inline value={line.slice(2)}/></p>:<p key={i}><Inline value={line}/></p>)}</section></>}</Tag>
}
