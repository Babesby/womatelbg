import React,{useCallback,useEffect,useMemo,useState} from 'react';
import {ArrowRight,ArrowUpRight,BookOpen,Leaf,Search,RefreshCw,ShieldCheck} from 'lucide-react';

// Public, approved masterclasses only. No authenticated learner data or enrolment writes.
let catalogCache=null;
let catalogRequest=null;
async function fetchCatalog(force=false){
 if(force)catalogCache=null;
 if(catalogCache!==null)return catalogCache;
 if(catalogRequest)return catalogRequest;
 const root=(import.meta.env.VITE_CANOPY_SUPABASE_URL||'').replace(/\/$/,'');
 const key=import.meta.env.VITE_CANOPY_SUPABASE_ANON_KEY||'';
 if(!root||!key)throw new Error('The course catalogue is temporarily unavailable.');
 catalogRequest=fetch(root+'/rest/v1/rpc/womate_course_public_catalog',{
  method:'POST',
  headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json'},
  body:'{}'
 }).then(async response=>{
  if(!response.ok)throw new Error('The course catalogue could not be loaded.');
  const values=await response.json();
  if(!Array.isArray(values))throw new Error('The course catalogue returned an unexpected response.');
  const rows=values.filter(item=>item&&item.category==='expert_masterclass'&&typeof item.slug==='string');
  catalogCache=rows;
  return rows;
 }).finally(()=>{catalogRequest=null});
 return catalogRequest;
}
const styles=`
.wc-academy{--wc-forest:#123d32;--wc-leaf:#236e56;--wc-mint:#e7f3eb;--wc-ink:#16342b;--wc-line:#d9e7df;color:var(--wc-ink)}
.wc-academy .wc-hero{background:linear-gradient(122deg,#103b31 0%,#215d49 68%,#36745a 100%);color:#fff;border-radius:26px;padding:clamp(28px,5vw,68px);position:relative;overflow:hidden}
.wc-academy .wc-hero:after{content:'';position:absolute;width:360px;height:360px;border:1px solid #ffffff2b;border-radius:50%;right:-100px;top:-150px;box-shadow:0 0 0 65px #ffffff0b,0 0 0 130px #ffffff08;pointer-events:none}
.wc-academy .wc-kicker{font-size:.78rem;font-weight:750;letter-spacing:.14em;text-transform:uppercase}
.wc-academy .wc-hero h1{font-size:clamp(2.3rem,5.6vw,5rem);line-height:1.06;max-width:790px;letter-spacing:-.045em;margin:20px 0}
.wc-academy .wc-hero p{font-size:clamp(1rem,1.5vw,1.2rem);line-height:1.65;max-width:630px;color:#e4f1e8}
.wc-academy .wc-hero-actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:28px}
.wc-academy .wc-action{display:inline-flex;align-items:center;gap:9px;min-height:46px;padding:11px 18px;border-radius:999px;text-decoration:none;font-weight:750}
.wc-academy .wc-action-primary{background:#e5f5df;color:#143d30}
.wc-academy .wc-action-secondary{border:1px solid #ffffff80;color:white}
.wc-academy .wc-section{padding:clamp(30px,4vw,58px) 0}
.wc-academy .wc-section-heading{display:flex;align-items:end;justify-content:space-between;gap:18px;flex-wrap:wrap;margin-bottom:22px}
.wc-academy .wc-section h2{font-size:clamp(1.6rem,2.8vw,2.5rem);letter-spacing:-.035em;margin:6px 0}
.wc-academy .wc-muted{color:#52675d;line-height:1.65}
.wc-academy .wc-search{display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #b8cfc2;border-radius:14px;padding:0 14px;min-width:min(100%,280px)}
.wc-academy .wc-search input{width:100%;border:0;outline-offset:4px;padding:14px 2px;background:transparent;color:var(--wc-ink)}
.wc-academy .wc-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:18px}
.wc-academy .wc-card{border:1px solid var(--wc-line);border-radius:20px;overflow:hidden;background:#fff;display:flex;flex-direction:column}
.wc-academy .wc-card-art{background:linear-gradient(135deg,#dceee1,#f1f6e9);min-height:150px;display:flex;align-items:center;justify-content:center;color:#276d52}
.wc-academy .wc-card-body{padding:22px;display:flex;flex-direction:column;flex:1;gap:10px}
.wc-academy .wc-card h3{font-size:1.32rem;line-height:1.3;margin:0}
.wc-academy .wc-card p{line-height:1.6;margin:0;color:#52675d}
.wc-academy .wc-card a{display:inline-flex;align-items:center;gap:7px;margin-top:auto;padding-top:12px;font-weight:750;color:#145f45;text-decoration:underline;text-underline-offset:4px}
.wc-academy .wc-state{background:#f1f7f2;border:1px solid var(--wc-line);border-radius:20px;padding:clamp(24px,4vw,44px);max-width:850px}
.wc-academy .wc-state h3{font-size:1.5rem;margin:12px 0}
.wc-academy .wc-retry{border:1px solid #236e56;color:#174d39;border-radius:999px;background:white;padding:11px 18px;display:inline-flex;align-items:center;gap:8px;font:inherit;font-weight:700;cursor:pointer}
.wc-academy :is(a,button,input):focus-visible{outline:3px solid #ffcf22;outline-offset:3px}
@media(max-width:600px){.wc-academy .wc-hero{border-radius:18px}.wc-academy .wc-hero-actions .wc-action{width:100%;justify-content:center}.wc-academy .wc-search{width:100%}}
`;
export default function ExpertPublicCourses({slug=null}){
 const [items,setItems]=useState(()=>catalogCache||[]);
 const [loading,setLoading]=useState(()=>catalogCache===null);
 const [error,setError]=useState('');
 const [query,setQuery]=useState('');
 const load=useCallback(async(force=false)=>{
  setLoading(true);setError('');
  try{setItems(await fetchCatalog(force))}
  catch(e){setError(e?.message||'The catalogue could not be loaded.')}
  finally{setLoading(false)}
 },[]);
 useEffect(()=>{let live=true;fetchCatalog().then(rows=>{if(live)setItems(rows)}).catch(e=>{if(live)setError(e?.message||'The catalogue could not be loaded.')}).finally(()=>{if(live)setLoading(false)});return()=>{live=false}},[]);
 const visible=useMemo(()=>items.filter(item=>[item.title,item.summary,item.instructor].some(value=>String(value||'').toLowerCase().includes(query.trim().toLowerCase()))),[items,query]);
 const course=slug?items.find(item=>item.slug===slug):null;
 if(slug)return <div className="wl-wrap wc-academy"><style>{styles}</style><section className="wc-section" aria-busy={loading}>
  {loading?<div className="wc-state" role="status">Loading course details…</div>:error?<div className="wc-state" role="alert"><h1>Course details are unavailable</h1><p>{error}</p><button className="wc-retry" onClick={()=>load(true)}><RefreshCw size={16}/> Try again</button></div>:!course?<div className="wc-state"><h1>Course details are not available yet</h1><p className="wc-muted">Explore the courses currently listed by WOMATE.</p><a href="/courses">Back to courses <ArrowRight size={16}/></a></div>:<>
   <header className="wc-hero"><span className="wc-kicker">WOMATE · Expert masterclass</span><h1>{course.title}</h1><p>{course.summary}</p><div className="wc-hero-actions"><a className="wc-action wc-action-primary" href="/courses">Explore all courses <ArrowRight size={17}/></a></div></header>
   <section className="wc-section"><span className="wc-kicker">Your instructor</span><h2>{course.instructor||'WOMATE expert'}</h2><p className="wc-muted">Specialist learning for practical climate action. Enrolment and payment are not yet open.</p></section>
  </>}
 </section></div>;
 return <div className="wl-wrap wc-academy"><style>{styles}</style>
  <header className="wc-hero"><span className="wc-kicker">WOMATE · Learning for climate action</span><h1>Build the knowledge to shape what comes next.</h1><p>Explore specialist climate learning and expert-led masterclasses designed to connect ideas with real-world action.</p><div className="wc-hero-actions"><a className="wc-action wc-action-primary" href="#womate-catalogue">Explore courses <ArrowRight size={17}/></a><a className="wc-action wc-action-secondary" href="/canopy/login">Sign in to Canopy <ArrowUpRight size={17}/></a></div></header>
  <section className="wc-section" id="womate-catalogue" aria-busy={loading}>
   <div className="wc-section-heading"><div><span className="wc-kicker">Discover learning</span><h2>Expert masterclasses</h2><p className="wc-muted">Only approved public masterclasses appear here.</p></div>{items.length>0&&<label className="wc-search"><Search size={18} aria-hidden="true"/><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search masterclasses" aria-label="Search masterclasses"/></label>}</div>
   {loading?<div className="wc-state" role="status">Loading masterclasses…</div>:error?<div className="wc-state" role="alert"><h3>We couldn't load the catalogue</h3><p className="wc-muted">{error}</p><button className="wc-retry" type="button" onClick={()=>load(true)}><RefreshCw size={16}/> Try again</button></div>:!items.length?<div className="wc-state"><Leaf size={30} aria-hidden="true"/><h3>New learning experiences are taking shape.</h3><p className="wc-muted">WOMATE Courses and expert masterclasses are coming soon. Enrolment and payments are not open yet.</p><p className="wc-muted"><ShieldCheck size={16} aria-hidden="true" style={{verticalAlign:'middle',marginRight:6}}/>Course availability will be published here when approved.</p></div>:!visible.length?<div className="wc-state"><h3>No matching masterclasses</h3><p className="wc-muted">Try another search term.</p><button className="wc-retry" type="button" onClick={()=>setQuery('')}>Clear search</button></div>:<div className="wc-grid">{visible.map(item=><article className="wc-card" key={item.slug}><div className="wc-card-art" aria-hidden="true"><BookOpen size={52} strokeWidth={1.3}/></div><div className="wc-card-body"><span className="wc-kicker">Expert masterclass</span><h3>{item.title}</h3><p>{item.summary}</p><p><strong>Instructor:</strong> {item.instructor||'WOMATE expert'}</p><a href={'/courses/'+encodeURIComponent(item.slug)}>View masterclass <ArrowUpRight size={17}/></a></div></article>)}</div>}
  </section>
 </div>;
}
