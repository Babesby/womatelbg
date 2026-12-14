import useCollaborationReadReceipts from './useCollaborationReadReceipts';
import React,{useEffect,useMemo,useRef,useState}from'react';
import{BadgeCheck,BriefcaseBusiness,Camera,CheckCircle2,Globe2,Handshake,Search,ShieldCheck,Sparkles,UsersRound}from'lucide-react';
import{getCanopyTalentNetwork,getMyAcceptedCollaborationRequests,getMyFacilitationTerms,decideMyFacilitationTerms,closeExternalCollaboration,saveCanopyTalentSettings,sendCanopyCollaborationRequest,respondCanopyCollaborationRequest,getCanopyExternalCollaborationRequests,getCanopyExternalCollaborationThread,respondCanopyExternalCollaborationRequest,sendCanopyExternalCollaborationMessage,getAdminCanopyTalentNetwork,setAdminCanopyTalentVisibility,canopyProfilePhotoUrl}from'./canopyApi';
import'./canopyTalentNetwork.css';
import CanopyCollaborationOversight,{CollaborationControls} from './CanopyCollaborationOversight';
import {CanopyTalentFinanceLearner} from './CanopyTalentFinance';

const clean=v=>String(v||'').trim();
const interestList=v=>Array.isArray(v)?v:[];
const profileUrl=slug=>slug?'https://www.womate.org/talent/'+encodeURIComponent(slug):'';
const statusLabel=x=>x.visible?'LIVE':x.approved_for_discovery?(x.profile_ready?'APPROVED':'PROFILE REQUIRED'):x.eligible_for_discovery?'AWAITING APPROVAL':'NOT ELIGIBLE';

export default function CanopyTalentNetwork(props){
 const key=JSON.stringify([props.viewer?.user?.id||'',props.viewer?.runtimeCohort?.cohort_key||'']);
 return <CanopyTalentNetworkInner key={key} {...props}/>;
}
function CanopyTalentNetworkInner({viewer,view='directory'}){
 const[directoryOpen,setDirectoryOpen]=useState(true),[displayLimit,setDisplayLimit]=useState(9),[acceptedMember,setAcceptedMember]=useState([]),[data,setData]=useState({directory:[],incoming:[],outgoing:[],me:{}}),[external,setExternal]=useState({requests:[]}),[activeExternal,setActiveExternal]=useState(''),[externalThread,setExternalThread]=useState(null),[externalDraft,setExternalDraft]=useState(''),[query,setQuery]=useState(''),[country,setCountry]=useState('all'),[achievement,setAchievement]=useState('all'),[mentorOnly,setMentorOnly]=useState(false),[busy,setBusy]=useState(''),[msg,setMsg]=useState(''),[note,setNote]=useState({}),[compose,setCompose]=useState(null);

 const [loaded,setLoaded]=useState(false),[inboxRegion,setInboxRegion]=useState(''),[directoryRegion,setDirectoryRegion]=useState(''),[inboxQuery,setInboxQuery]=useState(''),[inboxFilter,setInboxFilter]=useState('all'),[mobilePane,setMobilePane]=useState('inbox'),[showDetails,setShowDetails]=useState(false);
 const profileRegion=data.me?.region||'';
 const currentRegion=viewer?.runtimeCohort?.cohort_key==='she-leads-asia-c1-2027'?'asia':viewer?.runtimeCohort?.cohort_key==='she-leads-climate-c3-2027'?'africa':profileRegion||'africa';
 const selectedInboxRegion=inboxRegion||currentRegion;
 const selectedDirectoryRegion=directoryRegion||currentRegion;
 const allowed=loaded&&data.me?.visible===true&&Boolean(profileRegion);
 const regionalRequests=(external.requests||[]).filter(r=>r.talent_region===selectedInboxRegion);
 const inboxRows=regionalRequests.filter(r=>(inboxFilter==='all'||r.status===inboxFilter||(inboxFilter==='unread'&&r.unread_count>0))&&[r.requester_name,r.requester_organization,r.last_message,r.message].join(' ').toLowerCase().includes(inboxQuery.trim().toLowerCase()));
 const regionalDirectory=(data.directory||[]).filter(r=>r.region===selectedDirectoryRegion);
 const messageViewport=useRef(null);

 // WOMATE 08.6J3E2 CONVERSATION SCOPE

 const currentConversation=useRef({});

 const externalSendLock=useRef(false);

 const inboxRequestSequence=useRef(0);

 // WOMATE 08.6J3E2 ACCOUNT RESET

 const externalOwner=useRef(
  viewer?.user?.id||''
 );

 const ownerChanged=
  externalOwner.current!==(viewer?.user?.id||'');

 useEffect(()=>{

  const userId=viewer?.user?.id||'';

  if(externalOwner.current===userId)return;

  externalOwner.current=userId;

  ++inboxRequestSequence.current;

  setExternal({requests:[]});

  setActiveExternal('');

  setExternalThread(null);

  setExternalDraft('');

  setMobilePane('inbox');

  setShowDetails(false);

 },[viewer?.user?.id]);


 const currentInboxScope=JSON.stringify([

  viewer?.user?.id||'',

  viewer?.session?.access_token||''

 ]);

 currentConversation.current={

  requestId:activeExternal,

  userId:viewer?.user?.id||'',

  token:viewer?.session?.access_token||'',

  scope:currentInboxScope,

  view

 };

 useEffect(()=>{if(view==='collaborations'&&messageViewport.current)messageViewport.current.scrollTop=messageViewport.current.scrollHeight},[view,activeExternal,externalThread?.messages?.length]);
 const [feeTerms,setFeeTerms]=useState([]),[termsMessage,setTermsMessage]=useState(''),[feeBusy,setFeeBusy]=useState('');
 const loadFeeTerms=async()=>{try{const d=await getMyFacilitationTerms(viewer.session);setFeeTerms(Array.isArray(d)?d:[])}catch(e){setTermsMessage(e.message)}};
 useEffect(()=>{loadFeeTerms()},[viewer.session?.access_token]);
 const decideTerms=async(id,accepted)=>{setFeeBusy(id);setTermsMessage('');try{await decideMyFacilitationTerms(viewer.session,id,accepted);await loadFeeTerms();setTermsMessage(accepted?'Your consent was recorded. The requester must separately agree before these terms become effective.':'Proposal declined. No fee applies.')}catch(e){setTermsMessage(e.message)}finally{setFeeBusy('')}};

 // WOMATE 08.6J3E2 INBOX REFRESH
 const loadExternal=async()=>{

  const scope=currentInboxScope;

  const request=++inboxRequestSequence.current;

  try{

   const response=await
    getCanopyExternalCollaborationRequests(

     viewer.session

    );

   if(

    currentConversation.current.scope!==scope||

    request!==inboxRequestSequence.current

   ){

    return null;

   }

   const result=response||{requests:[]};

   setExternal(result);

   return result;

  }catch(error){

   if(

    currentConversation.current.scope===scope&&

    request===inboxRequestSequence.current

   ){

    setMsg(

     error.message||

     'Collaboration inbox could not be refreshed.'

    );

   }

   // Preserve the existing inbox on network failure.

   return null;

  }

 };

 const load=async()=>{
  const scope=currentInboxScope;
  const current=()=>currentConversation.current.scope===scope;
  try{
   const x=await getCanopyTalentNetwork(viewer.session)||{directory:[],incoming:[],outgoing:[],me:{}};
   if(!current())return;
   setData(x);setMsg('');
   if(x.me?.visible&&x.me?.region)await loadExternal();
   else {++inboxRequestSequence.current;setExternal({requests:[]});}
  }catch(e){
   if(current()){setData({directory:[],incoming:[],outgoing:[],me:{}});setExternal({requests:[]});setMsg(e.message)}
  }finally{if(current())setLoaded(true)}
 };
 useEffect(()=>{setLoaded(false);setActiveExternal('');setExternalThread(null);setExternal({requests:[]});setInboxRegion('');setDirectoryRegion('');load()},[viewer?.user?.id,viewer?.session?.access_token]);
 useEffect(()=>{getMyAcceptedCollaborationRequests(viewer.session).then(x=>setAcceptedMember(Array.isArray(x)?x:[])).catch(()=>setAcceptedMember([]))},[viewer.session?.access_token]);
 useEffect(()=>{if(view!=='collaborations'||!allowed)return;const next=regionalRequests.some(r=>r.id===activeExternal)?activeExternal:regionalRequests[0]?.id||'';if(next!==activeExternal){setExternalThread(null);setExternalDraft('');setActiveExternal(next)}},[view,allowed,activeExternal,external.requests,selectedInboxRegion]);
 const syncCollaborationInbox=useRef(null);

 useEffect(()=>{

  if(view!=='collaborations'||!allowed)return;

  let alive=true;
  let running=false;

  const refresh=async()=>{

   if(!alive||
      running||
      document.visibilityState!=='visible')return;

   running=true;

   try{

    await loadExternal();

   }catch(e){

    if(alive)setMsg(e.message||'Unable to refresh inbox.');

   }finally{

    running=false;

   }

  };

  syncCollaborationInbox.current=refresh;

  const onVisible=()=>{

   if(document.visibilityState==='visible')refresh();

  };

  refresh();

  const timer=setInterval(refresh,60000);

  document.addEventListener(
   'visibilitychange',
   onVisible
  );

  return()=>{

   alive=false;

   clearInterval(timer);

   document.removeEventListener(
    'visibilitychange',
    onVisible
   );

   syncCollaborationInbox.current=null;

  };

 },[
  view,
  allowed,
  viewer?.user?.id,
  viewer?.session?.access_token
 ]);

 const activeRequestExists=regionalRequests.some(
  r=>r.id===activeExternal
 );

 const unreadRef=useRef(0);

 unreadRef.current=Number(
  regionalRequests.find(
   r=>r.id===activeExternal
  )?.unread_count||0
 );

 // WOMATE 08.6J3E2 THREAD POLLING
 useEffect(()=>{

  if(

   view!=='collaborations'||

   !allowed||

   !activeExternal||

   !regionalRequests.some(

    request=>request.id===activeExternal

   )

  ){

   return;

  }

  let alive=true;

  let running=false;

  const requestId=activeExternal;

  const scope=currentInboxScope;

  const pull=async()=>{

   if(

    !alive||

    running||

    document.visibilityState!=='visible'

   ){

    return;

   }

   running=true;

   try{

    const result=await
     getCanopyExternalCollaborationThread(

      viewer.session,

      requestId

     );

    if(

     alive&&

     result?.id===requestId&&

     currentConversation.current.scope===scope&&

     currentConversation.current.requestId===requestId&&

     currentConversation.current.view==='collaborations'

    ){

     setExternalThread(result);

    }

   }catch(error){

    if(

     alive&&

     currentConversation.current.scope===scope&&

     currentConversation.current.requestId===requestId

    ){

     setMsg(

      error.message||

      'Conversation could not be refreshed.'

     );

    }

   }finally{

    running=false;

   }

  };

  pull();

  const timer=window.setInterval(
   pull,
   30000
  );

  document.addEventListener(

   'visibilitychange',

   pull

  );

  return()=>{

   alive=false;

   window.clearInterval(timer);

   document.removeEventListener(

    'visibilitychange',

    pull

   );

  };

 },[

  view,

  allowed,

  activeExternal,

  selectedInboxRegion,

  currentInboxScope

 ]);

 const me=data.me||{};
 const countries=useMemo(()=>{
 const unique=new Map();
 regionalDirectory.forEach(x=>{const label=clean(x.country);const key=label.toLowerCase();if(label&&!unique.has(key))unique.set(key,label.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase()))});
 return [...unique.entries()].sort((a,b)=>a[1].localeCompare(b[1])).map(([key,label])=>({key,label,count:regionalDirectory.filter(x=>clean(x.country).toLowerCase()===key).length}));
 },[data.directory,selectedDirectoryRegion]);
 const rows=useMemo(()=>{const q=query.trim().toLowerCase();return regionalDirectory.filter(x=>
   (country==='all'||clean(x.country).toLowerCase()===country)&&
   (!mentorOnly||x.mentor_available)&&
   (achievement==='all'||(achievement==='modules'&&x.all_modules_completed)||(achievement==='mission'&&x.mission_completed)||(achievement==='final'&&x.final_team_completed)||(achievement==='spotlight'&&x.spotlight_count>0))&&
   (!q||[x.full_name,x.country,x.headline,...interestList(x.climate_interests)].some(v=>String(v||'').toLowerCase().includes(q)))
 )},[data.directory,selectedDirectoryRegion,query,country,achievement,mentorOnly]);
 const chooseCountry=value=>{setCountry(value);setDisplayLimit(9)};
 const copyProfile=async()=>{const url=profileUrl(me.public_slug);if(!url)return;try{await navigator.clipboard.writeText(url);setMsg('Your personal Talent Discovery link was copied.')}catch{window.prompt('Copy your personal WOMATE link',url)}};
 const save=async patch=>{setBusy('settings');try{await saveCanopyTalentSettings(viewer.session,{discoverable:me.discoverable,mentorAvailable:patch.mentor_available??me.mentor_available,collaborationOpen:patch.collaboration_open??me.collaboration_open,headline:patch.headline??me.headline,interests:patch.climate_interests??interestList(me.climate_interests)});await load();setMsg('Talent profile updated.')}catch(e){setMsg(e.message)}finally{setBusy('')}};
 const send=async userId=>{const text=clean(note[userId]);if(!text){setMsg('Add a short collaboration note first.');return}setBusy(userId);try{await sendCanopyCollaborationRequest(viewer.session,userId,text);setNote(n=>({...n,[userId]:''}));await load();setMsg('Collaboration request sent.')}catch(e){setMsg(e.message)}finally{setBusy('')}};
 const respond=async(id,accept)=>{setBusy(id);try{await respondCanopyCollaborationRequest(viewer.session,id,accept);await load();setMsg(accept?'Collaboration request accepted.':'Request declined.')}catch(e){setMsg(e.message)}finally{setBusy('')}};
 const respondExternal=async(id,accept)=>{setBusy(id);try{await respondCanopyExternalCollaborationRequest(viewer.session,id,accept);await loadExternal();if(accept)setActiveExternal(id);setMsg(accept?'Public collaboration request accepted. Private chat is now open.':'Public collaboration request declined.')}catch(e){setMsg(e.message)}finally{setBusy('')}};
 const closeExternal=async id=>{if(!window.confirm('Close this collaboration and revoke the requester’s existing private chat link? This cannot be undone.'))return;setBusy(id);try{await closeExternalCollaboration(viewer.session,id);if(activeExternal===id){setActiveExternal('');setExternalThread(null)}await loadExternal();setMsg('This collaboration has been closed and its previous private link revoked.')}catch(e){setMsg(e.message)}finally{setBusy('')}};

 // WOMATE 08.6J3E2 SEND ISOLATION

 const sendExternal=async()=>{

  const message=clean(externalDraft);

  const originalDraft=externalDraft;

  const requestId=activeExternal;

  const scope=currentInboxScope;

  if(

   ownerChanged||

   externalSendLock.current||

   !message||

   !requestId

  ){

   return;

  }

  const sameConversation=()=>

   currentConversation.current.scope===scope&&

   currentConversation.current.requestId===requestId&&

   currentConversation.current.view==='collaborations';

  externalSendLock.current=true;

  setBusy(requestId);

  try{

   await sendCanopyExternalCollaborationMessage(

    viewer.session,

    requestId,

    message

   );

   if(sameConversation()){

    setExternalDraft(previous=>

     previous===originalDraft

      ?''

      :previous

    );

    try{

     const result=await
      getCanopyExternalCollaborationThread(

       viewer.session,

       requestId

      );

     if(

      sameConversation()&&

      result?.id===requestId

     ){

      setExternalThread(result);

     }

    }catch{

     if(sameConversation()){

      setMsg(

       'Message sent. Conversation will refresh automatically.'

      );

     }

    }

   }

   if(

    currentConversation.current.scope===scope

   ){

    await loadExternal();

   }

  }catch(error){

   if(sameConversation()){

    setMsg(

     error.message||

     'Message could not be sent.'

    );

   }

  }finally{

   externalSendLock.current=false;

   if(

    currentConversation.current.scope===scope

   ){

    setBusy(previous=>

     previous===requestId

      ?''

      :previous

    );

   }

  }

 };


 useCollaborationReadReceipts({

  enabled:

   !ownerChanged&&

   view==='collaborations'&&

   allowed,

  requestId:activeExternal,

  thread:

   !ownerChanged&&

   externalThread?.id===activeExternal

    ?externalThread

    :null,

  session:viewer.session,

  userId:viewer?.user?.id,

  viewport:messageViewport,

  mobilePane,

  refreshInbox:loadExternal

 });

 if(view==='collaborations'&&!allowed)return <main className="ct-page" style={{maxWidth:1000,margin:'auto',padding:24}}><div style={{display:'flex',alignItems:'center',gap:12,borderBottom:'1px solid #a0aaa566',padding:'12px 0'}}><ShieldCheck size={23}/><h1 style={{fontSize:24,margin:0}}>Collaboration inbox</h1></div><p style={{fontSize:14,maxWidth:520,lineHeight:1.7,margin:'16px 0'}}>{!loaded?'Checking access…':msg||'Your inbox unlocks when your professional profile is published in Talent Discovery.'}</p><button className="ct-chatRefresh" onClick={()=>{window.history.pushState({},'','/canopy/talent');window.dispatchEvent(new CustomEvent('womate:navigate',{detail:{path:'/canopy/talent'}}))}}>Go to Talent Discovery</button></main>;

 if(view==='collaborations')return <main className={'ct-chatWorkspace ct-inbox27 ct-pane-'+mobilePane}><style>{inboxCss}</style>
  <header className="ct-chatWorkspaceTop"><div><button type="button" className="ct-chatBack" onClick={()=>{window.history.pushState({},'','/canopy/talent');window.dispatchEvent(new CustomEvent('womate:navigate',{detail:{path:'/canopy/talent'}}))}}>← Talent Discovery</button><h1>Collaboration inbox</h1></div><button type="button" className="ct-chatRefresh" onClick={()=>syncCollaborationInbox.current?syncCollaborationInbox.current():loadExternal()}>Refresh</button></header>
  <div role="group" aria-label="Collaboration region" style={{display:'flex',gap:8,margin:'0 0 14px',flexWrap:'wrap'}}>{['africa','asia'].map(region=><button type="button" key={region} className="ct-chatRefresh" aria-pressed={selectedInboxRegion===region} style={{fontWeight:700,background:selectedInboxRegion===region?'#073b39':'transparent',color:selectedInboxRegion===region?'#fff':'inherit'}} onClick={()=>{setInboxRegion(region);setActiveExternal('');setExternalThread(null);setExternalDraft('');setMobilePane('inbox');setShowDetails(false)}}>{region==='asia'?'Asia':'Africa'} ({(external.requests||[]).filter(r=>r.talent_region===region).length})</button>)}</div>
  <div className="ct-chatLayout">
   <aside className="ct-chatInbox" aria-label="Collaboration request list"><div className="ct-chatInboxHead"><strong>Conversations</strong><span>{regionalRequests.length}</span></div><div className="ct-inboxTools"><input type="search" aria-label="Search conversations" placeholder="Search conversations" value={inboxQuery} onChange={e=>setInboxQuery(e.target.value)}/><div role="group" aria-label="Conversation filter">{[['all','All'],['unread','Unread'],['pending','Requests'],['accepted','Accepted']].map(([k,v])=><button key={k} aria-pressed={inboxFilter===k} onClick={()=>setInboxFilter(k)}>{v}</button>)}</div></div>
    {inboxRows.length?inboxRows.map(r=><button type="button" key={r.id} className={'ct-chatInboxItem '+(activeExternal===r.id?'active':'')} aria-pressed={activeExternal===r.id} onClick={()=>{

 if(activeExternal!==r.id){

  if(clean(externalDraft)&&!window.confirm(
   'Switch conversation and discard your unsent message?'
  ))return;

  setActiveExternal(r.id);
  setExternalThread(null);
  setExternalDraft('');

 }

 setMobilePane('chat');
 setShowDetails(false);

}}><span className="ct-chatInitial">{String(r.requester_name||'W').slice(0,1).toUpperCase()}</span><span className="ct-chatInboxText"><strong>{r.requester_name}</strong><small>{r.requester_organization||'Independent enquiry'}</small><em>{r.last_message||r.message}</em></span><span className={'ct-chatMiniStatus '+r.status}>{r.unread_count>0?<b className="ct-unread" aria-label={r.unread_count+" unread messages"}>{r.unread_count}</b>:r.status}</span></button>):<p className="ct-chatEmpty">No conversations match this view.</p>}
   </aside>
   <section className="ct-chatConversation" aria-label="Private collaboration conversation">
    {(()=>{const selected=regionalRequests.find(r=>r.id===activeExternal)||regionalRequests[0];return selected?<>
     <header className="ct-chatPerson"><button className="ct-mobileBack" onClick={()=>{setMobilePane('inbox');setShowDetails(false)}}>← Inbox</button><span className="ct-chatPersonAvatar">{String(selected.requester_name||'W').slice(0,1).toUpperCase()}</span><div><h2>{selected.requester_name}</h2><p>{selected.requester_organization||'Independent enquiry'} <span aria-hidden="true">·</span> <span className={'ct-chatState '+selected.status}>{selected.status}</span></p></div><button className="ct-detailsToggle" aria-expanded={showDetails} onClick={()=>setShowDetails(v=>!v)}>{showDetails?'Hide details':'Details'}</button></header>
     <div className="ct-chatMessageScroll" ref={messageViewport} role="log" aria-live="polite" aria-label="Private conversation messages" aria-relevant="additions text" aria-atomic="false">{!ownerChanged&&externalThread?.id===selected.id&&externalThread?.messages?.length&&selected.id===activeExternal?externalThread.messages.map(m=><div key={m.id} data-collaboration-message-id={m.id} className={'ct-chatBubble '+m.sender_kind}><small>{m.sender_kind==='participant'?'You':m.sender_kind==='visitor'?selected.requester_name:'WOMATE'}</small><p>{m.body}</p>{m.created_at&&<time dateTime={m.created_at}>{new Date(m.created_at).toLocaleString()}</time>}</div>):<div className="ct-chatIntroMessage"><p>{selected.message}</p><small>{selected.status==='pending'?'Accept this request to begin your private conversation.':selected.status==='accepted'?'Select this conversation to see the messages.':'This request is '+selected.status+'.'}</small></div>}</div>
     {selected.status==='accepted'&&selected.id===activeExternal?<div className="ct-chatComposerBar"><textarea rows={2} maxLength={1200} value={externalDraft} onChange={e=>setExternalDraft(e.target.value)} placeholder={'Message '+selected.requester_name} aria-label="Type a private message"/><button type="button" disabled={busy===activeExternal||!clean(externalDraft)} onClick={sendExternal} aria-label="Send private message">Send</button></div>:<div className="ct-chatComposerDisabled">{selected.status==='pending'?<div className="ct-requestActions"><button disabled={busy===selected.id} onClick={()=>respondExternal(selected.id,true)}>Accept request</button><button disabled={busy===selected.id} onClick={()=>respondExternal(selected.id,false)}>Decline</button></div>:'Messaging is unavailable for this request.'}</div>}
    </>:<div className="ct-chatEmptyState"><Handshake size={28}/><h2>Your collaboration inbox</h2><p>Select an enquiry to see the conversation.</p></div>})()}
   </section>
   <aside className={'ct-chatDetails '+(showDetails?'is-open':'')} aria-label="Conversation details and safety"><div className="ct-chatDetailsHead"><h2>Request details</h2><button onClick={()=>setShowDetails(false)} aria-label="Close request details">Close</button></div>
    {(()=>{const r=regionalRequests.find(r=>r.id===activeExternal)||regionalRequests[0];return r?<><div className="ct-chatRequestSummary"><strong>{r.requester_name}</strong><p>{r.requester_email}</p><span>{r.message}</span></div><div className="ct-chatActionList">{r.status==='pending'?<><button type="button" disabled={busy===r.id} onClick={()=>{setActiveExternal(r.id);respondExternal(r.id,true)}}>Accept request</button><button type="button" className="ghost" disabled={busy===r.id} onClick={()=>respondExternal(r.id,false)}>Decline</button></>:r.status==='accepted'&&<button type="button" onClick={()=>setActiveExternal(r.id)}>Open conversation</button>}{r.status!=='closed'&&<button type="button" className="ghost ct-chatClose" disabled={busy===r.id} onClick={()=>closeExternal(r.id)}>Close & revoke access</button>}</div><CollaborationControls key={r.id} session={viewer.session} channel="public" requestId={r.id} status={r.status}/></>:<p className="ct-chatEmpty">Request information will appear here.</p>})()}
   </aside>
  </div>{msg&&<p role="status" className="ct-chatNotice">{msg}</p>}
 </main>;
 return <main className="ct-page ct-directory28"><style>{talentCss28}</style>
 <header className="td28-head"><h1>Talent Discovery</h1><div><strong>{me.completed_modules||0}/5</strong> modules completed</div></header>
 <details className="td28-settings"><summary>My discovery profile <span>{statusLabel(me).toLowerCase()}</span></summary>
  <section className={'ct-approvalPanel '+(me.visible?'isLive':me.approved_for_discovery?'isApproved':'')}>
   <div className="ct-approvalIcon">{me.visible?<CheckCircle2/>:me.approved_for_discovery?<Camera/>:<ShieldCheck/>}</div>
   <div><small>YOUR TALENT DISCOVERY STATUS</small><h2>{me.visible?'Your profile is live in Talent Discovery':me.approved_for_discovery?'WOMATE approved you — finish your profile':'WOMATE approval is required'}</h2>
   <p>{me.visible?'Your public professional profile is now discoverable through WOMATE Talent Discovery.':me.approved_for_discovery?'Add a profile image, professional headline and climate interests. Once all required profile details are complete, your approved profile appears automatically.':me.eligible_for_discovery?'You meet the achievement requirement. Admin must approve your profile before it can appear in Talent Discovery.':'Talent Discovery eligibility unlocks after all five modules are completed or WOMATE approves an individual Mission contribution as Mission Completed.'}</p></div>
   {!me.profile_ready&&me.approved_for_discovery&&<button onClick={()=>{window.history.pushState({},'','/canopy/profile');window.dispatchEvent(new CustomEvent('womate:navigate',{detail:{path:'/canopy/profile'}}));window.scrollTo({top:0,behavior:'smooth'})}}>Complete profile</button>}
  </section>

  {me.visible&&me.public_slug&&<section className="ct-ownPublicLink" aria-label="Your public profile link"><div className="ct-shareIntro"><small>YOUR PUBLIC PROFESSIONAL PROFILE</small><h2>Share your WOMATE profile</h2><p>Use this unique link on LinkedIn, your CV or your portfolio.</p></div><div className="ct-shareLinkGroup"><label htmlFor="ct-personal-link">Your public profile link</label><div className="ct-shareLinkField"><input id="ct-personal-link" value={profileUrl(me.public_slug)} readOnly onFocus={e=>e.target.select()} aria-label="Public Talent Discovery profile URL"/><button type="button" onClick={copyProfile}>Copy link</button></div><a className="ct-sharePreview" href={profileUrl(me.public_slug)} target="_blank" rel="noopener noreferrer">View your public profile</a></div></section>}
  <section className="ct-settings"><div><small>YOUR PROFESSIONAL PROFILE</small><h2>Discovery details</h2><p className="ct-hint">Visibility is controlled by WOMATE approval. You control your professional description, interests and collaboration availability.</p></div>
   <div className="ct-statusStrip"><span className={me.approved_for_discovery?'ok':'wait'}><ShieldCheck/> {me.approved_for_discovery?'Admin approved':'Admin approval pending'}</span><span className={me.eligible_for_discovery?'ok':'wait'}><BadgeCheck/> {me.eligible_for_discovery?'Achievement eligible':'Achievement gate pending'}</span><span className={me.avatar_path?'ok':'wait'}><Camera/> {me.avatar_path?'Photo added':'Photo required'}</span><span className={me.profile_ready?'ok':'wait'}><CheckCircle2/> {me.profile_ready?'Profile complete':'Profile incomplete'}</span></div>
   <div className="ct-toggleRow"><label><input type="checkbox" checked={!!me.collaboration_open} disabled={busy==='settings'} onChange={e=>save({collaboration_open:e.target.checked})}/><span>Open to collaboration</span></label><label className={!me.alumni?'isDisabled':''}><input type="checkbox" checked={!!me.mentor_available} disabled={!me.alumni||busy==='settings'} onChange={e=>save({mentor_available:e.target.checked})}/><span>Available to mentor</span></label></div>
   <div className="ct-fields"><label>Professional headline<input value={me.headline||''} maxLength={120} onChange={e=>setData(d=>({...d,me:{...d.me,headline:e.target.value}}))} onBlur={()=>save({headline:me.headline})} placeholder="Climate advocate, researcher, circular economy builder..."/></label><label>Climate interests<input value={interestList(me.climate_interests).join(', ')} onChange={e=>setData(d=>({...d,me:{...d.me,climate_interests:e.target.value.split(',').map(v=>v.trim()).filter(Boolean)}}))} onBlur={()=>save({climate_interests:me.climate_interests})} placeholder="Adaptation, policy, waste, climate justice"/></label></div>
   {!me.avatar_path&&<p className="ct-profileAction"><Camera/> Add your professional image from <button onClick={()=>{window.history.pushState({},'','/canopy/profile');window.dispatchEvent(new CustomEvent('womate:navigate',{detail:{path:'/canopy/profile'}}));window.scrollTo({top:0,behavior:'smooth'})}}>Profile & settings</button>.</p>}
  </section>

 </details>
  {(data.incoming||[]).length>0&&<section className="ct-requests"><div className="ct-sectionHead"><div><small>COLLABORATION REQUESTS</small><h2>People reaching out</h2></div></div>{data.incoming.map(r=><article key={r.id}><div><b>{r.requester_name}</b><span>{r.requester_country||'Canopy member'}</span><p>{r.message}</p></div><div><button disabled={busy===r.id} onClick={()=>respond(r.id,true)}>Accept</button><button className="ghost" disabled={busy===r.id} onClick={()=>respond(r.id,false)}>Decline</button><CollaborationControls session={viewer.session} channel="member" requestId={r.id} status={r.status}/></div></article>)}</section>}


  {allowed&&<details className="td28-settings td29-collaboration">
 <summary>
  Commercial agreements & collaborations
  {(external.requests||[]).some(r=>Number(r.unread_count)>0)&&
   <span className="td29-unread">New messages</span>}
 </summary>

 <div className="td29-collaboration-content">

  <section className="ct-collabShortcut">

   <div>
    <h2>External collaborations</h2>
    <p>
     {(external.requests||[]).length} enquiries
     {' · '}
     {(external.requests||[]).reduce(
       (total,r)=>total+Number(r.unread_count||0),0
     )} unread messages
    </p>
   </div>

   <a className="td29-inbox-link"
    href="/canopy/talent/collaborations">

    Open inbox

   </a>

  </section>

{feeTerms.length>0&&<section className="ct-requests">
   <div className="ct-sectionHead"><div><small>OPTIONAL COMMERCIAL AGREEMENTS</small><h2>Review proposed facilitation terms</h2><p>Networking, mentorship and volunteer collaboration remain free. Only agree if the terms match your understanding. No payments are processed here.</p></div></div>
   {feeTerms.map(t=><article key={t.id}><div><b>{t.scope}</b><p>Prospective project value: {t.currency} {Number(t.deal_value).toLocaleString()} · Proposed WOMATE fee: {t.fee_rate}% paid by the requester organisation</p><span>Status: {t.status}</span></div>
    {t.status==='proposed'&&<div><button type="button" disabled={feeBusy===t.id} onClick={()=>decideTerms(t.id,true)}>Agree to these terms</button><button type="button" className="ghost" disabled={feeBusy===t.id} onClick={()=>decideTerms(t.id,false)}>Decline</button></div>}
   </article>)}
   {termsMessage&&<p role="status">{termsMessage}</p>}
  </section>}

  {feeTerms.length===0&&
   <section className="td29-agreement-empty">
    <h3>Proposed commercial agreements</h3>
    <p>No facilitation terms have been proposed.</p>
   </section>}

  <CanopyTalentFinanceLearner session={viewer.session}/>

  <p className="td29-collaboration-note">
   Networking, mentorship and volunteer collaborations
   remain free. Commercial agreements are optional.
   Payments are not currently processed through Canopy.
  </p>

 </div>

</details>}

  {acceptedMember.length>0&&<section className="ct-requests"><div className="ct-sectionHead"><div><small>ACCEPTED COLLABORATIONS</small><h2>Manage your ongoing connections</h2><p>Report concerns and share optional progress. Your private discussions remain private.</p></div></div>{acceptedMember.map(r=><article key={r.id}><div><b>{r.requester_name}</b><span>Accepted WOMATE member collaboration</span></div><CollaborationControls session={viewer.session} channel="member" requestId={r.id} status="accepted"/></article>)}</section>}


  <section className="ct-directory ct-directoryExplorer" aria-label="Talent Discovery directory">
   <div className="ct-sectionHead ct-directoryHeader"><div><h2>Talent directory</h2></div><button type="button" className="ct-directoryToggle" aria-expanded={directoryOpen} aria-controls="ct-directory-content" onClick={()=>setDirectoryOpen(v=>!v)}>{directoryOpen?'Hide directory':'Browse talent'} <span aria-hidden="true">{directoryOpen?'−':'+'}</span></button></div>
   {directoryOpen&&<div id="ct-directory-content" className="ct-directoryContent">
    <div className="ct-countryList" role="group" aria-label="Talent programme region">{['africa','asia'].map(region=><button type="button" key={region} className={selectedDirectoryRegion===region?'selected':''} aria-pressed={selectedDirectoryRegion===region} onClick={()=>{setDirectoryRegion(region);chooseCountry('all')}}><span>{region==='asia'?'Asia':'Africa'}</span><b>{(data.directory||[]).filter(x=>x.region===region).length}</b></button>)}</div>
    <div className="ct-filterBar ct-directoryFilters">
      <label className="ct-searchWide"><Search size={17}/><input value={query} onChange={e=>{setQuery(e.target.value);setDisplayLimit(9)}} placeholder="Search people, interests or specialties" aria-label="Search talent directory"/></label>
      <label className="ct-filterSelect">Country<select value={country} onChange={e=>chooseCountry(e.target.value)}><option value="all">All countries</option>{countries.map(x=><option key={x.key} value={x.key}>{x.label} ({x.count})</option>)}</select></label><label className="ct-filterSelect">Achievement<select value={achievement} onChange={e=>{setAchievement(e.target.value);setDisplayLimit(9)}}><option value="all">All achievements</option><option value="modules">All modules completed</option><option value="mission">Mission completed</option><option value="final">Final Mission team</option><option value="spotlight">Canopy Spotlight</option></select></label>
      <label className="td28-check"><input type="checkbox" checked={mentorOnly} onChange={e=>{setMentorOnly(e.target.checked);setDisplayLimit(9)}}/> Mentors only</label>
    </div>
    <div className="ct-directoryResultHead"><strong>{rows.length} {rows.length===1?'profile':'profiles'} {country==='all'?'in '+(selectedDirectoryRegion==='asia'?'Asia':'Africa'):'in '+(countries.find(c=>c.key===country)?.label||country)}</strong>{(query||mentorOnly||achievement!=='all'||country!=='all')&&<button type="button" onClick={()=>{setQuery('');setMentorOnly(false);setAchievement('all');chooseCountry('all')}}>Clear filters</button>}</div>
    {msg&&<p className="ct-msg" role="status">{msg}</p>}
    <div className="td28-list">{rows.length?rows.slice(0,displayLimit).map(x=><article key={x.user_id} className="td28-person">
 <img className="td28-photo" src={canopyProfilePhotoUrl(x.avatar_path)} alt="" loading="lazy"/>
 <div className="td28-personbody"><h3>{x.full_name}</h3><p className="td28-location">{x.country||'Country not recorded'}</p><p className="td28-headline">{x.headline}</p>
 <div className="td28-achievements">{x.all_modules_completed&&<span><BadgeCheck size={14}/> Modules completed</span>}{x.mission_completed&&<span><ShieldCheck size={14}/> Verified mission</span>}{x.final_team_completed&&<span>Final Mission team</span>}{x.spotlight_count>0&&<span>Spotlight</span>}{x.mentor_available&&<span>Mentor</span>}</div>
 {interestList(x.climate_interests).length>0&&<p className="td28-interests">{interestList(x.climate_interests).filter(Boolean).join(' · ')}</p>}</div>
 <div className="td28-actions">{x.public_slug&&<a href={profileUrl(x.public_slug)} target="_blank" rel="noopener noreferrer">View profile</a>}{x.collaboration_open&&allowed&&<button type="button" onClick={()=>setCompose(compose===x.user_id?null:x.user_id)} aria-expanded={compose===x.user_id}>{compose===x.user_id?'Cancel':'Collaborate'}</button>}</div>
 {compose===x.user_id&&allowed&&x.collaboration_open&&<div className="td28-compose"><label>Message to {x.full_name}<textarea rows={3} maxLength={600} value={note[x.user_id]||''} onChange={e=>setNote(n=>({...n,[x.user_id]:e.target.value}))} placeholder="Briefly describe your proposed collaboration."/></label><button disabled={busy===x.user_id||clean(note[x.user_id]).length<5} onClick={async()=>{await send(x.user_id);setCompose(null)}}>Send request</button></div>}
 </article>):<p className="td28-empty">No profiles match these filters.</p>}</div>
    {rows.length>displayLimit&&<div className="ct-moreResults"><button type="button" onClick={()=>setDisplayLimit(n=>n+9)}>Show more profiles <span>({rows.length-displayLimit} remaining)</span></button></div>}
   </div>}
  </section>
 </main>
}

export function CanopyTalentAdmin({viewer,cohortKey='she-leads-climate-c2-2026',cohort=null}){
 const[data,setData]=useState({rows:[]}),[query,setQuery]=useState(''),[status,setStatus]=useState('eligible'),[achievement,setAchievement]=useState('all'),[busy,setBusy]=useState(''),[msg,setMsg]=useState('');
 const load=async()=>{try{setData(await getAdminCanopyTalentNetwork(viewer.session,cohortKey)||{rows:[]});setMsg('')}catch(e){setMsg(e.message)}};useEffect(()=>{load()},[cohortKey]);
 const rows=useMemo(()=>{const q=query.trim().toLowerCase();return(data.rows||[]).filter(x=>{
   const statusOk=status==='all'||(status==='live'&&x.visible)||(status==='approved'&&x.approved_for_discovery&&!x.visible)||(status==='eligible'&&x.eligible_for_discovery&&!x.approved_for_discovery)||(status==='ineligible'&&!x.eligible_for_discovery);
   const achievementOk=achievement==='all'||(achievement==='modules'&&x.all_modules_completed)||(achievement==='mission'&&x.mission_completed)||(achievement==='final'&&x.final_team_completed);
   return statusOk&&achievementOk&&(!q||[x.full_name,x.country,x.headline].some(v=>String(v||'').toLowerCase().includes(q)));
 })},[data.rows,query,status,achievement]);
 const moderate=async x=>{const next=!x.approved_for_discovery;const remark=next?'Approved by WOMATE for Talent Discovery.':'Talent Discovery approval revoked by WOMATE.';setBusy(x.user_id);try{await setAdminCanopyTalentVisibility(viewer.session,x.user_id,next,remark);await load();setMsg(next?'Talent Discovery approval saved. The learner has been notified to complete her profile and image.':'Talent Discovery approval revoked.')}catch(e){setMsg(e.message)}finally{setBusy('')}};
 return <main className="ct-page ct-admin"><header className="ct-hero"><div><span>TALENT DISCOVERY ADMIN</span><h1>Approve evidence-backed talent.</h1><p>{cohort?<><b>{cohort.display_name}</b> · </>:null}Approval alone does not publish a profile. A learner must also have all five modules completed or Mission Completed, plus a complete professional profile and image.</p></div><div className="ct-proof"><b>{data.visible_count||0}</b><span>live profiles</span><em>{data.approved_count||0} approved</em></div></header>
  {viewer?.profile?.role==='admin'&&<CanopyCollaborationOversight session={viewer.session}/>}
  <section className="ct-adminSummary"><span><b>{(data.rows||[]).filter(x=>x.eligible_for_discovery&&!x.approved_for_discovery).length}</b> awaiting approval</span><span><b>{(data.rows||[]).filter(x=>x.approved_for_discovery&&!x.profile_ready).length}</b> approved · profile needed</span><span><b>{data.visible_count||0}</b> live</span><span><b>{(data.rows||[]).filter(x=>x.mission_completed).length}</b> Mission Completed</span></section>
  <section className="ct-directory"><div className="ct-sectionHead"><div><small>APPROVAL QUEUE</small><h2>Talent Discovery controls</h2></div></div>
   <div className="ct-filterBar ct-adminFilterBar"><label className="ct-searchWide"><Search/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search learner, country or headline"/></label><select value={status} onChange={e=>setStatus(e.target.value)}><option value="eligible">Eligible · awaiting approval</option><option value="approved">Approved · not live</option><option value="live">Live profiles</option><option value="ineligible">Not yet eligible</option><option value="all">All learners</option></select><select value={achievement} onChange={e=>setAchievement(e.target.value)}><option value="all">All achievements</option><option value="modules">All modules completed</option><option value="mission">Mission Completed</option><option value="final">Final Mission team</option></select></div>
   {msg&&<p className="ct-msg">{msg}</p>}
   <div className="ct-adminRows">{rows.map(x=><article key={x.user_id} className={x.visible?'isLive':''}><div className="ct-adminPerson"><div className="ct-adminAvatar">{x.avatar_path?<img src={canopyProfilePhotoUrl(x.avatar_path)} alt=""/>:<span>{String(x.full_name||'?').slice(0,1)}</span>}</div><div><b>{x.full_name}</b><span>{x.country||'Country missing'} · {x.completed_modules||0}/5 modules</span><small>{statusLabel(x)}</small></div></div><div className="ct-adminFlags">{x.all_modules_completed&&<span>All modules</span>}{x.mission_completed&&<span>Mission Completed</span>}{x.final_team_completed&&<span>Final Mission team</span>}{x.priority_points>0&&<span>Verified Talent Priority · {x.priority_points}/40</span>}{x.spotlight_count>0&&<span>Spotlight</span>}{!x.avatar_path&&<span className="warn">Photo missing</span>}{!x.profile_ready&&<span className="warn">Profile incomplete</span>}</div><button disabled={busy===x.user_id||(!x.approved_for_discovery&&!x.eligible_for_discovery)} className={x.approved_for_discovery?'warn':''} onClick={()=>moderate(x)}>{x.approved_for_discovery?'Revoke approval':'Approve for Talent Discovery'}</button></article>)}{!rows.length&&<div className="ct-empty">No learners match these filters.</div>}</div>
  </section>
 </main>
}

const inboxCss=`.ct-inbox27{max-width:1320px;margin:auto;padding:20px clamp(12px,3vw,28px)!important;font-family:Manrope,system-ui,sans-serif}.ct-inbox27 .ct-chatWorkspaceTop{padding:0 0 14px!important;box-shadow:none!important;background:transparent!important;border:0!important;border-bottom:1px solid #85958b66!important;border-radius:0!important;margin-bottom:14px}.ct-inbox27 h1{font-size:28px!important;margin:6px 0!important}.ct-inbox27 .ct-chatLayout{position:relative;display:grid!important;grid-template-columns:minmax(230px,31%) minmax(0,1fr)!important;gap:0!important;min-height:480px;border:1px solid #85958b66;border-radius:8px;overflow:hidden}.ct-inbox27 :is(.ct-chatInbox,.ct-chatConversation,.ct-chatDetails){border:0!important;box-shadow:none!important;border-radius:0!important;min-width:0;background:transparent!important}.ct-inbox27 .ct-chatInbox{border-right:1px solid #85958b66!important}.ct-inbox27 .ct-chatInboxItem{border:0!important;border-bottom:1px solid #85958b44!important;border-radius:0!important;margin:0!important;padding:12px!important;width:100%}.ct-inbox27 .ct-chatInboxItem.active{background:#16856b15!important}.ct-inboxTools{padding:10px;border-bottom:1px solid #85958b66}.ct-inboxTools input{width:100%;box-sizing:border-box;padding:9px;border:1px solid #85958b88;border-radius:6px;background:transparent;color:inherit}.ct-inboxTools>div,.ct-requestActions{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.ct-inboxTools button,.ct-detailsToggle,.ct-mobileBack,.ct-requestActions button,.ct-chatDetailsHead button{font:650 12px Manrope,system-ui,sans-serif;border:1px solid #85958b88;border-radius:6px;background:transparent;color:inherit;padding:7px 10px;cursor:pointer}.ct-inboxTools button[aria-pressed=true],.ct-requestActions button:first-child{background:#073b39;color:white;border-color:#073b39}.ct-unread{background:#073b39;color:white;border-radius:20px;padding:3px 7px}.ct-inbox27 .ct-chatDetails{display:none!important}.ct-inbox27 .ct-chatDetails.is-open{display:block!important;position:absolute;right:0;top:0;bottom:0;width:min(340px,100%);z-index:5;overflow:auto;background:var(--canopy-surface,#fff)!important;color:#173d35;border-left:1px solid #85958b88!important;box-shadow:-6px 0 20px #0001!important;padding:18px!important}.ct-inbox27 .ct-chatPerson{display:flex;gap:10px;align-items:center;border-bottom:1px solid #85958b66;padding:12px!important}.ct-detailsToggle{margin-left:auto}.ct-inbox27 .ct-chatMessageScroll{min-height:300px;max-height:55vh;overflow:auto}.ct-mobileBack{display:none}@media(max-width:760px){.ct-inbox27 .ct-chatLayout{display:block!important;min-height:440px}.ct-inbox27.ct-pane-inbox .ct-chatConversation,.ct-inbox27.ct-pane-chat .ct-chatInbox{display:none!important}.ct-inbox27 .ct-chatInbox{border:0!important}.ct-mobileBack{display:inline-flex}.ct-inbox27 .ct-chatMessageScroll{min-height:220px}.ct-inbox27 .ct-chatPerson h2{font-size:16px!important}.ct-inbox27 .ct-chatPersonAvatar{display:none}.ct-inbox27 .ct-chatComposerBar textarea{min-width:0;width:100%}}.ct-inbox27 .ct-chatInbox{display:flex!important;flex-direction:column!important;align-items:stretch!important;min-width:0;width:auto!important;overflow:hidden}.ct-inbox27 .ct-chatInboxHead{display:flex!important;align-items:center;justify-content:space-between;padding:12px!important;min-width:0}.ct-inbox27 .ct-inboxTools{display:block!important;width:100%!important;box-sizing:border-box}.ct-inbox27 .ct-chatInboxItem{display:flex!important;min-width:0;align-items:center;text-align:left}.ct-inbox27 .ct-chatInboxText{flex:1;min-width:0;overflow:hidden}.ct-inbox27 .ct-chatInboxText :is(strong,small,em){display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ct-inbox27 .ct-chatConversation{display:flex;flex-direction:column;min-width:0}.ct-inbox27 .ct-chatComposerBar{display:flex!important;align-items:center;gap:8px;padding:12px!important;margin-bottom:70px}.ct-inbox27 .ct-chatComposerBar textarea{flex:1;min-width:0!important;width:0!important;resize:vertical}.ct-inbox27 .ct-chatComposerBar button{flex:none;min-width:64px}.ct-inbox27{min-width:0;box-sizing:border-box;width:100%;overflow-x:hidden}.ct-inbox27 .ct-chatLayout{min-width:0;width:100%;box-sizing:border-box}@media(max-width:1050px){.ct-inbox27 .ct-chatLayout{display:block!important;min-height:360px}.ct-inbox27.ct-pane-inbox .ct-chatConversation,.ct-inbox27.ct-pane-chat .ct-chatInbox{display:none!important}.ct-inbox27 .ct-mobileBack{display:inline-flex}.ct-inbox27 .ct-chatInbox{border:0!important}.ct-inbox27 .ct-chatPerson{flex-wrap:wrap}.ct-inbox27 .ct-chatPerson>div{flex:1;min-width:100px}.ct-inbox27 .ct-chatMessageScroll{min-height:200px;max-height:48vh}.ct-inbox27 .ct-chatComposerBar{margin-bottom:90px}}`;

const talentCss28=`.ct-directory28{max-width:1200px;margin:auto;padding:24px clamp(16px,4vw,40px)!important;font-family:Manrope,system-ui,sans-serif;color:#173d35}.ct-directory28 .td28-head{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:8px 0 18px;border-bottom:1px solid #d3ded8;color:#173d35}.td28-head h1{font-size:30px;margin:0;color:inherit}.td28-head>div{font-size:12px;color:#45665d}.td28-head strong{font-size:23px;color:#173d35}.td28-settings{border-bottom:1px solid #d3ded8;padding:14px 0}.td28-settings summary{cursor:pointer;font-weight:700;font-size:14px}.td28-settings summary span{margin-left:12px;font-weight:400;text-transform:capitalize;color:#45665d}.ct-directory28 :is(.ct-approvalPanel,.ct-settings,.ct-directory,.ct-ownPublicLink,.ct-requests,.ct-collabShortcut){background:transparent!important;border:0!important;box-shadow:none!important;border-radius:0!important;padding:16px 0!important;margin:0!important}.ct-directory28 .ct-directoryHeader{margin:0!important}.ct-directory28 .ct-countryList{display:flex!important;gap:8px!important;margin:0 0 14px!important}.ct-directory28 .ct-countryList button{border-radius:5px!important;min-width:100px!important;box-shadow:none!important;padding:8px 12px!important}.ct-directory28 .ct-directoryFilters{display:flex!important;flex-wrap:wrap;align-items:end;gap:10px!important}.ct-directory28 .ct-searchWide{flex:1;min-width:200px}.td28-check{display:flex!important;align-items:center;gap:6px;font-size:13px}.td28-list{border-top:1px solid #d3ded8}.td28-person{display:grid;grid-template-columns:52px minmax(0,1fr) auto;gap:14px;align-items:start;padding:18px 0;border-bottom:1px solid #d3ded8}.td28-photo{width:52px;height:52px;object-fit:cover;border-radius:8px}.td28-personbody{min-width:0}.td28-person h3{font-size:16px;line-height:1.35;margin:0;color:#173d35}.td28-person p{font-size:13px;line-height:1.5;margin:4px 0;overflow-wrap:anywhere}.td28-location,.td28-interests{color:#45665d}.td28-achievements{display:flex;gap:6px 15px;flex-wrap:wrap;margin-top:8px}.td28-achievements span{display:inline-flex;align-items:center;gap:4px;font-size:12px;font-weight:650;color:#21654e}.td28-interests{margin-top:7px!important;font-size:12px!important}.td28-actions{display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:10px}.td28-actions a{font-size:13px;color:#175e50;text-decoration:underline}.td28-actions button,.td28-compose button{border:1px solid #286655;background:transparent;color:#175e50;border-radius:6px;font:650 13px Manrope,system-ui;padding:8px 12px;cursor:pointer}.td28-compose{grid-column:2/-1;display:grid;gap:8px;max-width:620px}.td28-compose label{display:grid;gap:6px;font-size:13px}.td28-compose textarea{width:100%;box-sizing:border-box;border:1px solid #b7c9bf;border-radius:6px;padding:10px;font:inherit;color:inherit;background:transparent}.td28-compose button{justify-self:start;background:#073b39;color:white}.td28-compose button:disabled{opacity:.5}.td28-empty{padding:24px 0;color:#45665d}@media(max-width:650px){.td28-person{grid-template-columns:44px minmax(0,1fr);gap:10px}.td28-photo{width:44px;height:44px}.td28-actions{grid-column:2;justify-content:flex-start}.td28-compose{grid-column:1/-1}.td28-head h1{font-size:24px}.td28-head>div{font-size:11px}}.ct-directory28 .ct-ownPublicLink :is(h2,p,small,label,span,a){color:#173d35!important}.ct-directory28 .ct-ownPublicLink input{color:#173d35!important;background:#fff!important}.ct-directory28 .ct-ownPublicLink button{background:#073b39!important;color:#fff!important}.ct-directory28 .td28-check input[type=checkbox],.ct-directory28 .ct-toggleRow input[type=checkbox]{appearance:auto!important;width:16px!important;height:16px!important;min-width:16px!important;min-height:16px!important;max-width:16px!important;max-height:16px!important;padding:0!important;margin:0!important;accent-color:#073b39}.ct-directory28 .td28-check{white-space:nowrap;min-height:40px}.ct-directory28 .ct-collabShortcut :is(h2,p,small){color:#173d35!important}.ct-directory28 .ct-shareLinkGroup,.ct-directory28 .ct-shareLinkField{min-width:0}.ct-directory28 .ct-shareLinkField input{min-width:0;width:100%}@media(max-width:650px){.ct-directory28 .ct-ownPublicLink{display:block!important}.ct-directory28 .ct-shareLinkField{display:flex!important;flex-wrap:wrap}.ct-directory28 .ct-shareLinkField button{flex:none}}`;
