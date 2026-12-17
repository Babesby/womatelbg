import React,{useEffect,useRef,useState} from 'react';
import {ArrowUpRight,Bell,CheckCheck,RefreshCw,Trash2,Play} from 'lucide-react';
import './CanopyInbox.css';
import {getCanopyNotifications,markNotificationRead,markAllNotificationsRead,clearNotification,clearAllNotifications,refreshLearningAutomation} from './canopyApi';

export default function CanopyNotifications({viewer}){
  const[items,setItems]=useState([]);const [loading,setLoading]=useState(true);const seq=useRef(0);
  const[busy,setBusy]=useState(false);
  const[msg,setMsg]=useState('');const[loadFailed,setLoadFailed]=useState(false);
  async function load(refresh=false){const id=++seq.current;try{if(refresh&&!viewer?.runtimeCohort?.cohort_key){try{await refreshLearningAutomation(viewer.session)}catch{}}const rows=await getCanopyNotifications(viewer.session);if(id===seq.current){setItems(Array.isArray(rows)?rows:[]);setLoadFailed(false);setMsg('')}}catch(e){if(id===seq.current){setLoadFailed(true);setMsg(e?.message||'Unable to load notifications.')}}finally{if(id===seq.current)setLoading(false)}}
  useEffect(()=>{setItems([]);setExpanded({});setLoadFailed(false);setLoading(true);load(true);return()=>{seq.current++}},[viewer?.user?.id,viewer?.runtimeCohort?.cohort_key,viewer?.session?.access_token]);
  async function open(n){try{if(!n.read_at)await markNotificationRead(viewer.session,n.id);if(n.link&&String(n.link).startsWith('/canopy/')){window.history.pushState({},'',n.link);window.dispatchEvent(new CustomEvent('womate:navigate',{detail:{path:n.link}}));window.scrollTo({top:0,behavior:'smooth'})}else if(n.link){const u=new URL(n.link,window.location.origin);if(u.protocol!=='https:')throw Error('This notification link is not supported.');window.location.assign(u.href)}else await load()}catch(e){setMsg(e?.message||'Unable to update this notification.')}}
  async function markAll(){setBusy(true);setMsg('');try{await markAllNotificationsRead(viewer.session);await load();setMsg('All notifications marked as read.')}catch(e){setMsg(e?.message||'Unable to mark notifications as read.')}finally{setBusy(false)}}
  async function clearOne(e,n){e.stopPropagation();if(!window.confirm('Clear this notification from your list?'))return;setBusy(true);setMsg('');try{await clearNotification(viewer.session,n.id);setItems(v=>v.filter(x=>x.id!==n.id));setMsg('Notification cleared.')}catch(err){setMsg(err?.message||'Unable to clear this notification.')}finally{setBusy(false)}}
  async function clearAll(){if(!items.length)return;if(!window.confirm('Clear all notifications from your list?'))return;setBusy(true);setMsg('');try{await clearAllNotifications(viewer.session);setItems([]);setMsg('All notifications cleared.')}catch(err){setMsg(err?.message||'Unable to clear notifications.')}finally{setBusy(false)}}
  const [filter,setFilter]=useState('all'),[expanded,setExpanded]=useState({});
  const unread=items.filter(n=>!n.read_at).length;
  const visible=items.filter(n=>filter==='all'||!n.read_at).slice().sort((a,b)=>(Date.parse(b.created_at)||0)-(Date.parse(a.created_at)||0));
  const today=new Date(),yesterday=new Date(today);yesterday.setDate(today.getDate()-1);
  const dayKey=value=>{const date=new Date(value);return Number.isFinite(date.getTime())?date.toDateString():''};
  const buckets=[{label:'Today',rows:[]},{label:'Yesterday',rows:[]},{label:'Earlier',rows:[]}];
  visible.forEach(n=>{const key=dayKey(n.created_at);buckets[key===today.toDateString()?0:key===yesterday.toDateString()?1:2].rows.push(n)});
  const formatTime=value=>{const date=new Date(value);return Number.isFinite(date.getTime())?date.toLocaleString('en-GB',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}):''};
  return <main className="canopyInbox" aria-label="Notifications">
   <header className="canopyInboxHead">
    <div><h1>Notifications</h1><p>{loading?'Checking for updates…':loadFailed?'Unable to refresh notifications.':unread?unread+' unread notification'+(unread===1?'':'s'):'You’re all caught up.'}</p></div>
    <button type="button" className="canopyInboxRefresh" disabled={loading||busy} onClick={()=>{setLoading(true);load()}}><RefreshCw size={16}/> Refresh</button>
   </header>
   <div className="canopyInboxToolbar">
    <div className="canopyInboxFilters" aria-label="Filter notifications"><button type="button" aria-pressed={filter==='all'} onClick={()=>setFilter('all')}>All <span>{items.length}</span></button><button type="button" aria-pressed={filter==='unread'} onClick={()=>setFilter('unread')}>Unread <span>{unread}</span></button></div>
    <div className="canopyInboxActions">
     {unread>0&&<button type="button" disabled={busy||loading} onClick={markAll}><CheckCheck size={16}/> Mark all as read</button>}
     {items.length>0&&<button type="button" className="canopyInboxDanger" disabled={busy||loading} onClick={clearAll}><Trash2 size={15}/> Clear all</button>}
    </div>
   </div>
   {msg&&<p className="canopyInboxMessage" role="status">{msg}</p>}
   {loading?<div className="canopyInboxEmpty" role="status">Loading notifications…</div>:!visible.length&&loadFailed?<div className="canopyInboxEmpty"><p>Notifications could not be loaded. Use Refresh to try again.</p></div>:!visible.length?<div className="canopyInboxEmpty"><Bell size={25}/><h2>{filter==='unread'?'No unread notifications':items.length===0?'No notifications yet':'No notifications to show'}</h2><p>{filter==='unread'?'You’re up to date.':'Updates from WOMATE will appear here.'}</p></div>:
    buckets.filter(bucket=>bucket.rows.length>0).map(bucket=><section className="canopyInboxGroup" key={bucket.label} aria-label={bucket.label}>
     <h2>{bucket.label}</h2>
     <div>{bucket.rows.map(n=>{const music=n.type==='completed_appreciation_music';return <article key={n.id} className={'canopyInboxRow'+(!n.read_at?' is-unread':'')}>
      <button type="button" className="canopyInboxOpen" onClick={()=>open(music?{...n,link:null}:n)}>
       <span className="canopyInboxDot" aria-label={n.read_at?'Read':'Unread'}/>
       <div className="canopyInboxCopy"><h3>{n.title}</h3><p>{n.body}</p>{n.link&&!music&&<span className="canopyInboxLink">Open notification <ArrowUpRight size={13}/></span>}</div>
       <time dateTime={n.created_at}>{formatTime(n.created_at)}</time>
      </button>
      <button type="button" className="canopyInboxClear" aria-label={'Clear notification: '+n.title} title="Clear notification" disabled={busy||loading} onClick={e=>clearOne(e,n)}><Trash2 size={16}/></button>
      {music&&<div className="canopyInboxMedia"><button type="button" className="canopyInboxVideoToggle" aria-expanded={Boolean(expanded[n.id])} onClick={()=>setExpanded(v=>({...v,[n.id]:!v[n.id]}))}><Play size={16}/> {expanded[n.id]?'Hide video':'Watch appreciation video'}</button>{expanded[n.id]&&<div className="canopyInboxVideo"><iframe title="African Woman by Becca" src="https://www.youtube.com/embed/XnDdJkoEyAk" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen/></div>}</div>}
     </article>})}</div>
    </section>)}
  </main>
}
