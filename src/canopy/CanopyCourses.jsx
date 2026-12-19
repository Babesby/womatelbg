import React,{useEffect,useState} from 'react';
import {ArrowLeft,ArrowRight,BookOpen,CheckCircle2,ExternalLink,GraduationCap,LockKeyhole,ShieldCheck} from 'lucide-react';
import {getCourseWorkspace,readCourse,completeCourseLesson,submitCourseAssessment,applyExpert,createExpertCourse,saveExpertLesson,saveExpertLayout,saveExpertAssessment,submitExpertCourse,adminCourseQueue,adminReviewExpert,adminReviewCourse,adminReviewAssessment} from './canopyLearningApi';
import './CanopyCourses.css';
import {teamRpc} from '../components/asiaTeamApi';
import CourseCompletionSurvey from './CourseCompletionSurvey.jsx';
import CanopyCourseCertificateAdmin from './CanopyCourseCertificateAdmin';

const go=path=>{const current=window.location.pathname+window.location.search+window.location.hash;if(current!==path)window.history.pushState({},'',path);window.dispatchEvent(new CustomEvent('womate:navigate',{detail:{path}}));window.scrollTo({top:0,left:0,behavior:'auto'})};
const Status=({text})=>text?<p className="wcl-status" role="status">{text}</p>:null;
const urlSafe=url=>/^https:\/\/[^\s]+$/i.test(url||'');
function CourseLibrary({viewer}){
 const [data,setData]=useState({courses:[]}),[message,setMessage]=useState(''),[loading,setLoading]=useState(true),[query,setQuery]=useState(''),[filter,setFilter]=useState('all');
 useEffect(()=>{let active=true;setLoading(true);getCourseWorkspace(viewer.session).then(x=>{if(active)setData(x)}).catch(e=>{if(active)setMessage(e.message)}).finally(()=>{if(active)setLoading(false)});return()=>{active=false}},[viewer.session?.access_token]);
 const courses=(data.courses||[]).filter(c=>!['climate-innovation-digital-growth','gender-responsive-adaptation-finance'].includes(c.slug)).filter(c=>c.category!=='expert_masterclass'||c.expert_review_status==='approved'||c.owner||data.role==='admin');
 const visible=courses.filter(c=>(filter==='all'||(filter==='available'?c.available:!c.available))&&[c.title,c.summary,c.category].some(x=>String(x||'').toLowerCase().includes(query.trim().toLowerCase())));
 return <main className="canopyDashboard wcl-root wcl-library"><header className="wcl-hero"><div><h1>The next idea is yours to build.</h1><a href="/courses">View all public courses <ExternalLink size={15}/></a></div><div className="wcl-hero-art" aria-hidden="true"><BookOpen size={76} strokeWidth={1.15}/><span/><span/></div></header><Status text={message}/><section className="wcl-section"><div className="wcl-library-heading"><h2>Explore courses</h2><span>{loading?'Loading…':courses.length+' courses'}</span></div><div className="wcl-library-tools"><label>Search courses<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search by title or topic"/></label><label>Availability<select value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">All courses</option><option value="available">My accessible courses</option><option value="preview">Explore courses</option></select></label></div><div className="wcl-grid">{visible.map((c,i)=><article className="wcl-card" key={c.id}><div className={'wcl-course-art wcl-art-'+(i%3)} aria-hidden="true"><BookOpen size={38} strokeWidth={1.4}/><span>{String(i+1).padStart(2,'0')}</span></div><div className="wcl-card-copy"><small>{c.category?.replaceAll('_',' ')} · {c.publication_status==='enrolling'?'ENROLLING':'COMING SOON'}</small><h3>{c.title}</h3><p>{c.summary}</p><div className="wcl-badges">{c.available&&<span>Access granted</span>}{c.owner&&<span>Instructor draft</span>}</div><button type="button" onClick={()=>go('/canopy/courses/'+c.slug)}>{c.available?'Continue course':'Explore course'} <ArrowRight size={16}/></button></div></article>)}</div>{!loading&&!visible.length&&<p role="status">No courses match your filters.</p>}<aside className="wcl-note"><LockKeyhole size={21}/><p>Registration and the $5 course payment gateway are not yet open. Access will require verified enrolment and approved payment where a fee applies. Information about available support will be announced with registration. You can explore course details while registration is closed.</p></aside></section></main>;
}
function Quiz({value}){
 const [answer,setAnswer]=useState(-1);if(!value?.prompt)return null;
 return <section className="wcl-quiz"><small>CHECK YOUR UNDERSTANDING</small><h4>{value.prompt}</h4>{(value.options||[]).map((x,i)=><button key={i} className={answer===i?'active':''} type="button" onClick={()=>setAnswer(i)}>{x}</button>)}{answer>=0&&<p>{answer===value.answer?'Correct. '+value.explanation:'Not quite. Revisit the lesson and try again.'}</p>}</section>;
}
function CourseReader({viewer,slug,onBack=null,previewOnly=false}){
 const [data,setData]=useState(null),[selected,setSelected]=useState(null),[answers,setAnswers]=useState({}),[error,setError]=useState(''),[busy,setBusy]=useState(false);
 const load=async()=>{try{const x=await readCourse(slug,viewer.session);setData(x);setSelected(v=>v||x.lessons?.[0]?.id);setError('')}catch(e){setError(e.message)}};
 useEffect(()=>{load()},[slug,viewer.session?.access_token]);
 const lesson=data?.lessons?.find(x=>x.id===selected)||data?.lessons?.[0];const course=data?.course;
 const run=async fn=>{setBusy(true);try{await fn();await load()}catch(e){setError(e.message)}finally{setBusy(false)}};
 return <main className="canopyDashboard wcl-root"><button className="wcl-back" type="button" onClick={()=>onBack?onBack():go('/canopy/courses')}><ArrowLeft size={16}/> {onBack?'Back to course builder':'Course library'}</button><Status text={error}/>{data?.locked?<section className="wcl-preview"><header className="wcl-courseHead"><small>{String(data.category||'specialist course').replaceAll('_',' ')} · {data.publication_status==='coming_soon'?'COMING SOON':'COURSE OVERVIEW'}</small><h1>{data.title}</h1><p>{data.summary}</p><div className="wcl-preview-meta"><span>{data.duration_weeks||'—'} week{Number(data.duration_weeks)===1?'':'s'}</span>{data.completion_output&&<span>Completion output · {data.completion_output}</span>}</div></header><aside className="wcl-note"><LockKeyhole size={21}/><p>{data.message}</p></aside><section className="wcl-section"><span className="wcl-eyebrow">COURSE OVERVIEW</span><h2>What you will explore.</h2><div className="wcl-preview-weeks">{(data.weeks||[]).map(w=><article key={w.week}><small>WEEK {w.week}</small><h3>{w.heading}</h3><ul>{(w.topics||[]).map(t=><li key={t}>{t}</li>)}</ul></article>)}</div></section><section className="wcl-preview-access"><div><small>ACCESS</small><h2>Registration is not open yet.</h2><p>Full lessons, learning activities, assessments and certificates are released only after verified enrolment and approved access.</p></div><a href={`/courses/${data.slug}`}>View programme overview <ExternalLink size={15}/></a></section></section>:course&&<><header className="wcl-courseHead"><small>{course.category?.replaceAll('_',' ')} · {course.preview?'COURSE EXPLORATION':'YOUR COURSE'}</small><h1>{course.title}</h1><p>{course.summary}</p><b>{(data.progress||[]).length} of {(data.lessons||[]).length} lessons completed</b></header>{course.preview&&<aside className="wcl-note"><ShieldCheck size={20}/><p>You're exploring this course before enrolment opens. Your progress will be saved when your course access begins.</p></aside>}<div className="wcl-reader"><aside className="wcl-outline"><small>LEARNING JOURNEY</small>{[...new Set((data.lessons||[]).map(x=>x.module))].map(m=><section key={m}><h3>Module {m}</h3>{data.lessons.filter(x=>x.module===m).map(x=><button className={lesson?.id===x.id?'active':''} key={x.id} onClick={()=>setSelected(x.id)}>{(data.progress||[]).includes(x.id)?'✓':String(x.number).padStart(2,'0')} · {x.title}</button>)}</section>)}</aside><div className="wcl-content">{lesson&&<article className="wcl-lesson"><small>MODULE {lesson.module} · LESSON {lesson.number} · {lesson.minutes} MINUTES</small><h2>{lesson.title}</h2><div className="wcl-focus"><b>Your learning objective</b><p>{lesson.objective}</p></div><LessonBlocks blocks={lesson.blocks} placement="before"/>{String(lesson.body||'').split(/\n\n+/).map((x,i)=><p key={i}>{x}</p>)}<LessonBlocks blocks={lesson.blocks} placement="after"/><LessonBlocks blocks={lesson.blocks} placement="before_activity"/><div className="wcl-task"><b>PUT THIS INTO PRACTICE</b><p>{lesson.activity}</p></div><LessonBlocks blocks={lesson.blocks} placement="after_activity"/><Quiz key={lesson.id} value={lesson.check}/>{!!lesson.resources?.length&&<div className="wcl-sources"><h3>Read original authoritative sources</h3>{lesson.resources.filter(x=>urlSafe(x.url)).map((x,i)=><a href={x.url} target="_blank" rel="noopener noreferrer" key={i}>{x.label} <ExternalLink size={14}/></a>)}</div>}{!previewOnly&&!course.preview&&<button className="wcl-primary" disabled={busy||(data.progress||[]).includes(lesson.id)} onClick={()=>run(()=>completeCourseLesson(lesson.id,viewer.session))}>{(data.progress||[]).includes(lesson.id)?'Completed':'Mark lesson complete'} <CheckCircle2 size={16}/></button>}</article>}<div className="wcl-section"><small>APPLIED WORK</small><h2>Show what you can do.</h2><p>Every module has an assessment reviewed against a clear rubric. Feedback and revisions are part of how you grow.</p></div>{(data.assessments||[]).map(a=>{const latest=(data.submissions||[]).filter(s=>s.assessment_id===a.id).sort((x,y)=>y.attempt-x.attempt)[0];return <section className="wcl-assessment" key={a.id}><small>MODULE {a.module} · {latest?.status||'Not submitted'}</small><h3>{a.title}</h3><p>{a.instructions}</p><ul>{(a.rubric||[]).map(x=><li key={x}>{x}</li>)}</ul>{latest?.reviewer_feedback&&<blockquote>{latest.reviewer_feedback}</blockquote>}{!previewOnly&&!course.preview&&(!latest||['needs_revision','rejected'].includes(latest.status))&&<div className="wcl-form"><label>Your own response<textarea rows={6} maxLength={12000} value={answers[a.id]||''} onChange={e=>setAnswers(x=>({...x,[a.id]:e.target.value}))} placeholder="Ground your answer in local context, cite evidence and explain your decisions."/></label><button className="wcl-primary" disabled={busy||(answers[a.id]||'').trim().length<80} onClick={()=>run(()=>submitCourseAssessment(a.id,answers[a.id],null,viewer.session))}>Submit for review</button></div>}</section>})}<div className="wcl-note"><GraduationCap size={23}/><p>A certificate is awarded only after you complete the required learning, pass assessments and receive an authorised WOMATE review. Certificates are awarded when you meet the learning requirements.</p></div></div></div>{!previewOnly&&!course.preview&&(data.lessons||[]).length>0&&(data.progress||[]).length>=(data.lessons||[]).length&&(data.assessments||[]).every(a=>(data.submissions||[]).some(s=>s.assessment_id===a.id&&s.status==='approved'))&&<CourseCompletionSurvey key={course.id||slug} course={course} viewer={viewer}/>}</>}</main>;
}
function safeMediaUrl(raw){try{const u=new URL(raw);return u.protocol==='https:'&&!u.username&&!u.password?u:null}catch{return null}}
function videoEmbed(raw){const u=safeMediaUrl(raw);if(!u)return null;let id;if(['youtube.com','www.youtube.com','m.youtube.com','www.youtube-nocookie.com'].includes(u.hostname))id=u.searchParams.get('v')||u.pathname.match(/^\/embed\/([\w-]+)$/)?.[1];if(u.hostname==='youtu.be')id=u.pathname.slice(1);if(id&&/^[\w-]{11}$/.test(id))return 'https://www.youtube-nocookie.com/embed/'+id;if(u.hostname==='player.vimeo.com'&&/^\/video\/\d+$/.test(u.pathname))return u.origin+u.pathname;if(u.hostname==='vimeo.com'&&/^\/\d+$/.test(u.pathname))return 'https://player.vimeo.com/video'+u.pathname;if(u.hostname==='share.synthesia.io'&&/^\/embeds\/videos\/[\w-]+$/.test(u.pathname))return u.origin+u.pathname;return null}
function LessonBlocks({blocks,placement}){return (blocks||[]).filter(b=>b.placement===placement).map((b,i)=>{const u=safeMediaUrl(b.url),v=b.type==='video'?videoEmbed(b.url):null;return <figure key={i} className="es-media" style={{margin:'16px 0',maxWidth:'100%',overflowWrap:'anywhere'}}>{b.type==='text'?<p style={{whiteSpace:'pre-wrap'}}>{b.text}</p>:b.type==='image'&&u?<img src={u.href} alt={b.label||'Lesson illustration'} loading="lazy" referrerPolicy="no-referrer" style={{width:'100%',maxHeight:460,objectFit:'contain'}}/>:v?<iframe src={v} title={b.label||'Lesson video'} loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" sandbox="allow-scripts allow-same-origin allow-presentation" style={{width:'100%',aspectRatio:'16/9',border:0}}/>:u?<a href={u.href} target="_blank" rel="noopener noreferrer">{b.label||'Open learning material'}</a>:null}{b.label&&['image','video'].includes(b.type)&&<figcaption>{b.label}</figcaption>}</figure>})}
function LayoutBuilder({blocks,setBlocks,body,activity}){

 const [preview,setPreview]=useState(false);
 const [active,setActive]=useState(null);
 const [drag,setDrag]=useState(null);
 const [device,setDevice]=useState('desktop');

 const positions=[
  ['before','Before lesson text'],
  ['after','After lesson text'],
  ['before_activity','Before practical activity'],
  ['after_activity','After practical activity']
 ];

 const types=[
  ['text','Text'],
  ['image','Image'],
  ['video','Video'],
  ['resource','Learning resource']
 ];

 const change=(i,key,value)=>
  setBlocks(items=>items.map((item,index)=>
   index===i?{...item,[key]:value}:item
  ));

 const add=type=>{
  if(blocks.length>=30)return;

  setBlocks(items=>[
   ...items,
   {
    type,
    label:'',
    url:'',
    text:'',
    placement:'after'
   }
  ]);

  setActive(blocks.length);
  setPreview(false);
 };

 const move=(from,to)=>{

  if(to<0||to>=blocks.length||from===to)return;

  setBlocks(items=>{
   const next=[...items];
   const [item]=next.splice(from,1);
   next.splice(to,0,item);
   return next;
  });

  setActive(to);
 };

 const remove=index=>{

  if(!window.confirm('Remove this content block?'))return;

  setBlocks(items=>items.filter((_,i)=>i!==index));

  setActive(null);
 };

 const duplicate=index=>{

  if(blocks.length>=30)return;

  setBlocks(items=>{
   const next=[...items];
   next.splice(index+1,0,{...items[index]});
   return next;
  });

  setActive(index+1);
 };

 const selected=active===null?null:blocks[active];

 const canvasGroup=placement=><>

  {blocks.map((block,index)=>
   block.placement===placement
   ?<div key={index}
     className={'es27-canvas-block '+(
       !preview&&active===index?'is-selected':''
     )}
     onDragOver={e=>e.preventDefault()}
     onDrop={e=>{
      e.preventDefault();
      if(!preview&&drag!==null)move(drag,index);
      setDrag(null);
     }}>

     {!preview&&<button
      type="button"
      className="es27-block-select"
      onClick={()=>setActive(index)}
      draggable
      onDragStart={()=>setDrag(index)}
      onDragEnd={()=>setDrag(null)}
      aria-label={'Edit content block '+(index+1)}>

      {block.type} · Block {index+1}

     </button>}

     <LessonBlocks
      blocks={[block]}
      placement={placement}/>

     {!preview&&block.type==='text'&&!block.text&&
      <p className="es27-placeholder">Add your text.</p>}

     {!preview&&block.type!=='text'&&!block.url&&
      <p className="es27-placeholder">Add an HTTPS media link.</p>}

    </div>:null
  )}

 </>;

 return <section className="es27-visual-studio">

 <style>{`
 .es27-visual-studio{
  display:grid;
  gap:16px;
  min-width:0;
  border:1px solid #9ab4a866;
  border-radius:8px;
  padding:16px;
 }

 .es27-studio-header{
  display:flex;
  justify-content:space-between;
  align-items:center;
  flex-wrap:wrap;
  gap:12px;
 }

 .es27-studio-header h2{
  margin:0;
  font-size:20px;
 }

 .es27-toolbar{
  display:flex;
  flex-wrap:wrap;
  gap:7px;
 }

 .es27-toolbar button,
 .es27-inspector button{
  font:inherit;
  font-size:12px;
  min-height:34px;
  cursor:pointer;
  padding:8px 12px;
  border:1px solid #9ab4a8;
  border-radius:5px;
  background:transparent;
  color:inherit;
 }

 .es27-toolbar button[aria-pressed=true]{
  background:#dff0cf;
  color:#163b2d;
  border-color:#8cb977;
 }

 .es27-studio-grid{
  display:grid;
  grid-template-columns:minmax(220px,270px) minmax(0,1fr);
  gap:16px;
  min-width:0;
 }

 .es27-inspector{
  min-width:0;
  display:flex;
  flex-direction:column;
  gap:12px;
 }

 .es27-inspector label{
  display:grid;
  gap:5px;
  font-size:12px;
  font-weight:650;
 }

 .es27-inspector input,
 .es27-inspector textarea,
 .es27-inspector select{
  width:100%;
  min-width:0;
  box-sizing:border-box;
  font:inherit;
 }

 .es27-inspector-actions{
  display:flex;
  flex-wrap:wrap;
  gap:5px;
 }

 .es27-layer-list{
  display:grid;
  gap:5px;
 }

 .es27-layer-list button{
  width:100%;
  text-align:left;
  overflow-wrap:anywhere;
 }

 .es27-layer-list button[aria-pressed=true]{
  background:#dff0cf;
  color:#163b2d;
 }

 .es27-stage{
  background:#dce6df;
  padding:clamp(10px,2vw,24px);
  min-width:0;
  border-radius:6px;
  overflow:hidden;
 }

 .es27-canvas{
  margin:auto;
  width:100%;
  background:#fff;
  color:#173d35;
  min-height:280px;
  box-sizing:border-box;
  padding:clamp(16px,3vw,32px);
  overflow-wrap:anywhere;
 }

 .es27-canvas.mobile{
  max-width:375px;
 }

 .es27-canvas.tablet{
  max-width:700px;
 }

 .es27-canvas img{
  max-width:100%;
  height:auto;
 }

 .es27-canvas iframe{
  width:100%;
  max-width:100%;
  aspect-ratio:16/9;
 }

 .es27-canvas p{
  white-space:pre-wrap;
  line-height:1.75;
 }

 .es27-canvas-block{
  position:relative;
  border:1px solid transparent;
  padding:10px 0;
  min-width:0;
 }

 .es27-canvas-block.is-selected{
  outline:2px solid #47966d;
  outline-offset:3px;
 }

 .es27-block-select{
  display:block;
  font-size:10px;
  background:#edf6e8;
  color:#254c36;
  border:0;
  padding:5px 9px;
  cursor:grab;
  margin-bottom:7px;
 }

 .es27-placeholder{
  color:#627b6e;
  font-size:13px;
 }

 .es27-activity-preview{
  margin-top:22px;
  padding-top:16px;
  border-top:1px solid #cbdad0;
 }

 @media(max-width:760px){
  .es27-studio-grid{
   grid-template-columns:minmax(0,1fr);
  }
 }

 @media(max-width:550px){
  .es27-visual-studio{
   padding:10px;
  }

  .es27-stage{
   padding:8px;
  }

  .es27-toolbar button{
   flex:1 1 auto;
  }
 }
 `}</style>

 <header className="es27-studio-header">

  <h2>Lesson studio</h2>

  <div className="es27-toolbar">

   <button type="button"
    aria-pressed={!preview}
    onClick={()=>setPreview(false)}>Edit</button>

   <button type="button"
    aria-pressed={preview}
    onClick={()=>setPreview(true)}>Preview</button>

  </div>

 </header>

 {!preview&&<div className="es27-toolbar">

  {types.map(([type,label])=>
   <button type="button"
    key={type}
    disabled={blocks.length>=30}
    onClick={()=>add(type)}>+ {label}</button>
  )}

  <small>{blocks.length}/30 content blocks</small>

 </div>}

 <div className="es27-toolbar"
  aria-label="Preview screen size">

  {['desktop','tablet','mobile'].map(value=>
   <button type="button" key={value}
    aria-pressed={device===value}
    onClick={()=>setDevice(value)}>
    {value.charAt(0).toUpperCase()+value.slice(1)}
   </button>
  )}

 </div>

 <div className="es27-studio-grid"
  style={preview?{gridTemplateColumns:'minmax(0,1fr)'}:{}}>

  {!preview&&<aside className="es27-inspector">

   <strong>Content blocks</strong>

   <div className="es27-layer-list">

    {blocks.map((block,index)=>
     <button type="button"
      key={index}
      aria-pressed={active===index}
      onClick={()=>setActive(index)}>

      {index+1}. {block.label||block.type}

     </button>
    )}

   </div>

   {selected?<>

    <strong>Edit block</strong>

    <label>Placement

     <select value={selected.placement}
      onChange={e=>change(active,'placement',e.target.value)}>

      {positions.map(([value,label])=>
       <option key={value} value={value}>{label}</option>
      )}

     </select>

    </label>

    {selected.type==='text'?

     <label>Content

      <textarea rows={6}
       maxLength={5000}
       value={selected.text||''}
       onChange={e=>change(active,'text',e.target.value)}/>

     </label>

     :<>

      <label>HTTPS media link

       <input type="url"
        maxLength={2000}
        value={selected.url||''}
        onChange={e=>change(active,'url',e.target.value)}/>

      </label>

      <label>Caption or resource title

       <input maxLength={200}
        value={selected.label||''}
        onChange={e=>change(active,'label',e.target.value)}/>

      </label>

      {selected.type==='video'&&
       <small>Supported video providers embed automatically.</small>}

     </>
    }

    <div className="es27-inspector-actions">

     <button type="button"
      disabled={active===0}
      onClick={()=>move(active,active-1)}>Move up</button>

     <button type="button"
      disabled={active===blocks.length-1}
      onClick={()=>move(active,active+1)}>Move down</button>

     <button type="button"
      disabled={blocks.length>=30}
      onClick={()=>duplicate(active)}>Duplicate</button>

     <button type="button"
      onClick={()=>remove(active)}>Remove</button>

    </div>

   </>:<small>Select or add a content block to edit it.</small>}

  </aside>}

  <div className="es27-stage">

   <div className={'es27-canvas '+device}>

    {canvasGroup('before')}

    <p>{body||'Your lesson text appears here.'}</p>

    {canvasGroup('after')}

    {canvasGroup('before_activity')}

    <section className="es27-activity-preview">

     <h3>Practical activity</h3>

     <p>{activity||'Your activity instructions appear here.'}</p>

    </section>

    {canvasGroup('after_activity')}

   </div>

  </div>

 </div>

 <small>
  Use Save lesson below to persist the lesson and its content blocks.
 </small>

 </section>
}

export function ExpertStudio({viewer,tester=false,publicMode=false}){
 const [reviewSlug,setReviewSlug]=useState('');
 const [data,setData]=useState(null),[f,setF]=useState({}),[error,setError]=useState(''),[busy,setBusy]=useState(false),[tab,setTab]=useState('courses'),[scenario,setScenario]=useState('draft'),[blocks,setBlocks]=useState([]);
 const [loadedLesson,setLoadedLesson]=useState('');
 const [lessonLoading,setLessonLoading]=useState(false);
 const [lessonDirty,setLessonDirty]=useState(false);
 const [lessonNotice,setLessonNotice]=useState('');

 const lessonKeys=[
  'course','module','number'
 ];

 const change=(k,v)=>{

  if(lessonKeys.includes(k)){

   if(lessonDirty&&!window.confirm(
    'Switch lesson? Unsaved edits will be discarded.'
   ))return false;

   setLoadedLesson('');
   setLessonDirty(false);
   setLessonNotice('');
   setBlocks([]);

   setF(x=>({
    ...x,
    [k]:v,
    lessonTitle:'',
    objective:'',
    body:'',
    activity:''
   }));

   return true;
  }

  setF(x=>({...x,[k]:v}));

  if(['lessonTitle','objective','body','activity'].includes(k)){
   setLessonDirty(true);
  }
 };

 const editBlocks=updater=>{
  setLessonDirty(true);
  setBlocks(updater);
 };

 const load=async()=>{if(tester)return;try{setData(await getCourseWorkspace(viewer.session))}catch(e){setError(e.message)}};
 useEffect(()=>{setData(null);setF({});load()},[viewer.session?.access_token,tester]);
 const act=async fn=>{if(tester||busy)return;setBusy(true);try{await fn();await load();setError('Saved successfully.')}catch(e){setError(e.message)}finally{setBusy(false)}};
 const options=[['application','Not yet applied'],['pending','Instructor approval pending'],['approved','Approved instructor'],['draft','Course draft'],['submitted','Under academic review'],['changes_requested','Revision required'],['published','Published']];
 const sample={instructor:scenario==='application'?null:{display_name:'Sample instructor',status:scenario==='pending'?'pending':'approved',review_note:scenario==='pending'?'Your credentials are awaiting manual review.':''},courses:['draft','submitted','changes_requested','published'].includes(scenario)?[{id:'preview',owner:true,title:'Community-led climate resilience',summary:'A sample course on designing inclusive adaptation projects.',expert_review_status:scenario==='published'?'approved':scenario,publication_status:scenario==='published'?'enrolling':'draft',review_note:scenario==='changes_requested'?'Add measurable objectives and strengthen the module assessment.':''}]:[]};
 const model=tester?sample:data,owned=(model?.courses||[]).filter(x=>x.owner),approved=model?.instructor?.status==='approved',editable=owned.filter(x=>['draft','changes_requested'].includes(x.expert_review_status));
 const lessonKey=[
  f.course||'',
  Number(f.module||1),
  Number(f.number||1)
 ].join(':');

 const loadSelectedLesson=async()=>{

  if(tester||busy||lessonLoading)return;

  const course=editable.find(x=>x.id===f.course);

  if(!course?.slug){
   setError('Select an editable course.');
   return;
  }

  const moduleNumber=Number(f.module||1);
  const lessonNumber=Number(f.number||1);

  if(!Number.isInteger(moduleNumber)||
     !Number.isInteger(lessonNumber)||
     moduleNumber<1||moduleNumber>12||
     lessonNumber<1||lessonNumber>12){

   setError('Choose valid module and lesson numbers.');
   return;
  }

  if(lessonDirty&&!window.confirm(
   'Reload this lesson and discard unsaved edits?'
  ))return;

  setLessonLoading(true);
  setLoadedLesson('');
  setError('');
  setLessonNotice('');

  try{

   const result=await readCourse(course.slug,viewer.session);

   const model=Array.isArray(result)?result[0]:result;

   if(!model||
      model.course?.id!==course.id||
      !Array.isArray(model.lessons)){

    throw Error(
     'Unable to verify the selected course and its saved lessons. Saving remains disabled.'
    );

   }

   const lesson=model.lessons.find(l=>
    Number(l.module)===moduleNumber&&
    Number(l.number)===lessonNumber
   );

   if(lesson){

    const savedBlocks=lesson.blocks??lesson.content_blocks;

    if(!Array.isArray(savedBlocks)){
     throw Error('Saved content blocks could not be verified. Editing is blocked to protect existing content.');
    }

    setF(x=>({
     ...x,
     lessonTitle:lesson.title||'',
     objective:lesson.objective||'',
     body:lesson.body||'',
     activity:lesson.activity||''
    }));

    setBlocks(savedBlocks);

    setLessonNotice('Existing lesson loaded. You can now edit and save.');

   }else{

    setF(x=>({
     ...x,
     lessonTitle:'',
     objective:'',
     body:'',
     activity:''
    }));

    setBlocks([]);

    setLessonNotice('No saved lesson found at this position. Ready to create a lesson.');

   }

   setLoadedLesson(lessonKey);
   setLessonDirty(false);

  }catch(e){

   setError(e.message||'Unable to load lesson.');
   setLoadedLesson('');

  }finally{

   setLessonLoading(false);

  }

 };

 const saveLoadedLesson=async()=>{

  if(tester||busy||lessonLoading||loadedLesson!==lessonKey)return;

  if((f.lessonTitle||'').trim().length<5||
     !(f.objective||'').trim()||
     (f.activity||'').trim().length<40||
     (f.body||'').trim().length<250){

   setError(
    'Provide a title of at least 5 characters, a learning objective, 250 characters of original lesson text and a practical activity of at least 40 characters.'
   );

   return;

  }

  if(blocks.length>30||
     new TextEncoder().encode(JSON.stringify(blocks)).length>80000){

   setError('The lesson layout exceeds the permitted content size.');

   return;

  }

  if(blocks.some(b=>
   b.type==='text'
    ?!(b.text||'').trim()
    :!/^https:\/\/[^\s]+$/i.test(b.url||'')
  )){

   setError('Complete all content blocks or remove unfinished blocks before saving.');
   return;

  }

  setBusy(true);
  setError('');

  try{

   const savedLessonId=await saveExpertLayout(
    f.course,
    Number(f.module||1),
    Number(f.number||1),
    f.lessonTitle,
    f.objective,
    f.body,
    f.activity,
    blocks,
    viewer.session
   );

   if(typeof savedLessonId!=='string'||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(savedLessonId)){

    throw Error('The server did not return a valid saved lesson ID. Reload the lesson before retrying.');

   }

   setLessonDirty(false);

   setLessonNotice('Lesson and content blocks saved successfully.');

   await load();

  }catch(e){

   setError(e.message||'Unable to save lesson.');

  }finally{

   setBusy(false);

  }

 };

 const disabled=busy||tester, label=s=>String(s||'').replaceAll('_',' ');
 const field=(key,title,kind='text',props={})=><label key={key}>{title}{kind==='textarea'?<textarea {...props} disabled={tester||busy||lessonLoading} value={f[key]||''} onChange={e=>change(key,e.target.value)}/>:<input {...props} type={kind} disabled={tester||busy||lessonLoading} value={f[key]??(kind==='number'?1:'')} onChange={e=>change(key,e.target.value)}/>}</label>;
 if(publicMode&&reviewSlug)return <CourseReader key={reviewSlug} viewer={viewer} slug={reviewSlug} onBack={()=>setReviewSlug('')} previewOnly/>;
 return <main className="wcl-root es27"><style>{`.es27{width:100%;max-width:none;margin:0;padding:24px clamp(12px,2vw,28px);font-family:Manrope,system-ui,sans-serif}.es27 h1{font-size:32px;margin:0}.es27 h2{font-size:19px;margin:0 0 12px}.es27 h3{font-size:16px;margin:0}.es27 p{font-size:14px;line-height:1.6;margin:7px 0}.es27 header,.es27 section{padding:16px 0;border-bottom:1px solid #81958a66}.es27 header{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px}.es27-nav,.es27-actions,.es27-preview{display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:12px 0}.es27 button,.es27 select,.es27 input,.es27 textarea{font:inherit;font-size:14px;padding:10px 12px;border:1px solid #81958a88;border-radius:6px;background:transparent;color:inherit}.es27 button{cursor:pointer}.es27 button.primary,.es27 button[aria-pressed=true]{background:#073b39;color:white;border-color:#073b39}.es27 button:disabled{opacity:.5;cursor:not-allowed}.es27 label{display:grid;gap:6px;font-size:13px;font-weight:650}.es27 input,.es27 textarea,.es27 label select{box-sizing:border-box;width:100%;min-width:0}.es27-form{display:grid;gap:14px;max-width:100%}.es27-row{display:flex;justify-content:space-between;gap:18px;align-items:center;border-bottom:1px solid #81958a55;padding:16px 0}.es27 small{font-size:12px}.es27-stats{display:flex;gap:30px;flex-wrap:wrap;padding:16px 0}.es27-stats strong{display:block;font-size:25px}.es27-note{border-left:3px solid #16856b;padding:10px 14px}.es27-cols{display:grid;grid-template-columns:1fr 1fr;gap:12px}@media(max-width:650px){.es27-row{align-items:flex-start;flex-direction:column}.es27-cols{grid-template-columns:1fr}}`}</style>
 <header><h1>Expert Studio</h1><button disabled={disabled} onClick={load}>Refresh</button></header>
 {tester&&<div className="es27-preview"><strong>Tester preview</strong><select aria-label="Instructor lifecycle scenario" value={scenario} onChange={e=>{setScenario(e.target.value);setTab('courses');setF({});setBlocks([])}}>{options.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select><small>Illustrative records · no live changes</small></div>}
 <Status text={error}/>{!model?<p role="status">Loading instructor workspace…</p>:!model.instructor?<section className="es27-form"><h2>Apply as an instructor</h2><p>WOMATE reviews your credentials before granting course authoring access.</p>{field('name','Professional name')}{field('headline','Professional headline')}{field('bio','Biography and expertise','textarea',{rows:5})}{field('portfolio','Professional portfolio URL','url')}<button className="primary" disabled={disabled} onClick={()=>act(()=>applyExpert(f.name||'',f.headline||'',f.bio||'',f.portfolio||null,viewer.session))}>Submit for approval</button></section>:<>
 <section><div className="es27-row"><div><strong>{model.instructor.display_name}</strong><p>Instructor · {label(model.instructor.status)}</p></div></div>{model.instructor.review_note&&<p className="es27-note">{model.instructor.review_note}</p>}{!approved&&<p>Course authoring unlocks after WOMATE approves your instructor application.</p>}</section>
 {approved&&<><div className="es27-stats"><div><strong>{owned.length}</strong><small>My courses</small></div><div><strong>{editable.length}</strong><small>Editable drafts</small></div><div><strong>{owned.filter(x=>x.expert_review_status==='submitted').length}</strong><small>Under review</small></div><div><strong>{owned.filter(x=>x.expert_review_status==='approved'&&x.publication_status==='enrolling').length}</strong><small>Enrolling</small></div></div>
 <nav className="es27-nav" aria-label="Expert studio sections">{[['courses','My courses'],['new','Create course'],['lesson','Lessons'],['assessment','Assessments']].map(([k,l])=><button key={k} aria-pressed={tab===k} onClick={()=>setTab(k)}>{l}</button>)}</nav>
 {tab==='courses'&&<section><h2>My courses</h2>{!owned.length&&<p>No courses yet. Create your first private draft.</p>}{owned.map(x=><article className="es27-row" key={x.id}><div><h3>{x.title}</h3><p>{x.summary}</p><small>{label(x.expert_review_status)} · {label(x.publication_status)}</small>{x.review_note&&<p className="es27-note">{x.review_note}</p>}</div><div className="es27-actions"><button disabled={tester} onClick={()=>publicMode?setReviewSlug(x.slug):go('/canopy/courses/'+x.slug)}>Review course</button>{editable.some(y=>y.id===x.id)&&<><button onClick={()=>{if(change('course',x.id)!==false)setTab('lesson')}}>Build course</button><button className="primary" disabled={disabled} onClick={()=>act(()=>submitExpertCourse(x.id,viewer.session))}>Submit for review</button></>}</div></article>)}</section>}
 {tab==='new'&&<section className="es27-form"><h2>Create private course draft</h2>{field('title','Course title')}{field('summary','Summary and learning outcomes','textarea',{rows:4})}{field('price','Proposed price (USD)','number',{min:0,max:500})}<button className="primary" disabled={disabled} onClick={()=>act(()=>createExpertCourse(f.title||'',f.summary||'',Number(f.price||0),viewer.session))}>Create private draft</button></section>}
 {['lesson','assessment'].includes(tab)&&<section className="es27-form"><h2>{tab==='lesson'?'Write a lesson':'Module assessment'}</h2><label>Draft course<select disabled={busy||lessonLoading} value={f.course||''} onChange={e=>change('course',e.target.value)}><option value="">Select draft</option>{editable.map(x=><option key={x.id} value={x.id}>{x.title}</option>)}</select></label>{!editable.length&&<p>Create an editable draft first.</p>}<div className="es27-cols">{field('module','Module number','number',{min:1,max:12})}{tab==='lesson'&&field('number','Lesson number','number',{min:1,max:12})}</div>{tab==='lesson'?<>

 <div className="es27-actions">

  <button type="button"
   disabled={disabled||lessonLoading||!f.course}
   onClick={loadSelectedLesson}>

   {lessonLoading?'Loading lesson...':'Load selected lesson'}

  </button>

  {lessonDirty&&<small>Unsaved changes</small>}

 </div>

 {lessonNotice&&<p role="status">{lessonNotice}</p>}

 {(tester||loadedLesson===lessonKey)&&<>

  {field('lessonTitle','Lesson title')}

  {field('objective','Learning objective')}

  {field('body','Original lesson text (250+ characters)','textarea',{rows:8})}

  {field('activity','Practical learner activity','textarea',{rows:3})}

  <fieldset disabled={busy||lessonLoading} className="es27-builder-fieldset">
  <LayoutBuilder
   key={lessonKey}
   blocks={blocks}
   setBlocks={editBlocks}
   body={f.body}
   activity={f.activity}/>
  </fieldset>

  <button type="button"
   className="primary"
   disabled={disabled||lessonLoading||loadedLesson!==lessonKey}
   onClick={saveLoadedLesson}>

   {busy?'Saving lesson...':'Save lesson'}

  </button>

 </>}

 </>:<><p>Each module needs an original applied assignment with measurable assessment instructions.</p>{field('assessmentTitle','Assessment title')}{field('assessmentInstructions','Assessment instructions (120+ characters)','textarea',{rows:5})}<button className="primary" disabled={disabled||!f.course||(f.assessmentInstructions||'').trim().length<120} onClick={()=>act(()=>saveExpertAssessment(f.course,Number(f.module||1),f.assessmentTitle||'',f.assessmentInstructions||'',viewer.session))}>Save module assessment</button></>}</section>}
 </>}</>}</main>;
}
const adminSections=[['applications','Instructor applications','instructors'],['proposals','Course proposals','proposals'],['masterclasses','Masterclass review','courses'],['assessments','Assessment review','submissions'],['certificates','Certificates','certificates']];
function CourseAdmin({viewer,path}){
 const section=path.split('/')[4]||'overview';
 const [proposals,setProposals]=useState([]),[proposalError,setProposalError]=useState(''),[data,setData]=useState({instructors:[],courses:[],submissions:[]}),[notes,setNotes]=useState({}),[scores,setScores]=useState({}),[error,setError]=useState(''),[loading,setLoading]=useState(true),[busy,setBusy]=useState(false),[query,setQuery]=useState(''),[filter,setFilter]=useState('all'),[page,setPage]=useState(0);
 const note=id=>(notes[id]||'').trim();
 const load=async()=>{setLoading(true);setError('');setProposalError('');try{const results=await Promise.allSettled([adminCourseQueue(viewer.session),teamRpc('womate_admin_public_course_proposals',{},viewer.session)]);if(results[0].status==='fulfilled')setData(results[0].value||{});else setError(results[0].reason.message);if(results[1].status==='fulfilled')setProposals(results[1].value||[]);else setProposalError(results[1].reason.message)}finally{setLoading(false)}};
 useEffect(()=>{load()},[viewer.session?.access_token]);
 useEffect(()=>{setQuery('');setFilter('all');setPage(0)},[section]);
 const act=async fn=>{if(busy)return;setBusy(true);try{await fn();await load()}catch(e){setError(e.message)}finally{setBusy(false)}};
 const input=id=><label>Review note<textarea rows={3} value={notes[id]||''} onChange={e=>setNotes(x=>({...x,[id]:e.target.value}))} placeholder="Evidence-based review note (20+ characters)"/></label>;
 const collections={...data,proposals},current=adminSections.find(x=>x[0]===section),rows=collections[current?.[2]]||[];
 const statuses=[...new Set(rows.map(x=>x.status).filter(Boolean))];
 const filtered=rows.filter(x=>(filter==='all'||x.status===filter)&&Object.values(x.payload||x).filter(v=>typeof v==='string').join(' ').toLowerCase().includes(query.trim().toLowerCase()));
 const last=Math.max(0,Math.ceil(filtered.length/10)-1),index=Math.min(page,last);
 const label=x=>String(x||'').replaceAll('_',' ');
 const action=(id,title,fn)=><button type="button" disabled={busy||note(id).length<20} onClick={()=>act(fn)}>{title}</button>;
 return <main className="canopyManager wcl-root wcl-admin"><header className="canopyPageHead"><h1>{current?.[1]||'Courses overview'}</h1><p>WOMATE Courses</p></header><Status text={error}/>{proposalError&&<p role="alert">{proposalError}</p>}
 {section==='overview'?<><div className="wcl-admin-metrics">{adminSections.map(([key,title,source])=><button key={key} onClick={()=>go('/canopy/manage/courses/'+key)}><small>{title}</small><strong>{source==='certificates'?'View':loading?'…':(collections[source]||[]).length}</strong><span>Open workspace <ArrowRight size={14}/></span></button>)}</div><h2>Review queue</h2><p>{loading?'Loading…':(data.instructors||[]).filter(x=>x.status==='pending').length+' pending instructor applications · '+(data.courses||[]).filter(x=>x.status==='submitted').length+' submitted masterclasses · '+(data.submissions||[]).filter(x=>x.status==='submitted').length+' submitted assessments'}</p></>:section==='certificates'?<CanopyCourseCertificateAdmin viewer={viewer}/>:current&&<section className="wcl-admin-queue"><div className="wcl-admin-tools"><label>Search<input type="search" value={query} onChange={e=>{setQuery(e.target.value);setPage(0)}} placeholder="Search records"/></label>{statuses.length>0&&<label>Status<select value={filter} onChange={e=>{setFilter(e.target.value);setPage(0)}}><option value="all">All statuses</option>{statuses.map(s=><option key={s} value={s}>{label(s)}</option>)}</select></label>}<button disabled={loading||busy} onClick={load}>Refresh</button></div><p role="status">{loading?'Loading records…':filtered.length+' of '+rows.length+' records'}</p>
 {!loading&&filtered.slice(index*10,index*10+10).map(x=><details key={x.id||x.user_id} className="wcl-admin-record"><summary><div><strong>{x.display_name||x.payload?.course_title||x.title||[x.course,x.assessment].filter(Boolean).join(' · ')}</strong><small>{x.headline||x.payload?.name||x.instructor||x.learner}</small></div><span>{label(x.status||'Received')}</span></summary><div className="wcl-admin-detail">
 {section==='proposals'?<><p>{x.payload.email} · {x.payload.country} · {x.payload.expertise}</p><p>{x.payload.message}</p><p>{x.payload.experience}</p><p>{x.payload.portfolio}</p><small>Received {new Date(x.submitted_at).toLocaleString()}</small></>:section==='applications'?<><p>{x.bio}</p>{x.portfolio_url&&urlSafe(x.portfolio_url)&&<a href={x.portfolio_url} target="_blank" rel="noopener noreferrer">Professional portfolio</a>}{x.status==='pending'&&<>{input(x.user_id)}<div className="wcl-admin-actions">{action(x.user_id,'Approve instructor',()=>adminReviewExpert(x.user_id,true,note(x.user_id),viewer.session))}{action(x.user_id,'Reject',()=>adminReviewExpert(x.user_id,false,note(x.user_id),viewer.session))}</div></>}</>:section==='masterclasses'?<><p>{x.lesson_count} lessons</p><button onClick={()=>go('/canopy/courses/'+x.slug)}>Inspect draft</button>{x.status==='submitted'&&<>{input(x.id)}<div className="wcl-admin-actions">{['approved','changes_requested','rejected'].map(d=><React.Fragment key={d}>{action(x.id,label(d),()=>adminReviewCourse(x.id,d,note(x.id),viewer.session))}</React.Fragment>)}</div></>}</>:<><p>{x.response}</p>{x.status==='submitted'&&<><label>Score<input type="number" min={0} max={100} value={scores[x.id]??80} onChange={e=>setScores(s=>({...s,[x.id]:e.target.value}))}/></label>{input(x.id)}<div className="wcl-admin-actions">{['approved','needs_revision','rejected'].map(d=><React.Fragment key={d}>{action(x.id,label(d),()=>adminReviewAssessment(x.id,d,Number(scores[x.id]??80),note(x.id),viewer.session))}</React.Fragment>)}</div></>}</>}
 </div></details>)}{!loading&&!filtered.length&&<p>No matching records.</p>}<footer className="wcl-admin-actions"><button disabled={index===0||loading} onClick={()=>setPage(index-1)}>Previous</button><span>Page {index+1} of {last+1}</span><button disabled={index>=last||loading} onClick={()=>setPage(index+1)}>Next</button></footer></section>}</main>;
}
export default function CanopyCourses({viewer,path,tester=false}){
 
 if(path==='/canopy/manage/courses'||path.startsWith('/canopy/manage/courses/'))return <CourseAdmin viewer={viewer} path={path}/>;
 if(path.startsWith('/canopy/courses/'))return <CourseReader key={path} viewer={viewer} slug={decodeURIComponent(path.slice('/canopy/courses/'.length))}/>;
 return <CourseLibrary viewer={viewer}/>;
}
