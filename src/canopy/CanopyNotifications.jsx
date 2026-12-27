import {confirmCanopy} from './canopyDialogs.js';
import React,{useEffect,useRef,useState} from 'react';
import {ArrowUpRight,Bell,CheckCheck,RefreshCw,Trash2,Play,AlertTriangle,Clock3,Sparkles,Info,Check,Star} from 'lucide-react';
import './CanopyInbox.css';
import {getCanopyNotificationPage,getUnreadNotificationCount,markNotificationRead,markAllNotificationsRead,clearNotification,clearAllNotifications,refreshLearningAutomation} from './canopyApi';

// Use the existing notification type and explicit title cues; no database changes or guessed urgency from body text.
const urgentTypes=new Set(['warning','assignment_grace','assignment_grace_window','revision_resubmission_fix','graduation_final_action','graduation_attendance_makeup','mission_name_required','mission_team_action','mission_invite_expired','certificate_correction']);
const positiveTypes=new Set(['assignment_distinction','certificate','certificate_issued','cohort_rollover_approved','completed_appreciation_music','mission_completion','special_recognition','spotlight_featured','spotlight_nominated','spotlight_photo_approved','spotlight_photo_received','spotlight_shortlisted','talent_discovery_approval','talent_discovery_live']);
const importantTypes=new Set(['access','assignment_score','certificate','certificate_issued','cohort_rollover_invite','collaboration_request','external_collaboration_request','graduation','graduation_final_reminder','graduate_opportunity','mission_invite','mission_review','programme_review','complaint_response']);
function notificationTone(n){
 const type=String(n.type||'').toLowerCase(),title=String(n.title||'').toLowerCase();
 if(urgentTypes.has(type)||/\b(urgent|action required|final warning|overdue|revision required|deadline passed|access revoked|rejected|not approved)\b/.test(title))return {tone:'red',label:'Needs attention',important:true};
 if(positiveTypes.has(type)||/\b(congratulations|shortlisted|achievement|well done|approved|certificate ready|celebrat(?:e|ion))\b/.test(title))return {tone:'green',label:'Achievement',important:importantTypes.has(type)};
 if(/reminder|checkin|grace|invite|request/.test(type)||/\b(reminder|deadline|check-in|invitation)\b/.test(title))return {tone:'yellow',label:'Reminder',important:importantTypes.has(type)||/\b(final|deadline|important)\b/.test(title)};
 return {tone:'yellow',label:'Update',important:importantTypes.has(type)||/\b(important|deadline)\b/.test(title)};
}
function shortMessage(body){const full=String(body||'').trim();const compact=full.replace(/\s+/g,' ');if(compact.length<=135)return {full,preview:compact,long:/[\r\n]/.test(full)};const slice=compact.slice(0,135);const boundary=slice.lastIndexOf(' ');return {full,preview:(boundary>85?slice.slice(0,boundary):slice)+'…',long:true};}

export default function CanopyNotifications({viewer,cohortKey=null}){
  const[items,setItems]=useState([]);const [loading,setLoading]=useState(true);const seq=useRef(0);
  const[busy,setBusy]=useState(false);const[next,setNext]=useState(null);const[totalUnread,setTotalUnread]=useState(null);
  const[msg,setMsg]=useState('');const[loadFailed,setLoadFailed]=useState(false);
  async function load(refresh=false,append=false){const id=++seq.current;try{if(refresh&&!viewer?.runtimeCohort?.cohort_key){try{await refreshLearningAutomation(viewer.session)}catch{}}const page=await getCanopyNotificationPage(viewer.session,append?next:null,cohortKey);if(id===seq.current){setItems(previous=>append?[...previous,...page.items.filter(row=>!previous.some(x=>x.id===row.id))]:page.items);setNext(page.next);setLoadFailed(false);setMsg('')}if(!append)try{const count=await getUnreadNotificationCount(viewer.session,cohortKey);if(id===seq.current)setTotalUnread(count)}catch{if(id===seq.current)setTotalUnread(null)}}catch(e){if(id===seq.current){setLoadFailed(true);setMsg(e?.message||'Unable to load notifications.')}}finally{if(id===seq.current)setLoading(false)}}
  useEffect(()=>{setItems([]);setNext(null);setTotalUnread(null);setExpanded({});setFullMessages({});setFilter('all');setLoadFailed(false);setLoading(true);load(true);return()=>{seq.current++}},[viewer?.user?.id,cohortKey,viewer?.session?.access_token]);
  async function markRead(n){if(n.read_at)return;await markNotificationRead(viewer.session,n.id,{minimal:true});setItems(v=>v.map(x=>x.id===n.id?{...x,read_at:new Date().toISOString()}:x));setTotalUnread(v=>v===null?null:Math.max(0,v-1))}
  async function markOne(n){setBusy(true);setMsg('');try{await markRead(n)}catch(e){setMsg(e?.message||'Unable to mark notification as read.')}finally{setBusy(false)}}
  async function open(n){
    setMsg('');
    const rawTarget=String(n.link||'').trim();
    // Legacy complaint notifications pointed to a route that does not exist.
    const target=rawTarget.replace(/^\/canopy\/manage\/complaints(?=[?#]|$)/,'/canopy/manage/communications#complaints');
    // A notification without a destination is still a message: show its full content.
    if(!target||target==='/canopy/notifications'||target==='/canopy/notifications/'){setFullMessages(v=>({...v,[n.id]:true}));setExpanded(v=>({...v,[n.id]:true}));try{await markRead(n)}catch(e){setMsg(e?.message||'Unable to mark notification as read.')}return;}
    try{
      const u=new URL(target,window.location.origin);
      if(!['http:','https:'].includes(u.protocol))throw Error('Unsupported notification link.');
      // Only same-origin CANOPY links are handled by the in-app router.
      if(u.origin===window.location.origin&&u.pathname.startsWith('/canopy')){
        const destination=u.pathname+u.search+u.hash;
        const current=window.location.pathname+window.location.search+window.location.hash;
        if(current!==destination)window.history.pushState({},'',destination);
        window.dispatchEvent(new CustomEvent('womate:navigate',{detail:{path:destination}}));
        window.scrollTo({top:0,left:0,behavior:'auto'});
      }else if(u.origin===window.location.origin){window.location.assign(u.href)}
      else if(u.protocol==='https:'){window.location.assign(u.href)}
      else throw Error('External notification links must use HTTPS.');
      try{await markRead(n)}catch{} // Never block navigation because read acknowledgement failed.
    }catch(e){setMsg(e?.message||'Unable to open notification.');setFullMessages(v=>({...v,[n.id]:true}));}
  }
  async function markAll(){setBusy(true);setMsg('');try{await markAllNotificationsRead(viewer.session,{minimal:true,cohort:cohortKey});const readAt=new Date().toISOString();setItems(v=>v.map(n=>n.read_at?n:{...n,read_at:readAt}));setTotalUnread(0);setMsg('All notifications marked as read.')}catch(e){setMsg(e?.message||'Unable to mark notifications as read.')}finally{setBusy(false)}}
  async function clearOne(e,n){e.stopPropagation();if(!await confirmCanopy('This notification will be removed from your list.',{title:'Clear notification?',confirmLabel:'Clear notification',tone:'danger'}))return;setBusy(true);setMsg('');try{await clearNotification(viewer.session,n.id,{minimal:true});setItems(v=>v.filter(x=>x.id!==n.id));if(!n.read_at)setTotalUnread(v=>v===null?null:Math.max(0,v-1));setMsg('Notification cleared.')}catch(err){setMsg(err?.message||'Unable to clear this notification.')}finally{setBusy(false)}}
  async function clearAll(){if(!items.length)return;if(!await confirmCanopy('All notifications will be removed from your list, including unread notifications.',{title:'Clear all notifications?',confirmLabel:'Clear all',tone:'danger'}))return;setBusy(true);setMsg('');try{await clearAllNotifications(viewer.session,{minimal:true,cohort:cohortKey});setItems([]);setNext(null);setTotalUnread(0);setMsg('All notifications cleared.')}catch(err){setMsg(err?.message||'Unable to clear notifications.')}finally{setBusy(false)}}
  const [filter,setFilter]=useState('all'),[expanded,setExpanded]=useState({}),[fullMessages,setFullMessages]=useState({});
  const unread=items.filter(n=>!n.read_at).length;
  const important=items.filter(n=>notificationTone(n).important).length;
  const filters=[['all','All',items.length],['unread','Unread',unread],['read','Read',items.length-unread],['important','Important',important]];
  const visible=items.filter(n=>filter==='all'||(filter==='unread'&&!n.read_at)||(filter==='read'&&Boolean(n.read_at))||(filter==='important'&&notificationTone(n).important)).slice().sort((a,b)=>(Date.parse(b.created_at)||0)-(Date.parse(a.created_at)||0));
  const today=new Date(),yesterday=new Date(today);yesterday.setDate(today.getDate()-1);
  const dayKey=value=>{const date=new Date(value);return Number.isFinite(date.getTime())?date.toDateString():''};
  const buckets=[{label:'Today',rows:[]},{label:'Yesterday',rows:[]},{label:'Earlier',rows:[]}];
  visible.forEach(n=>{const key=dayKey(n.created_at);buckets[key===today.toDateString()?0:key===yesterday.toDateString()?1:2].rows.push(n)});
  const formatTime=value=>{const date=new Date(value);return Number.isFinite(date.getTime())?date.toLocaleString('en-GB',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}):''};
  return <main className="canopyInbox" aria-label="Notifications">
   <header className="canopyInboxHead">
    <div><h1>Notifications{cohortKey==='she-leads-asia-c1-2027'?' · She Leads Asia':cohortKey==='she-leads-climate-c3-2027'?' · Africa Cohort 3':cohortKey==='2026'||cohortKey==='she-leads-climate-c2-2026'?' · Africa Cohort 2':''}</h1><p>{loading?'Checking for updates…':loadFailed?'Unable to refresh notifications.':(totalUnread??unread)?(totalUnread??unread)+' unread notification'+((totalUnread??unread)===1?'':'s'):(next?'No unread notifications in loaded results.':'You’re all caught up.')}</p></div>
    <button type="button" className="canopyInboxRefresh" disabled={loading||busy} onClick={()=>{setLoading(true);load()}}><RefreshCw size={16}/> Refresh</button>
   </header>
   <div className="canopyInboxToolbar">
    <div className="canopyInboxFilters" aria-label="Filter notifications">{filters.map(([id,label,count])=><button key={id} type="button" aria-pressed={filter===id} onClick={()=>setFilter(id)}>{id==='important'&&<Star size={14}/>} {label} <span>{count}{next?' loaded':''}</span></button>)}</div>
    <div className="canopyInboxActions">
     {(totalUnread??unread)>0&&<button type="button" disabled={busy||loading} onClick={markAll}><CheckCheck size={16}/> Mark all as read</button>}
     {items.length>0&&<button type="button" className="canopyInboxDanger" disabled={busy||loading} onClick={clearAll}><Trash2 size={15}/> Clear all</button>}
    </div>
   </div>
   {msg&&<p className="canopyInboxMessage" role="status">{msg}</p>}
   {loading?<div className="canopyInboxEmpty" role="status">Loading notifications…</div>:!visible.length&&loadFailed?<div className="canopyInboxEmpty"><p>Notifications could not be loaded. Use Refresh to try again.</p></div>:!visible.length?<div className="canopyInboxEmpty"><Bell size={25}/><h2>{next?'No matching notifications in loaded results':filter==='unread'?'No unread notifications':filter==='read'?'No read notifications':filter==='important'?'No important notifications':items.length===0?'No notifications yet':'No notifications to show'}</h2><p>{filter==='unread'?'You’re up to date.':filter==='important'?'Priority alerts and significant programme updates will appear here.':'Updates from WOMATE will appear here.'}</p></div>:
    buckets.filter(bucket=>bucket.rows.length>0).map(bucket=><section className="canopyInboxGroup" key={bucket.label} aria-label={bucket.label}>
     <h2>{bucket.label}</h2>
     <div className="canopyInboxGrid">{bucket.rows.map(n=>{
      const music=n.type==='completed_appreciation_music',meta=notificationTone(n),body=shortMessage(n.body),isFull=Boolean(fullMessages[n.id]);
      const Icon=meta.tone==='red'?AlertTriangle:meta.tone==='green'?Sparkles:meta.label==='Reminder'?Clock3:Info;
      return <article key={n.id} className={'canopyInboxCard tone-'+meta.tone+(!n.read_at?' is-unread':'')}>
       <header className="canopyInboxCardHead"><div className="canopyInboxType"><span className="canopyInboxTypeIcon"><Icon size={17}/></span><span>{meta.label}</span>{meta.important&&<Star size={12} fill="currentColor" aria-label="Important"/>}</div><div className="canopyInboxCardTools">{!n.read_at&&<span className="canopyInboxUnread"><i/> Unread</span>}<button type="button" className="canopyInboxClear" aria-label={'Clear notification: '+n.title} title="Clear notification" disabled={busy||loading} onClick={e=>clearOne(e,n)}><Trash2 size={16}/></button></div></header>
       <h3>{n.title}</h3>
       <time dateTime={n.created_at}>{formatTime(n.created_at)}</time>
       <p className={'canopyInboxBody'+(isFull?' is-full':'')}>{isFull?body.full:body.preview}</p>
       <div className="canopyInboxCardFoot" role="group" aria-label="Notification actions">
        {body.long&&<button type="button" className="canopyInboxTextAction" aria-expanded={isFull} onClick={()=>setFullMessages(v=>({...v,[n.id]:!v[n.id]}))}>{isFull?'Show less':'Read more'}</button>}
        {n.link&&!music&&<button type="button" className="canopyInboxTextAction" onClick={()=>open(n)}>Open <ArrowUpRight size={14}/></button>}
        {music&&<button type="button" className="canopyInboxTextAction" aria-expanded={Boolean(expanded[n.id])} onClick={()=>setExpanded(v=>({...v,[n.id]:!v[n.id]}))}><Play size={14}/> {expanded[n.id]?'Hide video':'Watch video'}</button>}
        {!n.read_at&&<button type="button" className="canopyInboxMark" disabled={busy||loading} onClick={()=>markOne(n)}><Check size={15}/> Mark as read</button>}
       </div>
       {music&&expanded[n.id]&&<div className="canopyInboxVideo"><iframe title="African Woman by Becca" src="https://www.youtube.com/embed/XnDdJkoEyAk" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen/></div>}
      </article>
     })}</div>
    </section>)}
   {next&&<button type="button" className="canopyInboxRefresh" disabled={loading||busy} onClick={()=>{setLoading(true);load(false,true)}}>Load older notifications</button>}
  </main>
}
