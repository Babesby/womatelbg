import CanopyPublicIntakeAdmin from './CanopyPublicIntakeAdmin.jsx';
import {deleteCanopyCorrespondence} from './canopyLearningApi';
import useCanopyInlineFeedback from './useCanopyInlineFeedback';
import {isLongLesson} from './canopyLessonAudio.js';
import {confirmCanopy} from './canopyDialogs.js';
const CanopyStaffHandbooks=canopyDeferred(()=>import('./CanopyStaffHandbooks'));
import './canopyWorkspaceAccessibility.css';
import {CanopyMfaSettings,CanopyMfaChallenge} from './CanopyMfa';
import {getCanopyMfaStatus} from './canopyMfaApi';
import './canopyOperationsResponsive.css';
import useCanopyNavigationAccessibility from './useCanopyNavigationAccessibility';
import './canopyDeferredRoutes.css';
import './canopyCommunications.css';
import './Canopy2027AdminTables.css';
import {CommunicationTabs,communicationCategory,OperationsSearch,OperationsPages} from './CanopyOperationsUI';

// WOMATE 08.6I1 - Deferred specialist route loading

function CanopyDeferredFallback(){

 return <div
  className="canopyDeferredState"
  role="status"
  aria-live="polite"
 >

  <span
   className="canopyDeferredSpinner"
   aria-hidden="true"
  />

  <span>Opening your workspace...</span>

 </div>;

}

const CanopyCanvas = canopyDeferred(() => import('./CanopyCanvas'));
const CanopyCertificate = canopyDeferred(() => import('./CanopyCertificate'));
const CanopyGraduationPortal = canopyDeferred(() => import('./CanopyGraduationPortal'));
const CanopyAlumniCheckin = canopyDeferred(() => import('./CanopyAlumniCheckin'));
const CanopyMissionMentorship = canopyDeferred(() => import('./CanopyMissionMentorship'));
const CanopyMissionClosedPreview = canopyDeferred(() => import('./CanopyMissionClosedPreview'));
const CanopyAdmissionsOnboarding = canopyDeferred(() => import('./CanopyAdmissionsOnboarding'));
const CanopySelectionCodes = canopyDeferred(() => import('./CanopySelectionCodes'));
const CanopyNotifications = canopyDeferred(() => import('./CanopyNotifications'));

// WOMATE 08.6I2A - Deferred route failure recovery

class CanopyDeferredErrorBoundary extends React.Component{
 constructor(props){super(props);this.state={failed:false,errorMessage:'',attempt:0};}
 static getDerivedStateFromError(error){return {failed:true,errorMessage:String(error?.message||'Unknown workspace error').slice(0,240)};}
 componentDidCatch(error,info){console.error('Canopy workspace render failure',error,info?.componentStack);}
 retry=()=>{if(this.props.onRetry)this.props.onRetry();else this.setState({failed:false,errorMessage:''});};
 render(){
  if(this.state.failed){
   const chunkIssue=/dynamically imported module|loading chunk|failed to fetch|importing a module script/i.test(this.state.errorMessage);
   return <section className="canopyDeferredError" role="alert">
    <h2>We could not open this workspace.</h2>
    <p>{chunkIssue?'A workspace update may not have loaded correctly. Try again or refresh the page.':'This workspace encountered an error. Your saved records have not been changed.'}</p>
    <div className="canopyDeferredErrorActions" style={{display:'flex',justifyContent:'center',gap:10,flexWrap:'wrap'}}>
     <button type="button" className="canopySecondary" onClick={this.retry}>Try workspace again</button>
     <button type="button" className="canopySecondary" onClick={()=>window.location.reload()}>Refresh page</button>
    </div>
    <details style={{marginTop:14,maxWidth:600,overflowWrap:'anywhere'}}><summary>Technical details for support</summary><code>{this.state.errorMessage}</code></details>
   </section>;
  }
  return this.props.children;
 }
}
function canopyDeferred(loader){
 return function CanopyDeferredRoute(props){
  const [retryKey,setRetryKey]=React.useState(0);
  const DeferredComponent=React.useMemo(()=>lazy(loader),[retryKey]);
  return <CanopyDeferredErrorBoundary key={retryKey} onRetry={()=>setRetryKey(n=>n+1)}>
   <Suspense fallback={<CanopyDeferredFallback/>}><DeferredComponent {...props}/></Suspense>
  </CanopyDeferredErrorBoundary>;
 };
}

const loadAsiaTeamRecruitment=()=>import('./AsiaTeamRecruitmentAdmin');
const AsiaTeamRecruitmentAdmin = canopyDeferred(loadAsiaTeamRecruitment);
const CanopyCredentialAdmin = canopyDeferred(() => import('./CanopyCredentialAdmin'));
const CanopyAlumniAdmin = canopyDeferred(() => import('./CanopyAlumniAdmin'));
const CanopyProgrammeReport = canopyDeferred(() => import('./CanopyProgrammeReport'));
const CanopyAdminClosing = canopyDeferred(() => import('./CanopyAdminClosing'));
const CanopyCollaborationOversight = canopyDeferred(() => import('./CanopyCollaborationOversight'));
const CanopyTalentFinance = canopyDeferred(() => import('./CanopyTalentFinance'));
const CanopyAdmissionsAdmin = canopyDeferred(() => import('./CanopyAdmissionsAdmin'));
const CanopyStaffWorkspace = canopyDeferred(() => import('./CanopyStaffWorkspace'));
const CanopyCourses = canopyDeferred(() => import('./CanopyCourses'));
const CanopyCourseTester = canopyDeferred(() => import('./CanopyCourseTester'));
const Canopy2027AdminWorkspace = canopyDeferred(() => import('./Canopy2027AdminWorkspace'));
const CanopyGraduatePlacementAdmin = canopyDeferred(() => import('./CanopyGraduatePlacementAdmin'));

import React,{lazy,Suspense,useEffect,useMemo,useRef,useState}from'react';
import {FeedbackPreview,GraduationFeedbackGate} from './CanopyGraduationFeedback';
import {Helmet}from'react-helmet-async';
const CanopyAssignmentsV2=canopyDeferred(()=>import('./CanopyAssignmentsV2'));
const Spotlight2027Admin=canopyDeferred(()=>import('./Spotlight2027').then(m=>({default:m.Spotlight2027Admin})));



import CanopyCelebration,{CANOPY_C2_CELEBRATION_START} from './CanopyCelebration2026';

const CanopyAttendance=canopyDeferred(()=>import('./CanopyAttendance'));
const CanopySimpleInactivity=canopyDeferred(()=>import('./CanopySimpleInactivity'));
import CanopyEligibilitySummary from './CanopyEligibilitySummary';
const CanopyOpportunityBoard=canopyDeferred(()=>import('./CanopyOpportunityBoard'));
const CanopyOpportunityAdmin=canopyDeferred(()=>import('./CanopyOpportunityBoard').then(m=>({default:m.CanopyOpportunityAdmin})));
const CanopyMissionHub=canopyDeferred(()=>import('./CanopyMissionHub'));
const CanopyMissionAdmin=canopyDeferred(()=>import('./CanopyMissionHub').then(m=>({default:m.CanopyMissionAdmin})));

const CanopyTalentNetwork=canopyDeferred(()=>import('./CanopyTalentNetwork'));
const CanopyTalentAdmin=canopyDeferred(()=>import('./CanopyTalentNetwork').then(m=>({default:m.CanopyTalentAdmin})));





const CanopyFundingHub=canopyDeferred(()=>import('./CanopyFundingHub'));
const CanopyFundingAdmin=canopyDeferred(()=>import('./CanopyFundingHub').then(m=>({default:m.CanopyFundingAdmin})));

const CanopyRolloverOffer=canopyDeferred(()=>import('./CanopyRollover2027').then(m=>({default:m.CanopyRolloverOffer})));
const CanopyRolloverAdmin=canopyDeferred(()=>import('./CanopyRollover2027').then(m=>({default:m.CanopyRolloverAdmin})));
import {activateTeamAccess,getStaffAccess,getStaffDashboard} from './canopyTeamAccessApi';
const CohortStaffAdmin=canopyDeferred(()=>import('./CanopyCohortStaff').then(m=>({default:m.CohortStaffAdmin})));
const CohortStaffWorkspace=canopyDeferred(()=>import('./CanopyCohortStaff').then(m=>({default:m.CohortStaffWorkspace})));
const AsiaStaffRolePreview=canopyDeferred(()=>import('./CanopyCohortStaff').then(m=>({default:m.AsiaStaffRolePreview})));
import {getCohortStaffAssignments} from './canopyTeamAccessApi';
import {CanopyAdminRolePreview,CanopyTeamAccessAdmin,CanopyTeamActivation,CanopyStaffDashboard,teamRoleLabel} from './CanopyTeamAccess';
import {CANOPY_ASSIGNMENT_SCHEDULE,CANOPY_ACCESS_DATE} from './canopySchedule';

const CanopyCohortParticipantRuntime=canopyDeferred(()=>import('./CanopyCohortParticipantRuntime'));
const CanopyTesterRuntimeRouter=canopyDeferred(()=>import('./CanopyCohortParticipantRuntime').then(m=>({default:m.CanopyTesterRuntimeRouter})));


import CanopyGraduateOpportunities,{GraduateOpportunitiesNotice} from './CanopyGraduateOpportunities';

import CanopyAdminNavigation from './CanopyAdminNavigation';
import {CanopyAdminCohortBar,CanopyAdminCohortSafeHold,LEGACY_CANOPY_COHORT} from './CanopyAdminCohortContext';
import {isPost2026RuntimeCohort} from './canopyCohortRuntime2027';
import {getCanopy2027Curriculum} from './canopyCurricula2027';
import {getCohortWorkspace} from './canopyLearningApi';
import{LogIn,ArrowLeft,ArrowRight,BookOpen,Check,ChevronRight,ChevronLeft,ChevronDown,ClipboardCheck,Clock,FileText,GraduationCap,Leaf,Lock,LogOut,Menu,PanelLeftClose,PanelLeftOpen,PlayCircle,Sparkles,UserRound,X,BookMarked,UsersRound,PenLine,TrendingUp,Eye,EyeOff,MessageSquare,ShieldAlert,Award,BarChart3,Bell,Moon,Sun,Globe2,Mail,ShieldCheck,BriefcaseBusiness,Handshake,Heart,Volume2,Pause,Square,Camera,Trash2,CalendarDays} from 'lucide-react';
import'./canopy.css';
import {LessonHero,LessonStepper,ProgressiveLesson} from './CanopyLessonFocus';
import{CANOPY_BRAND,modules,resources}from'./canopyData';
import{climateDebateAssignment}from'./canopyClimateDebate';
import{canopyConfigured,consumeAuthCallback,getStoredSession,getViewer,getProgress,getManagerSnapshot,getManagerOperationsSnapshot,getManagerReviewParagraphs,markLesson,requestPasswordReset,resendConfirmation,saveQuiz,signIn,signOut,signUp,updatePassword,setLearnerEnrollmentStatus,createManagerAction,createBulkManagerAction,createCohortManagerAction,createCohortBulkManagerAction,updateManagerAction,reviewWeeklyAssignment,checkCanopyDriveAccess,getUnreadNotificationCount,getWeeklyAssignmentSubmissions,issueCanopyCertificate,signInWithGoogle,updateOwnCanopyProfile,getOwnCanopyDeletionRequest,requestOwnCanopyAccountDeletion,withdrawCanopyLearner,restoreCanopyLearnerEligibility,adminFeatureCanopySpotlight,updateCanopySpotlightDecision,toggleCanopySpotlightLove,updateCanopySpotlightMediaReview,uploadOwnCanopyProfilePhoto,removeOwnCanopyProfilePhoto,canopyProfilePhotoUrl,getCanopyTalentNetwork,getCanopyCollaborationAccess,saveCanopyTalentSettings,reconcileOwnCanopyProfilePhoto,getMyCanopyMissionCompletion,getAdminCohortCatalog,setAdminCohortMembership,getCanopyC2StatusIndex,getCanopyAttendanceDashboard,getCanopyAdminCertificateSelectionCodes} from './canopyApi';
import{applyCanopyTheme,getCanopyTheme}from'./canopyTheme';
import{CanopyJourneyMap,CanopyThisWeek,CanopyLessonActivity,CanopyReflectionTimeline,CanopyModuleComplete,CanopySpotlight,CanopyPortfolioPage}from'./CanopyExperience';
import{playCanopyCorrectSound,playCanopyErrorSound,primeCanopyFeedbackAudio}from'./canopyFeedbackAudio';

const CanopyHelp=lazy(()=>import('./CanopyHelp'));
const AskCanopyWidget=lazy(()=>import('./AskCanopyWidget'));

const route=()=>window.location.pathname.replace(/\/$/,'')||'/canopy';

const CANOPY_TESTER_EMAIL='p.viewmultimedia@gmail.com';
const CANOPY_TESTER_COHORT_KEY='canopy_tester_cohort';
const CANOPY_TESTER_WORKSPACES=[
 {cohort_key:'she-leads-asia-c1-2027',region:'Asia',cohort_number:1,cohort_year:2027},
 {cohort_key:'2026',region:'Africa',cohort_number:2,cohort_year:2026},
 {cohort_key:'she-leads-climate-c3-2027',region:'Africa',cohort_number:3,cohort_year:2027},
];
const CANOPY_TESTER_COHORTS=new Set(CANOPY_TESTER_WORKSPACES.map(c=>c.cohort_key));
function isCanopyTester(viewer){return String(viewer?.user?.email||'').trim().toLowerCase()===CANOPY_TESTER_EMAIL}
function getCanopyTesterCohort(viewer){if(viewer?.selectionPreviewCohort==='she-leads-asia-c1-2027')return viewer.selectionPreviewCohort;try{const value=localStorage.getItem(CANOPY_TESTER_COHORT_KEY)||sessionStorage.getItem(CANOPY_TESTER_COHORT_KEY)||'she-leads-asia-c1-2027';return CANOPY_TESTER_COHORTS.has(value)?value:'she-leads-asia-c1-2027'}catch{return'2026'}}
function setCanopyTesterCohort(value){const next=CANOPY_TESTER_COHORTS.has(value)?value:'she-leads-asia-c1-2027';try{sessionStorage.setItem(CANOPY_TESTER_COHORT_KEY,next);localStorage.setItem(CANOPY_TESTER_COHORT_KEY,next)}catch{}return next}
function canopyTesterCohortLabel(value){return value==='she-leads-climate-c3-2027'?'Cohort 3 · 2027 · Africa':value==='she-leads-asia-c1-2027'?'Cohort 1 · 2027 · Asia':'Cohort 2 · 2026'}
function pendingAdmissionPath(){try{if(sessionStorage.getItem('womate_canopy_staff_return')==='/canopy/team-access'){sessionStorage.removeItem('womate_canopy_staff_return');return '/canopy/team-access'}const courseReturn=sessionStorage.getItem('womate_courses_signin_return')==='1';sessionStorage.removeItem('womate_courses_signin_return');if(localStorage.getItem('womate_admission_reference'))return '/canopy/onboarding';return courseReturn?'/courses#teach':'/canopy/classroom'}catch{return'/canopy/classroom'}}
function canManageCanopy(viewer){return ['manager','admin'].includes(viewer?.profile?.role)||viewer?.staffAccess?.role==='programme_manager'}
function isCanopyOperationsStaff(viewer){return ['programme_operations','module_coordinator','learning_fellow'].includes(viewer?.staffAccess?.role)}
function isAnyCanopyStaff(viewer){return canManageCanopy(viewer)||isCanopyOperationsStaff(viewer)}
function go(path){
 const target=String(path||'/canopy');
 // Canopy owns only /canopy routes. Any navigation from Admin/Canopy to a
 // public WOMATE page must perform a real document navigation so the correct
 // top-level route boot path runs (especially /selected).
 if(!target.startsWith('/canopy')){window.location.assign(target);return}
 const current=window.location.pathname+window.location.search+window.location.hash;
 if(current!==target)window.history.pushState({},'',target);
 window.dispatchEvent(new CustomEvent('womate:navigate',{detail:{path:target}}));
 window.scrollTo({top:0,left:0,behavior:'auto'});
}
function CanopyRedirect({to,replace=false}){useEffect(()=>{if(replace)window.history.replaceState({},'',to);go(to)},[to,replace]);return <div className="canopyLoading" role="status" aria-live="polite"><Leaf/><span>Opening Canopy…</span></div>}
const totalLessons=modules.reduce((n,m)=>n+m.lessons.length,0);
const canopyDisplayWeek=w=>String(w).replace(/Weeks?\s*1(?:–|–|-)2/i,'Week 1 & 2').replace(/Weeks?\s*5(?:–|–|-)6/i,'Week 5 & 6').replace(/Weeks?\s*7(?:–|–|-)8/i,'Week 7 & 8');

function Brand({compact=false,inverse=false}){return <button className={'canopyBrand '+(compact?'compact':'')} onClick={()=>go('/canopy')} aria-label="WOMATE Canopy home"><img src={inverse?"/assets/canopy/auth/canopy-logo-white.png":"/assets/canopy/canopy-logo-primary.png"} alt="Canopy — Climate Learning by WOMATE"/></button>}
function PublicTop(){return <header className="canopyPublicTop"><Brand/><button className="canopyTextBtn canopyPublicLogin" aria-label="Participant sign in" title="Participant sign in" onClick={()=>go('/canopy/login')}><LogIn size={21} strokeWidth={1.8}/></button></header>}
function Meta(){return <div className="canopyMeta"><span>{CANOPY_BRAND.duration}</span><span>{CANOPY_BRAND.level}</span><span>{CANOPY_BRAND.cost}</span><span>Cohort-paced + guided</span></div>}
function CanopyMotionPreview(){

 const videoRef=React.useRef(null);

 const [paused,setPaused]=React.useState(
  ()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches
 );

 const [failed,setFailed]=React.useState(false);

 React.useEffect(()=>{

  const preference=window.matchMedia(
   '(prefers-reduced-motion: reduce)'
  );

  const update=()=>setPaused(preference.matches);

  preference.addEventListener('change',update);

  return()=>preference.removeEventListener('change',update);

 },[]);

 React.useEffect(()=>{

  const video=videoRef.current;

  if(!video)return;

  if(paused){

   video.pause();

  }else{

   video.play().catch(()=>setPaused(true));

  }

 },[paused,failed]);

 return <div className="canopyMotionFrame">

  {failed?

   <img
    src="/assets/canopy/hero-demo/course-lesson-transparent.svg"
    alt="Preview of the Canopy learning platform"
    width="960"
    height="866"/>

   :<>

    <img className="canopyMotionMobileIllustration" src="/assets/canopy/hero-demo/course-lesson.png" alt="Woman using the Canopy learning platform on a laptop" width="960" height="866"/>

    <video
     ref={videoRef}
     src="/assets/canopy/hero-demo/canopy-transparent.webm"
     width="960"
     height="866"
     autoPlay={!paused}
     muted
     loop
     playsInline
     preload="auto"
     disablePictureInPicture
     aria-label="Canopy learning platform preview"
     onError={()=>setFailed(true)}
    />

    <button
     type="button"
     className="canopyMotionToggle"
     onClick={()=>setPaused(value=>!value)}
     aria-label={paused?'Play animation':'Pause animation'}>

     {paused?'Play':'Pause'}

    </button>

   </>

  }

 </div>;

}

function CanopyHowReveal(){
 const rootRef=React.useRef(null);
 React.useEffect(()=>{
  const node=rootRef.current;
  if(!node)return;
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){node.classList.add('is-visible');return;}
  if(!('IntersectionObserver' in window)){node.classList.add('is-visible');return;}
  const observer=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){
    node.classList.add('is-visible');observer.disconnect();
   }
  },{threshold:0.12});
  observer.observe(node);
  return()=>observer.disconnect();
 },[]);
 return <div ref={rootRef} className="canopyHowReveal">
  <div className="canopyHowIcons canopyHowAnimated">{[[BookMarked,'Learn','Explore your lessons and resources.'],[UsersRound,'Connect','Engage with peers and experts.'],[PenLine,'Apply','Put knowledge into practice.'],[TrendingUp,'Advance','Track progress in your programme.']].map(([Icon,title,copy],index)=><article key={title} style={{'--step':index}}><div className="canopyHowIcon"><Icon/></div><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div>
 </div>;
}
function Landing(){return <div className="canopyPublic"><PublicTop/><main>
<section className="canopyLandingHero"><div className="canopyHeroCopy"><h1 className="canopyHeroHeadline" aria-label="Learn Apply Lead"><span>Learn</span><span>Apply</span><span>Lead</span></h1><p>WOMATE’s learning platform for climate education, professional development and leadership.</p><div className="canopyActions"><button className="canopyPrimary" onClick={()=>go('/canopy/login')}>Enter Canopy</button></div></div><div className="canopyHeroVisual canopyMotionHero">

 <div className="canopyRings" aria-hidden="true">
  <span/>
  <span/>
  <span/>
 </div>

 <style>{`

 .canopyMotionHero{
  position:relative;
  display:flex;
  align-items:center;
  justify-content:center;
  min-width:0;
 }

 .canopyMotionHero .canopyRings{
  z-index:0;
  pointer-events:none;
 }

 .canopyMotionFrame{
  position:relative;
  z-index:1;
  width:100%;
  max-width:680px;
  aspect-ratio:960/866;
  margin:auto;
  background:transparent;
 }

 .canopyMotionFrame video,
 .canopyMotionFrame img{
  display:block;
  width:100%;
  height:100%;
  object-fit:contain;
  background:transparent;
  border:0;
  box-shadow:none;
 }

 .canopyMotionToggle{
  position:absolute;
  bottom:8px;
  right:8px;
  padding:6px 10px;
  font-size:11px;
  color:inherit;
  background:transparent;
  border:1px solid #92a89a66;
  border-radius:5px;
  cursor:pointer;
  z-index:2;
 }

 @media(max-width:768px){

  .canopyMotionFrame{
   max-width:480px;
   margin:auto;
  }

  .canopyMotionHero{
   min-width:0;
  }

 }

 `}</style>

 <CanopyMotionPreview/>

</div></section>
<section className="canopyCourseIntro canopyCourseIntroEditorial" id="canopy-course"><div className="canopyCourseIntroLead"><h2>Programmes &amp; Courses</h2></div></section>
<section className="canopyModulePreview canopyProgrammePaths">{[['She Leads Africa','Climate leadership and mentorship across Africa.','/she-leads','/assets/canopy/pathways/africa-map.svg'],['She Leads Asia','Climate leadership and mentorship across Asia.','/she-leads/asia','/assets/canopy/pathways/asia-map.svg'],['WOMATE Courses','Specialist learning and professional development.','/courses',null]].map(([title,copy,href,map],i)=><a className="canopyModuleRow" key={href} href={href}><span className="canopyModuleNo">{String(i+1).padStart(2,'0')}</span><span className="canopyPathIcon" aria-hidden="true">{map?<img src={map} alt=""/>:<BookOpen size={36} strokeWidth={1.6}/>}</span><div><h3>{title}</h3><p>{copy}</p></div></a>)}</section>
<section className="canopyHow"><div><h2>How it works.</h2></div><CanopyHowReveal/></section>
</main></div>}
function Auth({mode='login'}){
 useEffect(()=>{try{if(new URLSearchParams(window.location.search).get('next')==='courses')sessionStorage.setItem('womate_courses_signin_return','1')}catch{}},[]);
 const[form,setForm]=useState({full_name:'',country:'',email:'',password:'',team_code:''});
 const[busy,setBusy]=useState(false);
 const[withdrawnNotice]=useState(()=>sessionStorage.getItem('canopy_withdrawn_notice')||sessionStorage.getItem('canopy_session_notice')||'');
 const[msg,setMsg]=useState(()=>withdrawnNotice);
 const[msgType,setMsgType]=useState(()=>withdrawnNotice?'error':'info');
 const[showPassword,setShowPassword]=useState(false);
 useEffect(()=>{if(withdrawnNotice){sessionStorage.removeItem('canopy_withdrawn_notice');sessionStorage.removeItem('canopy_session_notice')}},[withdrawnNotice]);
 const[showTeamAccess,setShowTeamAccess]=useState(false);
 const feedback=(text,type='info')=>{setMsg(text);setMsgType(type)};
 const submit=async e=>{e.preventDefault();setBusy(true);feedback('');try{
   if(mode==='login'){
     await signIn(form.email.trim(),form.password);
     const session=getStoredSession();
     if(form.team_code.trim()){
       await activateTeamAccess(session,form.team_code);
       sessionStorage.removeItem('canopy_team_access_code_pending');
       feedback('Team access activated. Opening your WOMATE workspace…','success');
     }else feedback('Signed in successfully. Opening Canopy…','success');
     window.location.assign(pendingAdmissionPath())
   }else{
     if(form.team_code.trim())sessionStorage.setItem('canopy_team_access_code_pending',form.team_code.trim());
     const data=await signUp({full_name:form.full_name,country:form.country,email:form.email.trim(),password:form.password});
     if(data?.access_token){
       if(form.team_code.trim()){
         await activateTeamAccess({access_token:data.access_token},form.team_code);
         sessionStorage.removeItem('canopy_team_access_code_pending');
         feedback('Account created and team access activated. Opening your WOMATE workspace…','success');
       }else feedback('Account created and signed in. Learning access follows your assigned programme schedule.','success');
       go(pendingAdmissionPath())
     }else if(data?.possible_existing_account){
       feedback('An account may already exist for this email. Try signing in, or use “Resend confirmation” if the account is still unconfirmed.','warning')
     }else{
       feedback(form.team_code.trim()?'Account created. Confirm your email, then sign in once; your pending Team Access Code will activate automatically.':'If this is a new account, check your inbox and spam for a confirmation email. If you already have a Canopy account, sign in instead.','success')
     }
   }
 }catch(err){
   const text=String(err?.message||'Unable to continue.');
   feedback(text,/confirm|verify/i.test(text)?'warning':'error')
 }finally{setBusy(false)}};
 const resend=async()=>{if(busy)return;if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())){feedback('Enter your email address first.','warning');return}setBusy(true);feedback('');try{await resendConfirmation(form.email.trim());feedback('If your account still needs confirmation, check your inbox and spam for the latest link. Already confirmed? Sign in.','success')}catch(err){feedback(err.message,'error')}finally{setBusy(false)}};
 const forgot=async()=>{if(busy)return;if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())){feedback('Enter your email address first.','warning');return}setBusy(true);feedback('');try{await requestPasswordReset(form.email.trim());feedback('If an account exists for this email, a password-reset link has been sent. Check your inbox and spam folder.','success')}catch(err){feedback(err.message,'error')}finally{setBusy(false)}};
 return <div className={"canopyAuth canopyAuthLuxe "+(mode==='login'?'canopyAuthLogin':'canopyAuthSignup')}>
  <Helmet><title>{mode==='login'?'Sign in':'Create account'} | WOMATE Canopy</title></Helmet>
  <main className="canopyAuthPanelWrap">
   <button type="button" className="canopyBack canopyBackIcon" aria-label="Back to Canopy" title="Back to Canopy" onClick={()=>go('/canopy')}><ArrowLeft size={21} strokeWidth={1.8}/></button>
   <section className="canopyAuthPanel">
    <button type="button" className="canopyAuthLogo" onClick={()=>go('/canopy')} aria-label="Canopy home"><img src="/assets/canopy/canopy-logo-primary.png" alt="Canopy — Climate Learning by WOMATE"/></button>
    <div className="canopyAuthHead">
     <h2>{mode==='login'?'Welcome back':'Join Canopy'}</h2>
     {!canopyConfigured&&<p className="canopyConfigWarn">Canopy is temporarily unavailable. Please try again shortly or contact WOMATE support.</p>}
    </div>
    <div className="canopySocialAuth"><button type="button" className="canopyGoogleAuth" disabled={busy} onClick={async()=>{setBusy(true);feedback('');try{if(form.team_code.trim())sessionStorage.setItem('canopy_team_access_code_pending',form.team_code.trim());await signInWithGoogle()}catch(err){feedback(err.message||'Unable to continue with Google.','error');setBusy(false)}}}><img className="canopyGoogleIcon" src="/assets/canopy/auth/google-g.png" alt="" width="24" height="24"/><span>Continue with Google</span></button><div className="canopyAuthDivider"><span>or continue with email</span></div></div><form onSubmit={submit}>
     {mode==='signup'&&<div className="canopyAuthTwoCol"><label>Full name<input required autoComplete="name" placeholder="Your full name" value={form.full_name} onChange={e=>setForm({...form,full_name:e.target.value})}/></label><label>Country<input required autoComplete="country-name" placeholder="Country" value={form.country} onChange={e=>setForm({...form,country:e.target.value})}/></label></div>}
     <label>Email address<input required type="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label>
     <label>Password<div className="canopyPasswordField"><input required type={showPassword?'text':'password'} autoComplete={mode==='login'?'current-password':'new-password'} minLength="8" placeholder="Minimum 8 characters" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/><button type="button" onClick={()=>setShowPassword(v=>!v)} aria-label={showPassword?'Hide password':'Show password'}>{showPassword?<EyeOff/>:<Eye/>}</button></div></label>
     <div className="canopyTeamAccessToggle"><button type="button" aria-expanded={showTeamAccess} aria-controls="canopy-team-access-fields" onClick={()=>setShowTeamAccess(v=>!v)}><span>Staff access</span><span className="canopyStaffChevron" aria-hidden="true">{showTeamAccess?'−':'+'}</span></button></div>
     <div id="canopy-team-access-fields" hidden={!showTeamAccess}>{showTeamAccess&&<label>Team Access Code<input autoCapitalize="characters" autoComplete="one-time-code" placeholder="Enter your access code" value={form.team_code} onChange={e=>setForm({...form,team_code:e.target.value.toUpperCase()})}/><small className="canopyFieldHint">For your assigned staff role.</small></label>}</div>
     <button className="canopyPrimary full canopyAuthSubmit" disabled={busy||!canopyConfigured}>{busy?'Please wait…':mode==='login'?'Sign in':'Create account'}</button>
     {msg&&<p className={`canopyFormMsg ${msgType}`} role="status" aria-live="polite">{msg}</p>}
     {mode==='login'&&<div className="canopyAuthHelp" aria-label="Account recovery"><button type="button" disabled={busy} onClick={resend}>Resend confirmation</button><span aria-hidden="true" className="canopyAuthHelpSeparator"/><button type="button" disabled={busy} onClick={forgot}>Forgot password?</button></div>}
     <p className="canopySwitch">{mode==='login'?'New to Canopy?':'Already have an account?'} <button type="button" onClick={()=>go(mode==='login'?'/canopy/signup':'/canopy/login')}>{mode==='login'?'Create an account':'Sign in'}</button></p>
    </form>
   </section>
  </main>
 </div>
}
function AuthCallback(){const[msg,setMsg]=useState('Confirming your Canopy account…');useEffect(()=>{let live=true;(async()=>{try{const result=await consumeAuthCallback();if(!live)return;if(result?.type==='recovery'){setMsg('Password-reset link accepted. Opening secure password update…');setTimeout(()=>go('/canopy/reset-password'),350)}else{const pending=sessionStorage.getItem('canopy_team_access_code_pending');if(pending){try{const session=getStoredSession();await activateTeamAccess(session,pending);sessionStorage.removeItem('canopy_team_access_code_pending');setMsg('Email confirmed and WOMATE team access activated. Opening your workspace…')}catch(err){setMsg(`Email confirmed. Team access still needs attention: ${err.message}`);return}}else setMsg('Email confirmed successfully. Opening Canopy…');setTimeout(()=>go(pendingAdmissionPath()),450)}}catch(err){if(live)setMsg(err.message||'This confirmation link is invalid or has expired. Return to sign in and request a fresh confirmation email.')}})();return()=>{live=false}},[]);return <div className="canopyLoading"><Leaf/><span>{msg}</span><button className="canopySecondary" onClick={()=>go('/canopy/login')}>Return to sign in</button></div>}

function ResetPassword(){
 const[p1,setP1]=useState('');const[p2,setP2]=useState('');const[busy,setBusy]=useState(false);const[msg,setMsg]=useState('');const[showPassword,setShowPassword]=useState(false);
 const submit=async e=>{e.preventDefault();if(p1!==p2){setMsg('The passwords do not match.');return}setBusy(true);setMsg('');try{await updatePassword(p1);setMsg('Password changed successfully. You can now sign in with your new password.');setTimeout(async()=>{await signOut();go('/canopy/login')},700)}catch(err){setMsg(err.message)}finally{setBusy(false)}};
 return <div className="canopyAuth canopyAuthLuxe canopyAuthLogin canopyAuthReset">
  <Helmet><title>New password | WOMATE Canopy</title></Helmet>
  <main className="canopyAuthPanelWrap">
   <button type="button" className="canopyBack" onClick={()=>go('/canopy/login')}><ArrowLeft/> Back to sign in</button>
   <section className="canopyAuthPanel">
    <button type="button" className="canopyAuthLogo" onClick={()=>go('/canopy')} aria-label="Canopy home"><img src="/assets/canopy/canopy-logo-primary.png" alt="Canopy — Climate Learning by WOMATE"/></button>
    <div className="canopyAuthHead"><h2>Set a new password.</h2></div>
    <form onSubmit={submit}>
     <label>New password<div className="canopyPasswordField"><input required type={showPassword?'text':'password'} minLength="8" autoComplete="new-password" placeholder="Minimum 8 characters" value={p1} onChange={e=>setP1(e.target.value)}/><button type="button" onClick={()=>setShowPassword(v=>!v)} aria-label={showPassword?'Hide passwords':'Show passwords'}>{showPassword?<EyeOff/>:<Eye/>}</button></div></label>
     <label>Confirm new password<input required type={showPassword?'text':'password'} minLength="8" autoComplete="new-password" placeholder="Confirm your password" value={p2} onChange={e=>setP2(e.target.value)}/></label>
     <button className="canopyPrimary full canopyAuthSubmit" disabled={busy}>{busy?'Updating…':'Change password'} <ArrowRight size={17}/></button>
     {msg&&<p className="canopyFormMsg" role="status" aria-live="polite">{msg}</p>}
    </form>
   </section>
  </main>
 </div>
}

const CANOPY_COMMUNITY_ROUTES=new Set(['/canopy/portfolio','/canopy/opportunities','/canopy/opportunity-board','/canopy/funding','/canopy/talent','/canopy/talent/collaborations']);
const CANOPY_GRADUATION_ROUTES=new Set(['/canopy/graduation','/canopy/certificate','/canopy/graduate-opportunities','/canopy/alumni-checkin']);
function useCanopyLearnerModuleGates(viewer,path){
 const cohortKey=viewer?.runtimeCohort?.cohort_key;
 const applicable=!isCanopyTester(viewer)&&!isAnyCanopyStaff(viewer)&&isPost2026RuntimeCohort(cohortKey);
 const [state,setState]=useState({key:'',completed:0});
 const key=applicable?cohortKey+':'+viewer?.user?.id+':'+viewer?.session?.access_token:'';
 useEffect(()=>{
  if(!key){setState({key:'',completed:0});return}
  let live=true;
  setState(previous=>previous.key===key?previous:{key:'',completed:0});
  getCohortWorkspace(cohortKey,viewer.session).then(workspace=>{
   if(!live)return;
   const curriculum=getCanopy2027Curriculum(cohortKey);
   const done=new Set(workspace?.lessons||[]);
   const completed=(curriculum?.modules||[]).reduce((count,module,index)=>count===index&&module.lessons?.length>0&&module.lessons.every(lesson=>done.has(lesson.id))?count+1:count,0);
   setState({key,completed});
  }).catch(()=>{if(live)setState({key,completed:0})});
  return()=>{live=false};
 },[key,path]);
 return {communityLocked:applicable&&(state.key!==key||state.completed<2),graduationLocked:applicable&&(state.key!==key||state.completed<4)};
}
function CourseNav({open,setOpen,viewer,learnerGates,adminCohort=null,notificationCohort=null,focusLesson=false,drawerMode=false,sidebarCollapsed=false,setSidebarCollapsed=()=>{}}){
const manager=canManageCanopy(viewer);
 const tester=isCanopyTester(viewer);
 const [collabAccess,setCollabAccess]=useState(false);
 useEffect(()=>{let live=true;setCollabAccess(false);if(!manager&&!tester)getCanopyCollaborationAccess(viewer.session).then(v=>{if(live)setCollabAccess(v===true)}).catch(()=>{});return()=>{live=false}},[viewer?.session?.access_token,viewer?.user?.id,route(),manager,tester]);
 const runtimeCohort=!tester&&isPost2026RuntimeCohort(notificationCohort)?{cohort_key:notificationCohort}:null;
 const standardLearnerItems=[['/canopy/classroom','Home',BookOpen],['/canopy/course/she-leads','Course',GraduationCap],['/canopy/assignments','Assignments',FileText],['/canopy/progress','Progress',ClipboardCheck],['/canopy/portfolio','Impact profile',BriefcaseBusiness],['/canopy/opportunities','Missions',Globe2],['/canopy/opportunity-board','Opportunities',TrendingUp],['/canopy/funding','Funding & paid work',Award],['/canopy/talent','Talent network',UsersRound],['/canopy/talent/collaborations','Collaboration inbox',MessageSquare],['/canopy/resources','Resources',Sparkles],['/canopy/canvas','CanopyCanvas',PenLine],['/canopy/notifications','Notifications',MessageSquare],['/canopy/help','Help',ShieldAlert],['/canopy/graduation','Graduation',GraduationCap],['/canopy/certificate','Certificates',Award],['/canopy/graduate-opportunities','Graduate opportunities',BriefcaseBusiness],['/canopy/alumni-checkin','Alumni check-in',Heart]];
 const runtimeLearnerItems=[['/canopy/classroom','Home',BookOpen],['/canopy/course/she-leads','Course',GraduationCap],['/canopy/assignments','Assignments',FileText],['/canopy/progress','Progress',ClipboardCheck],['/canopy/schedule','Schedule & attendance',CalendarDays],['/canopy/portfolio','Impact profile',BriefcaseBusiness],['/canopy/opportunities','Missions',Globe2],['/canopy/opportunity-board','Opportunities',TrendingUp],['/canopy/funding','Funding & paid work',Award],['/canopy/talent','Talent network',UsersRound],['/canopy/talent/collaborations','Collaboration inbox',MessageSquare],['/canopy/resources','Resources',Sparkles],['/canopy/canvas','CanopyCanvas',PenLine],['/canopy/notifications','Notifications',MessageSquare],['/canopy/help','Help',ShieldAlert],['/canopy/graduation','Graduation',GraduationCap],['/canopy/certificate','Certificates',Award],['/canopy/graduate-opportunities','Graduate opportunities',BriefcaseBusiness],['/canopy/alumni-checkin','Alumni check-in',Heart]];
 const testerCohort=tester?(notificationCohort||getCanopyTesterCohort(viewer)):'2026';
 const testerRuntime=isPost2026RuntimeCohort(testerCohort);
 const learnerItems=((runtimeCohort||testerRuntime)?runtimeLearnerItems:standardLearnerItems).filter(([p])=>p!=='/canopy/talent/collaborations'||collabAccess);

 const legacyAdmin=['manager','admin'].includes(viewer?.profile?.role);
 const selectedAdminKey=adminCohort?.cohort_key||LEGACY_CANOPY_COHORT;
 const adminIsLegacy=selectedAdminKey===LEGACY_CANOPY_COHORT;
 const managerItems=[['/canopy/manage','Operations',ClipboardCheck],['/canopy/manage/access','Manage cohort',UsersRound],['/canopy/manage/reviews','Assess submissions',FileText],['/canopy/manage/evaluation-responses','Evaluation responses',ClipboardCheck],['/canopy/manage/communications','Communications',MessageSquare],['/canopy/manage/attendance','Attendance',UsersRound],['/canopy/manage/certificates','Certificates',Award],['/canopy/manage/reports','Reports',BarChart3],['/canopy/manage/opportunities','Opportunities',BriefcaseBusiness],['/canopy/manage/funding','Funding & paid work',Award],['/canopy/manage/talent','Talent directory & approvals',UsersRound],['/canopy/manage/missions','Mission groups',Globe2]];
 // Preserve the established 2026 sidebar for every cohort; only the data scope changes.
 // These historical entries remain explicitly labelled 2026 and operate on 2026 records.
 managerItems.splice(7,0,['/canopy/manage/credentials','Graduate registry',ShieldCheck],['/canopy/manage/alumni-checkins','Alumni check-ins',Heart],['/canopy/manage/graduation','Graduation',GraduationCap],['/canopy/manage/inactivity','Inactivity',ShieldAlert]);
 if(viewer?.profile?.role==='admin'&&!adminIsLegacy)managerItems.splice(1,0,['/canopy/manage/schedule-2027','Weekly sessions & speakers',CalendarDays]);
 if(viewer?.profile?.role==='admin')managerItems.push(['/canopy/manage/talent-collaborations','Collaboration management',Handshake],['/canopy/manage/talent-finance','Deals, invoices & reports',BarChart3],['/canopy/manage/spotlight','Canopy Spotlight',Sparkles],['/canopy/manage/team-access','Team Access',UserRound]);
 // Admissions is an additional workflow for 2027, not a replacement for existing operations.
 if(selectedAdminKey==='she-leads-asia-c1-2027'&&viewer?.profile?.role==='admin')managerItems.push(['/canopy/manage/asia-team-recruitment','Team recruitment',UsersRound],['/canopy/manage/staff-handbooks','Programme documentation',BookOpen],['/canopy/manage/asia-staff-preview','Staff dashboard preview',Eye]);
 if(!adminIsLegacy&&viewer?.profile?.role==='admin')managerItems.splice(1,0,['/canopy/manage/admissions','Applications & selection',FileText]);
 if(viewer?.profile?.role==='admin')managerItems.push(['/canopy/manage/selection-codes','Selection codes',Award],['/canopy/manage/graduate-placements','Graduate placements',BriefcaseBusiness],['/canopy/manage/recruitment','WOMATE recruitment',UsersRound],['/canopy/manage/public-intake','Public applications & inquiries',FileText]);
 if(viewer?.profile?.role==='admin'&&adminIsLegacy)managerItems.push(['/canopy/manage/rollover-2027','2027 rollover',UsersRound]);

 if(viewer?.profile?.role==='admin'&&selectedAdminKey==='she-leads-asia-c1-2027')managerItems.push(['/canopy/manage/mission-mentorship','Mission mentorship',Heart]);
 const staffRole=viewer?.staffAccess?.role;
 const staffItems=staffRole==='programme_operations'?[['/canopy/operations','Operations',ClipboardCheck],['/canopy/notifications','Notifications',Bell],['/canopy/profile','Profile',UserRound]]:staffRole==='module_coordinator'?[['/canopy/coordinator','My module',BookOpen],['/canopy/notifications','Notifications',Bell],['/canopy/profile','Profile',UserRound]]:staffRole==='learning_fellow'?[['/canopy/fellow','Learning experience',Sparkles],['/canopy/notifications','Notifications',Bell],['/canopy/profile','Profile',UserRound]]:learnerItems;
 const courseAdmin=viewer?.profile?.role==='admin'&&(route()==='/canopy/manage/courses'||route().startsWith('/canopy/manage/courses/')||route()==='/canopy/courses'||route().startsWith('/canopy/courses/')); 
 const courseItems=[['/canopy/manage/courses','Overview',BarChart3],['/canopy/manage/courses/applications','Instructor applications',UsersRound],['/canopy/manage/courses/proposals','Course proposals',FileText],['/canopy/manage/courses/catalog','Course management',BookOpen],['/canopy/manage/courses/masterclasses','Masterclass review',BookMarked],['/canopy/manage/courses/assessments','Assessment review',ClipboardCheck],['/canopy/manage/courses/learners','Learners & enrolments',UsersRound],['/canopy/manage/courses/certificates','Certificates',Award],['/canopy/manage/courses/reports','Reports & analytics',BarChart3],['/canopy/manage/courses/settings','Course settings',ShieldCheck],['/canopy/courses','Course library',GraduationCap]];
 const academyCourseMatch=route().match(/^\/canopy\/manage\/courses\/course\/(WMC-511|WMC-521|WMC-531|WMC-541)(?:\/|$)/);
 const academyCourseBase=academyCourseMatch?'/canopy/manage/courses/course/'+academyCourseMatch[1]:null;
 const academyCourseItems=academyCourseBase?[
  [academyCourseBase,'Dashboard',BarChart3],[academyCourseBase+'/curriculum','Curriculum & lessons',BookOpen],
  [academyCourseBase+'/learners','Learners & progress',UsersRound],[academyCourseBase+'/assessments','Assignments & reviews',ClipboardCheck],
  [academyCourseBase+'/certificates','Certificates',Award],[academyCourseBase+'/reports','Reports',BarChart3],
  [academyCourseBase+'/settings','Settings',ShieldCheck],['/canopy/manage/courses','All Academy courses',GraduationCap]
 ]:null;
 const coursesLearnerSurface=route()==='/canopy/test/courses'||(viewer?.profile?.role!=='admin'&&(route()==='/canopy/courses'||route().startsWith('/canopy/courses/')));
 const [academyTab,setAcademyTab]=useState('home');
 const academyLearnerItems=[['home','Home',Home],['courses','My courses',BookOpen],['explore','Explore courses',Search],['library','My library',BookMarked],['tracker','Learning tracker',BarChart3],['certificates','Certificates',Award]];
 const baseItems=manager?(courseAdmin?courseItems:managerItems):(tester?[...learnerItems,['/canopy/test/courses','Courses tester',ClipboardCheck],['/canopy/test/feedback','Feedback',MessageSquare]]:staffItems);
 const items=!courseAdmin&&viewer?.staffAccess&&viewer?.cohortStaff?.some(a=>a.status==='active')?[['/canopy/cohort-staff','Asia 2027 staff workspace',Globe2],...baseItems]:baseItems;
 return <><aside
 id="canopy-navigation-drawer"
 className={'canopySidebar '+(open?'open':'')}
 role={drawerMode?'dialog':undefined}
 aria-modal={drawerMode&&open?true:undefined}
 aria-label="Canopy workspace navigation"
 aria-hidden={drawerMode&&!open?true:undefined}
 inert={drawerMode&&!open?true:undefined}
 tabIndex={-1}
>
  <div className="canopySideTop"><Brand compact/>{!focusLesson&&<button type="button" className="canopySidebarInsideToggle" onClick={()=>setSidebarCollapsed(v=>!v)} aria-label={sidebarCollapsed?"Expand sidebar":"Collapse sidebar"} title={sidebarCollapsed?"Expand sidebar":"Collapse sidebar"} aria-expanded={!sidebarCollapsed}>{sidebarCollapsed?<PanelLeftOpen size={22} strokeWidth={1.9}/>:<PanelLeftClose size={22} strokeWidth={1.9}/>}</button>}<button className="canopySideClose" aria-label="Close navigation" onClick={()=>setOpen(false)}><X/></button></div>
  {sidebarCollapsed&&!drawerMode&&<nav className="canopyCollapsedRail" aria-label="Quick navigation"><button type="button" aria-label="Home" title="Home" onClick={()=>go("/canopy/classroom")}><BookOpen size={20}/></button><button type="button" aria-label="Learning" title="Learning" onClick={()=>go("/canopy/course/she-leads")}><GraduationCap size={20}/></button><button type="button" aria-label="Assignments" title="Assignments" onClick={()=>go("/canopy/assignments")}><FileText size={20}/></button><button type="button" aria-label="CanopyCanvas" title="CanopyCanvas" onClick={()=>go("/canopy/canvas")}><PenLine size={20}/></button><button type="button" aria-label="Notifications" title="Notifications" onClick={()=>go("/canopy/notifications")}><Bell size={20}/></button></nav>}
  {!tester&&!manager&&!isAnyCanopyStaff(viewer)&&viewer?.cohorts?.filter(c=>Number(c.cohort_year)>=2027&&['active','pending'].includes(c.membership_status)).length>1&&
    <div className="canopyTesterCohortContext">
      <label htmlFor="canopyLearnerCohortSelect">My cohort</label>
      <select id="canopyLearnerCohortSelect" value={runtimeCohort?.cohort_key||''}
        onChange={e=>{
          const allowed=(viewer.cohorts||[]).some(c=>c.cohort_key===e.target.value&&Number(c.cohort_year)>=2027&&['active','pending'].includes(c.membership_status));
          if(!allowed)return;
          try{sessionStorage.setItem('canopy_learner_cohort_key_'+viewer.user.id,e.target.value)}catch{}
          window.location.assign('/canopy/classroom');
        }}>
        {viewer.cohorts.filter(c=>Number(c.cohort_year)>=2027&&['active','pending'].includes(c.membership_status))
          .map(c=><option value={c.cohort_key} key={c.cohort_key}>{c.region||c.display_name} · {c.cohort_year} · {c.membership_status}</option>)}
      </select>
      <small>Progress and assignments stay separate for each cohort.</small>
    </div>}

  <nav id="canopy-workspace-nav" aria-label={manager?'WOMATE admin navigation':'Canopy navigation'}>
   {coursesLearnerSurface?<>{academyLearnerItems.map(([p,n,I])=><button key={p} aria-current={academyTab===p?'page':undefined} className={academyTab===p?'active':''} onClick={()=>{setAcademyTab(p);window.dispatchEvent(new CustomEvent('womate:academy-section',{detail:{section:p}}));setOpen(false)}}><I size={18}/><span>{n}</span></button>)}</>:manager&&courseAdmin?<>{(academyCourseItems||courseItems).map(([p,n,I])=><button key={p} aria-current={route()===p?'page':undefined} className={route()===p?'active':''} onClick={()=>{go(p);setOpen(false)}}><I size={18}/><span>{n}</span></button>)}</>:manager?<CanopyAdminNavigation items={items} path={route()} onNavigate={p=>{go(p);setOpen(false)}}/>:(isCanopyOperationsStaff(viewer)?items.map(([p,n,I])=><button key={p} aria-current={route()===p?'page':undefined} className={route()===p?'active':''} onClick={()=>{go(p);setOpen(false)}}><I size={18}/><span>{n}</span></button>):<>
     {items.filter(([p])=>p==='/canopy/classroom'||p==='/canopy/notifications').map(([p,n,I])=><button key={p} aria-current={route()===p?'page':undefined} className={route()===p?'active':''} onClick={()=>{go(p);setOpen(false)}}><I size={18}/><span>{n}</span></button>)}
     {[
       ['Learning',BookOpen,['/canopy/course/she-leads','/canopy/assignments','/canopy/progress','/canopy/schedule','/canopy/resources']],
       ['Community & opportunities',UsersRound,['/canopy/portfolio','/canopy/opportunities','/canopy/opportunity-board','/canopy/funding','/canopy/talent','/canopy/talent/collaborations']],
       ['Graduation & alumni',GraduationCap,['/canopy/graduation','/canopy/certificate','/canopy/graduate-opportunities','/canopy/alumni-checkin']],
       ['Support & extras',ShieldCheck,['/canopy/help','/canopy/canvas','/canopy/test/feedback','/canopy/test/mission-closed']]
     ].map(([label,Icon,paths])=>{
       const children=items.filter(([p])=>paths.includes(p));
       const locked=(label==='Community & opportunities'&&learnerGates.communityLocked)||(label==='Graduation & alumni'&&learnerGates.graduationLocked);
       return children.length?<details className="canopyNavGroup" key={label} open={locked?false:undefined} defaultOpen={!locked&&children.some(([p])=>route()===p)} onToggle={locked?e=>{e.currentTarget.open=false}:undefined}>
         <summary aria-disabled={locked} onClick={locked?e=>e.preventDefault():undefined}><Icon size={18}/><span>{label}</span>{locked?<Lock size={16} aria-label="Locked until required module completion"/>:<ChevronRight className="canopyNavChevron" size={17}/>}</summary>
         <div className="canopyNavGroupItems">{children.map(([p,n,I])=><button key={p} aria-current={route()===p?'page':undefined} className={route()===p?'active':''} onClick={()=>{go(p);setOpen(false)}}><I size={17}/><span>{n}</span></button>)}</div>
       </details>:null;
     })}
   </>)}
  </nav>
  <div className="canopySideBottom"><small>{courseAdmin?'WOMATE COURSES':manager?'WOMATE OPERATIONS':isCanopyOperationsStaff(viewer)?'WOMATE DELIVERY TEAM':tester?(testerRuntime?'TESTER · SHE LEADS CLIMATE MENTORSHIP':'PROGRAMME EXPLORATION'):runtimeCohort?'SHE LEADS CLIMATE MENTORSHIP':CANOPY_BRAND.programme}</small><b>{courseAdmin?'Independent learning workspace':manager?'All WOMATE programmes · Switch workspace in header':isCanopyOperationsStaff(viewer)?teamRoleLabel(viewer.staffAccess?.role):tester?(testerRuntime?canopyTesterCohortLabel(testerCohort)+' · unrestricted':'All modules · all assignments · unrestricted'):runtimeCohort?(runtimeCohort.cohort_key==='she-leads-asia-c1-2027'?'Cohort 1 · 2027 · Asia':'Cohort 3 · 2027 · Africa'):CANOPY_BRAND.cohort}</b></div>
 </aside>{focusLesson&&<nav className="clf-rail" aria-label="Compact Canopy navigation"><button type="button" onClick={()=>setOpen(true)} aria-label="Expand navigation" title="Expand navigation"><Leaf size={25}/></button>{learnerItems.filter(([p])=>['/canopy/classroom','/canopy/course/she-leads','/canopy/assignments','/canopy/progress','/canopy/schedule','/canopy/resources','/canopy/portfolio','/canopy/help'].includes(p)).map(([p,n,I])=><button type="button" key={p} aria-label={n} title={n} aria-current={p==='/canopy/course/she-leads'?'page':undefined} onClick={()=>{go(p);setOpen(false)}}><I size={22}/></button>)}<button type="button" aria-label="Expand full navigation" title="Expand full navigation" onClick={()=>setOpen(true)}><ChevronRight size={22}/></button></nav>}</>
}
function LearnerShell({viewer,progress,children,onReload,learnerGates,adminCohort=null,notificationCohort=null,workspaceSwitcher=null}){
 const[open,setOpen]=useState(false);
 const[sidebarCollapsed,setSidebarCollapsed]=useState(false);
 const[unread,setUnread]=useState(0);

 const manager=canManageCanopy(viewer);
 const staff=isAnyCanopyStaff(viewer);
 const courseAdmin=viewer?.profile?.role==='admin'&&(route()==='/canopy/manage/courses'||route().startsWith('/canopy/manage/courses/')||route()==='/canopy/courses'||route().startsWith('/canopy/courses/'));
 const tester=isCanopyTester(viewer);
 const name=viewer?.profile?.full_name||viewer?.user?.user_metadata?.full_name||viewer?.user?.email?.split('@')[0]||(staff?'WOMATE':'Learner');
 const initials=String(name||'C').split(/\s+/).filter(Boolean).slice(0,2).map(x=>x[0]).join('').toUpperCase();
 useEffect(()=>{
  let live=true;
  let loading=false;
  let lastRequest=0;
  let pendingChange=false;
  async function run(event){
   if(!live||document.visibilityState!=='visible')return;
   if(loading){if(event?.type==='canopy:notifications-changed')pendingChange=true;return;}
   if(event?.type!=='canopy:notifications-changed'&&Date.now()-lastRequest<30000)return;
   lastRequest=Date.now();
   loading=true;
   try{
    const count=await getUnreadNotificationCount(viewer?.session,notificationCohort);
    if(live)setUnread(Number(count)||0);
   }catch{}finally{loading=false;if(pendingChange&&live){pendingChange=false;run({type:'canopy:notifications-changed'})}}
  }
  run();
  const timer=window.setInterval(run,300000);
  window.addEventListener('canopy:notifications-changed',run);
  window.addEventListener('focus',run);
  document.addEventListener('visibilitychange',run);
  return()=>{
   live=false;
   window.clearInterval(timer);
   window.removeEventListener('canopy:notifications-changed',run);
   window.removeEventListener('focus',run);
   document.removeEventListener('visibilitychange',run);
  };
 },[viewer?.session?.access_token,notificationCohort]);
 // Warm only the authorized Asia recruitment JavaScript while the admin is idle.
 useEffect(()=>{
  if(!manager||viewer?.profile?.role!=='admin'||adminCohort?.cohort_key!=='she-leads-asia-c1-2027')return;
  const warm=()=>{loadAsiaTeamRecruitment().catch(()=>{})};
  if(window.requestIdleCallback){const id=window.requestIdleCallback(warm,{timeout:1600});return()=>window.cancelIdleCallback(id)}
  const id=window.setTimeout(warm,450);return()=>window.clearTimeout(id);
 },[manager,viewer?.profile?.role,adminCohort?.cohort_key]);
 const focusLesson=!staff&&/^\/canopy\/course\/she-leads\/[^/]+\/[^/]+$/.test(route());

 const {drawerMode,modalOpen}=
  useCanopyNavigationAccessibility({
   open,
   setOpen,
   focusLesson
  });

 return <div className={"canopyApp"+(staff?" canopyOpsShell":"")+(focusLesson?" clf-focus-shell":"")+(sidebarCollapsed&&!staff?" canopySidebarCollapsed":"")}><CourseNav
 open={open}
 setOpen={setOpen}
 viewer={viewer}
 learnerGates={learnerGates}
 adminCohort={adminCohort}
 notificationCohort={notificationCohort}
 focusLesson={focusLesson}
 drawerMode={drawerMode}
 sidebarCollapsed={sidebarCollapsed}
 setSidebarCollapsed={setSidebarCollapsed}
/>{modalOpen&&

 <div
  className="canopyAccessibleDrawerBackdrop"
  aria-hidden="true"
  onClick={()=>setOpen(false)}
 />

}<div
 className="canopyMain"
 id="canopy-main-content"
>

 <a
  className="canopySkipLink"
  href="#canopy-workspace-content"
  onClick={event=>{

   event.preventDefault();

   const target=document.getElementById(
    'canopy-workspace-content'
   );

   target?.focus({preventScroll:true});

   target?.scrollIntoView({
    block:'start',
    behavior:'auto'
   });

  }}
 >

  Skip to workspace content

 </a>

 <header className={"canopyAppTop"+(workspaceSwitcher?" canopyAppTopWithScope":"")}><button
 type="button"
 className="canopyMenu"
 onClick={()=>setOpen(true)}
 aria-expanded={drawerMode?open:undefined}
 aria-controls="canopy-navigation-drawer"
 aria-label="Open sidebar"
 title="Open sidebar"
><PanelLeftOpen size={24} strokeWidth={1.9}/></button>{focusLesson&&<div className="clf-top-brand"><Brand compact inverse/><span>She Leads Climate Mentorship</span></div>}{!staff&&<button type="button" className="canopyMobileProfileAvatar" onClick={()=>go('/canopy/profile')} aria-label="Open profile and settings" title="Profile & settings">{initials}</button>}{workspaceSwitcher}<div className={staff?'canopyTopIdentity':'canopyTopIdentity canopyLearnerIdentity'}>{staff&&<span>{courseAdmin?'WOMATE · COURSES':'WOMATE · CANOPY OPERATIONS'}</span>}{staff?<><b>{name}</b>{viewer?.staffAccess?.role&&<small className="canopyTopRole">{teamRoleLabel(viewer.staffAccess.role)}</small>}</>:<button type="button" className="canopyProfileTrigger" onClick={()=>go('/canopy/profile')} title="Open profile settings"><UserRound size={18}/><span><small>PROFILE</small><b>{name}</b></span></button>}</div><button className="canopyTopNotification" aria-label={unread?`${unread} unread notification${unread===1?'':'s'}`:'Notifications'} onClick={()=>go('/canopy/notifications')}><Bell size={18}/>{unread>0&&<span className="canopyNotificationBadge">{unread>99?'99+':unread}</span>}</button><button className="canopySignout" onClick={async()=>{await signOut();go('/canopy/login')}}><LogOut size={17}/><span>Sign out</span></button></header>

<div
 id="canopy-workspace-content"
 tabIndex={-1}
>
 {children}
</div>

{!manager&&!staff&&!tester&&<GraduateOpportunitiesNotice viewer={viewer}/>}{!manager&&!staff&&(tester?getCanopyTesterCohort(viewer)==='2026':!isPost2026RuntimeCohort(viewer?.selectionPreviewCohort)&&(viewer?.runtimeCohort?.cohort_key===LEGACY_CANOPY_COHORT||(!viewer?.runtimeCohort?.cohort_key&&!viewer?.selectionPreviewCohort&&viewer?.enrollments?.some(e=>e.status==='active'))))&&route()==='/canopy/assignments'&&<section className="canopyC2Policy" aria-label="WOMATE Participation and Assessment Policy"><h2>WOMATE Participation &amp; Assessment Policy</h2><p><strong>Assignment deadlines:</strong> Once the applicable 24-hour or 48-hour grace period has expired, individual extensions are not available. Any platform-wide correction must be approved and applied fairly to all affected learners.</p><p><strong>Mission participation:</strong> Learners must not delay their contributions because of inactive teammates. Each participant should submit an individual report explaining their work.</p><p><strong>Evidence:</strong> Every individual mission contribution must include appropriate supporting evidence. Submission alone does not guarantee approval.</p><p><strong>Assessment:</strong> WOMATE reserves the right to request revisions or reject contributions that do not meet the published requirements.</p><p><strong>Accountability:</strong> Every participant is responsible for their learning, attendance, assignments and mission activities.</p></section>}</div></div>
}


function Dashboard({viewer,progress,submissions=[]}){
 const done=new Set(progress.filter(x=>x.completed).map(x=>x.lesson_id));
 const completed=done.size,pct=Math.round(completed/totalLessons*100);
 const enrolled=viewer.enrollments?.some(e=>e.status==='active');
 const[dashboardClock,setDashboardClock]=useState(()=>Date.now());
 useEffect(()=>{const id=window.setInterval(()=>setDashboardClock(Date.now()),60000);return()=>window.clearInterval(id)},[]);
 const[missionCompletion,setMissionCompletion]=useState(null);
 useEffect(()=>{let live=true;getMyCanopyMissionCompletion(viewer.session).then(x=>{if(live&&x?.status==='completed')setMissionCompletion(x)}).catch(()=>{});return()=>{live=false}},[viewer?.session?.access_token]);
 let next=null;
 for(const m of modules){if(!canopyModuleIsOpen(m))continue;for(const l of m.lessons){if(!done.has(l.id)){next={m,l};break}}if(next)break}
 if(enrolled&&dashboardClock>=Date.parse(CANOPY_C2_CELEBRATION_START))return <><CanopyCelebration viewer={viewer} progress={progress} submissions={submissions} onNavigate={go}/></>;
 return <><main className="canopyDashboard cx-dashboard"><section className="canopyWelcome cx-welcome"><div><span className="canopyEyebrow">MY CANOPY</span><h1>Welcome back.</h1><p>{enrolled?'Continue where you left off.':`Learning access opens ${CANOPY_ACCESS_DATE}.`}</p></div><div className="canopyProgressRing" style={{'--p':`${pct*3.6}deg`}}><div><strong>{pct}%</strong><span>complete</span></div></div></section>
 {missionCompletion&&<section className="cx-mission-celebration"><div><small>MISSION COMPLETED ✅</small><h2>WOMATE verified your Cross-country Climate Mission contribution.</h2><p>Your Impact Profile has been updated. This recognition can strengthen your eligibility for selected WOMATE opportunities, funding calls and Talent Discovery approval.</p><div className="cx-mission-celebration-tags"><span>Individual Mission Completed</span>{missionCompletion.final_team_completed&&<span>Final Mission team completed</span>}</div></div><div className="cx-mission-celebration-actions"><button className="canopyPrimary" onClick={()=>go('/canopy/portfolio')}>View my Impact Profile <ArrowRight size={15}/></button><button className="canopySecondary" onClick={()=>go('/canopy/talent')}>Talent Discovery</button></div></section>}
 {!enrolled?<section className="canopyLockedState"><Lock/><div><h2>Awaiting cohort enrolment</h2><p>Selected participants can be activated by WOMATE from {CANOPY_ACCESS_DATE}.</p></div></section>:<><CanopyThisWeek progress={progress} submissions={submissions} next={next}/><section className="canopyDashStrip"><div className="canopyDashProgress"><small>YOUR PROGRESS</small><strong>{completed} of {totalLessons} lessons complete</strong><div className="canopyLine"><span style={{width:`${pct}%`}}/></div></div><div className="canopyDashActions"><button className="canopyPrimary" onClick={()=>go(next?`/canopy/course/she-leads/${next.m.id}/${next.l.id}`:'/canopy/course/she-leads')}>{next?'Continue learning':'Open course'} <ArrowRight size={15}/></button></div></section><CanopyJourneyMap progress={progress} compact/><CanopySpotlight session={viewer.session}/></>}</main></>
}


function TesterDashboard({viewer,progress,submissions=[]}){
 const done=new Set(progress.filter(x=>x.completed).map(x=>x.lesson_id));
 const completed=done.size,pct=Math.round(completed/totalLessons*100);
 let next=null;
 for(const m of modules){for(const l of m.lessons){if(!done.has(l.id)){next={m,l};break}}if(next)break}
 return <><main className="canopyDashboard canopyTesterDashboard">
  <section className="canopyWelcome canopyTesterWelcome"><div><span className="canopyEyebrow">CANOPY TESTER</span><h1>Everything is open for testing.</h1><p>This account bypasses cohort dates only for WOMATE testing. Participant and admin access rules stay unchanged.</p></div><div className="canopyProgressRing" style={{'--p':`${pct*3.6}deg`}}><div><strong>{pct}%</strong><span>complete</span></div></div></section>
  <section className="canopyTesterStatus">
   <article><Lock size={18}/><div><small>MODULE ACCESS</small><strong>All 5 modules open</strong></div></article>
   <article><FileText size={18}/><div><small>ASSIGNMENTS</small><strong>All assignments open</strong></div></article>
   <article><Sparkles size={18}/><div><small>GRADING</small><strong>Immediate automated score</strong></div></article>
  </section>
  <section className="canopyContinue"><div><span>TEST LEARNER JOURNEY</span><h2>{next?next.m.title:'All lessons completed'}</h2><p>{next?next.l.title:'Every learner route remains available for continued testing.'}</p></div><button className="canopyPrimary" onClick={()=>go(next?`/canopy/course/she-leads/${next.m.id}/${next.l.id}`:'/canopy/course/she-leads')}>{next?'Continue testing':'Open course'} <ArrowRight size={17}/></button></section>
  <section className="canopyDashGrid">
   <article><small>COURSE</small><h3>Full curriculum</h3><p>No module date locks apply to this tester account.</p><button onClick={()=>go('/canopy/course/she-leads')}>Open all modules <ArrowRight size={15}/></button></article>
   <article><small>ASSIGNMENTS</small><h3>Practise a module assignment</h3><p>Explore how assignments and feedback work before your programme begins.</p><button onClick={()=>go('/canopy/assignments')}>Test assignments <ArrowRight size={15}/></button></article>
  </section>
 </main></>
}


function canopyModuleSchedule(m){return CANOPY_ASSIGNMENT_SCHEDULE.find(x=>x.moduleId===m.id)||null}
function canopyModuleIsOpen(m,now=new Date()){
  const item=canopyModuleSchedule(m);
  if(!item)return false;
  const t=now instanceof Date?now:new Date(now);
  if(String(m?.id)==='04'&&t<new Date('2026-10-12T00:00:00Z'))return false;
  if(String(m?.id)==='05'&&t<new Date('2026-10-19T00:00:00Z'))return false;
  return t>=new Date(item.weekStartsAt);
}
function canopyModuleOpenLabel(m){const item=canopyModuleSchedule(m);if(!item)return 'Scheduled';return new Intl.DateTimeFormat('en-GB',{weekday:'short',day:'numeric',month:'short',timeZone:'UTC'}).format(new Date(item.weekStartsAt))}

function CourseOverview({progress,tester=false}){
 const done=new Set(progress.filter(x=>x.completed).map(x=>x.lesson_id));
 return <main className="canopyCoursePage"><section className="canopyCourseHero"><div><span className="canopyEyebrow">SHE LEADS · {CANOPY_BRAND.cohort}</span><h1>From Climate Knowledge to Climate Leadership</h1><div className="canopyCourseMetaLine"><span>{modules.length} modules</span><span>{totalLessons} lessons</span></div></div></section><CanopyJourneyMap progress={progress} compact/><section className="canopyCurriculum"><div className="canopySectionHead"><span>COURSE</span><h2>Modules</h2></div>{modules.map(m=>{const n=m.lessons.filter(l=>done.has(l.id)).length;const moduleComplete=n===m.lessons.length;const locked=!tester&&!canopyModuleIsOpen(m);return <article key={m.id}><button className="canopyModuleRow" disabled={locked} onClick={()=>!locked&&go(`/canopy/course/she-leads/${m.id}/${m.lessons[0].id}`)}><span className="canopyModuleNo" aria-label={moduleComplete?`Module ${m.number} completed`:`Module ${m.number}`}>{moduleComplete?<Check aria-hidden="true"/>:m.number}</span><div><small>{canopyDisplayWeek(m.week)}</small><h3>{m.title}</h3><span>{n}/{m.lessons.length} complete</span></div><div className="canopyModuleArrow">{locked?<><span className="canopyModuleOpenDate">Opens {canopyModuleOpenLabel(m)}</span><Lock/></>:<ArrowRight/>}</div></button></article>})}</section></main>
}

function ModuleVideo({youtubeId,videoUrl,title}){
 if(videoUrl)return <div className="canopyVideo"><iframe src={videoUrl} loading="lazy" title={title} allowFullScreen allow="encrypted-media; fullscreen; microphone; screen-wake-lock"/></div>;
 if(!youtubeId)return <div className="canopyVideoPlaceholder"><PlayCircle/><div><b>Module video slot</b><span>The module video will appear here when WOMATE publishes it.</span></div></div>;
 return <div className="canopyVideo"><iframe src={`https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0&modestbranding=1`} title={title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen/></div>
}

function Lesson({moduleId,lessonId,progress,session,reload,tester=false}){
 const[showComplete,setShowComplete]=useState(false);
 const[started,setStarted]=useState(false);
 useEffect(()=>setStarted(false),[moduleId,lessonId]);
 const[reading,setReading]=useState('idle');const readingRun=useRef(0);
 useEffect(()=>{readingRun.current++;setReading('idle');try{window.speechSynthesis?.cancel()}catch{};return()=>{readingRun.current++;try{window.speechSynthesis?.cancel()}catch{}}},[moduleId,lessonId,started]);
 const m=modules.find(x=>x.id===moduleId);
 if(!m)return <main className="canopyLockedModule"><Lock/><h1>Module not found.</h1><p>Return to the course and choose an available module.</p><button className="canopySecondary" onClick={()=>go('/canopy/course/she-leads')}>Back to course</button></main>;
 if(!tester&&!canopyModuleIsOpen(m))return <main className="canopyLockedModule"><Lock/><h1>This module opens with the cohort.</h1><p>Canopy releases learning week by week so everyone moves through the programme together. This module opens {canopyModuleOpenLabel(m)}.</p><button className="canopySecondary" onClick={()=>go('/canopy/course/she-leads')}>Back to course</button></main>;
 const index=m.lessons.findIndex(x=>x.id===lessonId);
 if(index<0)return <main className="canopyLockedModule"><BookOpen/><h1>Lesson not found.</h1><p>Return to the module and choose an available lesson.</p><button className="canopySecondary" onClick={()=>go('/canopy/course/she-leads')}>Back to course</button></main>;
 const lesson=m.lessons[index];const done=progress.some(x=>x.lesson_id===lesson.id&&x.completed);const next=m.lessons[index+1];const prev=m.lessons[index-1];const moduleVideoUrl=m.videoUrl||((String(m.number||m.id).padStart(2,'0')==='03'||/Climate Advocacy & Digital Innovation/i.test(m.title||''))?'https://share.synthesia.io/embeds/videos/d4b0cb1a-e969-492d-8818-7a7b305fd3f8':'');
 const complete=async()=>{if(!tester&&!done){await markLesson(session,lesson.id,m.id,true);await reload();}if(next)go(`/canopy/course/she-leads/${m.id}/${next.id}`);else setShowComplete(true)};
 const canListen=started&&isLongLesson(lesson)&&typeof window!=='undefined'&&'speechSynthesis' in window&&typeof window.SpeechSynthesisUtterance==='function';
 const toggleReadAloud=()=>{
  if(!canListen)return;
  if(reading==='playing'){window.speechSynthesis.pause();setReading('paused');return}
  if(reading==='paused'){readingRun.current++;window.speechSynthesis.cancel();setReading('idle');return}
  const token=++readingRun.current;window.speechSynthesis.cancel();
  const text=[lesson.title,...(lesson.body||[]),lesson.takeaway?`Key takeaway. ${lesson.takeaway}`:''].filter(Boolean).join(' ');
  const utterance=new SpeechSynthesisUtterance(text);
  const voices=window.speechSynthesis.getVoices?.()||[];
  utterance.voice=voices.find(v=>/^en[-_]GB/i.test(v.lang||'')&&/natural|google|microsoft|daniel|serena/i.test(v.name||''))||voices.find(v=>/^en[-_]GB/i.test(v.lang||''))||voices.find(v=>/^en/i.test(v.lang||''))||null;
  utterance.rate=.94;utterance.pitch=1;utterance.volume=1;
  utterance.onend=utterance.onerror=()=>{if(token===readingRun.current)setReading('idle')};
  setReading('playing');window.speechSynthesis.speak(utterance);
 };
 return <main className="canopyLesson clf-lesson"><div className="canopyLessonCrumb"><button onClick={()=>go('/canopy/course/she-leads')}><ArrowLeft/> Course</button><span>Module {m.number}</span></div><div className="canopyLessonLayout clf-layout"><article>{!started&&<><LessonHero onStart={()=>{setStarted(true);window.scrollTo(0,0)}} moduleId={String(m.number||m.id).padStart(2,'0')} moduleTitle={m.title} lesson={lesson} index={index} lessonCount={totalLessons} completedCount={progress.filter(x=>x.completed).length}/><LessonStepper lessons={m.lessons} currentId={lesson.id} completed={id=>progress.some(x=>x.lesson_id===id&&x.completed)} onLesson={id=>go(`/canopy/course/she-leads/${m.id}/${id}`)} onQuiz={()=>go(`/canopy/course/she-leads/${m.id}/quiz`)}/></>}<ProgressiveLesson lessonKey={lesson.id} started={started} heading={lesson.title} readerTools={canListen?<button type="button" className="canopyReadAloud" onClick={toggleReadAloud} aria-label={reading==='playing'?'Pause reading':reading==='paused'?'Stop reading':'Read aloud'} title={reading==='playing'?'Pause reading':reading==='paused'?'Stop reading':'Read aloud'}>{reading==='playing'?<Pause size={18} aria-hidden="true"/>:reading==='paused'?<Square size={18} aria-hidden="true"/>:<Volume2 size={20} aria-hidden="true"/>}</button>:null} onBack={()=>{setStarted(false);window.scrollTo(0,0)}} finalAction={<button className="clf-start" type="button" onClick={complete}>{tester||done?'Continue':'Complete lesson'} <ArrowRight size={18}/></button>}>{lesson.body.map((p,i)=><p key={i}>{p}</p>)}<div className="canopyTakeaway"><Leaf/><div><span>KEY TAKEAWAY</span><p>{lesson.takeaway}</p></div></div><CanopyLessonActivity moduleId={m.id} lessonId={lesson.id}/></ProgressiveLesson></article></div>{showComplete&&<CanopyModuleComplete module={m} onClose={()=>setShowComplete(false)}/>}</main>
}

function Quiz({moduleId,session,tester=false}){
 const m=modules.find(x=>x.id===moduleId);
 if(!m)return <main className="canopyLockedModule"><Lock/><h1>Module not found.</h1><button className="canopySecondary" onClick={()=>go('/canopy/course/she-leads')}>Back to course</button></main>;
 if(!tester&&!canopyModuleIsOpen(m))return <main className="canopyLockedModule"><Lock/><h1>This module opens with the cohort.</h1><p>Knowledge checks become available with their scheduled module.</p><button className="canopySecondary" onClick={()=>go('/canopy/course/she-leads')}>Back to course</button></main>;
 const[answers,setAnswers]=useState({});
 const[result,setResult]=useState(null);
 const[missing,setMissing]=useState([]);
 const[isSubmitting,setIsSubmitting]=useState(false);
 const submit=async e=>{
  e.preventDefault();
  if(isSubmitting)return;
  const unanswered=m.quiz.map((_,i)=>i).filter(i=>answers[i]===undefined||answers[i]==='');
  if(unanswered.length){setMissing(unanswered);return;}
  setMissing([]);
  setIsSubmitting(true);
  primeCanopyFeedbackAudio();
  let score=0;
  m.quiz.forEach((q,i)=>{if(Number(answers[i])===q.answer)score++});
  try{
   await saveQuiz(session,m.id,score,m.quiz.length);
   setResult({score,total:m.quiz.length});
   if(score===m.quiz.length)playCanopyCorrectSound();else playCanopyErrorSound();
  }catch(err){console.error('Canopy quiz save failed:',err);setMissing(['save']);}
  finally{setIsSubmitting(false);}
 };
 const retry=()=>{setAnswers({});setMissing([]);setResult(null);};
 return <main className="canopyQuiz"><button className="canopyBack" onClick={()=>go(`/canopy/course/she-leads/${m.id}/${m.lessons[m.lessons.length-1].id}`)}><ArrowLeft/> Back to module</button><section><span className="canopyEyebrow">MODULE {m.number} · KNOWLEDGE CHECK</span><h1>{m.title}</h1><p>{result?'Your knowledge check is complete. Review your result or choose Retry Quiz.':'Check your understanding. Answer every question before submitting.'}</p>{result?<div className="canopyQuizResult" role="status"><strong>{result.score}/{result.total}</strong><div><h3>{result.score===result.total?'Strong work.':'Keep building the foundation.'}</h3><p>{result.score===result.total?'You answered every question correctly.':'Review any concepts you missed, then try again when ready.'}</p><button className="canopySecondary" type="button" onClick={retry}>Retry Quiz</button><button className="canopyTextBtn" type="button" onClick={()=>go('/canopy/assignments')}>Go to assignments <ArrowRight/></button></div></div>:<form onSubmit={submit} noValidate>{m.quiz.map((q,i)=><fieldset key={q.q} aria-invalid={missing.includes(i)}><legend>{i+1}. {q.q}</legend>{q.options.map((o,j)=><label key={o}><input type="radio" name={`q${i}`} value={j} checked={String(answers[i])===String(j)} onChange={e=>{setAnswers(prev=>({...prev,[i]:e.target.value}));setMissing(prev=>prev.filter(x=>x!==i));}}/><span>{o}</span></label>)}{missing.includes(i)&&<p role="alert">Please answer this question before submitting.</p>}</fieldset>)}{missing.includes('save')&&<p role="alert">Your result could not be saved. Please try again.</p>}<button className="canopyPrimary" type="submit" disabled={isSubmitting}>{isSubmitting?'Saving result…':'Check answers'}</button></form>}</section></main>
}

function Progress({progress,submissions=[]}){
 const done=new Set(progress.filter(x=>x.completed).map(x=>x.lesson_id));const completed=done.size;const pct=Math.round(completed/totalLessons*100);
 const submittedModuleIds=new Set(submissions.map(s=>s.module_id||String(s.week_key||'').replace('module-','')).filter(Boolean));
 return <main className="canopyProgressPage"><div className="canopyPageHead"><h1>Progress</h1></div><section className="canopyProgressHero"><div><strong>{pct}%</strong><span>lesson completion</span></div><div><strong>{completed}/{totalLessons}</strong><span>lessons</span></div><div><strong>{submittedModuleIds.size}/{modules.length}</strong><span>assignments submitted</span></div></section><CanopyJourneyMap progress={progress} compact/><section className="canopyProgressModules">{modules.map(m=>{const n=m.lessons.filter(l=>done.has(l.id)).length;const mp=Math.round(n/m.lessons.length*100);return <article key={m.id}><span>{m.number}</span><div><h3>{m.title}</h3><div className="canopyLine"><span style={{width:`${mp}%`}}/></div><small>{n}/{m.lessons.length} lessons · {submittedModuleIds.has(m.id)?'assignment submitted':'assignment pending'}</small></div><strong>{mp}%</strong></article>})}</section><CanopyReflectionTimeline/></main>
}

function Resources(){return <main className="canopyResources"><div className="canopyPageHead"><span className="canopyEyebrow">LIBRARY</span><h1>Resources</h1></div><section>{resources.map(r=><a key={r.url} href={r.url} target="_blank" rel="noreferrer"><FileText/><div><small>{r.type}</small><h3>{r.title}</h3></div><ArrowRight/></a>)}</section></main>}

function Profile({viewer,onReload}){
 const p=viewer.profile||{};
 const initialName=p.full_name||viewer.user?.user_metadata?.full_name||'';
 const initialCountry=p.country||viewer.user?.user_metadata?.country||'';
 const[name,setName]=useState(initialName);
 const[country,setCountry]=useState(initialCountry);
 const[theme,setTheme]=useState(()=>getCanopyTheme());
 const[profileSection,setProfileSection]=useState('account');
 const[reducedMotion,setReducedMotion]=useState(()=>{try{return localStorage.getItem('canopy_reduced_motion')==='true'}catch{return false}});
 useEffect(()=>{document.documentElement.dataset.canopyReducedMotion=reducedMotion?'true':'false'},[reducedMotion]);
 const[busy,setBusy]=useState('');
 const[msg,setMsg]=useState('');
 const[deletion,setDeletion]=useState(null);
 const[confirmDelete,setConfirmDelete]=useState('');
 const[avatarPath,setAvatarPath]=useState('');
 const[avatarPreview,setAvatarPreview]=useState('');
 const[talent,setTalent]=useState({discoverable:false,collaboration_open:false,mentor_available:false,headline:'',climate_interests:[],completed_modules:0,alumni:false});
 const[talentLoaded,setTalentLoaded]=useState(false);

 useEffect(()=>{
   let live=true;
   getOwnCanopyDeletionRequest(viewer.session).then(x=>{if(live)setDeletion(x)}).catch(()=>{});
   reconcileOwnCanopyProfilePhoto(viewer.session).catch(()=>null).then(()=>getCanopyTalentNetwork(viewer.session)).then(x=>{if(live){const me=x?.me||{};const p=me.avatar_path||'';setAvatarPath(p);setAvatarPreview(p?`${canopyProfilePhotoUrl(p)}?v=${Date.now()}`:'');setTalent({discoverable:!!me.discoverable,collaboration_open:!!me.collaboration_open,mentor_available:!!me.mentor_available,headline:me.headline||'',climate_interests:Array.isArray(me.climate_interests)?me.climate_interests:[],completed_modules:Number(me.completed_modules||0),alumni:!!me.alumni});setTalentLoaded(true)}}).catch(()=>{if(live)setTalentLoaded(true)});
   return()=>{live=false};
 },[viewer?.session?.access_token]);

 async function compressProfilePhoto(file){if(!file?.type?.startsWith('image/'))throw new Error('Choose a JPG, PNG or WebP image.');if(file.size>8*1024*1024)throw new Error('Choose an image smaller than 8 MB.');const bitmap=await createImageBitmap(file),side=Math.min(bitmap.width,bitmap.height),sx=(bitmap.width-side)/2,sy=(bitmap.height-side)/2,canvas=document.createElement('canvas');canvas.width=400;canvas.height=400;canvas.getContext('2d',{alpha:false}).drawImage(bitmap,sx,sy,side,side,0,0,400,400);bitmap.close?.();let quality=.82,blob=null;do{blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/webp',quality));quality-=.1}while(blob&&blob.size>390000&&quality>=.42);if(!blob||blob.size>409600)throw new Error('Could not compress this photo enough. Try another image.');return blob}
 async function changeProfilePhoto(e){const file=e.target.files?.[0];e.target.value='';if(!file)return;setBusy('photo');setMsg('');try{const blob=await compressProfilePhoto(file),result=await uploadOwnCanopyProfilePhoto(viewer.session,blob);setAvatarPath(result.avatar_path);setAvatarPreview(result.url);setMsg('Profile photo saved successfully. It will persist after refresh and appear in Talent Discovery when your approved profile is ready.')}catch(err){setMsg(err?.message||'Could not update your profile photo.')}finally{setBusy('')}}
 async function removeProfilePhoto(){setBusy('photo');setMsg('');try{await removeOwnCanopyProfilePhoto(viewer.session);setAvatarPath('');setAvatarPreview('');setMsg('Profile photo removed. Your initials will be shown instead.')}catch(err){setMsg(err?.message||'Could not remove your profile photo.')}finally{setBusy('')}}
 async function savePublicProfile(e){
   e.preventDefault();
   setBusy('talent');setMsg('');
   try{
     const interests=String((talent.climate_interests||[]).join(',')).split(',').map(v=>v.trim()).filter(Boolean).slice(0,8);
     await saveCanopyTalentSettings(viewer.session,{discoverable:!!talent.discoverable,mentorAvailable:!!talent.mentor_available,collaborationOpen:!!talent.collaboration_open,headline:String(talent.headline||'').trim(),interests});
     setTalent(t=>({...t,headline:String(t.headline||'').trim(),climate_interests:interests}));
     setMsg('Public profile updated.');
   }catch(err){setMsg(err?.message||'Could not update your public profile.')}
   finally{setBusy('')}
 }
 async function saveProfile(e){
   e.preventDefault();
   setBusy('profile');setMsg('');
   try{
     const result=await updateOwnCanopyProfile(viewer.session,{fullName:name,country});
     setName(result?.full_name||name.trim());
     setCountry(result?.country||country.trim());
     setMsg(result?.changed===false?'Your profile is already up to date.':'Profile updated successfully.');
     await onReload?.();
   }catch(err){setMsg(err?.message||'Could not update your profile.')}
   finally{setBusy('')}
 }

 function changeTheme(){
   const next=theme==='dark'?'light':'dark';
   applyCanopyTheme(next);
   setTheme(next);
   setMsg(`${next==='dark'?'Dark':'Light'} mode is on.`);
 }

 async function requestDeletion(){
   if(confirmDelete!=='DELETE'){setMsg('Type DELETE exactly to confirm the account deletion request.');return}
   setBusy('delete');setMsg('');
   try{
     const result=await requestOwnCanopyAccountDeletion(viewer.session);
     setDeletion({status:'requested',requested_at:new Date().toISOString()});
     setMsg(result?.message||'Deletion request submitted.');
     setTimeout(async()=>{await signOut();go('/canopy/login')},900);
   }catch(err){setMsg(err?.message||'Could not submit the deletion request.')}
   finally{setBusy('')}
 }

 const pending=deletion?.status==='requested';
 const role=p.role||'learner';
 const participantEditable=['learner','tester'].includes(role);
 const canRequestDeletion=role==='learner';
 const courseActive=viewer.runtimeCohort?viewer.runtimeCohort.membership_status==='active':viewer.enrollments?.some(e=>e.status==='active');
 const initials=(name||viewer.user?.email||'C').split(/\s+/).filter(Boolean).slice(0,2).map(x=>x[0]).join('').toUpperCase();

 return <main className="canopyProfile canopyProfileSettings canopyProfileModern">
  <header className="canopyProfilePageHead">
   <div>
    
    <h1>Account settings</h1>
    <p></p>
   </div>
   <div className="canopyProfilePageStatus">
    <span className={courseActive?'isActive':'isWaiting'}><span className="canopyStatusDot"/>{courseActive?'Course access active':'Awaiting course access'}</span>
   </div>
  </header>

  <div className="canopyProfileShell">
   <aside className="canopyProfileRail">
    <div className="canopyProfileIdentityModern">
     <div className="canopyProfileAvatar canopyProfileAvatarPhoto" aria-hidden="true">{avatarPreview?<img src={avatarPreview} alt=""/>:initials}</div>
     <div className="canopyProfileIdentityText">
      <h2>{name||'Your profile'}</h2>
      <p>{viewer.user?.email}</p>
     </div>
    </div>
    <div className="canopyProfileRailMeta">
     <div><small>ACCOUNT</small><strong><ShieldCheck size={15}/>{role==='tester'?'Tester':'Participant'}</strong></div>
     <div><small>COUNTRY</small><strong><Globe2 size={15}/>{country||'Not set'}</strong></div>
    </div>
    
   </aside>

   <div className="canopyProfileMain">
    <nav className="canopyProfileSectionNav canopyProfileSegmented" aria-label="Account settings sections">{[['account','Account'],['security','Security'],['talent','Talent'],['accessibility','Accessibility']].map(([key,label])=><button key={key} type="button" className={profileSection===key?'is-selected':''} aria-current={profileSection===key?'page':undefined} onClick={()=>setProfileSection(key)}>{label}</button>)}</nav>
    {profileSection==='account'&&<><h2 id="canopy-account" className="canopyProfileGroupHeading">Account & Preferences</h2>
    <form className="canopyProfileSection" onSubmit={saveProfile}>
     <div className="canopyProfileSectionHead">
      <div><h2>Personal information</h2></div>
     </div>
     <div className="canopyProfileFields">
      <label>Full name
       <input required minLength="2" maxLength="120" value={name} disabled={!participantEditable}
        onChange={e=>setName(e.target.value)} autoComplete="name"/>
       
      </label>
      <label>Country
       <div className="canopyFieldWithIcon"><Globe2 size={17}/><input required minLength="2" maxLength="80" value={country} disabled={!participantEditable}
        onChange={e=>setCountry(e.target.value)} autoComplete="country-name" placeholder="Your country"/></div>
       
      </label>
     </div>
     <div className="canopyInlineSetting canopyInlineSettingReadOnly">
      <div className="canopyInlineSettingLabel"><Mail size={17}/><div><b>Email address</b><span>{viewer.user?.email}</span></div></div>
      <small>Sign-in email</small>
     </div>
     {participantEditable?<div className="canopySettingsActions"><button className="canopyPrimary" disabled={busy==='profile'||!name.trim()||!country.trim()}>{busy==='profile'?'Saving changes…':'Save changes'}</button></div>:<p className="canopySettingsNote">Profile detail editing is reserved for participant accounts. Contact WOMATE Support if this operational account needs a correction.</p>}
    </form>

    <section className="canopyProfileSection">
     <div className="canopyProfileSectionHead">
      <div><h2>Programme access</h2><p></p></div>
     </div>
     <div className="canopyProfileAccessRows">
      <div><span>Account type</span><strong>{role==='tester'?'Tester':'Participant'}</strong></div>
      <div><span>Course access</span><strong className={courseActive?'isActive':'isWaiting'}>{courseActive?'Active':'Not active'}</strong></div>
     </div>
    </section>

    {canRequestDeletion&&<section className="canopyProfileSection canopyProfileDangerSection">
     <div className="canopyProfileSectionHead">
      <div><h2>Delete account</h2><p></p></div>
     </div>
     {pending
      ? <div className="canopyDeletionPending"><b>Deletion requested</b><span>Your request is awaiting WOMATE review.</span></div>
      : <div className="canopyDeleteControls canopyDeleteControlsModern">
        <label><span className="canopyDeleteInstruction">Type <b>DELETE</b> to confirm</span>
         <input value={confirmDelete} onChange={e=>setConfirmDelete(e.target.value)} placeholder="DELETE" autoComplete="off"/>
        </label>
        <button type="button" className="canopyDangerButton" disabled={busy==='delete'||confirmDelete!=='DELETE'} onClick={requestDeletion}>
         {busy==='delete'?'Submitting…':'Request deletion'}
        </button>
       </div>
     }
    </section>}
    </>} {profileSection==='security'&&<><h2 id="canopy-security" className="canopyProfileGroupHeading">Sign-in & Security</h2>
    <section className="canopyProfileSection"><div className="canopyProfileSectionHead"><div><h2>Sign-in details</h2><p>Sign-in email: {viewer.user?.email}</p></div></div><button type="button" className="canopySecondary" onClick={async()=>{try{await requestPasswordReset(viewer.user?.email||'');setMsg('If this account can receive password-reset email, check your inbox for the recovery link.')}catch(err){setMsg(err?.message||'Could not send the recovery link.')}}}>Send password-reset link</button></section>
    <CanopyMfaSettings/>
    </>} {profileSection==='talent'&&<><h2 id="canopy-talent" className="canopyProfileGroupHeading">Talent Visibility</h2>
    {participantEditable&&<form className="canopyProfileSection canopyPublicProfileSection" onSubmit={savePublicProfile}>
     <div className="canopyProfileSectionHead">
      <div><h2>Public Profile & Talent Network</h2><p>Control how you appear to other verified She Leads participants. </p></div>
     </div>
     <div className="canopyPublicProfilePhotoRow">
      <div className="canopyProfileAvatar canopyProfileAvatarPhoto" aria-hidden="true">{avatarPreview?<img src={avatarPreview} alt=""/>:initials}</div>
      <div className="canopyPublicProfilePhotoCopy"><b>Profile photo</b><span></span><div className="canopyPublicProfilePhotoButtons"><label className="canopyPhotoButton"><Camera size={15}/><span>{busy==='photo'?'Processing...':avatarPath?'Change photo':'Add profile photo'}</span><input type="file" accept="image/jpeg,image/png,image/webp" disabled={busy==='photo'} onChange={changeProfilePhoto}/></label>{avatarPath&&<button type="button" className="canopyPhotoRemove" disabled={busy==='photo'} onClick={removeProfilePhoto}><Trash2 size={14}/> Remove photo</button>}</div></div>
     </div>
     <div className="canopyPublicProfileToggles">
      <label><input type="checkbox" checked={!!talent.discoverable} disabled={!talentLoaded||busy==='talent'} onChange={e=>setTalent(t=>({...t,discoverable:e.target.checked}))}/><span><b>Show me in the participant directory</b></span></label>
      <label><input type="checkbox" checked={!!talent.collaboration_open} disabled={!talentLoaded||busy==='talent'} onChange={e=>setTalent(t=>({...t,collaboration_open:e.target.checked}))}/><span><b>Open to collaboration</b></span></label>
     </div>
     <div className="canopyProfileFields">
      <label>Professional headline
       <input maxLength="120" value={talent.headline||''} disabled={!talentLoaded||busy==='talent'} onChange={e=>setTalent(t=>({...t,headline:e.target.value}))} placeholder="Climate advocate, researcher, circular economy builder..."/>
       <small>This is the short description shown below your name in the participant directory.</small>
      </label>
      <label>Climate interests
       <input value={(talent.climate_interests||[]).join(', ')} disabled={!talentLoaded||busy==='talent'} onChange={e=>setTalent(t=>({...t,climate_interests:e.target.value.split(',').map(v=>v.trim())}))} placeholder="Adaptation, climate justice, waste, policy"/>
       <small>Separate interests with commas. Up to 8 interests are saved as directory tags.</small>
      </label>
     </div>
     <div className="canopyPublicProfilePreview"><small>DIRECTORY PREVIEW</small><div><div className="canopyProfileAvatar canopyProfileAvatarPhoto">{avatarPreview?<img src={avatarPreview} alt=""/>:initials}</div><div><b>{name||'Your name'}</b><span>{country||'Country not set'}</span><p>{talent.headline||'Verified WOMATE Canopy participant'}</p></div></div>{(talent.climate_interests||[]).filter(Boolean).length>0&&<div className="canopyPublicProfileTags">{(talent.climate_interests||[]).filter(Boolean).slice(0,5).map((x,i)=><span key={`${x}-${i}`}>{x}</span>)}</div>}</div>
     <div className="canopySettingsActions"><button className="canopyPrimary" disabled={!talentLoaded||busy==='talent'}>{busy==='talent'?'Saving public profile...':'Save public profile'}</button><button type="button" className="canopySecondary" onClick={()=>go('/canopy/talent')}>View Talent Network</button></div>
    </form>}

    </>} {profileSection==='accessibility'&&<><h2 id="canopy-accessibility" className="canopyProfileGroupHeading">Accessibility</h2>
    <section className="canopyProfileSection canopyProfileSectionRow">
     <div className="canopyProfileSectionHead">
      <div><h2>Appearance</h2><p>Choose how Canopy looks on this device.</p></div>
     </div>
     <button type="button" className="canopyThemeSwitch canopyThemeSwitchModern" role="switch" aria-checked={theme==='dark'} onClick={changeTheme}>
      <span className="canopyThemeModeIcon">{theme==='dark'?<Moon size={17}/>:<Sun size={17}/>}</span>
      <span className="canopyThemeModeCopy"><b>{theme==='dark'?'Dark':'Light'}</b><small>mode</small></span>
      <span className="canopyThemeSwitchTrack"><span/></span>
     </button>
     <label className="canopyAccessibilityToggle"><input type="checkbox" checked={reducedMotion} onChange={e=>{const value=e.target.checked;setReducedMotion(value);try{localStorage.setItem('canopy_reduced_motion',String(value))}catch{}}}/><span><b>Reduce animations</b><small>Minimise transitions and moving effects on this device.</small></span></label>
    </section></>}


   </div>
  </div>

  {msg&&<p className="canopyProfileToast" role="status" aria-live="polite">{msg}</p>}
 </main>
}
function scopeAdminSnapshotByCohort(snapshot,cohort){
 if(!snapshot||!cohort||cohort.cohort_key===LEGACY_CANOPY_COHORT)return snapshot;
 const key=cohort.cohort_key;
 const ids=new Set((cohort.member_ids||[]).map(String));
 const keep=(rows,userKey='user_id')=>(rows||[]).filter(x=>ids.has(String(x?.[userKey]||'')));
 const submissions=[];
 const submissionIds=new Set(submissions.map(x=>String(x.id)));
 return {...snapshot,
  profiles:keep(snapshot.profiles),
  enrollments:(cohort.memberships||[]).map(x=>({...x,cohort_key:key})),
  progress:[],
  submissions,
  actions:keep(snapshot.actions,'learner_id').filter(x=>x.cohort_key===key),
  certificates:keep(snapshot.certificates).filter(x=>x.cohort_key===key),
  withdrawals:[],
  spotlight:{
   nominations:(snapshot.spotlight?.nominations||[]).filter(x=>submissionIds.has(String(x.submission_id))),
   weekly:[],
   recognition_assets:[],
   media_queue:(snapshot.spotlight?.media_queue||[]).filter(x=>submissionIds.has(String(x.submission_id)))
  }
 };
}
function ManagerNotice({children}){return children?<p className="canopyFormMsg" role="status">{children}</p>:null}
function ManagerOperations({snapshot,session,onLoad,onReload,viewer,view='overview',cohort=null}){
 useEffect(()=>{if(!snapshot?.dataError)onLoad?.()},[view,cohort?.cohort_key,session?.user?.id,session?.access_token,Boolean(snapshot)]);
 const [commFilter,setCommFilter]=useState(()=>communicationCategory()==='admissions'?'warnings':communicationCategory());
 useEffect(()=>{if(view==='communications')setCommFilter(communicationCategory()==='admissions'?'warnings':communicationCategory())},[view,cohort?.cohort_key]);
 useEffect(()=>{if(view!=='communications')return;const sync=()=>setCommFilter(communicationCategory()==='admissions'?'warnings':communicationCategory());window.addEventListener('hashchange',sync);window.addEventListener('womate:navigate',sync);return()=>{window.removeEventListener('hashchange',sync);window.removeEventListener('womate:navigate',sync)}},[view]);
 const[busy,setBusy]=useState('');const[msg,setMsg]=useState('');const[form,setForm]=useState({learner_id:'',action_type:'reminder',subject:'',message:'',audience:'individual',week_key:'all'});const[accessFilter,setAccessFilter]=useState('all');const[accessLimit,setAccessLimit]=useState(50);const[reviewLimit,setReviewLimit]=useState(30);const[cleanupStatuses,setCleanupStatuses]=useState([]);const[reviewFilter,setReviewFilter]=useState('all');const[reviewModule,setReviewModule]=useState('all');const[reviewQuery,setReviewQuery]=useState('');const[reviewAttemptFilter,setReviewAttemptFilter]=useState('recent');const[reviewDrafts,setReviewDrafts]=useState({});const[spotlightWeek,setSpotlightWeek]=useState('module-01');const[spotlightCategory,setSpotlightCategory]=useState('emerging_leadership');const[spotlightNote,setSpotlightNote]=useState('');const[spotlightReviewSource,setSpotlightReviewSource]=useState('all');const[spotlightOutcome,setSpotlightOutcome]=useState('all');const[spotlightCommentType,setSpotlightCommentType]=useState('all');const[spotlightLovedOnly,setSpotlightLovedOnly]=useState(false);const[spotlightMediaQuery,setSpotlightMediaQuery]=useState('');const[spotlightMediaFilter,setSpotlightMediaFilter]=useState('all');const[spotlightMediaNotes,setSpotlightMediaNotes]=useState({});const[spotlightInspect,setSpotlightInspect]=useState(null);const[spotlightPage,setSpotlightPage]=useState(0),[spotlightQuery,setSpotlightQuery]=useState('');
 useEffect(()=>{if(view!=='access'||!session?.access_token||!snapshot?.loaded)return;let mounted=true;if(cohort?.cohort_key&&cohort.cohort_key!==LEGACY_CANOPY_COHORT){setCleanupStatuses([]);return()=>{mounted=false}}getCanopyC2StatusIndex(session).then(data=>{if(mounted)setCleanupStatuses(Array.isArray(data)?data:[])}).catch(()=>{if(mounted){setCleanupStatuses([]);setMsg('Could not load deletion status. Refresh to try again.')}});return()=>{mounted=false}},[view,session?.access_token,snapshot,cohort?.cohort_key]);
 useEffect(()=>setAccessLimit(50),[accessFilter,cohort?.cohort_key]);
 useEffect(()=>setReviewLimit(30),[reviewFilter,reviewModule,reviewQuery,reviewAttemptFilter]);
 const receivedSnapshot=snapshot;
 const [paragraphState,setParagraphState]=useState({key:'',items:{},error:''});const[paragraphRetry,setParagraphRetry]=useState(0);
 snapshot=snapshot||{profiles:[],enrollments:[],progress:[],submissions:[],actions:[],certificates:[],withdrawals:[],spotlight:{}};

 const learners=snapshot.profiles.filter(p=>p.role==='learner');
 const learnerById=new Map(learners.map(p=>[p.user_id,p]));
 const actions=snapshot.actions||[];
 const enrollmentById=new Map();for(const e of snapshot.enrollments||[])if(!enrollmentById.has(e.user_id))enrollmentById.set(e.user_id,e);const enrolFor=id=>enrollmentById.get(id);
 const nameFor=id=>learnerById.get(id)?.full_name||'Learner';
 const trueAdmin=viewer?.profile?.role==='admin';
 const cohortKey=cohort?.cohort_key||LEGACY_CANOPY_COHORT;
 const legacyCohort=cohortKey===LEGACY_CANOPY_COHORT;
 const canRunReviewAudit=trueAdmin||viewer?.profile?.role==='manager'||viewer?.staffAccess?.role==='programme_manager';
 const withdrawnById=new Map((snapshot.withdrawals||[]).filter(w=>w.active).map(w=>[w.user_id,w]));const withdrawalFor=id=>withdrawnById.get(id);
 const cleanupById=new Map(cleanupStatuses.map(x=>[x.user_id,x]));
 const accessStateOf=p=>{if(legacyCohort&&cleanupById.has(p.user_id))return cleanupById.get(p.user_id).status;const e=enrolFor(p.user_id);if(!legacyCohort){if(e?.status==='withdrawn')return'withdrawn';return e?.status==='active'?'active':'pending'}const withdrawn=Boolean(withdrawalFor(p.user_id));if(withdrawn)return 'withdrawn';return e?.status==='active'?'active':'pending'};
 const deletedRows=(legacyCohort?cleanupStatuses:[]).filter(x=>x.status==='deleted'&&!learners.some(p=>p.user_id===x.user_id)).map(x=>({user_id:x.user_id,full_name:x.full_name||x.email||'Deleted learner',country:'—'}));
 const accessAllRows=view==='access'?[...learners,...deletedRows]:[];
 const accessCounts=Object.fromEntries(['all','active','pending','withdrawn','unenrolled','deleted'].map(k=>[k,k==='all'?accessAllRows.length:accessAllRows.filter(p=>accessStateOf(p)===k).length]));
 const accessRows=accessAllRows.filter(p=>accessFilter==='all'||accessStateOf(p)===accessFilter);
 const visibleAccessRows=accessRows.slice(0,accessLimit);
 const activate=async(id,status)=>{setBusy(id);setMsg('');try{if(legacyCohort)await setLearnerEnrollmentStatus(session,id,status);else await setAdminCohortMembership(session,{userId:id,cohortKey,status:status==='active'?'active':'paused'});setMsg(status==='active'?'Learner access activated.':'Learner access paused.');await onReload?.()}catch(e){setMsg(e.message)}finally{setBusy('')}};
 const withdraw=async id=>{if(!trueAdmin)return;if(!await confirmCanopy('Withdraw this learner from the selected Canopy cohort? Their cohort record will be retained.'))return;setBusy(id);setMsg('');try{if(legacyCohort)await withdrawCanopyLearner(session,id,'Withdrawn by WOMATE Admin.');else await setAdminCohortMembership(session,{userId:id,cohortKey,status:'withdrawn'});setMsg('Learner withdrawn from the selected cohort.');await onReload?.()}catch(e){setMsg(e.message)}finally{setBusy('')}};
 const restore=async id=>{if(!trueAdmin)return;setBusy(id);setMsg('');try{if(legacyCohort)await restoreCanopyLearnerEligibility(session,id);else await setAdminCohortMembership(session,{userId:id,cohortKey,status:'paused'});setMsg('Withdrawal block removed. The learner remains paused until WOMATE Admin activates access again.');await onReload?.()}catch(e){setMsg(e.message)}finally{setBusy('')}};
 const bulkRecipientIds=(audience,weekKey='all')=>{
  const eligible=learners.filter(p=>!withdrawalFor(p.user_id));
  if(audience==='all')return eligible.map(p=>p.user_id);
  const submissions=(snapshot.submissions||[]).filter(s=>weekKey==='all'||s.week_key===weekKey);
  if(audience==='spotlighted'){
    const ids=new Set();
    for(const n of (snapshot.spotlight?.nominations||[])){
      if(n.status!=='featured'||(weekKey!=='all'&&n.module_id!==weekKey))continue;
      const s=(snapshot.submissions||[]).find(x=>x.id===n.submission_id);if(s)ids.add(s.user_id);
    }
    return eligible.filter(p=>ids.has(p.user_id)).map(p=>p.user_id);
  }
  if(audience==='not_submitted'){
    if(weekKey==='all')return[];
    const submitted=new Set(submissions.map(s=>s.user_id));
    return eligible.filter(p=>!submitted.has(p.user_id)).map(p=>p.user_id);
  }
  const latest=new Map();
  for(const s of submissions){const key=s.user_id+'|'+s.week_key;const prev=latest.get(key);if(!prev||new Date(s.submitted_at)>new Date(prev.submitted_at))latest.set(key,s)}
  const ids=new Set([...latest.values()].filter(s=>audience==='revision_required'?s.assessment_status==='revision_required':audience==='completed'?s.assessment_status==='completed':false).map(s=>s.user_id));
  return eligible.filter(p=>ids.has(p.user_id)).map(p=>p.user_id);
 };
 const audienceCounts=['communications','reminders'].includes(view)?Object.fromEntries(['all','spotlighted','not_submitted','revision_required','completed'].map(a=>[a,bulkRecipientIds(a,form.week_key).length])):{};
 const sendAction=async e=>{e.preventDefault();const actionType=view==='communications'?(commFilter==='reminders'?'reminder':['warning','feedback'].includes(form.action_type)?form.action_type:'warning'):view==='reminders'?'reminder':form.action_type;const bulk=trueAdmin&&form.audience&&form.audience!=='individual';if(!form.subject||(!bulk&&!form.learner_id))return;if(bulk&&form.audience==='not_submitted'&&form.week_key==='all'){setMsg('Choose a module before sending to learners who have not submitted.');return}const count=bulk?bulkRecipientIds(form.audience,form.week_key).length:1;if(bulk&&count<1){setMsg('No learners match this audience.');return}if(bulk&&!await confirmCanopy(`Send this ${actionType} to ${count} learner${count===1?'':'s'}?`))return;setBusy('action');setMsg('');try{if(bulk){const recipients=bulkRecipientIds(form.audience,form.week_key);const result=legacyCohort?await createBulkManagerAction(session,{actionType:actionType,subject:form.subject,message:form.message,audience:form.audience,weekKey:form.week_key}):await createCohortBulkManagerAction(session,{cohortKey,recipientIds:recipients,actionType:actionType,subject:form.subject,message:form.message});const sent=Number(result?.sent||count);setMsg(`Sent to ${sent} learner${sent===1?'':'s'}.`)}else{const extra=actionType==='certificate'?{status:'issued',certificate_code:'WOMATE-SL2-'+Date.now().toString(36).toUpperCase()}:{status:'open'};if(legacyCohort)await createManagerAction(session,{learner_id:form.learner_id,action_type:actionType,subject:form.subject,message:form.message,...extra});else await createCohortManagerAction(session,{cohortKey,learnerId:form.learner_id,actionType:actionType,subject:form.subject,message:form.message,status:extra.status,certificateCode:extra.certificate_code||null});setMsg(actionType==='certificate'?'Certificate action recorded for this cohort.':'Operational message recorded for the selected cohort.')}setForm({learner_id:'',action_type:'reminder',subject:'',message:'',audience:'individual',week_key:'all'});await onReload?.()}catch(e){setMsg(e.message)}finally{setBusy('')}};
 const resolve=async(a,status='resolved')=>{setBusy(a.id);setMsg('');try{await updateManagerAction(session,a.id,{status,resolved_at:new Date().toISOString()});setMsg('Record updated.');await onReload?.()}catch(e){setMsg(e.message)}finally{setBusy('')}};
 const spotlight=snapshot.spotlight||{nominations:[],weekly:[],loves:[]};
 const spotlightNominations=spotlight.nominations||[];
 const spotlightActiveQueue=(()=>{
  const rank={featured:3,shortlisted:2,nominated:1};
  const map=new Map();
  for(const n of spotlightNominations.filter(x=>['nominated','shortlisted','featured'].includes(x.status))){
   const key=`${n.module_id}|${n.user_id||String(n.learner_name||'').trim().toLowerCase()}`;
   const prev=map.get(key);
   if(!prev||rank[n.status]>rank[prev.status]||(rank[n.status]===rank[prev.status]&&new Date(n.created_at||0)>new Date(prev.created_at||0)))map.set(key,n);
  }
  return [...map.values()].sort((a,b)=>{
   const order={nominated:0,shortlisted:1,featured:2};
   return (order[a.status]??9)-(order[b.status]??9)||String(a.learner_name||'').localeCompare(String(b.learner_name||''));
  });
 })();
 const spotlightQueueRows=spotlightActiveQueue.filter(n=>n.module_id===spotlightWeek);
 const spotlightQueueCounts={
  nominated:spotlightQueueRows.filter(n=>n.status==='nominated').length,
  shortlisted:spotlightQueueRows.filter(n=>n.status==='shortlisted').length,
  featured:spotlightQueueRows.filter(n=>n.status==='featured').length
 };
 const spotlightWeekCounts=spotlight.weekly||[];
 const submissionById=new Map((snapshot.submissions||[]).map(s=>[s.id,s]));const spotlightSubmissionFor=n=>submissionById.get(n?.submission_id)||null;
 const spotlightLoves=spotlight.loves||[];
 const spotlightRecognitionAssets=spotlight.recognition_assets||[];
 const spotlightMediaQueue=spotlight.media_queue||[];
 const recognitionForSpotlight=id=>spotlightRecognitionAssets.find(x=>x.spotlight_id===id);
 const spotlightMediaRows=spotlightMediaQueue.filter(x=>x.module_id===spotlightWeek).filter(x=>{const q=spotlightMediaQuery.trim().toLowerCase();const searchOk=!q||String(x.learner_name||'').toLowerCase().includes(q)||String(x.learner_email||'').toLowerCase().includes(q);const status=String(x.media_status||'missing');const filterOk=spotlightMediaFilter==='all'||status===spotlightMediaFilter;return searchOk&&filterOk});
 const spotlightMediaCounts={all:spotlightMediaQueue.filter(x=>x.module_id===spotlightWeek).length,missing:spotlightMediaQueue.filter(x=>x.module_id===spotlightWeek&&x.media_status==='missing').length,received:spotlightMediaQueue.filter(x=>x.module_id===spotlightWeek&&x.media_status==='received').length,approved:spotlightMediaQueue.filter(x=>x.module_id===spotlightWeek&&x.media_status==='approved').length,replacement_requested:spotlightMediaQueue.filter(x=>x.module_id===spotlightWeek&&x.media_status==='replacement_requested').length};
 const spotlightCount=Number(spotlightWeekCounts.find(x=>x.module_id===spotlightWeek)?.featured_count||0);
 const spotlightBySubmission=id=>spotlightNominations.filter(x=>x.submission_id===id).sort((a,b)=>new Date(b.created_at||0)-new Date(a.created_at||0));
 const spotlightIsLoved=id=>spotlightLoves.some(x=>x.submission_id===id);
 // Match real heart marks, not individual mojibake characters. Support older
 // feedback that may already have the corrupted heart text saved in the database.
 const hasSpotlightHeart=feedback=>{
  const value=String(feedback||'');
  return /[\u2764\u2665]/u.test(value)||value.includes('Γ¥ñ∩╕Å');
 };
 const spotlightLatestByLearner=(()=>{
  const map=new Map();
  for(const s of (snapshot.submissions||[]).filter(x=>x.week_key===spotlightWeek)){
   const key=s.user_id;
   const prev=map.get(key);
   if(!prev||new Date(s.submitted_at)>new Date(prev.submitted_at))map.set(key,s);
  }
  return [...map.values()]
   .filter(s=>s.review_source==='manual'&&s.assessment_status==='completed'&&hasSpotlightHeart(s.final_feedback||s.manual_feedback))
   .sort((a,b)=>Number(b.final_score||0)-Number(a.final_score||0)||new Date(b.submitted_at)-new Date(a.submitted_at));
 })();
 const featureDirect=async s=>{if(!trueAdmin)return;setBusy('spotlight-'+s.id);setMsg('');try{await adminFeatureCanopySpotlight(session,{submissionId:s.id,category:spotlightCategory,note:spotlightNote});setSpotlightNote('');setMsg('Learner added to this week’s Canopy Spotlight.');await onReload?.()}catch(e){setMsg(e.message)}finally{setBusy('')}};
 const spotlightDecision=async(nominationId,status)=>{if(!trueAdmin)return;setBusy('spotlight-nom-'+nominationId);setMsg('');try{await updateCanopySpotlightDecision(session,nominationId,status);setMsg(status==='featured'?'Spotlight selection updated.':status==='shortlisted'?'Learner removed from the final five and kept shortlisted.':'Spotlight nomination closed.');await onReload?.()}catch(e){setMsg(e.message)}finally{setBusy('')}};
 const toggleLove=async s=>{if(!trueAdmin)return;setBusy('spotlight-love-'+s.id);setMsg('');try{const r=await toggleCanopySpotlightLove(session,s.id);setMsg(r?.loved?'Saved to Love it.':'Removed from Love it.');await onReload?.()}catch(e){setMsg(e.message)}finally{setBusy('')}};
 const reviewSpotlightMedia=async(row,status)=>{if(!trueAdmin||!row?.spotlight_id)return;const note=String(spotlightMediaNotes[row.spotlight_id]||'').trim();if(status==='replacement_requested'&&!note){setMsg('Add a short replacement note so the learner knows what to fix.');return}setBusy('spotlight-media-'+row.spotlight_id);setMsg('');try{await updateCanopySpotlightMediaReview(session,{spotlightId:row.spotlight_id,status,note});setMsg(status==='approved'?'Professional image approved for WOMATE channels.':'Replacement request sent to the learner.');setSpotlightMediaNotes(x=>({...x,[row.spotlight_id]:''}));await onReload?.()}catch(e){setMsg(e.message)}finally{setBusy('')}};
 const sectionTitle={overview:'Operations',access:'Manage cohort',reviews:'Assess submissions',spotlight:'Canopy Spotlight',communications:'Communications',reminders:'Reminders',attendance:'Attendance',certificates:'Certificates',reports:'Reports'}[view]||'Operations';
 const filtered=type=>actions.filter(a=>a.action_type===type);
 const reviewStatuses=[['all','All'],['awaiting_automation','Awaiting automation'],['auto_reviewed','Auto reviewed'],['needs_manual_review','Needs manual review'],['revision_required','Revision required'],['completed','Completed']];
 const reviewStatusOf=s=>{const status=s?.assessment_status;if(status==='revision_required'||status==='needs_manual_review')return status;if(status==='completed'||s?.review_source==='manual')return 'completed';if(s?.auto_score!=null)return 'auto_reviewed';return 'awaiting_automation'};
 const reviewAttemptNo=s=>Math.max(1,Math.min(3,Number(s?.attempt_no||s?.attempt_number||s?.attempt||1)||1));
 // Admin reviews are a current-state queue, not a history table. Keep only the newest
 // attempt for each learner + module so a completed revision replaces the older
 // "Revision required" row while the underlying attempts remain intact for audit/history.
 const reviewCurrentRows=(()=>{const latest=new Map();for(const s of (snapshot.submissions||[])){const key=`${s.user_id||''}|${s.week_key||''}`;const prev=latest.get(key);if(!prev){latest.set(key,s);continue}const attempt=reviewAttemptNo(s),prevAttempt=reviewAttemptNo(prev);const time=new Date(s.submitted_at||0).getTime()||0,prevTime=new Date(prev.submitted_at||0).getTime()||0;if(attempt>prevAttempt||(attempt===prevAttempt&&time>prevTime))latest.set(key,s)}return [...latest.values()].sort((a,b)=>(new Date(b.submitted_at||0).getTime()||0)-(new Date(a.submitted_at||0).getTime()||0))})();
 const moduleReviewRows=reviewModule==='all'?reviewCurrentRows:reviewCurrentRows.filter(s=>s.week_key===reviewModule);
 const moduleReviewHistory=reviewModule==='all'?(snapshot.submissions||[]):(snapshot.submissions||[]).filter(s=>s.week_key===reviewModule);
 const reviewModuleOptions=[['all','All modules'],...CANOPY_ASSIGNMENT_SCHEDULE.map((m,i)=>[m.weekKey,`Module ${String(i+1).padStart(2,'0')}`])];
 const reviewCurrentCounts=Object.fromEntries(reviewStatuses.map(([value])=>[value,value==='all'?moduleReviewRows.length:moduleReviewRows.filter(s=>reviewStatusOf(s)===value).length]));
 const reviewHistoricalCounts=Object.fromEntries(reviewStatuses.map(([value])=>[value,value==='all'?moduleReviewHistory.length:moduleReviewHistory.filter(s=>reviewStatusOf(s)===value).length]));
 const reviewHistoricalManualCompleted=moduleReviewHistory.filter(s=>s.review_source==='manual'&&s.assessment_status==='completed').length;
 // Filter badges describe the current/latest learner queue so clicking a badge matches the rows shown.
 // Historical completed records remain visible separately below.
 const reviewCounts=reviewCurrentCounts;
 const reviewAttemptCounts={recent:moduleReviewRows.length,first:moduleReviewRows.filter(s=>reviewAttemptNo(s)===1).length,second:moduleReviewRows.filter(s=>reviewAttemptNo(s)===2).length,third:moduleReviewRows.filter(s=>reviewAttemptNo(s)===3).length};
 const reviewAttemptFilters=[['recent','Recent'],['first','1st attempt'],['second','2nd attempt'],['third','3rd attempt']];
 const reviewRows=moduleReviewRows.filter(s=>{if(reviewFilter!=='all'&&reviewStatusOf(s)!==reviewFilter)return false;const attempt=reviewAttemptNo(s);if(reviewAttemptFilter==='first'&&attempt!==1)return false;if(reviewAttemptFilter==='second'&&attempt!==2)return false;if(reviewAttemptFilter==='third'&&attempt!==3)return false;const q=reviewQuery.trim().toLowerCase();if(!q)return true;const learner=learnerById.get(s.user_id);return [learner?.full_name,learner?.email,s.learner_name,s.learner_email,s.email,s.week_key].some(v=>String(v||'').toLowerCase().includes(q))});
 const visibleReviewRows=reviewRows.slice(0,reviewLimit);
 const paragraphKey=String(cohortKey)+':'+view+':'+String(snapshot.loadedAt||0);
 const requestedParagraphs=snapshot.evidenceOnDemand?(view==='reviews'?visibleReviewRows.map(s=>s.id):view==='spotlight'&&spotlightInspect?[spotlightInspect.submission_id]:[]):[];
 const paragraphIdsKey=requestedParagraphs.join(',');
 const paragraphs=paragraphState.key===paragraphKey?paragraphState.items:{};
 const paragraphError=paragraphState.key===paragraphKey?paragraphState.error:'';
 const hasParagraph=id=>!snapshot.evidenceOnDemand||Object.prototype.hasOwnProperty.call(paragraphs,id);
 const paragraphFor=s=>snapshot.evidenceOnDemand?(hasParagraph(s.id)?paragraphs[s.id]:''):s.paragraph_response;
 useEffect(()=>{
  if(!snapshot.evidenceOnDemand||!requestedParagraphs.length)return;
  const existing=paragraphState.key===paragraphKey?paragraphState.items:{};
  const missing=requestedParagraphs.filter(id=>!Object.prototype.hasOwnProperty.call(existing,id));
  if(!missing.length)return;
  let live=true;
  setParagraphState({key:paragraphKey,items:existing,error:''});
  getManagerReviewParagraphs(session,missing).then(next=>{if(!live)return;const unresolved=missing.some(id=>!Object.prototype.hasOwnProperty.call(next,id));setParagraphState({key:paragraphKey,items:{...existing,...next},error:unresolved?'Some written responses could not be retrieved. Retry before reviewing.':''})}).catch(err=>{if(live)setParagraphState({key:paragraphKey,items:existing,error:err?.message||'Written responses could not be loaded.'})});
  return()=>{live=false};
 },[paragraphKey,paragraphIdsKey,paragraphRetry,session?.access_token]);

 const moduleLabel=s=>{const schedule=CANOPY_ASSIGNMENT_SCHEDULE.find(x=>x.weekKey===s.week_key);const module=modules.find(m=>m.id===schedule?.moduleId);return module?`Module ${module.number} · ${module.title}`:(s.week_key||'Weekly assignment')};
 const draftFor=s=>reviewDrafts[s.id]||{score:s.final_score??s.auto_score??'',feedback:String(s.final_feedback||s.feedback_hint||'').replace(/^\[CANOPY_REVISION:(paragraph|practical|speaker|all|[a-z]+(?:,[a-z]+)+)\]\s*/i,''),revisionPart:String(s.final_feedback||'').match(/\[CANOPY_REVISION:([a-z]+(?:,[a-z]+)*)\]/i)?.[1]||'paragraph',decision:reviewStatusOf(s)==='revision_required'?'revision_required':'completed'};
 const setReviewDraft=(id,patch)=>setReviewDrafts(x=>({...x,[id]:{...draftFor((snapshot.submissions||[]).find(s=>s.id===id)||{}),...patch}}));
 const reviewSubmission=async s=>{if(!hasParagraph(s.id)){setMsg('Wait until the written response is loaded before saving a review.');return}const d=draftFor(s);const score=Number(d.score);if(!Number.isFinite(score)||score<0||score>100){setMsg('Enter a score from 0 to 100.');return}if(d.decision==='revision_required'&&!d.revisionPart){setMsg('Select at least one part to revise.');return}setBusy('review-'+s.id);setMsg('');try{await reviewWeeklyAssignment(session,{submissionId:s.id,score,feedback:d.decision==='revision_required'?('[CANOPY_REVISION:'+(d.revisionPart||'paragraph')+'] '+String(d.feedback||'').replace(/^\[CANOPY_REVISION:(paragraph|practical|speaker|all|[a-z]+(?:,[a-z]+)+)\]\s*/i,'')):String(d.feedback||'').replace(/^\[CANOPY_REVISION:(paragraph|practical|speaker|all|[a-z]+(?:,[a-z]+)+)\]\s*/i,''),decision:d.decision});setMsg(d.decision==='revision_required'?'Review saved. The learner has been notified that a revision is required.':'Review saved and delivered to the learner in Canopy.');await onReload?.()}catch(e){setMsg(e.message)}finally{setBusy('')}};
 const automatedDriveCandidates=(()=>{
  const latest=new Map();
  for(const s of (snapshot.submissions||[])){
   if(reviewModule!=='all'&&s.week_key!==reviewModule)continue;
   const key=`${s.user_id}|${s.week_key}`;
   const prev=latest.get(key);
   if(!prev||reviewAttemptNo(s)>reviewAttemptNo(prev)||(reviewAttemptNo(s)===reviewAttemptNo(prev)&&new Date(s.submitted_at||0)>new Date(prev.submitted_at||0)))latest.set(key,s);
  }
  return [...latest.values()].filter(s=>
   s.review_source!=='manual'&&
   reviewStatusOf(s)==='auto_reviewed'&&
   /^https:\/\/(drive|docs)\.google\.com\//i.test(String(s.canvas_link||''))
  );
 })();
 const auditAutomatedDriveAccess=async()=>{
  if(!canRunReviewAudit||busy==='drive-audit')return;
  const rows=automatedDriveCandidates;
  const scope=reviewModule==='all'?'all modules':moduleLabel({week_key:reviewModule});
  if(!rows.length){setMsg(`No current auto-reviewed Google Drive submissions in ${scope} need an access check.`);return}
  if(!await confirmCanopy(`Check anonymous view access for ${rows.length} current auto-reviewed practical submission${rows.length===1?'':'s'} in ${scope}? Manual WOMATE reviews will not be changed. Restricted files will be set to 60/100 and Practical-only Revision required.`))return;
  setBusy('drive-audit');setMsg(`Checking Drive access · 0/${rows.length}`);
  let restricted=0,publicCount=0,unknown=0,failed=0;
  const feedback='[CANOPY_REVISION:practical] We can’t view your practical evidence / CanopyCanvas submission because the Google Drive file is restricted. Change sharing to “Anyone with the link” → “Viewer”, then resubmit. You do not need to recreate the work. Watch the short guide: https://youtu.be/DxpkYuSxxic';
  for(let i=0;i<rows.length;i++){
   const s=rows[i];
   try{
    if(s.review_source==='manual'){unknown+=1;continue}
    const result=await checkCanopyDriveAccess(session,s.canvas_link);
    if(result?.status==='restricted'){
     await reviewWeeklyAssignment(session,{submissionId:s.id,score:60,feedback,decision:'revision_required'});
     restricted+=1;
    }else if(result?.status==='public')publicCount+=1;
    else unknown+=1;
   }catch{failed+=1}
   setMsg(`Checking Drive access · ${i+1}/${rows.length} · ${restricted} restricted · ${publicCount} viewable`);
  }
  setBusy('');
  setMsg(`Drive access audit complete · ${restricted} restricted sent for Practical-only revision · ${publicCount} viewable · ${unknown+failed} unchanged/uncertain.`);
  if(restricted)await onReload?.();
 };
 if(view!=='overview'&&!receivedSnapshot)return <main className="canopyManager"><div className="canopyPageHead"><h1>{sectionTitle}</h1><p role="status">Loading {sectionTitle.toLowerCase()}…</p></div></main>;
 if(view!=='overview'&&snapshot.dataError&&!snapshot.loaded)return <main className="canopyManager canopyOps"><div className="canopyPageHead"><h1>{sectionTitle}</h1><p role="alert">Records could not be loaded. {snapshot.dataError}</p><button type="button" className="canopyPrimary" onClick={()=>onReload?.()}>Try loading again</button></div></main>;
 const spotlightVisible=spotlightLatestByLearner.filter(s=>nameFor(s.user_id).toLowerCase().includes(spotlightQuery.toLowerCase()));
 const spotlightCurrent=Math.min(spotlightPage,Math.max(0,Math.ceil(spotlightVisible.length/20)-1));
 const countValue=(key,fallback)=>snapshot.stats?.[key]??(snapshot.loaded?fallback:'—');
 return <main className="canopyManager canopyOps">
  <div className="canopyPageHead"><h1>{sectionTitle}</h1></div>
  {snapshot.dataError&&<p className="canopyFormMsg" role="alert">{snapshot.loaded?'Data refresh failed. Showing the last successful records.':'Operational totals could not be loaded.'} <button type="button" className="canopySecondary" onClick={()=>onReload?.()}>Retry</button></p>}
  <ManagerNotice>{msg}</ManagerNotice>
  {view==='overview'&&<>
   <section className="canopyManagerStats" aria-busy={!receivedSnapshot}><article><strong>{countValue('learners',learners.length)}</strong><span>learners</span></article><article><strong>{countValue('active',snapshot.enrollments.filter(e=>e.status==='active').length)}</strong><span>active access</span></article><article><strong>{countValue('submissions',snapshot.submissions.length)}</strong><span>submissions</span></article><article><strong>{countValue('open_actions',actions.filter(a=>a.status==='open').length)}</strong><span>open actions</span></article></section>
   <section className="canopyOpsGrid">
    <button onClick={()=>go('/canopy/manage/access')}><UsersRound/><span><b>Learner access</b><small>Activate or deactivate participants.</small></span><ArrowRight/></button>
    <button onClick={()=>go('/canopy/manage/reviews')}><FileText/><span><b>Reviews</b><small>Assess submissions and learner progress.</small></span><ArrowRight/></button>
    {trueAdmin&&<button onClick={()=>go('/canopy/manage/spotlight')}><Sparkles/><span><b>Canopy Spotlight</b><small>Select up to five learners each week.</small></span><ArrowRight/></button>}
    <button onClick={()=>go('/canopy/manage/communications')}><MessageSquare/><span><b>Communications</b><small>Warnings, feedback, complaints & reminders.</small></span><ArrowRight/></button>
    
    <button onClick={()=>go('/canopy/manage/certificates')}><Award/><span><b>Certificates</b><small>Issue completion records.</small></span><ArrowRight/></button>
    <button onClick={()=>go('/canopy/manage/reports')}><BarChart3/><span><b>Reports</b><small>Monitor delivery and completion.</small></span><ArrowRight/></button>
   </section>
  </>}
  {view==='access'&&<section className="canopyAccessWorkspace">
   <div className="canopyAccessFilterBar">
    <div><span>LEARNER ACCESS</span><strong>{visibleAccessRows.length} of {accessRows.length} shown · {learners.length} total</strong></div>
    <div className="canopyAccessFilters" role="group" aria-label="Filter learner access">
     {[['all','All'],['active','Given access'],['pending','Pending'],['withdrawn','Withdrawn'],['unenrolled','Unenrolled'],['deleted','Deleted']].map(([value,label])=><button type="button" key={value} className={accessFilter===value?'active':''} aria-pressed={accessFilter===value} onClick={()=>setAccessFilter(value)}>{label}<small>{accessCounts[value]}</small></button>)}
    </div>
   </div>
   <section className="canopyManagerTable canopyManagerAccessTable"><header><b>Participant</b><b>Country</b><b>Access</b><b>Action</b></header>{visibleAccessRows.length?visibleAccessRows.map(p=>{const e=enrolFor(p.user_id),state=accessStateOf(p),active=state==='active',withdrawn=state==='withdrawn',closed=state==='unenrolled'||state==='deleted';return <div key={p.user_id}><span>{p.full_name||'Unnamed learner'}</span><span>{p.country||'—'}</span><span><b className={'canopyAccessStatus '+(withdrawn||closed?'isWithdrawn':active?'isActive':'isWaiting')}>{closed?(state==='deleted'?'Deleted':'Unenrolled'):withdrawn?'Withdrawn':active?'Given access':'Pending'}</b></span><span className="canopyAccessActions">{closed?<span>{state==='deleted'?'Identity deleted':'Pending identity deletion'}</span>:withdrawn?<>{trueAdmin&&<button className="canopySecondary" disabled={busy===p.user_id} onClick={()=>restore(p.user_id)}>{busy===p.user_id?'Updating…':'Restore eligibility'}</button>}</>:<><button className={active?'canopySecondary':'canopyPrimary'} disabled={busy===p.user_id} onClick={()=>activate(p.user_id,active?'inactive':'active')}>{busy===p.user_id?'Updating…':active?'Deactivate':'Activate access'}</button>{trueAdmin&&<button className="canopyDangerButton" disabled={busy===p.user_id} onClick={()=>withdraw(p.user_id)}>Withdraw</button>}</>}</span></div>}):<div className="canopyAccessEmpty"><span>No learners in this filter.</span></div>}</section>
   {visibleAccessRows.length<accessRows.length&&<button type="button" className="canopySecondary" onClick={()=>setAccessLimit(n=>n+50)}>Show 50 more learners</button>}
  </section>}
  {view==='reviews'&&<section className="canopyReviewWorkspace">
   <div className="canopyReviewToolbar">
    <div className="canopyReviewToolbarLead"><span>SUBMISSION REVIEW</span><strong>{reviewCurrentRows.length} current learner/module records · {snapshot.submissions.length} retained attempts</strong></div>
    <div className="canopyReviewModules" role="group" aria-label="Filter submissions by module">{reviewModuleOptions.map(([value,label])=><button type="button" key={value} className={reviewModule===value?'active':''} aria-pressed={reviewModule===value} onClick={()=>setReviewModule(value)}>{label}<small>{value==='all'?reviewCurrentRows.length:reviewCurrentRows.filter(s=>s.week_key===value).length}</small></button>)}</div>
    <section className="canopyReviewIntegrity" aria-label="Review history and evidence checks">
      <div className="canopyReviewIntegrityCounts">
        <span><small>ACTUAL COMPLETED REVIEW RECORDS</small><strong>{reviewHistoricalCounts.completed||0}</strong></span>
        <span><small>MANUAL WOMATE COMPLETIONS</small><strong>{reviewHistoricalManualCompleted||0}</strong></span>
        <span><small>LEARNERS CURRENTLY COMPLETED</small><strong>{reviewCurrentCounts.completed||0}</strong></span>
      </div>
      {canRunReviewAudit&&<div className="canopyDriveAuditPanel"><div><small>EVIDENCE ACCESS</small><strong>Google Drive visibility check</strong><p>Checks only current auto-reviewed Drive evidence in {reviewModule==='all'?'all modules':moduleLabel({week_key:reviewModule})}. Manual WOMATE decisions are protected.</p></div><button type="button" className="canopyDriveAuditButton" disabled={busy==='drive-audit'||automatedDriveCandidates.length===0} onClick={auditAutomatedDriveAccess}>{busy==='drive-audit'?'Checking Drive access…':`Check Drive access · ${automatedDriveCandidates.length}`}</button></div>}
    </section>
    <div className="canopyReviewFilters">{reviewStatuses.map(([value,label])=><button type="button" key={value} className={reviewFilter===value?'active':''} onClick={()=>setReviewFilter(value)}>{value==='completed'?'Completed learners':label}<small>{reviewCounts[value]||0}</small></button>)}</div>
    <div className="canopyAdminReviewTotals" aria-label="Review count explanation"><span><b>{reviewHistoricalCounts.completed||0}</b> completed review records</span><span><b>{reviewCurrentCounts.completed||0}</b> learners currently completed</span><small>Historical totals include every completed attempt retained by WOMATE. Filters and editable rows stay on each learner's latest submission so older attempts cannot be accidentally re-reviewed.</small></div>
    <div className="canopyAdminReviewFind">
     <label className="canopyAdminReviewSearch"><span>Search learner</span><input type="search" value={reviewQuery} onChange={e=>setReviewQuery(e.target.value)} placeholder="Name or email"/></label>
     <div className="canopyAdminAttemptFilters" role="group" aria-label="Filter assignment attempt">{reviewAttemptFilters.map(([value,label])=><button type="button" key={value} className={reviewAttemptFilter===value?'active':''} aria-pressed={reviewAttemptFilter===value} onClick={()=>setReviewAttemptFilter(value)}>{label}<small>{reviewAttemptCounts[value]||0}</small></button>)}</div>
    </div>
    <small className="canopyAdminReviewShown">{visibleReviewRows.length} of {reviewRows.length} shown</small>
   </div>
   {paragraphError&&<p role="alert" className="canopyFormMsg">{paragraphError} <button type="button" className="canopySecondary" onClick={()=>setParagraphRetry(n=>n+1)}>Retry written responses</button></p>}
   <div className="canopyReviewList">{visibleReviewRows.length?visibleReviewRows.map(s=>{const d=draftFor(s);const status=reviewStatusOf(s);const manual=s.review_source==='manual';return <article className="canopyReviewCard" key={s.id}>
    <header><div><small>{nameFor(s.user_id)} · {moduleLabel(s)} · Attempt {s.attempt_no}</small><h3>{manual?'Manually reviewed':'Automated review'}</h3><p>Submitted {new Date(s.submitted_at).toLocaleString()}</p></div><span className={`canopyReviewStatus is-${status}`}>{status.replaceAll('_',' ')}</span></header>
    {s.week_key==='module-03'&&(()=>{const debate=climateDebateAssignment(s.user_id);return <div className="canopyReviewDebate"><div><small>MODULE 03 · CLIMATE DEBATE</small><strong>{debate.position}</strong></div><p>“{debate.motion.motion}”</p></div>})()}
    <div className="canopyReviewEvidence"><section><span>Paragraph response</span><p aria-busy={!hasParagraph(s.id)}>{hasParagraph(s.id)?paragraphFor(s):'Loading written response…'}</p></section><section><span>Evidence</span><div className="canopyReviewLinks"><a href={s.canvas_link} target="_blank" rel="noreferrer">Open practical evidence <ArrowRight size={14}/></a><a href={s.linkedin_link} target="_blank" rel="noreferrer">{s.week_key==='module-03'?'Open Climate Debate post':s.week_key==='module-05'?'Review WhatsApp screenshots':'Open speaker post'} <ArrowRight size={14}/></a></div></section></div>
    <div className="canopyReviewAuto"><div><span>Automated score</span><strong>{s.auto_score!=null?`${s.auto_score}/100`:'—'}</strong></div><div><span>Band</span><strong>{s.score_band||'—'}</strong></div><div className="wide"><span>Automated feedback</span><p>{s.feedback_hint||'No automated feedback yet.'}</p></div></div>
    <form className="canopyManualReview" onSubmit={e=>{e.preventDefault();reviewSubmission(s)}}>
     <div className="canopyManualReviewHead"><div><span>WOMATE REVIEW</span><h4>{manual?'Update manual decision':'Review or override'}</h4></div>{manual&&<small>Manual review is authoritative.</small>}</div>
     <div className="canopyManualReviewGrid"><label>Final score<input type="number" min="0" max="100" required value={d.score} onChange={e=>setReviewDraft(s.id,{score:e.target.value})}/></label><label>Decision<select value={d.decision} onChange={e=>setReviewDraft(s.id,{decision:e.target.value})}><option value="completed">Completed</option><option value="revision_required">Revision required</option><option value="needs_manual_review">Needs manual review</option></select></label>{d.decision==='revision_required'&&<fieldset className="canopyRevisionParts"><legend>Parts to revise</legend><div className="canopyRevisionChecks">{[['paragraph','Paragraph'],['practical','Practical link'],['speaker','Speaker link']].map(([part,label])=><label key={part}><input type="checkbox" checked={(d.revisionPart==='all'?['paragraph','practical','speaker']:String(d.revisionPart||'paragraph').split(',')).includes(part)} onChange={e=>{const current=d.revisionPart==='all'?['paragraph','practical','speaker']:String(d.revisionPart||'paragraph').split(',');const next=e.target.checked?[...new Set([...current,part])]:current.filter(x=>x!==part);setReviewDraft(s.id,{revisionPart:next.length===3?'all':next.join(',')})}}/>{label}</label>)}</div></fieldset>}<label className="wide">Feedback<textarea rows="4" value={d.feedback} onChange={e=>setReviewDraft(s.id,{feedback:e.target.value})} placeholder="Give the learner clear, useful feedback."/></label></div>
     <div className="canopyManualReviewFoot"><div><span>Current final</span><b>{s.final_score!=null?`${s.final_score}/100 · ${s.score_band||''}`:'Not finalised'}</b>{s.review_source&&<small>{s.review_source==='manual'?'Manual WOMATE review':'Automated formative baseline'}</small>}</div><button className="canopyPrimary" disabled={busy==='review-'+s.id||!hasParagraph(s.id)}>{busy==='review-'+s.id?'Saving…':manual?'Update review':'Save review'} <ArrowRight size={15}/></button></div>
    </form>
   </article>}):<div className="canopyReviewEmpty"><FileText/><h3>No submissions in this view.</h3><p>Change the filter or wait for participant work to arrive.</p></div>}</div>
   {visibleReviewRows.length<reviewRows.length&&<button type="button" className="canopySecondary" onClick={()=>setReviewLimit(n=>n+30)}>Show 30 more submissions</button>}
  </section>}
  {view==='spotlight'&&trueAdmin&&<section className="canopyAdminSpotlight">
   <div className="canopySpotlightTop">
    <div><h2>Weekly Spotlight</h2></div>
    <div className="canopySpotlightQuota"><strong>{spotlightCount}<small>/5</small></strong><span>featured this week</span></div>
   </div>
   <div className="canopySpotlightWeekTabs canopySpotlightWeekTabsClean">{CANOPY_ASSIGNMENT_SCHEDULE.map(item=><button type="button" key={item.weekKey} className={spotlightWeek===item.weekKey?'active':''} onClick={()=>setSpotlightWeek(item.weekKey)}><span>Module {item.moduleId}</span><small>{Number(spotlightWeekCounts.find(x=>x.module_id===item.weekKey)?.featured_count||0)}/5 selected</small></button>)}</div>
   <section className="canopySpotlightQueuePrimary" id="canopy-spotlight-queue"><header><div><h3>Current Module {String(spotlightWeek).replace('module-','')} queue</h3></div><div className="canopySpotlightQueueCounts"><span><b>{spotlightQueueCounts.nominated}</b>Nominated</span><span><b>{spotlightQueueCounts.shortlisted}</b>Shortlisted</span><span><b>{spotlightQueueCounts.featured}</b>Featured</span></div></header>{spotlightQueueRows.length?<div className="canopySpotlightQueueRows">{spotlightQueueRows.map(n=><article key={n.id} className={`is-${n.status}`}><div><small>{moduleLabel({week_key:n.module_id})}</small><b>{n.learner_name||'Learner'}</b><span>{String(n.category||'Spotlight').replaceAll('_',' ')}</span></div><em>{n.status}</em><div className="canopySpotlightQueueActions"><button type="button" className="canopySpotlightViewSubmission" onClick={()=>setSpotlightInspect(n)}>View submission</button>{n.status!=='featured'&&<button type="button" className="canopyPrimary" disabled={spotlightCount>=5||busy==='spotlight-nom-'+n.id} title={spotlightCount>=5?'This module already has five featured learners. Remove one before featuring another.':''} onClick={()=>spotlightDecision(n.id,'featured')}>{spotlightCount>=5?'Final 5 full':'Feature'}</button>}{n.status==='featured'&&<button type="button" className="canopySecondary" disabled={busy==='spotlight-nom-'+n.id} onClick={()=>spotlightDecision(n.id,'shortlisted')}>Move to shortlist</button>}{n.status==='nominated'&&<button type="button" className="canopySecondary" disabled={busy==='spotlight-nom-'+n.id} onClick={()=>spotlightDecision(n.id,'shortlisted')}>Shortlist</button>}</div></article>)}</div>:<p className="canopyMuted">No active nominations for this module.</p>}{spotlightInspect&&(()=>{const s=spotlightSubmissionFor(spotlightInspect);return <div className="canopySpotlightSubmissionPanel" role="dialog" aria-modal="true" aria-label={`${spotlightInspect.learner_name||'Learner'} Spotlight submission`}><button type="button" className="canopySpotlightSubmissionClose" onClick={()=>setSpotlightInspect(null)} aria-label="Close submission">×</button><header><div><small>SPOTLIGHT SUBMISSION REVIEW</small><h3>{spotlightInspect.learner_name||'Learner'}</h3><p>{moduleLabel({week_key:spotlightInspect.module_id})} · {spotlightInspect.status}</p></div><div className="canopySpotlightSubmissionScore"><strong>{s?.final_score??s?.auto_score??spotlightInspect.score??'—'}</strong><span>{(s?.final_score??s?.auto_score??spotlightInspect.score)!=null?'/100':'Score'}</span></div></header>{s?<div className="canopySpotlightSubmissionBody"><section><span>ATTEMPT</span><strong>{s.attempt_no||spotlightInspect.attempt_no||1} of 3</strong><small>{s.submitted_at?new Date(s.submitted_at).toLocaleString():''}</small></section><section className="wide"><span>PARAGRAPH RESPONSE</span><p>{hasParagraph(s.id)?paragraphFor(s)||'No paragraph response stored.':paragraphError?'Written response unavailable.':'Loading written response…'}</p></section><section className="wide"><span>WOMATE REVIEW</span><p>{s.final_feedback||s.manual_feedback||'No WOMATE comment stored for this attempt.'}</p></section><section><span>STATUS</span><strong>{String(s.assessment_status||s.status||'submitted').replaceAll('_',' ')}</strong><small>{s.review_source==='manual'?'Manual WOMATE review':'Automated/formative review'}</small></section><section><span>BAND</span><strong>{s.score_band||'—'}</strong></section><section className="wide canopySpotlightSubmissionLinks"><span>EVIDENCE</span><div>{s.canvas_link?<a href={s.canvas_link} target="_blank" rel="noreferrer">Open practical evidence <ArrowRight size={13}/></a>:<small>No practical evidence link</small>}{s.linkedin_link?<a href={s.linkedin_link} target="_blank" rel="noreferrer">{s.week_key==='module-05'?'Review WhatsApp screenshots':'Open speaker post'} <ArrowRight size={13}/></a>:<small>No speaker evidence link</small>}</div></section></div>:<div className="canopySpotlightSubmissionMissing"><FileText/><p>This nomination is linked to a submission that is not present in the current dashboard snapshot. Refresh the page and try again.</p></div>}<footer>{paragraphError&&<button type="button" className="canopySecondary" onClick={()=>setParagraphRetry(n=>n+1)}>Retry response</button>}<button type="button" className="canopySecondary" onClick={()=>setSpotlightInspect(null)}>Close</button>{spotlightInspect.status!=='featured'&&<button type="button" className="canopyPrimary" disabled={spotlightCount>=5||busy==='spotlight-nom-'+spotlightInspect.id} onClick={async()=>{await spotlightDecision(spotlightInspect.id,'featured');setSpotlightInspect(null)}}>{spotlightCount>=5?'Final 5 full':'Feature this learner'}</button>}</footer></div>})()}</section>
   <details className="canopySpotlightMediaDisclosure">
    <summary>Spotlight media & professional images <span>{spotlightMediaCounts.approved}/{spotlightMediaCounts.all} approved</span></summary>
   <section className="canopySpotlightMediaDesk">
    <div className="canopySpotlightMediaHead"><div><h3>Professional images</h3></div><div className="canopySpotlightMediaSummary"><strong>{spotlightMediaCounts.approved}<small>/{spotlightMediaCounts.all}</small></strong><span>approved</span></div></div>
    <div className="canopySpotlightMediaTools"><label className="canopySpotlightMediaSearch"><span>Find learner</span><input type="search" value={spotlightMediaQuery} onChange={e=>setSpotlightMediaQuery(e.target.value)} placeholder="Name or email"/></label><div className="canopySpotlightMediaFilters">{[['all','All'],['missing','No image'],['received','Image received'],['approved','Approved'],['replacement_requested','Needs replacement']].map(([value,label])=><button type="button" key={value} className={spotlightMediaFilter===value?'active':''} onClick={()=>setSpotlightMediaFilter(value)}>{label}<small>{spotlightMediaCounts[value]||0}</small></button>)}</div></div>
    <div className="canopySpotlightMediaList">{spotlightMediaRows.length?spotlightMediaRows.map(row=><article key={row.spotlight_id} className={`is-${row.media_status||'missing'}`}><div className="canopySpotlightMediaIdentity"><div className="canopySpotlightMediaAvatar">{String(row.learner_name||'?').split(/\s+/).slice(0,2).map(v=>v[0]).join('').toUpperCase()}</div><div><b>{row.learner_name||'Learner'}</b><span>{row.learner_email||'Email unavailable'}{row.country?' · '+row.country:''}</span><small>{row.consent_official_channels?'Consent confirmed':'Consent not received'}</small></div></div><div className="canopySpotlightMediaState"><span className={`is-${row.media_status||'missing'}`}>{row.media_status==='replacement_requested'?'Needs replacement':row.media_status==='approved'?'Approved':row.media_status==='received'?'Image received':'No image'}</span>{row.updated_at&&<small>Updated {new Date(row.updated_at).toLocaleString()}</small>}</div><div className="canopySpotlightMediaActions">{row.professional_image_drive_url?<><a href={row.professional_image_drive_url} target="_blank" rel="noreferrer">Open submitted image <ArrowRight size={13}/></a><input value={spotlightMediaNotes[row.spotlight_id]??row.admin_note??''} onChange={e=>setSpotlightMediaNotes(x=>({...x,[row.spotlight_id]:e.target.value}))} placeholder="Editorial note"/><div><button type="button" className="canopyPrimary" disabled={busy==='spotlight-media-'+row.spotlight_id||row.media_status==='approved'} onClick={()=>reviewSpotlightMedia(row,'approved')}>Approve</button><button type="button" className="canopySecondary" disabled={busy==='spotlight-media-'+row.spotlight_id} onClick={()=>reviewSpotlightMedia(row,'replacement_requested')}>Needs replacement</button></div></>:<small className="canopySpotlightPhotoPending">Waiting for professional image from learner.</small>}</div></article>):<div className="canopyReviewEmpty"><Heart/><h3>No Spotlight media in this view.</h3><p>Change the filter or search another learner.</p></div>}</div>
   </section>
   </details>
   <section className="canopySpotlightEligibility"><div><h3>Completed WOMATE reviews marked ❤️</h3><p>Only the latest submission with a completed manual WOMATE review and a ❤️ in the WOMATE feedback appears below.</p></div><strong>{spotlightLatestByLearner.length}</strong></section>
   <div className="canopySpotlightControls canopySpotlightSelectionControls"><label>Category<select value={spotlightCategory} onChange={e=>setSpotlightCategory(e.target.value)}><option value="emerging_leadership">Emerging leadership</option><option value="strongest_insight">Strongest insight</option><option value="local_application">Local application</option><option value="policy_idea">Policy idea</option><option value="canopycanvas">Practical work</option><option value="other">Other</option></select></label><label className="wide">Optional Spotlight note<input value={spotlightNote} onChange={e=>setSpotlightNote(e.target.value)} maxLength="600" placeholder="Why this work stands out…"/></label></div>
   <OperationsSearch value={spotlightQuery} onChange={v=>{setSpotlightQuery(v);setSpotlightPage(0)}}/><div className="canopySpotlightAdminList">{spotlightVisible.length?spotlightVisible.slice(spotlightCurrent*20,spotlightCurrent*20+20).map(s=>{const noms=spotlightBySubmission(s.id);const featured=noms.find(n=>n.status==='featured');const shortlisted=noms.find(n=>n.status==='shortlisted');const nominated=noms.find(n=>n.status==='nominated');const locked=spotlightCount>=5&&!featured;const comment=String(s.final_feedback||s.manual_feedback||'').trim();return <article key={s.id}><div className="canopySpotlightCandidateMain"><div className="canopySpotlightCandidateMeta"><small>{nameFor(s.user_id)} · {moduleLabel(s)}</small><span>WOMATE review completed</span><span>❤️ marked</span></div><h3>{s.final_score!=null?`${s.final_score}/100 · ${s.score_band||''}`:s.auto_score!=null?`${s.auto_score}/100 · ${s.score_band||''}`:'Learner submission'}</h3>{comment&&<blockquote>{comment}</blockquote>}<p>{String(s.paragraph_response||'').slice(0,180)}{String(s.paragraph_response||'').length>180?'…':''}</p><div className="canopySpotlightEvidence">{s.canvas_link&&<a href={s.canvas_link} target="_blank" rel="noreferrer">Practical evidence <ArrowRight size={13}/></a>}{s.linkedin_link&&<a href={s.linkedin_link} target="_blank" rel="noreferrer">LinkedIn challenge <ArrowRight size={13}/></a>}</div></div><div className="canopySpotlightCandidateAction">{featured?<><span className="isFeatured">Spotlight</span>{recognitionForSpotlight(featured.id)?.professional_image_drive_url?<a className="canopySpotlightPhotoLink" href={recognitionForSpotlight(featured.id).professional_image_drive_url} target="_blank" rel="noreferrer">Professional image <ArrowRight size={12}/></a>:<small className="canopySpotlightPhotoPending">Professional image pending</small>}<button type="button" className="canopySecondary" disabled={busy==='spotlight-nom-'+featured.id} onClick={()=>spotlightDecision(featured.id,'shortlisted')}>Remove from final 5</button></>:<><span className={shortlisted?'isShortlisted':nominated?'isNominated':'isOpen'}>{shortlisted?'Shortlisted':nominated?'Nominated':'Available'}</span><button type="button" className="canopyPrimary" disabled={locked||busy==='spotlight-'+s.id} title={locked?'Five learners are already spotlighted for this week.':''} onClick={()=>featureDirect(s)}>{busy==='spotlight-'+s.id?'Saving…':locked?'5/5 filled':'Spotlight now'}</button></>}</div></article>}) : <div className="canopyReviewEmpty"><Heart/><h3>No matching Spotlight candidates.</h3><p>Change the filters to see more submissions.</p></div>}</div>
  <OperationsPages page={spotlightCurrent} setPage={setSpotlightPage} size={20} total={spotlightVisible.length}/></section>}
  {view==='communications'&&<section className="co-legacyComms co-workspace"><CommunicationTabs value={commFilter} onChange={id=>{setCommFilter(id);window.history.replaceState({},'', '/canopy/manage/communications'+(id==='warnings'?'':'#'+id))}}/>
   {commFilter==='warnings'&&<><details className="co-compose"><summary><span>New communication</span><ChevronDown size={16}/></summary><ManagerActionForm form={{...form,action_type:['warning','feedback'].includes(form.action_type)?form.action_type:'warning'}} setForm={setForm} learners={learners} busy={busy} onSubmit={sendAction} types={['warning','feedback']} allowBulk={trueAdmin} audienceCounts={audienceCounts}/></details><ManagerActionList key="warnings" actions={actions.filter(a=>['warning','feedback'].includes(a.action_type))} nameFor={nameFor} busy={busy} onResolve={resolve} cohortKey={cohortKey} session={session} onReload={onReload} canDelete={trueAdmin}/></>}
   {commFilter==='complaints'&&<ManagerComplaintList actions={filtered('complaint')} nameFor={nameFor} busy={busy} session={session} onReload={onReload} setMsg={setMsg} cohortKey={cohortKey} canDelete={trueAdmin}/>}
   {commFilter==='reminders'&&<><details className="co-compose"><summary><span>New reminder</span><ChevronDown size={16}/></summary><ManagerActionForm form={{...form,action_type:'reminder'}} setForm={x=>setForm({...x,action_type:'reminder'})} learners={learners} busy={busy} onSubmit={sendAction} types={['reminder']} allowBulk={trueAdmin} audienceCounts={audienceCounts}/></details><ManagerActionList key="reminders" reminders actions={filtered('reminder')} nameFor={nameFor} busy={busy} onResolve={resolve} cohortKey={cohortKey} session={session} onReload={onReload} canDelete={trueAdmin}/></>}
  </section>}

  {view==='attendance'&&<CanopyAttendance viewer={viewer} cohortKey={cohortKey}/>}
  {view==='certificates'&&<ManagerCertificatePanel learners={learners} certificates={snapshot.certificates||[]} progress={snapshot.progress||[]} submissions={snapshot.submissions||[]} session={session} busy={busy} setBusy={setBusy} setMsg={setMsg} onReload={onReload} cohort={cohort}/>}
  {view==='reports'&&<CanopyProgrammeReport viewer={viewer} snapshot={snapshot} cohort={cohort}/>}
 </main>
}
function ManagerCertificatePanel({learners,certificates,progress=[],submissions=[],session,busy,setBusy,setMsg,onReload,cohort=null}){
 const[learnerId,setLearnerId]=useState(''),[driveUrl,setDriveUrl]=useState('');
 const[search,setSearch]=useState(''),[moduleFilter,setModuleFilter]=useState('all'),[lessonFilter,setLessonFilter]=useState('all'),[attendanceFilter,setAttendanceFilter]=useState('all'),[assignmentFilter,setAssignmentFilter]=useState('all'),[codeFilter,setCodeFilter]=useState('all');
 const[selectedIds,setSelectedIds]=useState([]),[attendance,setAttendance]=useState(null),[codes,setCodes]=useState(null),[loadError,setLoadError]=useState(''),[loading,setLoading]=useState(false);
 const[visibleLimit,setVisibleLimit]=useState(0),[issuedLimit,setIssuedLimit]=useState(0),[certificateTab,setCertificateTab]=useState('candidates'),[issuedFilter,setIssuedFilter]=useState('all');
 useEffect(()=>setVisibleLimit(0),[search,moduleFilter,lessonFilter,attendanceFilter,assignmentFilter,codeFilter,cohort?.cohort_key]);
 useEffect(()=>setIssuedLimit(0),[cohort?.cohort_key]);
 const legacy=!cohort||cohort.cohort_key===LEGACY_CANOPY_COHORT;
 useEffect(()=>{setSelectedIds([]);setLearnerId('')},[cohort?.cohort_key]);
 useEffect(()=>{
  if(!legacy||!session?.access_token)return;
  let live=true;setLoading(true);setLoadError('');
  Promise.allSettled([getCanopyAttendanceDashboard(session),getCanopyAdminCertificateSelectionCodes(session)]).then(results=>{
   if(!live)return;
   if(results[0].status==='fulfilled')setAttendance(results[0].value);
   else setLoadError('Live attendance could not be loaded. Attendance filters are unavailable.');
   if(results[1].status==='fulfilled')setCodes(results[1].value);
   else setLoadError(v=>(v?v+' ':'')+'Selection-code status could not be loaded.');
  }).finally(()=>{if(live)setLoading(false)});
  return()=>{live=false};
 },[legacy,session?.access_token,cohort?.cohort_key]);
 const lessonIds=useMemo(()=>new Map(modules.map(m=>['module-'+m.id,new Set(m.lessons.map(l=>l.id))])),[]);
 const progressMap=useMemo(()=>{
  const map=new Map();
  for(const p of progress){if(!p.completed||!lessonIds.get('module-'+String(p.module_id||'').replace('module-','').padStart(2,'0'))&&!modules.some(m=>m.lessons.some(l=>l.id===p.lesson_id)))continue;
   if(!map.has(p.user_id))map.set(p.user_id,new Set());map.get(p.user_id).add(p.lesson_id)}
  return map;
 },[progress,lessonIds]);
 const submittedMap=useMemo(()=>{const map=new Map();for(const sub of submissions){if(!CANOPY_ASSIGNMENT_SCHEDULE.some(x=>x.weekKey===sub.week_key))continue;if(!map.has(sub.user_id))map.set(sub.user_id,new Set());map.get(sub.user_id).add(sub.week_key)}return map},[submissions]);
 const attendanceMap=useMemo(()=>{const map=new Map();for(const row of attendance?.attendance||[]){if(!map.has(row.user_id))map.set(row.user_id,new Set());if(row.attended)map.get(row.user_id).add(row.module_id);else map.get(row.user_id).delete(row.module_id)}return map},[attendance]);
 const codesMap=useMemo(()=>new Map((Array.isArray(codes)?codes:[]).map(x=>[x.user_id,x])),[codes]);
 const totalLessons=modules.reduce((n,m)=>n+m.lessons.length,0);
 const records=useMemo(()=>learners.map(p=>{
  const completed=progressMap.get(p.user_id)||new Set();
  const moduleCount=[...lessonIds.values()].filter(set=>[...set].every(id=>completed.has(id))).length;
  const assignments=submittedMap.get(p.user_id)||new Set();
  const liveCount=attendanceMap.get(p.user_id)?.size??0;
  return {...p,lessons:completed.size,modules:moduleCount,assignments:assignments.size,climateNote:assignments.has('module-05'),attendance:liveCount,code:codesMap.get(p.user_id)||null,issued:certificates.some(c=>c.user_id===p.user_id)};
 }),[learners,progressMap,lessonIds,submittedMap,attendanceMap,codesMap,certificates]);
 const filtered=records.filter(p=>{
  const q=search.trim().toLowerCase();
  return (!q||[p.full_name,p.country].some(v=>String(v||'').toLowerCase().includes(q)))&&
   (issuedFilter==='all'||(issuedFilter==='issued'?p.issued:!p.issued))&&(moduleFilter==='all'||p.modules===Number(moduleFilter))&&
   (lessonFilter==='all'||p.lessons===Number(lessonFilter))&&
   (attendanceFilter==='all'||attendance!==null&&p.attendance===Number(attendanceFilter))&&
   (assignmentFilter==='all'||p.assignments===Number(assignmentFilter))&&
   (codeFilter==='all'||codes!==null&&(codeFilter==='generated'?p.code?.generated:!p.code?.generated));
 }).sort((a,b)=>b.modules-a.modules||b.lessons-a.lessons||String(a.full_name||'').localeCompare(String(b.full_name||'')));
 const selected=records.find(x=>x.user_id===learnerId);
 const visibleIds=new Set(filtered.map(p=>p.user_id));
 const selectedVisible=selectedIds.filter(id=>visibleIds.has(id));
 const toggle=id=>setSelectedIds(ids=>ids.includes(id)?ids.filter(x=>x!==id):[...ids,id]);
 const issue=async e=>{e.preventDefault();if(!learnerId||!driveUrl.trim())return;setBusy('certificate');setMsg('');try{await issueCanopyCertificate(session,{userId:learnerId,driveUrl});setMsg('Certificate issued. The learner has been notified in Canopy.');setLearnerId('');setDriveUrl('');await onReload?.()}catch(err){setMsg(err.message)}finally{setBusy('')}};
 const nameFor=id=>learners.find(p=>p.user_id===id)?.full_name||'Learner';
 if(!legacy)return <section className="canopyOpsList"><div className="canopySectionHead"><span>COHORT CERTIFICATES</span><h2>{cohort.display_name}</h2><p>No certificate records are borrowed from Cohort 2. Certificate issuance activates when this cohort's participant curriculum and completion rules are switched on.</p></div>{certificates.length?certificates.slice(0,issuedLimit).map(c=><article key={c.id}><div><small>CERTIFICATE</small><h3>{c.title}</h3></div></article>):<p>No certificates issued for this cohort yet.</p>}</section>;
 const current=Math.min(visibleLimit,Math.max(0,Math.ceil(filtered.length/25)-1)),issuedCurrent=Math.min(issuedLimit,Math.max(0,Math.ceil(certificates.length/25)-1));
 return <div className="canopyCertificateAdmin co-compactWorkspace"><nav className="co-tabs co-compactTabs">{[['candidates','Learners'],['issued','Issued certificates']].map(([v,l])=><button key={v} type="button" aria-pressed={certificateTab===v} onClick={()=>setCertificateTab(v)}>{l}</button>)}</nav>{certificateTab==='candidates'&&<>
  <section className="canopyOpsForm ccertAdminFilter">
   <h2>Find learners</h2>
   <div className="ccertAdminFilters"><label>Certificate<select value={issuedFilter} onChange={e=>{setIssuedFilter(e.target.value);setVisibleLimit(0)}}><option value="all">All statuses</option><option value="issued">Issued</option><option value="not-issued">Not issued</option></select></label>
    <label>Search name or country<input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Find a learner"/></label>
    <label>Modules completed<select value={moduleFilter} onChange={e=>setModuleFilter(e.target.value)}><option value="all">All modules</option>{Array.from({length:6},(_,i)=><option key={i} value={i}>{i} of 5</option>)}</select></label>
    <label>Lessons completed<select value={lessonFilter} onChange={e=>setLessonFilter(e.target.value)}><option value="all">All lessons</option>{Array.from({length:totalLessons+1},(_,i)=><option key={i} value={i}>{i} of {totalLessons}{i===totalLessons?' · All':''}</option>)}</select></label>
    <label>Live sessions attended<select value={attendanceFilter} onChange={e=>setAttendanceFilter(e.target.value)} disabled={attendance===null}><option value="all">{attendance===null?'Loading attendance…':'All attendance'}</option>{Array.from({length:6},(_,i)=><option key={i} value={i}>{i} of 5</option>)}</select></label>
    <label>Assignments submitted<select value={assignmentFilter} onChange={e=>setAssignmentFilter(e.target.value)}><option value="all">All assignments</option>{Array.from({length:6},(_,i)=><option key={i} value={i}>{i} of 5</option>)}</select></label>
    <label>Selection code<select value={codeFilter} onChange={e=>setCodeFilter(e.target.value)} disabled={codes===null}><option value="all">{codes===null?'Loading code status…':'All code statuses'}</option><option value="generated">Code generated</option><option value="none">No code generated</option></select></label>
   </div>
   {loadError&&<p role="status" className="canopyFormMsg">{loadError}</p>}
   <div className="ccertAdminBar"><strong>{filtered.length} learners match</strong><span>{selectedIds.length} selected</span><button type="button" onClick={()=>{setSearch('');setModuleFilter('all');setLessonFilter('all');setAttendanceFilter('all');setAssignmentFilter('all');setCodeFilter('all')}}>Clear filters</button><button type="button" onClick={()=>setSelectedIds(ids=>[...new Set([...ids,...filtered.map(p=>p.user_id)])])} disabled={!filtered.length}>Select all matching</button><button type="button" onClick={()=>setSelectedIds(ids=>ids.filter(id=>!visibleIds.has(id)))} disabled={!selectedVisible.length}>Clear matching</button></div>
   <div className="ccertAdminList">{filtered.slice(current*25,current*25+25).map(p=><article key={p.user_id} className={learnerId===p.user_id?'is-current':''}>
    <label className="ccertAdminCheck"><input type="checkbox" checked={selectedIds.includes(p.user_id)} onChange={()=>toggle(p.user_id)} aria-label={'Select '+(p.full_name||'learner')}/></label>
    <div><strong>{p.full_name||'Unnamed learner'}</strong><small>{p.country||'Country not listed'} · {p.modules}/5 modules · {p.lessons}/{totalLessons} lessons · {p.assignments}/5 assignments · {attendance===null?'Attendance loading':p.attendance+'/5 live'}</small><small>{codes===null?'Selection-code status loading':p.code?.generated?'Selection code: '+p.code.status+(p.code.code_hint?' · ends '+p.code.code_hint:''):'No selection code'}{p.issued?' · Certificate issued':''}</small></div>
    <button type="button" className="canopySecondary" onClick={()=>setLearnerId(p.user_id)}>View details</button>
   </article>)}{!filtered.length&&<p>No learners match these filters.</p>}</div>
   <OperationsPages page={current} setPage={setVisibleLimit} total={filtered.length}/>
   {selectedIds.length>0&&<div className="ccertAdminSelection"><strong>Selected shortlist ({selectedIds.length})</strong><span>{selectedIds.length} selected learners. Select View details on any row to review that learner; certificates still require the correct individual Google Drive file.</span><button type="button" onClick={()=>setSelectedIds([])}>Clear entire selection</button></div>}
  </section>
  {selected&&<form className="canopyOpsForm" onSubmit={issue}><h2>{selected?.full_name}</h2>
   {selected&&<><div className="ccertAdminDetail"><div><small>LEARNING</small><strong>{selected.lessons}/{totalLessons} lessons</strong></div><div><small>MODULES</small><strong>{selected.modules}/5 completed</strong></div><div><small>ASSIGNMENTS</small><strong>{selected.assignments}/5 submitted</strong></div><div><small>CLIMATE ACTION NOTE</small><strong>{selected.climateNote?'Submitted':'Pending'}</strong></div><div><small>LIVE ATTENDANCE</small><strong>{attendance===null?'Not loaded':selected.attendance+'/5 sessions'}</strong></div><div><small>SELECTION CODE</small><strong>{codes===null?'Not loaded':selected.code?.generated?selected.code.status:'Not generated'}</strong>{selected.code?.code_hint&&<small>Ends {selected.code.code_hint}</small>}</div></div><CanopyEligibilitySummary viewer={{session}} userId={learnerId} compact/></>}
   <div className="canopyOpsFormGrid"><label className="wide">Google Drive certificate link for this learner<input required inputMode="url" value={driveUrl} disabled={!selected} onChange={e=>setDriveUrl(e.target.value)} placeholder="https://drive.google.com/…"/></label></div>
   <button className="canopyPrimary" disabled={!selected||busy==='certificate'}>{busy==='certificate'?'Issuing…':'Issue certificate for selected learner'} <Award size={16}/></button>
  </form>}</>}{certificateTab==='issued'&&<section className="canopyOpsList">{certificates.length?certificates.slice(issuedCurrent*25,issuedCurrent*25+25).map(c=><article key={c.id}><div><small>CERTIFICATE · {nameFor(c.user_id)}</small><h3>{c.title}</h3><p>Issued {new Date(c.issued_at).toLocaleString()}</p><a href={c.drive_url} target="_blank" rel="noreferrer">Open certificate <ArrowRight size={14}/></a></div><span className="canopyAccessStatus isActive">issued</span></article>):<p>No certificates issued yet.</p>}<OperationsPages page={issuedCurrent} setPage={setIssuedLimit} total={certificates.length}/></section>}
 </div>;
}
function ManagerComplaintList({actions,nameFor,busy,session,onReload,setMsg,cohortKey,canDelete}){
 const[drafts,setDrafts]=useState({}),[working,setWorking]=useState('');
 const respond=async a=>{const response=(drafts[a.id]||'').trim();if(response.length<10){setMsg('Add a clear response before resolving the complaint.');return}setMsg('');setWorking(a.id);try{await updateManagerAction(session,a.id,{status:'resolved',response_message:response,responded_by:session?.user?.id||null,responded_at:new Date().toISOString(),resolved_at:new Date().toISOString()});setMsg('Response saved. The learner has been notified in Canopy.');setDrafts(x=>({...x,[a.id]:''}));await onReload?.()}catch(e){setMsg(e.message)}finally{setWorking('')}};
 return <ManagerCorrespondence actions={actions} nameFor={nameFor} cohortKey={cohortKey} session={session} onReload={onReload} canDelete={canDelete} detail={a=><>{a.response_message&&<div className="co-response"><b>WOMATE response</b><p>{a.response_message}</p></div>}{a.status==='open'&&<div className="co-fields"><label>Response<textarea rows="3" value={drafts[a.id]||''} onChange={e=>setDrafts(x=>({...x,[a.id]:e.target.value}))}/></label><div className="co-actions"><button type="button" className="co-button co-primary" disabled={Boolean(working)||busy===a.id||(drafts[a.id]||'').trim().length<10} onClick={()=>respond(a)}>{working===a.id?'Saving…':'Respond & resolve'}</button></div></div>}</>}/>;
}
function ManagerCorrespondence({actions,nameFor,detail,reminders=false,cohortKey,session,onReload,canDelete=false}){
 const [query,setQuery]=useState(''),[status,setStatus]=useState('all'),[page,setPage]=useState(0),[expanded,setExpanded]=useState(''),[selectedDelete,setSelectedDelete]=useState([]),[deleting,setDeleting]=useState(false),[deleteNotice,setDeleteNotice]=useState('');
 useEffect(()=>{
  const id=new URLSearchParams(window.location.search).get('complaint');
  if(!id||! /^[0-9a-f-]{36}$/i.test(id))return;
  const ordered=[...actions].sort((a,b)=>new Date(b.created_at||0)-new Date(a.created_at||0));
  const index=ordered.findIndex(a=>String(a.id)===id&&a.action_type==='complaint');
  if(index<0)return;
  setQuery('');setStatus('all');setPage(Math.floor(index/25));setExpanded(id);
  const timer=window.setTimeout(()=>document.getElementById('canopy-complaint-'+id)?.scrollIntoView({behavior:'smooth',block:'center'}),180);
  return()=>window.clearTimeout(timer);
 },[actions.map(a=>a.id).join(',')]);
 const statuses=['all','open','resolved',...new Set(actions.map(x=>x.status).filter(x=>x&&!['all','open','resolved'].includes(x)))];
 const filtered=actions.filter(a=>(status==='all'||a.status===status)&&[nameFor(a.learner_id),a.subject,a.message].join(' ').toLowerCase().includes(query.trim().toLowerCase())).sort((a,b)=>new Date(b.created_at||0)-new Date(a.created_at||0));
 const eligible=filtered.filter(a=>a.status==='resolved'&&['warning','feedback','complaint','reminder'].includes(a.action_type));
 const selectedEligible=selectedDelete.filter(id=>eligible.some(a=>a.id===id));
 const removeRecords=async ids=>{
  if(!canDelete||deleting||!ids.length)return;
  if(!await confirmCanopy('Permanently delete '+ids.length+' resolved correspondence record'+(ids.length===1?'':'s')+'? This cannot be undone.'))return;
  setDeleting(true);setDeleteNotice('');
  try{const result=await deleteCanopyCorrespondence(cohortKey,ids,session);if(result?.ok!==true||result.deleted!==ids.length)throw Error('Deletion could not be verified.');setSelectedDelete([]);setExpanded('');await onReload?.();setDeleteNotice(result.deleted+' record(s) permanently deleted.')}catch(e){setDeleteNotice(e.message||'Unable to delete records.')}finally{setDeleting(false)}
 };
 const current=Math.min(page,Math.max(0,Math.ceil(filtered.length/25)-1));
 return <section className="c27-list"><div className="c27-listHead"><h2>Correspondence</h2><span className="c27-total">{filtered.length} matching · {actions.length} total</span></div><div className="c27-statusTabs" role="group" aria-label="Status" style={{display:reminders?'none':undefined}}>{statuses.map(x=><button type="button" key={x} className={status===x?'is-selected':''} aria-pressed={status===x} onClick={()=>{setStatus(x);setPage(0);setExpanded('')}}>{x==='all'?'All':x.replaceAll('_',' ')} <span>{x==='all'?actions.length:actions.filter(a=>a.status===x).length}</span></button>)}</div><div className="c27-filterBar"><OperationsSearch label="Search correspondence" placeholder="Search correspondence" value={query} onChange={v=>{setQuery(v);setPage(0);setExpanded('')}}/></div>{canDelete&&<div className="co-correspondenceDeleteBar"><label><input type="checkbox" disabled={deleting||!eligible.length} checked={eligible.length>0&&eligible.every(a=>selectedDelete.includes(a.id))} onChange={e=>setSelectedDelete(e.target.checked?eligible.map(a=>a.id):[])}/> Select all resolved matching ({eligible.length})</label><span>{selectedEligible.length} selected</span><button type="button" className="co-button co-danger" disabled={deleting||!selectedEligible.length} onClick={()=>removeRecords(selectedEligible)}><Trash2 size={16}/> Delete selected ({selectedEligible.length})</button>{deleteNotice&&<span role="status">{deleteNotice}</span>}</div>}<div className="c27-listTableWrap"><table className="c27-listTable co-fourColumn co-correspondenceTable"><thead><tr><th>Participant</th><th>Subject</th><th>{reminders?'Sent':'Status'}</th><th className="c27-actionHeader">Action</th></tr></thead><tbody>{!filtered.length&&<tr className="c27-emptyRow"><td colSpan={4}><div className="c27-empty"><strong>{actions.length?'No matching records':'No correspondence yet'}</strong></div></td></tr>}{filtered.slice(current*25,current*25+25).map(a=><React.Fragment key={a.id}><tr id={a.action_type==='complaint'?'canopy-complaint-'+a.id:undefined} className={expanded===a.id?'is-open co-complaintTarget':''}><td>{nameFor(a.learner_id)}</td><td><strong>{a.subject}</strong><small>{a.action_type}</small></td><td><span className={'c27-badge c27-badge-'+(a.status==='open'?'warning':'success')}>{reminders?'Sent':a.status}</span></td><td className="c27-rowAction"><div className="co-correspondenceRowActions"><button type="button" aria-expanded={expanded===a.id} onClick={()=>setExpanded(expanded===a.id?'':a.id)}>{expanded===a.id?'Close':'View'} <ChevronDown size={15}/></button>{canDelete&&a.status==='resolved'&&<><label title="Select record for deletion"><input type="checkbox" aria-label={'Select '+a.subject+' for deletion'} checked={selectedDelete.includes(a.id)} onChange={e=>setSelectedDelete(v=>e.target.checked?[...new Set([...v,a.id])]:v.filter(id=>id!==a.id))}/></label><button type="button" aria-label={'Delete '+a.subject} title="Permanently delete resolved record" disabled={deleting} onClick={()=>removeRecords([a.id])}><Trash2 size={16}/></button></>}</div></td></tr>{expanded===a.id&&<tr className="c27-expandedRow"><td colSpan={4}><div className="c27-expanded"><small>{a.created_at?new Date(a.created_at).toLocaleString():''}</small><p className="co-message">{a.message||'No message.'}</p>{detail(a)}</div></td></tr>}</React.Fragment>)}</tbody></table></div><OperationsPages page={current} setPage={v=>{setPage(v);setExpanded('')}} total={filtered.length}/></section>;
}
function ManagerActionForm({form,setForm,learners,busy,onSubmit,types,allowBulk=false,audienceCounts={}}){
 const labels={warning:'Warning',feedback:'Feedback',reminder:'Reminder',complaint:'Complaint',certificate:'Certificate'};
 const audiences=[['individual','Individual'],['all','All'],['spotlighted','Spotlighted'],['not_submitted','Not submitted'],['revision_required','Revision required'],['completed','Completed']];
 const bulk=allowBulk&&form.audience!=='individual';
 const moduleOptions=[['all','All modules'],...CANOPY_ASSIGNMENT_SCHEDULE.map(x=>[x.weekKey,`Module ${x.moduleId}`])];
 return <form className="canopyOpsForm canopyCommunicationComposer" onSubmit={onSubmit}>

  {allowBulk&&<div className="canopyAudiencePicker"><div className="canopyAudienceLabel"><strong>Audience</strong></div><div className="canopyAudienceBadges">{audiences.map(([key,label])=><button type="button" key={key} className={(form.audience||'individual')===key?'active':''} onClick={()=>setForm({...form,audience:key,learner_id:key==='individual'?form.learner_id:''})}><span>{label}</span>{key!=='individual'&&<b>{audienceCounts[key]??0}</b>}</button>)}</div></div>}
  <div className="canopyOpsFormGrid">
   {!bulk&&<label>Learner<select required value={form.learner_id} onChange={e=>setForm({...form,learner_id:e.target.value})}><option value="">Select learner</option>{learners.map(p=><option key={p.user_id} value={p.user_id}>{p.full_name||'Unnamed learner'}{p.country?' · '+p.country:''}</option>)}</select></label>}
   {bulk&&<label>Module<select value={form.week_key||'all'} onChange={e=>setForm({...form,week_key:e.target.value})}>{moduleOptions.map(([value,label])=><option key={value} value={value}>{label}</option>)}</select><small>{form.audience==='not_submitted'&&form.week_key==='all'?'Choose a module for this audience.':`${audienceCounts[form.audience]??0} matching learner${(audienceCounts[form.audience]??0)===1?'':'s'}`}</small></label>}
   {types.length>1&&<label>Type<select value={form.action_type} onChange={e=>setForm({...form,action_type:e.target.value})}>{types.map(t=><option key={t} value={t}>{labels[t]}</option>)}</select></label>}
   <label className="wide">Subject<input required value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})} placeholder="Short subject"/></label>
   <label className="wide">Message<textarea value={form.message} onChange={e=>setForm({...form,message:e.target.value})} rows="5" placeholder="Write the message learners will receive in Canopy."/></label>
  </div>
  <div className="canopyCommunicationSend"><button className="canopyPrimary" disabled={busy==='action'||(bulk&&form.audience==='not_submitted'&&form.week_key==='all')}>{busy==='action'?'Sending…':bulk?`Send to ${audienceCounts[form.audience]??0}`:'Save and send'} <ArrowRight size={16}/></button>{bulk&&<small>Each learner receives an individual Canopy notification.</small>}</div>
 </form>
}
function ManagerActionList({actions,nameFor,busy,onResolve,reminders=false,cohortKey,session,onReload,canDelete}){return <ManagerCorrespondence cohortKey={cohortKey} session={session} onReload={onReload} canDelete={canDelete} reminders={reminders} actions={actions} nameFor={nameFor} detail={a=><>{a.certificate_code&&<code>{a.certificate_code}</code>}{!reminders&&a.status==='open'&&<button type="button" className="co-button" disabled={busy===a.id} onClick={()=>onResolve(a)}>{busy===a.id?'Updating…':'Resolve'}</button>}</>}/>;}


const canopyHeroDemoSlides=['/assets/canopy/hero-demo/course-lesson.png','/assets/canopy/hero-demo/live-session.png','/assets/canopy/hero-demo/assignment.png','/assets/canopy/hero-demo/course-complete.png','/assets/canopy/hero-demo/course-catalogue.png','/assets/canopy/hero-demo/canopy-login.png'];

function CanopyHeroDemo(){
 const[slide,setSlide]=useState(0);
 useEffect(()=>{
  const timer=setInterval(()=>setSlide(i=>(i+1)%canopyHeroDemoSlides.length),5200);
  return()=>clearInterval(timer);
 },[]);
 return <section className="canopyHeroDemo" aria-label="Canopy learning platform preview">
  <div className="canopyHeroDemoStage">
   {canopyHeroDemoSlides.map((src,i)=><img key={src} src={src} alt="" aria-hidden={i!==slide} className={'canopyHeroDemoImage '+(i===slide?'isActive':'')}/>)}
  </div>
  <div className="canopyHeroDemoNav" aria-label="Preview slides">
   {canopyHeroDemoSlides.map((_,i)=><button key={i} type="button" className={i===slide?'isActive':''} aria-label={'Show preview '+(i+1)} onClick={()=>setSlide(i)}/>)}
  </div>
 </section>;
}

function CanopyLearningGuide({path,viewer}){
 const manager=Boolean(viewer)&&isAnyCanopyStaff(viewer);
 const knowledgeCheck=/^\/canopy\/course\/she-leads\/[^/]+\/quiz$/.test(path);
 const publicHelpRoute=['/canopy','/canopy/','/canopy/login','/canopy/signup'].includes(path);
 const learnerArea=Boolean(viewer)&&!manager&&path.startsWith('/canopy/');
 if((!publicHelpRoute&&!learnerArea)||knowledgeCheck)return null;
 const cohortKey=viewer?(isCanopyTester(viewer)?getCanopyTesterCohort(viewer):(viewer?.runtimeCohort?.cohort_key||viewer?.selectionPreviewCohort||(viewer?.enrollments?.length?'2026':null))):null;
 return <Suspense fallback={null}><AskCanopyWidget path={path} cohortKey={cohortKey}/></Suspense>;
}

export default function CanopyApp({path:appPath}){
 useCanopyInlineFeedback();
 const hasBooted=useRef(false);const snapshotRequest=useRef(new Map());const snapshotRevision=useRef(0);const loadSeq=useRef(0);const lastHiddenAt=useRef(0);const path=appPath||route();const[loading,setLoading]=useState(true);const[mfaRequired,setMfaRequired]=useState(false);const[bootstrapError,setBootstrapError]=useState('');const[viewer,setViewer]=useState(null);const[progress,setProgress]=useState([]);const[submissions,setSubmissions]=useState([]);const[snapshot,setSnapshot]=useState(null);const[staffDashboard,setStaffDashboard]=useState(null);const[adminCohorts,setAdminCohorts]=useState([]);const[cohortCatalogStatus,setCohortCatalogStatus]=useState('loading');const[testerSelection,setTesterSelection]=useState(getCanopyTesterCohort);const[adminCohortKey,setAdminCohortKey]=useState(()=>{try{return localStorage.getItem('canopy_admin_cohort_key')||LEGACY_CANOPY_COHORT}catch{return LEGACY_CANOPY_COHORT}});
 useEffect(()=>{applyCanopyTheme(getCanopyTheme(),{persist:false})},[]);
 const load=async()=>{setBootstrapError('');const seq=++loadSeq.current;const isCurrent=()=>seq===loadSeq.current;const session=getStoredSession();if(!session){if(!isCurrent())return;setMfaRequired(false);setViewer(null);setProgress([]);setSubmissions([]);setSnapshot(null);setStaffDashboard(null);setLoading(false);return}try{
   const mfa=await getCanopyMfaStatus();if(!isCurrent())return;setMfaRequired(mfa.required);if(mfa.required){setViewer(null);return}
   const pending=sessionStorage.getItem('canopy_team_access_code_pending');
   if(pending){try{await activateTeamAccess(session,pending);sessionStorage.removeItem('canopy_team_access_code_pending')}catch(err){console.warn('Pending Canopy team access activation failed:',err)}}
   const staffRoute=/^\/canopy\/(manage|operations|cohort-staff|coordinator|fellow|team-access)(?:\/|$)/.test(path);
   let v=await getViewer(session,{profileOnly:staffRoute});if(!isCurrent())return;if(!v){setViewer(null);return}
   const [staffResult,cohortResult]=await Promise.allSettled([getStaffAccess(v.session),getCohortStaffAssignments(v.session)]);
   if(!isCurrent())return;
   if(v.profile?.role!=='admin'&&cohortResult.status==='rejected'&&!(staffResult.status==='fulfilled'&&staffResult.value))throw new Error('Could not verify workspace access. Please retry.');
   const staffAccess=staffResult.status==='fulfilled'?staffResult.value:null;
   const cohortStaff=cohortResult.status==='fulfilled'?(cohortResult.value||[]):[];
   if(staffResult.status==='rejected')console.warn('Canopy staff access lookup failed:',staffResult.reason);
   if(cohortResult.status==='rejected')console.warn('Cohort staff access lookup failed:',cohortResult.reason);
   const assignedStaff=cohortStaff.some(a=>a.status==='active')||Boolean(staffAccess)||['admin','manager'].includes(v.profile?.role);
   if(staffRoute&&!assignedStaff){v=await getViewer(v.session,{base:v});if(!isCurrent())return;if(!v){setViewer(null);return}}
   if(!assignedStaff&&v?.profile?.role==='learner'&&v?.withdrawal?.active){sessionStorage.setItem('canopy_withdrawn_notice','Your access to this Canopy cohort has been withdrawn by WOMATE. Your learning record is retained, but you cannot enter the participant workspace. Contact WOMATE Admin if you believe this is an error.');await signOut();window.location.replace('/canopy/login');return}
   const withAccess={...v,staffAccess,cohortStaff};setSnapshot(null);setViewer(withAccess);
   if(cohortStaff.length&&!canManageCanopy(withAccess)&&!(path==='/canopy/operations/legacy'&&staffAccess)&&(!staffAccess||path.startsWith('/canopy/operations')||path.startsWith('/canopy/cohort-staff')||path.startsWith('/canopy/manage/'))){setProgress([]);setSubmissions([]);setSnapshot(null);setStaffDashboard(null);return;}
   const manager=canManageCanopy(withAccess);const operational=isCanopyOperationsStaff(withAccess);
   if(operational){setProgress([]);setSubmissions([]);setSnapshot(null);try{setStaffDashboard(await getStaffDashboard(v.session))}catch(err){console.error('Canopy staff dashboard failed:',err);setStaffDashboard({role:staffAccess?.role,module_id:staffAccess?.module_id,counts:{},recent_submissions:[],spotlights:[],dataError:String(err?.message||err)})}}
   else{
    setStaffDashboard(null);
    const scopedLearner=!manager&&isPost2026RuntimeCohort(v.runtimeCohort?.cohort_key);const results=await Promise.allSettled([manager||scopedLearner?Promise.resolve([]):getProgress(v.session),manager||scopedLearner?Promise.resolve([]):getWeeklyAssignmentSubmissions(v.session)]);if(!isCurrent())return;setProgress(results[0].status==='fulfilled'?(results[0].value||[]):[]);setSubmissions(results[1].status==='fulfilled'?(results[1].value||[]):[]);if(results[0].status==='rejected')console.error('Canopy progress load failed:',results[0].reason);if(results[1].status==='rejected')console.error('Canopy weekly submissions load failed:',results[1].reason);
    if(manager){if(staffAccess?.role==='programme_manager'){try{setStaffDashboard(await getStaffDashboard(v.session))}catch(err){console.error('Canopy programme dashboard failed:',err);setStaffDashboard({role:'programme_manager',module_id:null,counts:{},recent_submissions:[],spotlights:[]})}}}else setSnapshot(null)
   }
 }catch(err){if(isCurrent()){console.error('Canopy viewer load failed:',err);if(getStoredSession())setBootstrapError(err.message||'Unable to open Canopy.');setViewer(null);setProgress([]);setSubmissions([]);setSnapshot(null);setStaffDashboard(null)}}finally{if(isCurrent())setLoading(false)}};
 // Historical operations are loaded only by the route that needs them.
 const operationsView=view=>['overview','access','reviews','spotlight','communications','reminders','attendance','certificates','reports'].includes(view)?view:'overview';
 const snapshotKey=(view,cohort)=>String(cohort?.cohort_key||LEGACY_CANOPY_COHORT)+':'+operationsView(view);
 const snapshotFor=(view,cohort)=>{const entry=snapshot?.[snapshotKey(view,cohort)]||null;return viewer?.profile?.role==='admin'?scopeAdminSnapshotByCohort(entry,cohort):entry};
 const refreshSnapshot=async(view='overview',cohort=null,force=false)=>{
  if(!viewer||!canManageCanopy(viewer))return;
  view=operationsView(view);
  const key=snapshotKey(view,cohort),userId=viewer.user.id,seq=loadSeq.current;
  const cached=snapshot?.[key];
  if(!force&&cached?.loaded&&Date.now()-cached.loadedAt<90000&&!cached.dataError)return cached;
  if(force){snapshotRevision.current++;snapshotRequest.current.clear();setSnapshot(previous=>previous?.[key]?{[key]:previous[key]}:{})}
  const revision=snapshotRevision.current;
  const current=()=>loadSeq.current===seq&&snapshotRevision.current===revision&&getStoredSession()?.user?.id===userId;
  const pending=snapshotRequest.current.get(key);
  if(pending?.userId===userId&&pending?.seq===seq&&pending?.revision===revision)return pending.promise;
  const legacy=!cohort||cohort.cohort_key===LEGACY_CANOPY_COHORT;
  const promise=(async()=>{try{
    const next=legacy?await getManagerOperationsSnapshot(viewer.session,view,{isAdmin:viewer.profile?.role==='admin'}):await getManagerSnapshot(viewer.session);
    if(!next)throw new Error('No operational response was returned.');
    if(current())setSnapshot(previous=>({...previous,[key]:{...next,loaded:true,loadedAt:Date.now()}}));
    return next;
  }catch(err){if(current()){console.error('Canopy manager snapshot failed:',err);setSnapshot(previous=>({...previous,[key]:{...(previous?.[key]||{profiles:[],enrollments:[],progress:[],submissions:[],actions:[],certificates:[],withdrawals:[],spotlight:{nominations:[],weekly:[],recognition_assets:[],media_queue:[]}}),dataError:String(err?.message||err)}}))}}})();
  snapshotRequest.current.set(key,{userId,seq,revision,promise});
  try{return await promise}finally{if(snapshotRequest.current.get(key)?.promise===promise)snapshotRequest.current.delete(key)}
 };
 const learnerNavigationGates=useCanopyLearnerModuleGates(viewer,path);
 const catalogSequence=useRef(0);
 const loadAdminCohorts=async()=>{if(viewer?.profile?.role!=='admin')return[];const seq=++catalogSequence.current;setCohortCatalogStatus('loading');try{const rows=await getAdminCohortCatalog(viewer.session);const list=Array.isArray(rows)?rows:[];if(seq!==catalogSequence.current)return list;setAdminCohorts(list);setCohortCatalogStatus(list.length?'ready':'error');if(list.length&&!list.some(x=>x.cohort_key===adminCohortKey)){const next=list.find(x=>x.cohort_key===LEGACY_CANOPY_COHORT)||list[0];setAdminCohortKey(next.cohort_key);try{localStorage.setItem('canopy_admin_cohort_key',next.cohort_key)}catch{}}return list}catch(err){if(seq===catalogSequence.current){console.error('Canopy admin cohort catalog failed:',err);setCohortCatalogStatus('error')}return[]}};
 useEffect(()=>{if(viewer?.profile?.role!=='admin'){setAdminCohorts([]);setCohortCatalogStatus('loading');return}loadAdminCohorts();return()=>{catalogSequence.current++}},[viewer?.session?.access_token,viewer?.profile?.role]);
 const selectAdminCohort=key=>{setAdminCohortKey(key);localStorage.setItem('canopy_admin_cohort_key',key)};
 // Revalidate the session without loading unrelated operations records.
 useEffect(()=>{const stored=getStoredSession();if(!hasBooted.current||(stored?.user?.id||null)!==(viewer?.user?.id||null)){hasBooted.current=true;setLoading(true);load()}},[path,viewer?.user?.id]);
 useEffect(()=>{
  const revalidate=()=>{
   const hiddenFor=lastHiddenAt.current?Date.now()-lastHiddenAt.current:0;
   lastHiddenAt.current=0;
   if(hiddenFor>=60000&&getStoredSession()){load()}
  };
  const onVisibility=()=>{if(document.visibilityState==='hidden')lastHiddenAt.current=Date.now();else revalidate()};
  const onPageShow=e=>{if(e.persisted&&getStoredSession()){load()}};
  const onSessionExpired=()=>{if(getStoredSession())return;loadSeq.current++;snapshotRevision.current++;setViewer(null);setMfaRequired(false);setProgress([]);setSubmissions([]);setSnapshot(null);setStaffDashboard(null);setAdminCohorts([]);setBootstrapError('');setLoading(false)};
  document.addEventListener('visibilitychange',onVisibility);
  window.addEventListener('pageshow',onPageShow);
  window.addEventListener('canopy-session-expired',onSessionExpired);
  return()=>{document.removeEventListener('visibilitychange',onVisibility);window.removeEventListener('pageshow',onPageShow);window.removeEventListener('canopy-session-expired',onSessionExpired)};
 },[]);
 if(/^\/canopy\/test\/(admin-workspace|graduate-opportunities|cohort-preview|celebration-2026)\/?$/.test(path))return <CanopyRedirect to="/canopy/classroom" replace/>;
 if(path==='/canopy/manage/cohorts-2027'&&viewer?.profile?.role==='admin')return <CanopyRedirect to="/canopy/manage"/>
 const publicRoute=path==='/canopy'||path==='/canopy/';const authRoute=path==='/canopy/login'||path==='/canopy/signup';
 if(path==='/canopy/manage/complaints')return <CanopyRedirect to="/canopy/manage/communications#complaints" replace/>;
 if(['/canopy/manage/graduation-2026','/canopy/manage/graduation-2027'].includes(path))return <CanopyRedirect to="/canopy/manage/graduation" replace/>;
 if(path==='/canopy/manage/asia-interest')return <CanopyRedirect to="/canopy/manage" replace/>;
 if(['/canopy/manage/inactivity-2026','/canopy/manage/inactivity-2027'].includes(path))return <CanopyRedirect to="/canopy/manage/inactivity" replace/>;
 if(path==='/canopy/manage/reminders')return <CanopyRedirect to="/canopy/manage/communications#reminders" replace/>;
 if(path==='/canopy/expert-studio')return <CanopyRedirect to="/courses#teach" replace/>;
 if(path==='/canopy/auth/callback')return <AuthCallback/>;if(path==='/canopy/reset-password')return <ResetPassword/>;
 if(publicRoute)return <><Helmet><title>WOMATE Canopy | Climate Learning</title><meta name="description" content="WOMATE Canopy is the learning environment for structured climate education and She Leads Climate Mentorship."/></Helmet><Landing/><CanopyLearningGuide path={path} viewer={viewer}/></>;
 if(authRoute)return <><Auth mode={path.endsWith('signup')?'signup':'login'}/><CanopyLearningGuide path={path} viewer={viewer}/></>;
 if(loading)return <div className="canopyLoading"><Leaf/><span>Opening Canopy…</span></div>;
 if(mfaRequired)return <CanopyMfaChallenge onVerified={()=>{setLoading(true);load()}}/>;
 if(!viewer&&bootstrapError&&getStoredSession())return <div className="canopyLoading co-loadErrorPage" role="alert"><ShieldAlert/><span>{bootstrapError}</span><button type="button" className="canopySecondary" onClick={()=>{setLoading(true);load()}}>Retry</button><button type="button" className="canopySecondary" onClick={async()=>{await signOut();go('/canopy/login')}}>Sign out</button></div>;
 if(!viewer){if(path==='/canopy/team-access')try{sessionStorage.setItem('womate_canopy_staff_return','/canopy/team-access')}catch{}return <CanopyRedirect to="/canopy/login"/>}
 if(path==='/canopy/team-access'&&viewer.cohortStaff?.some(a=>a.status==='active'))return <CanopyRedirect to="/canopy/operations" replace/>;
 if(viewer.cohortStaff?.some(a=>a.status==='active')&&!(path==='/canopy/operations/legacy'&&viewer.staffAccess)&&(path==='/canopy/cohort-staff'||path==='/canopy/operations'||path.startsWith('/canopy/operations/')||(!canManageCanopy(viewer)&&(path.startsWith('/canopy/manage/')||!viewer.staffAccess))))return <CohortStaffWorkspace viewer={viewer} initialPage={path==='/canopy/manage/schedule-2027'?'schedule':path.split('/').pop()||'overview'} onLegacy={viewer.staffAccess?()=>go(canManageCanopy(viewer)?'/canopy/manage':'/canopy/operations/legacy'):null} onSignOut={async()=>{await signOut();go('/canopy/login')}}/>;

/* WOMATE_PROGRAMME_MANAGER_LIVE_ROUTER_DEEP_FIX_20260921 */
const __womatePreviewPath=
  path==='/canopy/manage/role-preview'||
  path.startsWith('/canopy/manage/role-preview/');

const __womateStaffWorkspacePath=
  path==='/canopy/operations'||path.startsWith('/canopy/operations/')||
  path==='/canopy/coordinator'||path.startsWith('/canopy/coordinator/')||
  path==='/canopy/fellow'||path.startsWith('/canopy/fellow/');

// Programme Manager now uses the same live ManagerOperations pages as Admin
// for reviews, communications and complaints so operational state cannot drift.
const __womateLiveProgrammeManagerPath=false;

if(__womatePreviewPath||__womateStaffWorkspacePath||__womateLiveProgrammeManagerPath){
  return <CanopyStaffWorkspace
    viewer={viewer}
    path={path}
    onSignOut={async()=>{await signOut();go('/canopy/login')}}
  />;
}
if((learnerNavigationGates.communityLocked&&CANOPY_COMMUNITY_ROUTES.has(path))||(learnerNavigationGates.graduationLocked&&CANOPY_GRADUATION_ROUTES.has(path)))return <CanopyRedirect to="/canopy/classroom" replace/>;
const manager=canManageCanopy(viewer);const operational=isCanopyOperationsStaff(viewer);const staffRole=viewer?.staffAccess?.role;const tester=isCanopyTester(viewer);const courseTesterPath=path==='/canopy/test/courses';const legacyAdmin=['manager','admin'].includes(viewer?.profile?.role);
 if(manager&&!courseTesterPath&&!path.startsWith('/canopy/manage')&&!path.startsWith('/canopy/courses/')&&!(viewer?.profile?.role==='admin'&&path==='/canopy/courses')&&!['/canopy/profile','/canopy/notifications','/canopy/team-access'].includes(path))return <CanopyRedirect to="/canopy/manage"/>
 if(operational){const home=staffRole==='programme_operations'?'/canopy/operations':staffRole==='module_coordinator'?'/canopy/coordinator':'/canopy/fellow';if(![home,'/canopy/profile','/canopy/notifications','/canopy/team-access'].includes(path))return <CanopyRedirect to={home}/>}
 if((path==='/canopy/manage/courses'||path.startsWith('/canopy/manage/courses/'))&&viewer?.profile?.role!=='admin')return <main className="canopyManager"><h1>Administrator access required.</h1><button type="button" className="canopyPrimary" onClick={()=>go(manager?'/canopy/manage':'/canopy/classroom')}>Return to workspace</button></main>;
 const selectedAdminCohort=viewer?.profile?.role==='admin'?(adminCohorts.find(x=>x.cohort_key===adminCohortKey)||null):null;
 const managerSnapshotProps=view=>({snapshot:snapshotFor(view,selectedAdminCohort),session:viewer.session,onLoad:()=>refreshSnapshot(view,selectedAdminCohort),onReload:async()=>{await refreshSnapshot(view,selectedAdminCohort,true);if(view==='access'&&selectedAdminCohort?.cohort_key!==LEGACY_CANOPY_COHORT)await loadAdminCohorts()},viewer,cohort:selectedAdminCohort,view:operationsView(view)});
 const testerCohortKey=tester?(viewer.selectionPreviewCohort||testerSelection):'2026';
 const testerRuntimeCohort=tester&&isPost2026RuntimeCohort(testerCohortKey)?{cohort_key:testerCohortKey,membership_status:'active'}:null;
 const learnerRuntimeCohort=!tester&&!manager&&!operational&&isPost2026RuntimeCohort(viewer?.runtimeCohort?.cohort_key)?viewer.runtimeCohort:null;
 const selectionLearnerPreview=!tester&&!manager&&!operational&&viewer.selectionPreviewCohort==='she-leads-asia-c1-2027'?{cohort_key:viewer.selectionPreviewCohort,membership_status:'pending'}:null;
 const runtimeCohort=testerRuntimeCohort||learnerRuntimeCohort||selectionLearnerPreview;
 // Never default a new or unassociated learner to the historical workspace.
 const hasHistoricalAssociation=viewer.enrollments?.some(e=>['active','paused','withdrawn'].includes(e.status))||viewer.cohorts?.some(c=>Number(c.cohort_year)<2027&&['active','paused','withdrawn'].includes(c.membership_status));
 if(!manager&&!operational&&!tester&&path==='/canopy/onboarding')return <><Helmet><title>Welcome to Canopy | WOMATE</title></Helmet><CanopyAdmissionsOnboarding viewer={viewer}/></>;
 const independentRoute=courseTesterPath||path==='/canopy/onboarding'||path==='/canopy/team-access'||path==='/canopy/profile'||path==='/canopy/notifications'||path==='/canopy/courses'||path.startsWith('/canopy/courses/');
 if(!tester&&!manager&&!operational&&!runtimeCohort&&!hasHistoricalAssociation&&!independentRoute){
   return <CanopyRedirect to="/canopy/onboarding" replace/>;
 }
 const active=tester||viewer.enrollments?.some(e=>e.status==='active')||Boolean(learnerRuntimeCohort?.membership_status==='active');let content;
 if(manager&&viewer?.profile?.role==='admin'&&path.startsWith('/canopy/manage')&&!(path==='/canopy/manage/courses'||path.startsWith('/canopy/manage/courses/'))&&!selectedAdminCohort){
    content=<main className="canopyManager canopyCohortEmpty">{cohortCatalogStatus==='loading'?<p role="status">Loading cohorts…</p>:<><h1>Cohort unavailable</h1><button type="button" className="canopyPrimary" onClick={()=>loadAdminCohorts()}>Retry</button></>}</main>;
  } else if(!manager&&!operational&&path==='/canopy/mission-mentorship'){
 content=<main className="canopyPageHead"><h1>Mission mentorship</h1><p>Mentor requests and conversations are now in your Mission workspace.</p><button className="canopyPrimary" onClick={()=>go('/canopy/opportunities')}>Open Missions</button></main>;
 } else if(manager&&viewer?.profile?.role==='admin'&&path==='/canopy/manage/mission-mentorship'){
 content=selectedAdminCohort?.cohort_key==='she-leads-asia-c1-2027'?<CanopyMissionMentorship viewer={viewer} admin/>:<main className="canopyManager"><h1>Select Asia 2027 to manage Mission mentorship.</h1></main>;
 } else if(!manager&&!operational&&path==='/canopy/onboarding'){
    content=<CanopyAdmissionsOnboarding viewer={viewer}/>;

  } else if(courseTesterPath){
   content=(tester||viewer?.profile?.role==='admin')?<CanopyCourseTester embedded/>:<main className="canopyDashboard"><h1>Courses tester access required.</h1><p>This independent simulation is available only to authorised testers and administrators.</p></main>;
 } else if(tester&&path==='/canopy/test/celebration-asia'){
    if(testerCohortKey!=='she-leads-asia-c1-2027')return <CanopyRedirect to="/canopy/classroom" replace/>;
    content=<CanopyCohortParticipantRuntime viewer={viewer} cohortKey={testerCohortKey} membershipStatus="active" path={path} tester/>;
 } else if(tester&&path==='/canopy/test/feedback-2026'){
   return <CanopyRedirect to="/canopy/test/feedback" replace/>;
 } else if(tester&&path==='/canopy/test/feedback'){
   content=<FeedbackPreview viewer={viewer} cohortKey={testerCohortKey}/>;
  } else if(!manager&&(path==='/canopy/courses'||path.startsWith('/canopy/courses/'))){
  content=<CanopyCourses viewer={viewer} path={path} tester={tester&&testerRuntimeCohort?.cohort_key==='she-leads-asia-c1-2027'}/>;
 } else if(runtimeCohort&&(['/canopy/classroom','/canopy/course/she-leads','/canopy/assignments','/canopy/progress','/canopy/portfolio','/canopy/opportunities','/canopy/schedule','/canopy/resources','/canopy/help','/canopy/graduation','/canopy/certificate','/canopy/canvas','/canopy/opportunity-board','/canopy/funding'].includes(path)||path.startsWith('/canopy/course/she-leads/'))){
  content=<CanopyCohortParticipantRuntime viewer={viewer} cohortKey={runtimeCohort.cohort_key} membershipStatus={runtimeCohort.membership_status||'active'} path={path} tester={Boolean(testerRuntimeCohort)}/>;
 } else
 if(path==='/canopy/team-access')content=<CanopyTeamActivation viewer={viewer} onActivated={access=>window.location.assign(access?.cohort_key?'/canopy/operations':'/canopy/classroom')}/>;
 else if(manager&&path==='/canopy/manage/team-access')content=selectedAdminCohort?.cohort_key&&isPost2026RuntimeCohort(selectedAdminCohort.cohort_key)?<CohortStaffAdmin key={selectedAdminCohort.cohort_key} viewer={viewer} cohort={selectedAdminCohort}/>:legacyAdmin?<CanopyTeamAccessAdmin viewer={viewer}/>:<ManagerOperations {...managerSnapshotProps("overview")}/>;
 else if(manager&&path==='/canopy/manage/role-preview')content=legacyAdmin?<CanopyAdminRolePreview viewer={viewer}/>:<ManagerOperations {...managerSnapshotProps("overview")}/>;

 else if(tester&&path==='/canopy/test/cohort-workspace')content=viewer.selectionPreviewCohort?<CanopyRedirect to="/canopy/classroom" replace/>:<CanopyTesterRuntimeRouter viewer={viewer}/>;
 else if(manager&&viewer?.profile?.role==='admin'&&path==='/canopy/manage/graduation'&&isPost2026RuntimeCohort(selectedAdminCohort?.cohort_key))content=<Canopy2027AdminWorkspace key={selectedAdminCohort?.cohort_key+':'+path} viewer={viewer} cohort={selectedAdminCohort} view="graduation"/>;
 else if(manager&&viewer?.profile?.role==='admin'&&path==='/canopy/manage/graduation'&&selectedAdminCohort?.cohort_key===LEGACY_CANOPY_COHORT)content=<CanopyAdminClosing viewer={viewer} area="graduation"/>;
 else if(manager&&viewer?.profile?.role==='admin'&&path==='/canopy/manage/inactivity'&&selectedAdminCohort?.cohort_key===LEGACY_CANOPY_COHORT)content=<CanopySimpleInactivity viewer={viewer}/>;
 else if(manager&&viewer?.profile?.role==='admin'&&path==='/canopy/manage/credentials'){
   const credentialCohort=selectedAdminCohort?.cohort_key;
   if(credentialCohort===LEGACY_CANOPY_COHORT){
     content=<CanopyCredentialAdmin viewer={viewer}/>;
   }else if(['she-leads-climate-c3-2027','she-leads-asia-c1-2027'].includes(credentialCohort)){
     content=<Canopy2027AdminWorkspace key={credentialCohort+'-registry'} viewer={viewer} cohort={selectedAdminCohort} view="registry"/>;
   }else{
     content=<CanopyAdminCohortSafeHold cohort={selectedAdminCohort} section="Graduate registry"/>;
   }
 }
 else if(manager&&viewer?.profile?.role==='admin'&&path==='/canopy/manage/alumni-checkins')content=<CanopyAlumniAdmin key={selectedAdminCohort?.cohort_key} viewer={viewer} cohortKey={selectedAdminCohort?.cohort_key}/>;
 else if(manager&&path==='/canopy/manage/missions')content=<CanopyMissionAdmin viewer={viewer} cohortKey={selectedAdminCohort?.cohort_key||LEGACY_CANOPY_COHORT} cohort={selectedAdminCohort}/>;
 else if(manager&&path==='/canopy/manage/opportunities')content=<CanopyOpportunityAdmin viewer={viewer} cohortKey={selectedAdminCohort?.cohort_key||LEGACY_CANOPY_COHORT} cohort={selectedAdminCohort}/>;
 else if(manager&&path==='/canopy/manage/funding')content=<CanopyFundingAdmin viewer={viewer} cohortKey={selectedAdminCohort?.cohort_key||LEGACY_CANOPY_COHORT} cohort={selectedAdminCohort}/>;
 else if(manager&&path==='/canopy/manage/talent')content=<CanopyTalentAdmin viewer={viewer} cohortKey={selectedAdminCohort?.cohort_key||LEGACY_CANOPY_COHORT} cohort={selectedAdminCohort}/>;
 else if(manager&&viewer?.profile?.role==='admin'&&path==='/canopy/manage/talent-collaborations')content=<CanopyCollaborationOversight key={selectedAdminCohort?.cohort_key||LEGACY_CANOPY_COHORT} cohortKey={selectedAdminCohort?.cohort_key||LEGACY_CANOPY_COHORT} session={viewer.session}/>;
 else if(manager&&viewer?.profile?.role==='admin'&&path==='/canopy/manage/talent-finance')content=<CanopyTalentFinance session={viewer.session}/>;
 else if(manager&&viewer?.profile?.role==='admin'&&path==='/canopy/manage/admissions'&&selectedAdminCohort?.cohort_year>=2027)content=<CanopyAdmissionsAdmin key={selectedAdminCohort?.cohort_key} viewer={viewer} cohort={selectedAdminCohort}/>;
 else if(manager&&viewer?.profile?.role==='admin'&&path==='/canopy/manage/public-intake')content=<CanopyPublicIntakeAdmin viewer={viewer}/>;
 else if(manager&&viewer?.profile?.role==='admin'&&path==='/canopy/manage/recruitment')content=<CanopyGraduatePlacementAdmin key="womate-recruitment" viewer={viewer} recruitment/>;
 else if(manager&&viewer?.profile?.role==='admin'&&path==='/canopy/manage/graduate-placements')content=<CanopyGraduatePlacementAdmin key={selectedAdminCohort?.cohort_key} viewer={viewer} cohortKey={selectedAdminCohort?.cohort_key}/>;
 else if(manager&&viewer?.profile?.role==='admin'&&path==='/canopy/manage/rollover-2027')content=<CanopyRolloverAdmin viewer={viewer}/>;
 else if(manager&&viewer?.profile?.role==='admin'&&(path==='/canopy/courses'||path.startsWith('/canopy/courses/')))content=<CanopyCourses viewer={viewer} path={path}/>;
 else if(manager&&viewer?.profile?.role==='admin'&&(path==='/canopy/manage/courses'||path.startsWith('/canopy/manage/courses/')))content=<CanopyCourses viewer={viewer} path={path}/>;
 else if(manager&&viewer?.profile?.role==='admin'&&['she-leads-climate-c3-2027','she-leads-asia-c1-2027'].includes(selectedAdminCohort?.cohort_key)&&['/canopy/manage','/canopy/manage/schedule-2027','/canopy/manage/credentials','/canopy/manage/access','/canopy/manage/reviews','/canopy/manage/evaluation-responses','/canopy/manage/attendance','/canopy/manage/certificates','/canopy/manage/reports','/canopy/manage/communications','/canopy/manage/reminders','/canopy/manage/inactivity'].includes(path))content=<Canopy2027AdminWorkspace key={selectedAdminCohort?.cohort_key+':'+path} viewer={viewer} cohort={selectedAdminCohort} view={path==='/canopy/manage'?'overview':path==='/canopy/manage/inactivity'?'inactivity':path==='/canopy/manage/schedule-2027'?'schedule':path==='/canopy/manage/credentials'?'registry':path.split('/').pop()}/>;
 else if(manager&&viewer?.profile?.role==='admin'&&path==='/canopy/manage/spotlight'&&isPost2026RuntimeCohort(selectedAdminCohort?.cohort_key))content=<Spotlight2027Admin key={selectedAdminCohort.cohort_key} viewer={viewer} cohortKey={selectedAdminCohort.cohort_key}/>;
 else if(manager&&viewer?.profile?.role==='admin'&&path==='/canopy/manage/asia-staff-preview')content=selectedAdminCohort?.cohort_key==='she-leads-asia-c1-2027'?<AsiaStaffRolePreview viewer={viewer}/>:<main className="canopyManager"><h1>Select Asia 2027 to preview staff dashboards.</h1></main>;
 else if(manager&&viewer?.profile?.role==='admin'&&path==='/canopy/manage/staff-handbooks')content=selectedAdminCohort?.cohort_key==='she-leads-asia-c1-2027'?<CanopyStaffHandbooks key={selectedAdminCohort.cohort_key} viewer={viewer} admin/>:<main className="canopyManager"><h1>Select Asia 2027 to view staff handbooks.</h1></main>;
 else if(manager&&viewer?.profile?.role==='admin'&&path==='/canopy/manage/asia-team-recruitment')content=selectedAdminCohort?.cohort_key==='she-leads-asia-c1-2027'?<AsiaTeamRecruitmentAdmin viewer={viewer}/>:<main className="canopyManager"><h1>Select Asia 2027 to review team recruitment.</h1></main>;
 else if(manager&&path.startsWith('/canopy/manage')){const sub=path.split('/').pop();const view=path==='/canopy/manage'?'overview':sub;content=view==='attendance'?<CanopyAttendance key={selectedAdminCohort?.cohort_key||LEGACY_CANOPY_COHORT} viewer={viewer} cohortKey={selectedAdminCohort?.cohort_key||LEGACY_CANOPY_COHORT}/>:view==='selection-codes'?<CanopySelectionCodes key={selectedAdminCohort?.cohort_key||LEGACY_CANOPY_COHORT} session={viewer.session} cohort={selectedAdminCohort}/>:<ManagerOperations {...managerSnapshotProps(view)}/>}
 else if(operational&&['/canopy/operations','/canopy/coordinator','/canopy/fellow'].includes(path))content=<CanopyStaffDashboard viewer={viewer} access={viewer.staffAccess} data={staffDashboard} onReload={async()=>{try{setStaffDashboard(await getStaffDashboard(viewer.session))}catch(err){console.error(err)}}}/>;
 else if(path==='/canopy/classroom')content=tester?<TesterDashboard viewer={viewer} progress={progress} submissions={submissions}/>:<Dashboard viewer={viewer} progress={progress} submissions={submissions}/>;
 else if(!active&&!['/canopy/profile','/canopy/notifications','/canopy/help','/canopy/certificate','/canopy/rollover','/canopy/graduate-opportunities','/canopy/alumni-checkin'].includes(path))content=<Dashboard viewer={viewer} progress={progress} submissions={submissions}/>;
 else if(path==='/canopy/course/she-leads')content=<CourseOverview progress={progress} tester={tester}/>;
 else if(path==='/canopy/canvas')content=<CanopyCanvas viewer={viewer}/>;
 else if(path==='/canopy/notifications')content=<CanopyNotifications viewer={viewer} cohortKey={viewer?.profile?.role==='admin'?adminCohortKey:(tester?testerCohortKey:(runtimeCohort?.cohort_key||'2026'))}/>;
 else if(path==='/canopy/graduate-opportunities')content=<CanopyGraduateOpportunities viewer={viewer} tester={tester}/>;
 else if(path==='/canopy/rollover')content=<CanopyRolloverOffer viewer={viewer}/>;
 else if(path==='/canopy/help')content=<Suspense fallback={<main className="canopyHelp"><div className="canopyHelpLazyState">Opening Help & complaints…</div></main>}><CanopyHelp viewer={viewer}/></Suspense>;
 else if(path==='/canopy/graduation')content=<CanopyGraduationPortal viewer={viewer} tester={tester}/>;
 else if(path==='/canopy/alumni-checkin')content=<CanopyAlumniCheckin key={(viewer?.user?.id||'')+':'+tester+':'+(tester?testerCohortKey:learnerRuntimeCohort?.cohort_key||'')} viewer={viewer} tester={tester} cohortKey={tester?testerCohortKey:learnerRuntimeCohort?.cohort_key||''}/>;
 else if(path==='/canopy/certificate')content=<CanopyCertificate viewer={viewer} progress={progress} submissions={submissions}/>;
 else if(path==='/canopy/assignments')content=<CanopyAssignmentsV2 viewer={viewer}/>;
 else if(path==='/canopy/progress')content=<Progress progress={progress} submissions={submissions}/>;
 else if(path==='/canopy/portfolio')content=<CanopyPortfolioPage viewer={viewer} submissions={submissions}/>;
 else if(path==='/canopy/opportunities')content=<><CanopyMissionHub viewer={viewer}/><div style={{maxWidth:1050,margin:'0 auto',padding:'0 24px'}}><CanopyMissionMentorship viewer={viewer} tester={tester} embedded/></div></>;
 else if(path==='/canopy/opportunity-board')content=<CanopyOpportunityBoard viewer={viewer}/>;
 else if(path==='/canopy/funding')content=<CanopyFundingHub viewer={viewer}/>;
 else if(path==='/canopy/talent')content=<CanopyTalentNetwork viewer={viewer}/>;
 else if(path==='/canopy/talent/collaborations')content=<CanopyTalentNetwork viewer={viewer} view="collaborations"/>;
 else if(path==='/canopy/resources')content=<Resources/>;
 else if(path==='/canopy/profile')content=<Profile key={viewer?.user?.id} viewer={viewer} onReload={load}/>;
 else{const match=path.match(/^\/canopy\/course\/she-leads\/([^/]+)\/([^/]+)$/);if(match){const[,moduleId,last]=match;content=last==='quiz'?<Quiz moduleId={moduleId} session={viewer.session} reload={load} tester={tester}/>:<Lesson moduleId={moduleId} lessonId={last} progress={progress} session={viewer.session} reload={load} tester={tester}/>}else content=tester?<TesterDashboard viewer={viewer} progress={progress} submissions={submissions}/>:<Dashboard viewer={viewer} progress={progress} submissions={submissions}/>}
 const workspaceSwitcher=viewer?.profile?.role==='admin'?<CanopyAdminCohortBar header tester={path==='/canopy/test/courses'} session={viewer.session} coursePath={path} cohorts={adminCohorts} value={selectedAdminCohort?.cohort_key||adminCohortKey}
    coursesActive={(path==='/canopy/manage/courses'||path.startsWith('/canopy/manage/courses/'))||path==='/canopy/test/courses'||path==='/canopy/courses'||path.startsWith('/canopy/courses/')}
    onCourses={go}
    onChange={key=>{selectAdminCohort(key);if(!path.startsWith('/canopy/manage')||(path==='/canopy/manage/courses'||path.startsWith('/canopy/manage/courses/')))go('/canopy/manage')}}/>
  :tester&&!viewer.selectionPreviewCohort?<CanopyAdminCohortBar header tester session={viewer.session} coursePath={path} cohorts={CANOPY_TESTER_WORKSPACES} value={testerCohortKey}
    coursesActive={path==='/canopy/test/courses'||path==='/canopy/courses'||path.startsWith('/canopy/courses/')||path==='/canopy/expert-studio'}
    onCourses={go}
    onChange={key=>{if(!CANOPY_TESTER_COHORTS.has(key)||key===testerCohortKey)return;setCanopyTesterCohort(key);setTesterSelection(key);const shared=['/canopy/classroom','/canopy/course/she-leads','/canopy/assignments','/canopy/progress','/canopy/portfolio','/canopy/opportunities','/canopy/resources','/canopy/help','/canopy/graduation','/canopy/certificate','/canopy/alumni-checkin','/canopy/canvas','/canopy/opportunity-board','/canopy/funding','/canopy/profile','/canopy/notifications'];if(!shared.includes(path))go(path.startsWith('/canopy/course/she-leads/')?'/canopy/course/she-leads':'/canopy/classroom')}}/>
  :null;
 const independentCoursesSurface=path==='/canopy/test/courses'||path==='/canopy/courses'||path.startsWith('/canopy/courses/');

 if(independentCoursesSurface){
  return <><Helmet><title>{path==='/canopy/test/courses'?'Courses tester':'Courses Academy'} | WOMATE</title></Helmet>
   <LearnerShell viewer={viewer} progress={progress} learnerGates={learnerNavigationGates} adminCohort={null} notificationCohort={null} workspaceSwitcher={workspaceSwitcher}>{content}</LearnerShell>
  </>;
 }
 return <><Helmet><title>{isAnyCanopyStaff(viewer)?'Canopy Operations':'My Canopy'} | WOMATE</title></Helmet><CanopyLearningGuide path={path} viewer={viewer}/><LearnerShell viewer={viewer} progress={progress} learnerGates={learnerNavigationGates} adminCohort={selectedAdminCohort} notificationCohort={viewer?.profile?.role==='admin'?adminCohortKey:(tester?testerCohortKey:(runtimeCohort?.cohort_key||'2026'))} workspaceSwitcher={workspaceSwitcher}><React.Fragment key={tester?testerCohortKey:undefined}>{content}</React.Fragment></LearnerShell>{learnerRuntimeCohort&&['active','completed'].includes(learnerRuntimeCohort.membership_status)&&['she-leads-asia-c1-2027','she-leads-climate-c3-2027'].includes(learnerRuntimeCohort.cohort_key)&&<GraduationFeedbackGate key={learnerRuntimeCohort.cohort_key+':'+viewer.user.id} viewer={viewer} cohortKey={learnerRuntimeCohort.cohort_key}/>}</>
}
