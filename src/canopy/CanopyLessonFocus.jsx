import React,{useEffect,useState} from 'react';
import {ArrowRight,Check,ClipboardCheck,RotateCcw} from 'lucide-react';
import './CanopyLessonFocus.css';
export function LessonStepper({lessons,currentId,completed,onLesson,onQuiz}){
 return <nav className="clf-steps" aria-label="Module lesson navigation"><div className="clf-step-caption"><span>MODULE CONTENT</span><strong>{lessons.filter(l=>completed(l.id)).length} of {lessons.length} lessons complete</strong></div><div className="clf-step-track">{lessons.map((l,i)=><React.Fragment key={l.id}>{i>0&&<i aria-hidden="true"/>}<button type="button" className={'clf-step'+(currentId===l.id?' is-current':'')+(completed(l.id)?' is-complete':'')} aria-current={currentId===l.id?'step':undefined} aria-label={'Lesson '+(i+1)+': '+l.title+(completed(l.id)?', completed':'')} title={l.title} onClick={()=>onLesson(l.id)}>{completed(l.id)?<Check size={18}/>:String(i+1).padStart(2,'0')}</button></React.Fragment>)}<i aria-hidden="true"/><button type="button" className="clf-step" aria-label="Knowledge check" title="Knowledge check" onClick={onQuiz}><ClipboardCheck size={19}/></button></div><details className="clf-contents"><summary>Lesson contents</summary><div>{lessons.map((l,i)=><button type="button" key={l.id} aria-current={currentId===l.id?'step':undefined} onClick={()=>onLesson(l.id)}><span>{completed(l.id)?'✓':String(i+1).padStart(2,'0')}</span>{l.title}</button>)}<button type="button" onClick={onQuiz}><ClipboardCheck size={16}/> Knowledge check</button></div></details></nav>
}
export function LessonHero({moduleId,moduleTitle,lesson,index,lessonCount,completedCount,art,children,onStart}){
 const total=Math.max(1,lessonCount||1),pct=Math.min(100,Math.round(completedCount/total*100));
 return <section className="clf-hero"><div className="clf-progress"><span>COURSE CONTENT · {completedCount} OF {lessonCount} COMPLETE</span><div role="progressbar" aria-label="Course lesson completion" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}><i style={{width:pct+'%'}}/></div></div><div className={'clf-hero-grid'+(art?' has-art':'')}><div className="clf-copy"><span className="clf-module-no">{moduleId}</span><h2>{moduleTitle}</h2><small>LESSON {index+1}</small><h1>{lesson.title}</h1><button type="button" className="clf-start" onClick={onStart||(()=>document.getElementById('clf-lesson-body')?.scrollIntoView({block:'start',behavior:'auto'}))}>Start lesson <ArrowRight size={20}/></button>{children&&<div className="clf-actions">{children}</div>}</div>{art&&<div className="clf-art">{art}</div>}</div></section>
}
export function PracticeComplete({title='Practice completed',message='Well done. You can replay this activity anytime.',detail,onReplay,celebrate=true}){
 const [burst,setBurst]=useState(celebrate);
 useEffect(()=>{if(!celebrate)return;const t=setTimeout(()=>setBurst(false),1350);return()=>clearTimeout(t)},[celebrate]);
 return <section className="clf-complete" aria-label={title}><div className="clf-check"><Check size={23}/></div><div className="clf-complete-copy" role="status"><strong>{title}</strong><p>{message}</p>{detail&&<small>{detail}</small>}</div><button type="button" className="clf-replay" onClick={onReplay}><RotateCcw size={16}/> Replay</button>{burst&&<div className="clf-confetti" aria-hidden="true">{Array.from({length:22},(_,i)=><i key={i} style={{'--x':((i*47)%320-160)+'px','--y':(-45-(i*29)%110)+'px','--rot':(i*67)+'deg','--delay':(i%5)*35+'ms',background:['#c6ff52','#159d84','#ffd369','#fff'][i%4]}}/>)}</div>}</section>
}
export function usePracticeCompletion(key){
 const [result,setResult]=useState(()=>{if(!key)return null;try{return JSON.parse(localStorage.getItem('canopy-practice-v1:'+key)||'null')}catch{return null}}),[celebrate,setCelebrate]=useState(false);
 return {result,celebrate,finish:value=>{setResult(value);setCelebrate(true);if(key)try{localStorage.setItem('canopy-practice-v1:'+key,JSON.stringify(value))}catch{}},replay:()=>{setResult(null);setCelebrate(false);if(key)try{localStorage.removeItem('canopy-practice-v1:'+key)}catch{}}};
}

export function ProgressiveLesson({lessonKey,started,onBack,children,finalAction,heading}){
 const [page,setPage]=useState(0);
 const root=React.useRef(null);
 useEffect(()=>{setPage(0)},[lessonKey]);
 const items=React.Children.toArray(children);
 const groups=[];let group=[];
 for(const item of items){
  if(item?.type===React.Fragment){const first=React.Children.toArray(item.props.children)[0];const text=first?.props?.text||'';if(/^#{2,3}\s/.test(text)&&group.length){groups.push(group);group=[]}}
  if(group.length>=3){groups.push(group);group=[]}
  group.push(item)
 }
 if(group.length)groups.push(group);
 const count=groups.length||1,index=Math.min(page,count-1),last=index===count-1;
 function move(next){setPage(next);requestAnimationFrame(()=>{root.current?.scrollIntoView({block:'start',behavior:'auto'});root.current?.focus({preventScroll:true})})}
 if(!started)return null;
 return <section className="clf-reader" ref={root} tabIndex={-1} aria-label="Lesson reader"><div className="clf-reader-top"><button type="button" onClick={onBack}>← Overview</button><span>SECTION {index+1} OF {count}</span></div><h1>{heading}</h1><div className="clf-reader-progress" role="progressbar" aria-label="Reading section" aria-valuemin={0} aria-valuemax={count} aria-valuenow={index+1}><i style={{width:((index+1)/count*100)+'%'}}/></div><div className="canopyLessonBody" id="clf-lesson-body">{groups.map((g,i)=><div key={i} hidden={i!==index}>{g}</div>)}</div><div className="clf-reader-actions"><button type="button" className="canopySecondary" disabled={index===0} onClick={()=>move(index-1)}>← Previous section</button>{!last?<button type="button" className="clf-start" onClick={()=>move(index+1)}>Next section <ArrowRight size={18}/></button>:finalAction}</div></section>
}
