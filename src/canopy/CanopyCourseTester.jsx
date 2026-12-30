import React,{useState} from 'react';
import {BookOpen,CheckCircle2,ClipboardCheck,LockKeyhole,ShieldCheck} from 'lucide-react';
import './CanopyCourseTester.css';

const scenarios={
 learner:{title:'Learner journey',description:'Inspect course discovery, access messaging, lesson navigation and completion indicators without opening or changing live enrolments.',steps:['Find a course in the library','View an access-gated course','Navigate between sample lessons','Inspect a simulated completion indicator','Review assessment submission guidance']},
 instructor:{title:'Instructor journey',description:'Review draft authoring and academic approval states without creating courses or submitting reviews.',steps:['Review instructor application state','Inspect a private draft','Check lesson builder layout','Review requested changes','Inspect submission-for-review messaging']},
 admin:{title:'Administrator journey',description:'Review operational states without touching the administrator review queue or issuing certificates.',steps:['Review instructor application queue','Inspect course approval states','Inspect assessment review states','Review learner access indicators','Check certificate eligibility messaging']}
};
const examples=[
 {name:'Climate resilience foundations',state:'Coming soon',access:'Preview only'},
 {name:'Community adaptation planning',state:'Draft awaiting review',access:'Not enrolled'},
 {name:'Applied climate leadership',state:'Approved example',access:'Illustrative access'}
];
export default function CanopyCourseTester(){
 const [role,setRole]=useState('learner'),[completed,setCompleted]=useState({}),[selected,setSelected]=useState(0);
 const scenario=scenarios[role],done=scenario.steps.filter((_,i)=>completed[role+':'+i]).length;
 return <main className="wct-root">
 <header className="wct-hero"><small>WOMATE · COURSES TESTING</small><h1>Academy experience preview</h1><p>Independent, illustrative Courses testing. This workspace does not read or modify enrolments, course records, assessments, payments or certificates.</p><span className="wct-readonly"><ShieldCheck size={17}/> Simulation only · No live changes</span></header>
 <section className="wct-panel"><h2>Choose a role to inspect</h2><div className="wct-roles" role="group" aria-label="Preview role">{Object.entries(scenarios).map(([key,value])=><button key={key} type="button" aria-pressed={role===key} onClick={()=>{setRole(key);setSelected(0)}}>{value.title}</button>)}</div><p>{scenario.description}</p></section>
 <div className="wct-grid"><section className="wct-panel"><h2><BookOpen size={20}/> Example course cards</h2><p>These are invented UI fixtures, not records from WOMATE's course catalogue.</p><div className="wct-cards">{examples.map((course,i)=><button key={course.name} type="button" className={selected===i?'selected':''} aria-pressed={selected===i} onClick={()=>setSelected(i)}><strong>{course.name}</strong><small>{course.state} · {course.access}</small></button>)}</div><div className="wct-sample"><LockKeyhole size={20}/><div><strong>{examples[selected].name}</strong><p>{role==='learner'?'This example illustrates access-gated course information. No lesson completion is saved.':role==='instructor'?'This example illustrates course readiness and review labels. No draft is created.':'This example illustrates administrator review states. No approval or permission is granted.'}</p></div></div></section>
 <section className="wct-panel"><h2><ClipboardCheck size={20}/> {scenario.title} checklist</h2><p>{done} of {scenario.steps.length} preview checks marked inspected locally.</p><div className="wct-progress" role="progressbar" aria-label="Preview checks inspected" aria-valuemin={0} aria-valuemax={scenario.steps.length} aria-valuenow={done}><span style={{width:100*done/scenario.steps.length+'%'}}/></div><div className="wct-checks">{scenario.steps.map((step,i)=><label key={step}><input type="checkbox" checked={Boolean(completed[role+':'+i])} onChange={e=>setCompleted(old=>({...old,[role+':'+i]:e.target.checked}))}/><span>{step}</span>{completed[role+':'+i]&&<CheckCircle2 size={17}/>}</label>)}</div><p className="wct-disclaimer">These checks record only local preview interaction. They do not constitute QA approval, create server records or verify production behaviour.</p></section></div>
 </main>;
}
