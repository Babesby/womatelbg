import React,{useEffect,useRef,useState} from 'react';
import {Trash2} from 'lucide-react';
import {getCanopyNotifications,markNotificationRead,markAllNotificationsRead,clearNotification,clearAllNotifications,refreshLearningAutomation} from './canopyApi';

export default function CanopyNotifications({viewer}){
  const[items,setItems]=useState([]);const [loading,setLoading]=useState(true);const seq=useRef(0);
  const[busy,setBusy]=useState(false);
  const[msg,setMsg]=useState('');
  async function load(refresh=false){const id=++seq.current;try{if(refresh&&!viewer?.runtimeCohort?.cohort_key){try{await refreshLearningAutomation(viewer.session)}catch{}}const rows=await getCanopyNotifications(viewer.session);if(id===seq.current){setItems(rows||[]);setMsg('')}}catch(e){if(id===seq.current)setMsg(e?.message||'Unable to load notifications.')}finally{if(id===seq.current)setLoading(false)}}
  useEffect(()=>{setItems([]);setLoading(true);load(true);return()=>{seq.current++}},[viewer?.user?.id,viewer?.runtimeCohort?.cohort_key,viewer?.session?.access_token]);
  async function open(n){try{if(!n.read_at)await markNotificationRead(viewer.session,n.id);if(n.link&&String(n.link).startsWith('/canopy/')){window.history.pushState({},'',n.link);window.dispatchEvent(new CustomEvent('womate:navigate',{detail:{path:n.link}}));window.scrollTo({top:0,behavior:'smooth'})}else if(n.link){const u=new URL(n.link,window.location.origin);if(u.protocol!=='https:')throw Error('This notification link is not supported.');window.location.assign(u.href)}else await load()}catch(e){setMsg(e?.message||'Unable to update this notification.')}}
  async function markAll(){setBusy(true);setMsg('');try{await markAllNotificationsRead(viewer.session);await load();setMsg('All notifications marked as read.')}catch(e){setMsg(e?.message||'Unable to mark notifications as read.')}finally{setBusy(false)}}
  async function clearOne(e,n){e.stopPropagation();if(!window.confirm('Clear this notification from your list?'))return;setBusy(true);setMsg('');try{await clearNotification(viewer.session,n.id);setItems(v=>v.filter(x=>x.id!==n.id));setMsg('Notification cleared.')}catch(err){setMsg(err?.message||'Unable to clear this notification.')}finally{setBusy(false)}}
  async function clearAll(){if(!items.length)return;if(!window.confirm('Clear all notifications from your list?'))return;setBusy(true);setMsg('');try{await clearAllNotifications(viewer.session);setItems([]);setMsg('All notifications cleared.')}catch(err){setMsg(err?.message||'Unable to clear notifications.')}finally{setBusy(false)}}
  const [filter,setFilter]=useState('all');const unread=items.filter(n=>!n.read_at).length;
  return <section className="cn-page">
    <div className="cn-head"><div><span className="cn-kicker">NOTIFICATIONS</span><h1>What needs your attention.</h1></div><div className="cn-head-actions"><button type="button" className="canopySecondary" disabled={loading||busy} onClick={()=>{setLoading(true);load()}}>Refresh</button>{unread>0&&<button className="canopySecondary" disabled={busy} onClick={markAll}>{busy?'Updating…':'Mark all as read'}</button>}{items.length>0&&<button className="canopySecondary cn-clear-all" disabled={busy} onClick={clearAll}><Trash2 size={16}/> Clear all</button>}</div></div>
    {msg&&<p className="canopyFormMsg" role="status">{msg}</p>}
    {loading?<div className="cn-empty" role="status">Loading notifications…</div>:!items.length&&!msg&&<div className="cn-empty">You have no notifications yet.</div>}
    <div className="c27-filter-row"><button type="button" aria-pressed={filter==='all'} onClick={()=>setFilter('all')}>All</button><button type="button" aria-pressed={filter==='unread'} onClick={()=>setFilter('unread')}>Unread ({unread})</button></div>{filter==='unread'&&!unread&&!loading&&<p>No unread notifications.</p>}<div className="cn-list">{items.filter(n=>filter==='all'||!n.read_at).map(n=>n.type==='completed_appreciation_music'
      ?<article key={n.id} className={`cn-item ${n.read_at?'':'unread'}`} style={{display:'grid',gap:'12px',width:'100%'}}>
        <button type="button" onClick={()=>open({...n,link:null})} style={{all:'unset',cursor:'pointer',display:'block'}}>
          <div><small>{n.type?.replaceAll('_',' ')}</small><h3>{n.title}</h3><p>{n.body}</p></div>
          <time>{new Date(n.created_at).toLocaleString()}</time>
        </button>
        <div style={{position:'relative',paddingTop:'56.25%',overflow:'hidden',borderRadius:'16px'}}>
          <iframe
            title="African Woman by Becca"
            src="https://www.youtube.com/embed/XnDdJkoEyAk"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            style={{position:'absolute',inset:0,width:'100%',height:'100%',border:0}}
          />
        </div>
      </article>
      :<article key={n.id} className={`cn-item cn-item-row ${n.read_at?'':'unread'}`}>
        <button type="button" className="cn-item-open" onClick={()=>open(n)}>
          <div><small>{n.type?.replaceAll('_',' ')}</small><h3>{n.title}</h3><p>{n.body}</p></div>
          <time>{new Date(n.created_at).toLocaleString()}</time>
        </button>
        <button type="button" className="cn-item-clear" aria-label="Clear notification" title="Clear notification" disabled={busy} onClick={e=>clearOne(e,n)}><Trash2 size={16}/></button>
      </article>)}</div>
  </section>
}
