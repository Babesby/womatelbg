import {confirmCanopy} from './canopyDialogs.js';
import React,{useEffect,useRef,useState} from 'react';
import {ArrowRight,BookOpen,ClipboardCheck,FileText,GraduationCap,RefreshCw,Search,UsersRound,X} from 'lucide-react';
import {getCourseAdminWorkspace,adminReviewExpert,adminReviewCourse,adminReviewAssessment,approveCourseCertificate,issueCourseCertificate} from './canopyLearningApi';
import './canopyCourseAdminWorkspace.css';

const root='/canopy/manage/courses';
const sectionNames={overview:'Courses overview',applications:'Instructor applications',proposals:'Course proposals',catalog:'Course management',masterclasses:'Masterclass review',assessments:'Assessment review',learners:'Learners & enrolments',certificates:'Certificates',reports:'Reports & analytics',settings:'Course settings'};
const sections={
 applications:['pending','approved','rejected'],
 proposals:['received'],
 catalog:['draft','coming_soon','enrolling','archived'],
 masterclasses:['draft','submitted','changes_requested','approved','rejected'],
 assessments:['submitted','approved','needs_revision','rejected'],
 learners:['pending','active','completed','withdrawn','cancelled'],
 certificates:['ready','approved','issued','incomplete'],
 reports:['draft','coming_soon','enrolling','archived'],settings:['draft','coming_soon','enrolling','archived']
};
const labels={coming_soon:'Coming soon',changes_requested:'Changes requested',needs_revision:'Needs revision',ready:'Ready for review',incomplete:'Not yet eligible',approved:'Approved',issued:'Issued',archived:'Archived'};
const label=v=>labels[v]||String(v||'Not recorded').replaceAll('_',' ').replace(/^./,c=>c.toUpperCase());
const date=v=>v?new Date(v).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}):'—';
const go=path=>{if(window.location.pathname!==path)window.history.pushState({},'',path);window.dispatchEvent(new CustomEvent('womate:navigate',{detail:{path}}));window.scrollTo({top:0,left:0,behavior:'auto'})};
const safeUrl=url=>{try{const u=new URL(url);return u.protocol==='https:'&&!u.username&&!u.password?u.href:null}catch{return null}};
const tone=v=>['pending','submitted','received','changes_requested','needs_revision','coming_soon'].includes(v)?'attention':['approved','active','completed','ready','issued','enrolling'].includes(v)?'positive':['rejected','withdrawn','cancelled'].includes(v)?'negative':'neutral';
const Badge=({value})=><span className={'wca-status '+tone(value)}>{label(value)}</span>;
const LinkOut=({url,children})=>safeUrl(url)?<a href={safeUrl(url)} target="_blank" rel="noopener noreferrer">{children}</a>:null;
const DetailField=({name,value})=>value!==null&&value!==undefined&&value!==''?<div className="wca-field"><dt>{name}</dt><dd>{value}</dd></div>:null;
const DetailText=({name,value})=>value?<section className="wca-detail-text"><h3>{name}</h3><p>{value}</p></section>:null;
const metricItems=[
 ['instructors','Instructor applications','applications',UsersRound],['pending_instructors','Pending instructor review','applications',ClipboardCheck],
 ['proposals','Course proposals','proposals',FileText],['courses','Current courses','catalog',BookOpen],
 ['published_courses','Published / enrolling','catalog',BookOpen],['active_learners','Active learners','learners',UsersRound],['certificates_issued','Certificates issued','certificates',GraduationCap]
];
function Overview({data}){
 const m=data?.metrics;
 const queues=[['pending_instructors','Instructor applications','applications',UsersRound],['submitted_courses','Masterclass submissions','masterclasses',BookOpen],['pending_assessments','Assessment submissions','assessments',ClipboardCheck],['proposals','Public course proposals','proposals',FileText]];
 return <><div className="wca-metrics" aria-label="Course totals">{metricItems.map(([k,title,target,Icon])=><button type="button" key={k} onClick={()=>go(root+'/'+target)}><span><Icon size={17}/>{title}</span><strong>{m?.[k]??'—'}</strong></button>)}</div><section className="wca-queue-list"><h2>Review queues</h2>{queues.map(([k,title,target,Icon])=><button type="button" key={k} onClick={()=>go(root+'/'+target)}><Icon size={21}/><span>{title}</span><b>{m?.[k]??'—'}</b><ArrowRight size={17}/></button>)}</section></>;
}
function Details({row,section,session,busy,onAction,onClose,regionRef}){
 const d=row.detail||{},[note,setNote]=useState(''),[score,setScore]=useState(''),[url,setUrl]=useState('');
 const reviewNote=note.trim(),canReview=reviewNote.length>=20&&!busy;
 const act=(title,fn)=>onAction(title,fn);
 const feedback=<label className="wca-input-label">Review note<textarea maxLength={2000} rows={4} value={note} onChange={e=>setNote(e.target.value)} placeholder="Document your review rationale (20+ characters)"/></label>;
 const decision=(title,fn,negative=false,primary=false,disabled=false)=><button type="button" className={'wca-button '+(negative?'danger':primary?'primary':'')} disabled={busy||disabled} onClick={()=>act(title,fn)}>{title}</button>;
 return <section ref={regionRef} tabIndex={-1} className="wca-details" aria-label={'Review '+row.title}><header><div><h2>{row.title}</h2><p>{row.subtitle}</p></div><button type="button" className="wca-button icon" onClick={onClose} aria-label="Close record"><X size={20}/></button></header><dl className="wca-fields"><DetailField name="Status" value={<Badge value={row.status}/>}/>{row.country!=='Not recorded'&&<DetailField name="Country" value={row.country}/>}<DetailField name="Date received" value={date(row.record_date)}/></dl>
 {section==='applications'&&<><DetailText name="Biography and expertise" value={d.bio}/><LinkOut url={d.portfolio_url}>Professional portfolio</LinkOut><DetailText name="Previous review" value={d.review_note}/>{row.status==='pending'&&<div className="wca-review">{feedback}<div className="wca-actions">{decision('Approve instructor',()=>adminReviewExpert(d.user_id,true,reviewNote,session),false,true,!canReview)}{decision('Reject instructor',()=>adminReviewExpert(d.user_id,false,reviewNote,session),true,false,!canReview)}</div></div>}</>}
 {section==='proposals'&&<><dl className="wca-fields"><DetailField name="Contact email" value={d.email||d.payload?.email}/><DetailField name="Professional role" value={d.payload?.expertise||d.payload?.role}/><DetailField name="Last updated" value={date(d.updated_at)}/></dl><DetailText name="Course proposal" value={d.payload?.message||d.payload?.proposal}/><DetailText name="Relevant experience" value={d.payload?.experience}/><LinkOut url={d.payload?.portfolio}>Portfolio or professional profile</LinkOut></>}
 {['catalog','masterclasses','reports','settings'].includes(section)&&<><DetailText name="Course summary" value={d.summary}/><dl className="wca-fields"><DetailField name="Category" value={label(d.category)}/><DetailField name="Academic review" value={label(d.review_status)}/><DetailField name="Lessons" value={d.lesson_count}/><DetailField name="Required assessments" value={d.assessment_count}/><DetailField name="Enrolment" value={d.enrolment_enabled?'Enabled':'Disabled'}/><DetailField name="Payment" value={d.payment_enabled?'Enabled':'Disabled'}/></dl>{row.status!=='archived'&&d.slug&&<button type="button" className="wca-button" onClick={()=>go('/canopy/courses/'+encodeURIComponent(d.slug))}>Inspect course <ArrowRight size={15}/></button>}<DetailText name="Review feedback" value={d.review_note}/>{section==='masterclasses'&&row.status==='submitted'&&<div className="wca-review">{feedback}<div className="wca-actions">{decision('Approve course',()=>adminReviewCourse(d.id,'approved',reviewNote,session),false,true,!canReview)}{decision('Request changes',()=>adminReviewCourse(d.id,'changes_requested',reviewNote,session),false,false,!canReview)}{decision('Reject course',()=>adminReviewCourse(d.id,'rejected',reviewNote,session),true,false,!canReview)}</div></div>}</>}
 {section==='assessments'&&<><dl className="wca-fields"><DetailField name="Attempt" value={d.attempt}/><DetailField name="Score" value={d.score===null?'Not scored':d.score+'/100'}/></dl><DetailText name="Learner response" value={d.response}/><LinkOut url={d.evidence_url}>View evidence</LinkOut><DetailText name="Review feedback" value={d.feedback}/>{row.status==='submitted'&&<div className="wca-review"><label className="wca-input-label wca-score">Score out of 100<input type="number" min={0} max={100} step={1} value={score} onChange={e=>setScore(e.target.value)}/></label>{feedback}<div className="wca-actions">{[['Approve assessment','approved'],['Request revision','needs_revision'],['Reject assessment','rejected']].map(([title,value])=><React.Fragment key={value}>{decision(title,()=>adminReviewAssessment(d.id,value,Number(score),reviewNote,session),value==='rejected',value==='approved',!canReview||score===''||!Number.isInteger(Number(score))||Number(score)<0||Number(score)>100)}</React.Fragment>)}</div></div>}</>}
 {section==='learners'&&<dl className="wca-fields"><DetailField name="Access granted" value={date(d.access_granted_at)}/><DetailField name="Payment verified" value={date(d.payment_verified_at)}/><DetailField name="Completed" value={date(d.completed_at)}/></dl>}
 {section==='certificates'&&<><dl className="wca-fields"><DetailField name="Published lessons completed" value={d.lessons_complete+'/'+d.lessons_total}/><DetailField name="Required assessments approved" value={d.assessments_approved+'/'+d.assessments_total}/><DetailField name="Verified course access" value={d.access_verified?'Yes':'No'}/></dl><DetailText name="Eligibility review" value={d.review_note}/>{row.status==='ready'&&<div className="wca-review">{feedback}{decision('Approve eligibility',()=>approveCourseCertificate(d.course_id,d.user_id,reviewNote,session),false,true,!canReview)}</div>}{row.status==='approved'&&<div className="wca-review"><label className="wca-input-label">Final certificate Google Drive URL<input type="url" maxLength={1000} value={url} onChange={e=>setUrl(e.target.value)} placeholder="https://drive.google.com/…"/></label>{decision('Issue certificate',()=>issueCourseCertificate(d.course_id,d.user_id,url,session),false,true,!/^https:\/\/(drive|docs)\.google\.com\//i.test(url))}</div>}{row.status==='issued'&&<p>Certificate issued and recorded.</p>}</>}
 </section>;
}
const ACADEMY_COURSES=[
 {code:'WMC-511',title:'AI for Climate Action',modules:['AI foundations','Climate applications','Data and evaluation','Governance and ethics','From idea to pilot','Capstone']},
 {code:'WMC-521',title:'Python for Climate Data Science',modules:['Python basics','Tables with pandas','Climate visualisation','Gridded data','Trends and communication','Capstone']},
 {code:'WMC-531',title:'GIS and Remote Sensing',modules:['Spatial thinking','Vector data','Remote sensing','Raster analysis','Cartography and ethics','Capstone']},
 {code:'WMC-541',title:'Carbon Accounting and GHG Reporting',modules:['Accounting principles','Boundaries and scopes','Scope 1 and 2','Scope 3','Reporting and assurance','Capstone']}
];
const courseDashboardPath=code=>root+'/course/'+encodeURIComponent(code);
const academySections=[
 ['overview','Dashboard'],['curriculum','Curriculum & lessons'],['learners','Learners & progress'],
 ['assessments','Assignments & reviews'],['certificates','Certificates'],['reports','Reports'],['settings','Settings']
];
function AcademyCourseDashboard({code,section='overview',viewer}){
 const item=ACADEMY_COURSES.find(c=>c.code===code);
 const [records,setRecords]=useState(null),[loading,setLoading]=useState(false),[error,setError]=useState('');
 const validSection=academySections.some(([key])=>key===section);
 const [courseId,setCourseId]=useState(null);
 useEffect(()=>{
  if(!item||!validSection||section==='overview'||section==='curriculum'||section==='settings'){setRecords(null);setCourseId(null);return;}
  let active=true;setLoading(true);setError('');setRecords(null);setCourseId(null);
  const apiSection=section==='reports'?'reports':section;
  getCourseAdminWorkspace({p_section:apiSection,p_query:'',p_status:'all',p_country:'all',p_course:null,p_from:null,p_to:null,p_page:0},viewer.session).then(async first=>{
   if(!active)return;
   const matched=(first?.courses||[]).find(c=>String(c.code||c.course_code||'').toUpperCase()===item.code||String(c.title||'').trim().toLowerCase()===item.title.toLowerCase());
   if(!matched){setRecords({notConfigured:true});return;}
   setCourseId(matched.id);
   const scoped=await getCourseAdminWorkspace({p_section:apiSection,p_query:'',p_status:'all',p_country:'all',p_course:matched.id,p_from:null,p_to:null,p_page:0},viewer.session);
   if(active)setRecords(scoped);
  }).catch(e=>{if(active)setError(e.message||'Unable to load course operations')}).finally(()=>{if(active)setLoading(false)});
  return()=>{active=false};
 },[item?.code,section,viewer.session?.access_token]);
 if(!item)return <main className="canopyManager wca"><h1>Course not found</h1><button className="wca-button" onClick={()=>go(root)}>Back to Academy</button></main>;
 const here=courseDashboardPath(item.code);
 const rows=records?.rows||[];
 return <main className="canopyManager wca">
  <header className="wca-heading"><div className="wca-heading-copy"><span className="wca-eyebrow">WOMATE ACADEMY · {item.code}</span><h1>{item.title}</h1><p>Independent technical course workspace</p></div></header>
  <nav aria-label={item.title+' administration'} style={{display:'flex',flexWrap:'wrap',gap:9,margin:'0 0 24px'}}>
   {academySections.map(([key,title])=><button type="button" key={key} aria-current={section===key?'page':undefined} onClick={()=>go(here+(key==='overview'?'':'/'+key))} style={{border:'1px solid #d8e5db',borderRadius:10,padding:'12px 15px',background:section===key?'#124b37':'#fff',color:section===key?'#fff':'#234b39',fontWeight:700,cursor:'pointer'}}>{title}</button>)}
  </nav>
  {!validSection?<p>That section is not available for this course.</p>:section==='overview'?<>
   <section className="wca-queue-list"><h2>Course operations</h2><p>This dashboard belongs to {item.code}. Select a section to manage its records; historical cohorts and archived courses remain separate.</p>
    {academySections.filter(([key])=>key!=='overview').map(([key,title])=><button type="button" key={key} onClick={()=>go(here+'/'+key)}><BookOpen size={18}/><span>{title}</span><ArrowRight size={16}/></button>)}
   </section>
   <section className="wca-queue-list" style={{marginTop:24}}><h2>Curriculum</h2><p>{item.modules.length} proposed modules. Lesson publication and completion data are not assumed.</p>{item.modules.map((name,i)=><div key={name} style={{display:'flex',gap:14,padding:'14px 16px',marginTop:8,border:'1px solid #e2eae4',borderRadius:12,background:'#fff'}}><strong>{String(i+1).padStart(2,'0')}</strong><span>{name}</span></div>)}</section>
  </>:section==='curriculum'?<section className="wca-queue-list"><h2>Curriculum & lessons</h2><p>Course-specific module plan. Detailed lesson authoring will be connected to the approved course records, without copying cohort lessons.</p>{item.modules.map((name,i)=><div key={name} style={{display:'flex',gap:14,padding:'15px 18px',marginTop:9,background:'#fff',border:'1px solid #e3eae3',borderRadius:12}}><strong>{String(i+1).padStart(2,'0')}</strong><span>{name}</span></div>)}</section>:section==='settings'?<section className="wca-queue-list"><h2>{item.title} settings</h2><p>Course identity: {item.code}. Publishing, fees, enrolment rules and certificates are not changed from this page until the corresponding course record and approved controls are connected.</p></section>:<section className="wca-queue-list" aria-live="polite"><h2>{academySections.find(([key])=>key===section)?.[1]}</h2>
   {loading?<p>Loading course-specific records…</p>:error?<p role="alert">{error}</p>:records?.notConfigured?<p>No linked course record for {item.code} has been verified in the Academy database. This workspace will not show another course's learners, submissions or reports.</p>:courseId?<><p>{Number(records?.total||0)} records associated with this course. Results are scoped to its verified course ID.</p>{rows.length?<div className="wca-table-wrap"><table className="wca-table"><thead><tr><th>Record</th><th>Status</th><th>Received</th></tr></thead><tbody>{rows.map((row,i)=><tr key={row.id||i}><td>{row.title||row.name||'Course record'}</td><td><Badge value={row.status}/></td><td>{date(row.record_date)}</td></tr>)}</tbody></table></div>:<p>No records for this course in the current results.</p>}</>:<p>Course records are not available.</p>}
  </section>}
 </main>;
}
function AcademyTechnicalCatalogue({settings=false,reports=false}){
 return <section className="wca-queue-list" aria-label={settings?'Technical course settings':reports?'Technical course reports':'Technical course catalogue'}>
  <h2>{settings?'Technical course configuration':reports?'Course-specific reporting':'Four priority technical courses'}</h2>
  <p>{settings?'Open the dedicated settings for each Academy course. Existing archived records are retained without being used as active technical courses.':reports?'Select a technical course to inspect its verified, course-specific reporting. Archived historical courses are excluded from the active reporting view.':'The Academy is being rebuilt around the four approved technical pathways. Course-specific lesson publication and enrolment remain subject to verified records.'}</p>
  <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,260px),1fr))',gap:15,marginTop:20}}>
   {ACADEMY_COURSES.map(c=><article key={c.code} style={{padding:24,border:'1px solid #dbe7dd',borderRadius:18,background:'#fff',display:'flex',flexDirection:'column',gap:12}}>
    <small style={{color:'#49765c',fontWeight:800,letterSpacing:'.09em'}}>{c.code}</small><h3 style={{margin:0,fontSize:22,lineHeight:1.25}}>{c.title}</h3>
    <p style={{margin:0,fontSize:13,color:'#65786b'}}>{c.modules.length} proposed modules · workspace configured</p>
    <button className="wca-button" type="button" style={{marginTop:'auto'}} onClick={()=>go(courseDashboardPath(c.code)+(settings?'/settings':reports?'/reports':''))}>{settings?'Open course settings':reports?'Open course reports':'Open course workspace'} <ArrowRight size={16}/></button>
   </article>)}
  </div>
  <p style={{marginTop:20,fontSize:12,color:'#66786d'}}>Archived historical courses have not been deleted or repurposed. This view does not imply that all four courses are published or accepting enrolments.</p>
 </section>;
}
function AcademyCourseSelector(){return <section aria-label="Four Academy course dashboards" style={{background:'#fff',border:'1px solid #e0e9df',borderRadius:20,padding:'20px 24px',margin:'0 0 25px'}}><label htmlFor="academy-course-dashboard" style={{display:'block',fontWeight:800,marginBottom:9}}>Course dashboards</label><select id="academy-course-dashboard" value="" onChange={e=>e.target.value&&go(courseDashboardPath(e.target.value))} style={{width:'100%',maxWidth:600,minHeight:48,padding:'10px 14px',border:'1px solid #cdded2',borderRadius:12,background:'#fff',color:'#18352d'}}><option value="">Select a technical course</option>{ACADEMY_COURSES.map(c=><option key={c.code} value={c.code}>{c.code} · {c.title}</option>)}</select><p style={{fontSize:12,color:'#62776b',margin:'10px 0 0'}}>Each course opens its own curriculum and operations dashboard. Existing archived course records are preserved.</p></section>}
export default function CourseAdminWorkspace({viewer,path}){
 const section=path.split('/')[4]||'overview',valid=Boolean(sectionNames[section]);
 const [data,setData]=useState(null),[loading,setLoading]=useState(true),[error,setError]=useState(''),[notice,setNotice]=useState(''),[busy,setBusy]=useState(false),[revision,setRevision]=useState(0);
 const [search,setSearch]=useState(''),[query,setQuery]=useState(''),[status,setStatus]=useState('all'),[country,setCountry]=useState('all'),[course,setCourse]=useState(''),[from,setFrom]=useState(''),[to,setTo]=useState(''),[page,setPage]=useState(0),[selected,setSelected]=useState(null);
 const regionRef=useRef(null),triggerRef=useRef(null);
 const reset=()=>{setPage(0);setSelected(null);setNotice('')};
 useEffect(()=>{const timer=setTimeout(()=>{setQuery(search.trim());setPage(0);setSelected(null)},260);return()=>clearTimeout(timer)},[search]);
 useEffect(()=>{let active=true;if(!valid)return;setLoading(true);setError('');setSelected(null);getCourseAdminWorkspace({p_section:section,p_query:query,p_status:status,p_country:country,p_course:course||null,p_from:from||null,p_to:to||null,p_page:page},viewer.session).then(value=>{if(!active)return;setData(value);if(page>0&&Number(value.total||0)<=page*10)setPage(Math.max(0,Math.ceil(Number(value.total||0)/10)-1))}).catch(e=>{if(active){setData(null);setError(e.message||'Unable to load records')}}).finally(()=>{if(active)setLoading(false)});return()=>{active=false}},[section,valid,query,status,country,course,from,to,page,revision,viewer.session?.access_token]);
 useEffect(()=>{if(selected){regionRef.current?.focus({preventScroll:true});regionRef.current?.scrollIntoView({block:'start',behavior:'auto'});}},[selected]);
 const close=()=>{setSelected(null);triggerRef.current?.focus()};
 const onAction=async(title,fn)=>{if(busy||loading||!selected||!await confirmCanopy(title+' for '+selected.title+'?'))return;setBusy(true);setError('');setNotice('');try{await fn();setNotice('Decision saved.');setSelected(null);setRevision(n=>n+1)}catch(e){setError(e.message||'Could not save your decision')}finally{setBusy(false)}};
 const countryFilter=['applications','proposals','learners','assessments','certificates'].includes(section),courseFilter=['catalog','masterclasses','assessments','learners','certificates','reports','settings'].includes(section);
 const showReports=section==='reports',showSettings=section==='settings',showCertificates=section==='certificates',rows=data?.rows||[];
 const statuses=[...new Set([...(sections[section]||[]),...Object.keys(data?.status_counts||{})])];
 const changed=search.trim()!==query;const unavailable=loading||changed||busy;const total=Number(data?.total||0),last=Math.max(0,Math.ceil(total/10)-1);
 const setFilter=(setter,value)=>{setter(value);reset()};
 return section==='course'?<AcademyCourseDashboard code={decodeURIComponent(path.split('/')[5]||'')} section={path.split('/')[6]||'overview'} viewer={viewer}/>:<main className="canopyManager wca"><header className="wca-heading"><div className="wca-heading-copy"><span className="wca-eyebrow">WOMATE · ACADEMY OPERATIONS</span><h1>{sectionNames[section]||'Course workspace'}</h1><p>Manage academic review, course readiness and learner records through existing authorised workflows.</p></div>{valid&&<button type="button" className="wca-button" disabled={unavailable} onClick={()=>setRevision(n=>n+1)}><RefreshCw size={15}/> Refresh</button>}</header>
 {error&&<div className="wca-alert" role="alert">{/permission denied for schema private/i.test(error)?<><strong>Course administration is temporarily unavailable.</strong><p>The course administration database function cannot access a protected schema. Retrying will not resolve this until the database function's privileges are reviewed by an authorised maintainer. No course records have been changed by this request.</p><details><summary>Technical details</summary><code>{error}</code></details></>:<>{error} <button type="button" className="wca-button" onClick={()=>setRevision(n=>n+1)}>Retry</button></>}</div>}{notice&&<p className="wca-notice" role="status">{notice}</p>}
 {section==='overview'&&<AcademyCourseSelector/>}
 {!valid?<button className="wca-button" type="button" onClick={()=>go(root)}>Return to overview</button>:section==='overview'?<><Overview data={data}/>{loading&&<p role="status">Loading course totals…</p>}</>:['catalog','settings','reports'].includes(section)?<AcademyTechnicalCatalogue settings={section==='settings'} reports={section==='reports'}/>:<>
 <section className="wca-list" aria-label={sectionNames[section]}>
 <div className="wca-list-head"><strong>{data?total.toLocaleString():'—'} matching {section==='applications'?'applications':'records'}</strong><span>{data?data.overall_total.toLocaleString()+' total':''}</span></div>
 <div className="wca-status-tabs" aria-label="Filter by status">{['all',...statuses].map(value=><button key={value} type="button" disabled={busy} aria-pressed={status===value} onClick={()=>setFilter(setStatus,value)}>{value==='all'?'All':label(value)} <b>{data?(value==='all'?Object.values(data.status_counts||{}).reduce((a,b)=>a+Number(b),0):data.status_counts?.[value]||0):'—'}</b></button>)}</div>
 <div className="wca-filters">
 <label className="wca-input-label wca-search">Search<div><Search size={16}/><input aria-label="Search records" type="search" value={search} disabled={busy} onChange={e=>{setSearch(e.target.value);reset()}} placeholder={section==='applications'?'Name or expertise':'Search records'}/></div></label>
 {countryFilter&&<label className="wca-input-label">Country<select value={country} disabled={busy} onChange={e=>setFilter(setCountry,e.target.value)}><option value="all">All countries</option>{(data?.countries||[]).map(c=><option key={c}>{c}</option>)}</select></label>}
 {courseFilter&&<label className="wca-input-label">Course<select value={course} disabled={busy} onChange={e=>setFilter(setCourse,e.target.value)}><option value="">All courses</option>{(data?.courses||[]).map(c=><option key={c.id} value={c.id}>{c.title}</option>)}</select></label>}
 <label className="wca-input-label">From date<input type="date" value={from} max={to||undefined} disabled={busy} onChange={e=>setFilter(setFrom,e.target.value)}/></label><label className="wca-input-label">To date<input type="date" min={from||undefined} value={to} disabled={busy} onChange={e=>setFilter(setTo,e.target.value)}/></label>
 <button type="button" className="wca-button clear" disabled={busy} onClick={()=>{setSearch('');setQuery('');setStatus('all');setCountry('all');setCourse('');setFrom('');setTo('');reset()}}>Clear filters</button>
 </div>
 <div className="wca-table-wrap" aria-busy={loading||changed}><table className={'wca-table '+(!showReports&&!showSettings?'wca-mobile-friendly':'')}><thead><tr><th scope="col">{['applications','learners','certificates','assessments'].includes(section)?'Name':section==='proposals'?'Proposal':'Course'}</th>{countryFilter&&<th scope="col">Country</th>}<th scope="col">Status</th>{showReports?<><th scope="col">Enrolments</th><th scope="col">Active</th><th scope="col">Completed</th><th scope="col">Certificates</th></>:showSettings?<><th scope="col">Enrolment</th><th scope="col">Payment</th></>:showCertificates?<th scope="col">Progress</th>:<th scope="col">Date received</th>}<th scope="col">Action</th></tr></thead><tbody>
 {loading||changed?<tr><td colSpan={12} className="wca-empty" role="status">Loading records…</td></tr>:!rows.length?<tr><td colSpan={12} className="wca-empty">{error?'Records unavailable.':'No matching records.'}</td></tr>:rows.map(row=><tr key={row.key} className={selected?.key===row.key?'selected':''}><td><button type="button" className="wca-name" disabled={busy} onClick={e=>{triggerRef.current=e.currentTarget;setSelected(row)}}>{row.title}</button><small>{row.subtitle}</small></td>{countryFilter&&<td data-label="Country">{row.country}</td>}<td data-label="Status"><Badge value={row.status}/></td>{showReports?<><td>{row.detail.enrolments}</td><td>{row.detail.active_enrolments}</td><td>{row.detail.completed_enrolments}</td><td>{row.detail.certificates_issued}</td></>:showSettings?<><td>{row.detail.enrolment_enabled?'Enabled':'Disabled'}</td><td>{row.detail.payment_enabled?'Enabled':'Disabled'}</td></>:showCertificates?<td data-label="Progress">{row.detail.lessons_complete}/{row.detail.lessons_total} lessons · {row.detail.assessments_approved}/{row.detail.assessments_total} assessments</td>:<td data-label="Date">{date(row.record_date)}</td>}<td data-label="Action"><button type="button" className="wca-button row-action" disabled={busy} onClick={e=>{triggerRef.current=e.currentTarget;setSelected(row)}}>{['applications','masterclasses','assessments','certificates'].includes(section)?'Review':'View'} <ArrowRight size={14}/></button></td></tr>)}
 </tbody></table></div>
 <footer className="wca-pagination"><span>{data&&total?Math.min(page*10+1,total)+'–'+Math.min((page+1)*10,total)+' of '+total:'0 records'}</span><div><button type="button" className="wca-button" disabled={unavailable||page===0} onClick={()=>{setSelected(null);setPage(v=>Math.max(0,v-1))}}>Previous</button><button type="button" className="wca-button" disabled={unavailable||page>=last} onClick={()=>{setSelected(null);setPage(v=>v+1)}}>Next</button></div></footer>
 </section>{selected&&!loading&&<Details key={selected.key} row={selected} section={section} session={viewer.session} busy={unavailable} onAction={onAction} onClose={close} regionRef={regionRef}/>}</>}
 </main>;
}
