import React,{useEffect,useState} from 'react';
import {getCourseWorkspace} from './canopyLearningApi';
import {ChevronDown,FolderKanban} from 'lucide-react';
import './canopyScopeSwitcher.css';

export const LEGACY_CANOPY_COHORT='she-leads-climate-c2-2026';

function cohortSegment(cohort){
  if(cohort.cohort_key===LEGACY_CANOPY_COHORT)return 'africa';
  const region=String(cohort.region||'').trim().toLowerCase();
  if(region==='asia'||region==='africa')return region;
  return 'segment';
}

function cohortOptionLabel(cohort){
  const number=cohort.cohort_number;
  const year=cohort.cohort_year;
  if(cohortSegment(cohort)==='segment'){
    const programme=String(cohort.display_name||'').split(' · ')[0].replace(/^She Leads\s+/i,'')||'Programme';
    return [programme,number?'C'+number:null,year].filter(Boolean).join(' · ');
  }
  return [number?'Cohort '+number:cohort.display_name,year].filter(Boolean).join(' · ');
}

export function CanopyAdminCohortBar({cohorts=[],value,onChange,onCourses,coursesActive=false,tester=false,header=false,session=null,coursePath=''}){
  const [catalog,setCatalog]=useState({courses:[],loading:true,error:false});
  useEffect(()=>{
    let live=true;
    setCatalog({courses:[],loading:true,error:false});
    if(!session?.access_token){setCatalog({courses:[],loading:false,error:true});return;}
    getCourseWorkspace(session).then(data=>{
      if(!live)return;
      const courses=(data?.courses||[]).filter(c=>c.slug&&c.title&&!['climate-innovation-digital-growth','gender-responsive-adaptation-finance'].includes(c.slug)&&(c.category!=='expert_masterclass'||c.expert_review_status==='approved'||c.owner||data.role==='admin'));
      setCatalog({courses:[...new Map(courses.map(c=>[c.slug,c])).values()],loading:false,error:false});
    }).catch(()=>{if(live)setCatalog({courses:[],loading:false,error:true})});
    return()=>{live=false};
  },[session?.access_token]);
  const selected=cohorts.find(x=>x.cohort_key===value)||null;
  const activeSegment=coursesActive?'courses':selected?cohortSegment(selected):null;
  const group=(segment)=>cohorts.filter(c=>cohortSegment(c)===segment).sort((a,b)=>Number(a.cohort_number||0)-Number(b.cohort_number||0)||Number(a.cohort_year||0)-Number(b.cohort_year||0));
  const selectGroup=(segment,label)=>{
    const rows=group(segment);
    const futureAsia=segment==='asia'&&!rows.some(c=>Number(c.cohort_number)===2);
    return <label className={'canopyScopePicker '+(activeSegment===segment?'is-current':'')}>
      <span>{label}</span>
      <div className="canopyScopeControl">
        <select aria-label={label+' cohort'} value={activeSegment===segment?selected?.cohort_key||'':''} disabled={!cohorts.length||(!rows.length&&!futureAsia)} onChange={e=>{if(e.target.value)onChange?.(e.target.value)}}>
          <option value="" disabled>{segment==='segment'?(rows.length?'Choose programme':'Not available'):'Choose cohort'}</option>
          {rows.map(c=><option key={c.cohort_key} value={c.cohort_key}>{cohortOptionLabel(c)}</option>)}
          {futureAsia&&<option disabled value="future-asia-c2">Cohort 2 · Not configured</option>}
        </select>
        <ChevronDown size={16} aria-hidden="true"/>
      </div>
    </label>;
  };
  const programmes=group('segment');
  const academyOptions=[
    ['WMC-511','AI for Climate Action'],['WMC-521','Python for Climate Data Science'],
    ['WMC-531','GIS and Remote Sensing'],['WMC-541','Carbon Accounting and GHG Reporting']
  ].map(([code,title])=>({path:'/canopy/manage/courses/course/'+code,title:code+' · '+title}));
  const courseOptions=tester?[]:[...academyOptions,...catalog.courses.map(c=>({path:'/canopy/courses/'+encodeURIComponent(c.slug),title:c.title}))];
  const courseValue=coursesActive?(coursePath.startsWith('/canopy/manage/courses/')?(courseOptions.some(c=>c.path===coursePath)?coursePath:'/canopy/manage/courses'):['/canopy/courses','/canopy/manage/courses','/canopy/test/courses',...courseOptions.map(c=>c.path)].includes(coursePath)?coursePath:''):activeSegment==='segment'?'cohort:'+selected.cohort_key:'';
  return <section className={'canopyScopeSwitcher'+(header?' canopyScopeSwitcherHeader':tester?' canopyScopeSwitcherTester':'')} aria-label={tester?'Switch tester workspace':'Switch programme or cohort'}>
    {!header&&<div className="canopyScopeHeading"><strong>{tester?'Tester workspace':'Switch workspace'}</strong>{!tester&&selected&&!coursesActive&&<small>{Number(selected.member_count||0)} member{Number(selected.member_count||0)===1?'':'s'}</small>}</div>}
    <div className="canopyScopeGrid">
      {selectGroup('asia','Asia')}
      {selectGroup('africa','Africa')}
      <label className={'canopyScopePicker canopyScopeCoursePicker '+(coursesActive||activeSegment==='segment'?'is-current':'')}>
        <span>Courses</span>
        <div className="canopyScopeControl">
          <select aria-label="Courses" value={courseValue} onChange={e=>{
            const target=e.target.value;
            if(target.startsWith('cohort:'))onChange?.(target.slice(7));
            else if(target)onCourses?.(target);
          }}>
            <option value="" disabled>Choose course</option>
            {!tester&&<option value="/canopy/courses">Course library</option>}
            {!tester&&<option value="/canopy/manage/courses">Course administration</option>}
            <option value="/canopy/test/courses">Courses tester</option>
            {!tester&&courseOptions.map(c=><option key={c.path} value={c.path}>{c.title}</option>)}
            {catalog.loading&&<option disabled value="loading-courses">Loading courses…</option>}
            {catalog.error&&<option disabled value="unavailable-courses">Course list unavailable</option>}
            {!tester&&programmes.length>0&&<optgroup label="Other programmes">{programmes.map(c=><option key={c.cohort_key} value={'cohort:'+c.cohort_key}>{cohortOptionLabel(c)}</option>)}</optgroup>}
          </select>
          <ChevronDown size={16} aria-hidden="true"/>
        </div>
      </label>
    </div>
  </section>;
}

export function CanopyAdminCohortEmpty({cohort,section='this area'}){
  return <main className="canopyManager canopyCohortEmpty">
    <div className="canopyCohortEmptyIcon"><FolderKanban/></div>
    <span className="canopyEyebrow">COHORT WORKSPACE</span>
    <h1>No learner data in this cohort yet.</h1>
    <p><b>{cohort?.display_name||'This cohort'}</b> is ready in Canopy, but no learners have been enrolled yet. {section} will remain empty rather than showing records from another cohort.</p>
    <div className="canopyCohortEmptyRule">Cohort 2 records are intentionally isolated and are not reused here.</div>
  </main>;
}

export function CanopyAdminCohortSafeHold({cohort,section='This management area'}){
  return <main className="canopyManager canopyCohortEmpty">
    <div className="canopyCohortEmptyIcon"><FolderKanban/></div>
    <span className="canopyEyebrow">COHORT-SCOPED WORKSPACE</span>
    <h1>{section} is isolated for {cohort?.display_name||'this cohort'}.</h1>
    <p>This cohort now has members, but this particular operational module has not yet been switched to its cohort-specific data adapter. Canopy is blocking legacy records here so another cohort's data cannot leak into this workspace.</p>
    <div className="canopyCohortEmptyRule">Safe by default: no cross-cohort management actions are allowed.</div>
  </main>;
}
