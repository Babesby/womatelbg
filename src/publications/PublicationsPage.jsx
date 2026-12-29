import React,{lazy,Suspense,useEffect,useState} from 'react';
import {Helmet} from 'react-helmet-async';
import {ArrowUpRight,BookOpen,ChevronDown,Check,FileText,Search,X,LockKeyhole} from 'lucide-react';
import './publications.css';

const DeferredPublicationFlipbook=lazy(
 ()=>import('./PublicationFlipbook')
);

class PublicationReaderBoundary extends React.Component{

 constructor(props){

  super(props);

  this.state={failed:false};

 }

 static getDerivedStateFromError(){

  return {failed:true};

 }

 render(){

  if(this.state.failed){

   return <div
    className="wpubReaderLoadError"
    role="alert"
   >

    <p>Publication reader unavailable.</p>

    <button
     type="button"
     onClick={()=>window.location.reload()}
    >

     Reload reader

    </button>

   </div>;

  }

  return this.props.children;

 }

}

function PublicationFlipbook(props){

 return <PublicationReaderBoundary>

  <Suspense fallback={

   <div
    className="wpubReaderDeferred"
    role="status"
   >

    Preparing publication reader…

   </div>

  }>

   <DeferredPublicationFlipbook {...props}/>

  </Suspense>

 </PublicationReaderBoundary>;

}


const BASE=(import.meta.env.VITE_CANOPY_SUPABASE_URL||'').replace(/\/$/,'');
const KEY=import.meta.env.VITE_CANOPY_SUPABASE_ANON_KEY||'';
const ENDPOINT=BASE?`${BASE}/functions/v1/womate-publications`:'';
const TYPES=['Research paper','Article','Policy brief','Case study','Position paper','Editorial','Annual report','Blog','Other'];
const LIBRARY_TYPES=[...TYPES,'Perspective'];
const EDITORIAL_CATEGORIES=['Climate Research','Women Leading Climate Action','Community Solutions','Climate Careers and Opportunities','Policy and Advocacy'];
const TIGIST_PUBLICATION_ID='11d54cf7-c631-40a9-8dd2-c84de5fd0cf3';
const RESEARCH_PUBLICATION_ID='5c3f3243-b343-4022-81f8-7f761578fc8f';
const publicationLead=p=>p?.id===TIGIST_PUBLICATION_ID?{name:'Tigist Abriham Woldeyohannes',role:'Management Graduate | Clean Energy & Microfinance Strategist | Youth Climate Leader',portrait:BASE+'/storage/v1/object/public/canopy-profile-images/b6999468-ccb5-46be-b697-d5e1f68b9cb2/avatar.webp',url:'/talent/tigist-abriham-woldeyohannes-bd6a3b333f40e854',label:'View verified WOMATE talent profile'}:p?.id===RESEARCH_PUBLICATION_ID?{name:'Asaa Gyebi-Adjei, PhD',role:'Board Member · Economist and Policy Analyst',bio:'Leads data analysis and research thinking for high-impact adaptation projects.',portrait:'/assets/img/team/asaa.jpeg',url:'/leadership',label:'View WOMATE leadership',team:true}:null;
const publicationPath=p=>'/publications/'+encodeURIComponent(p.id);
const normName=v=>String(v||'').trim().toLowerCase().replace(/\s+/g,' ');
const schemaTypeFor=p=>/research|paper|study/i.test(String(p?.kind||''))?'ScholarlyArticle':/report/i.test(String(p?.kind||''))?'Report':'Article';
const schemaAuthorFor=(article,authorTalent)=>/^womate\b/i.test(String(article?.name||'').trim())?{'@type':'Organization',name:article.name||'WOMATE',url:'https://www.womate.org/'}:{'@type':'Person',name:article?.name||'Author',...(authorTalent?.slug?{url:'https://www.womate.org/talent/'+authorTalent.slug}:{})};
async function findTalentAuthor(name){
 if(!BASE||!KEY||!name)return null;
 try{
  const r=await fetch(BASE+'/rest/v1/rpc/canopy_public_talent_directory',{method:'POST',headers:{apikey:KEY,Authorization:'Bearer '+KEY,'Content-Type':'application/json'},body:JSON.stringify({p_query:name,p_limit:10})});
  if(!r.ok)return null;
  const data=await r.json();
  return (data?.items||[]).find(x=>normName(x.full_name)===normName(name))||null;
 }catch{return null}
}
const categoryFor=p=>{const kind=String(p.kind||'').toLowerCase();if(/research|paper|report|study/.test(kind))return EDITORIAL_CATEGORIES[0];if(/policy|position/.test(kind))return EDITORIAL_CATEGORIES[4];if(/career|opportunit/.test((p.title||'')+' '+(p.summary||'')))return EDITORIAL_CATEGORIES[3];if(/community|local|adaptation|solution/.test((p.title||'')+' '+(p.summary||'')))return EDITORIAL_CATEGORIES[2];return EDITORIAL_CATEGORIES[1]};
const REVIEWERS=['Ruby Damenshie Brown','Asaa','Phillipa Aidoo','Hamza Abubakar'];
async function request(action,payload={},token=''){
 if(!ENDPOINT)throw new Error('Publication service is not configured yet. Please contact WOMATE.');
 let r;
 try{r=await fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json',...(KEY?{'apikey':KEY}:{}),...(token?{Authorization:`Bearer ${token}`}:{})},body:JSON.stringify({action,...payload})});}catch{throw new Error('Could not connect. Please try again.');}
 const data=await r.json().catch(()=>({}));if(!r.ok)throw new Error(data.error||'Request unsuccessful. Please try again.');return data;
}
const empty={name:'',email:'',phone:'',country:'',affiliation:'',title:'',kind:TYPES[0],summary:'',article_text:'',document_url:'',consent:false};
function cleanPublicationText(value){
 return String(value??'').replace(/[\u200B-\u200D\uFEFF]/g,'').trim();
}
function cleanPublicationReference(value){
 return cleanPublicationText(value).slice(0,1500);
}
function publicationLink(value){
 const text=cleanPublicationText(value);
 if(!text)return'';
 const markdown=text.match(/\[[^\]]*\]\((https?:\/\/[^)\s]+)\)/i)?.[1];
 const plain=text.match(/https?:\/\/[^\s<>"']+/i)?.[0];
 const candidate=(markdown||plain||text).replace(/[\s)>\]}.,;:]+$/,'');
 try{
  const url=new URL(candidate);
  return ['http:','https:'].includes(url.protocol)?url.href:'';
 }catch{return''}
}
function publicationProblem(){return '';}
function publicationEmbed(raw){
 try{
  const u=new URL(raw);
  if(u.protocol!=='https:')return null;
  const host=u.hostname.toLowerCase();
  if(host==='drive.google.com'){
   const id=u.pathname.match(/^\/file\/d\/([A-Za-z0-9_-]+)/)?.[1]||u.searchParams.get('id');
   if(id&&/^[A-Za-z0-9_-]+$/.test(id))return `https://drive.google.com/file/d/${id}/preview`;
  }
  if(host==='docs.google.com'){
   const m=u.pathname.match(/^\/(document|spreadsheets|presentation)\/d\/([A-Za-z0-9_-]+)/);
   if(m)return `https://docs.google.com/${m[1]}/d/${m[2]}/${m[1]==='presentation'?'embed':'preview'}`;
  }
  if(/\.pdf$/i.test(u.pathname)&&!u.username&&!u.password)return u.href;
 }catch{}
 return null;
}
function transcriptParagraphs(value){const raw=String(value||'').replace(/\r/g,'').trim();const blocks=raw.split(/\n\s*\n/).map(v=>v.trim()).filter(Boolean);const out=[];for(const block of blocks){const lines=block.split('\n').map(x=>x.trim()).filter(Boolean);if(!lines.length)continue;const text=lines.join(' ').replace(/\s+/g,' ').trim();if(text)out.push(text)}return out}
const niceDate=s=>s?new Date(s).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}):'';
export default function PublicationsPage(){
 const[posts,setPosts]=useState([]),[loading,setLoading]=useState(true),[formOpen,setFormOpen]=useState(false),[form,setForm]=useState(empty),[sending,setSending]=useState(false),[success,setSuccess]=useState(false),[submissionId,setSubmissionId]=useState(''),[notice,setNotice]=useState('');
 const[articleEdits,setArticleEdits]=useState({});
 const[featuredId,setFeaturedId]=useState(null);
 const[authorData,setAuthorData]=useState({authors:[],contributors:[]}),[authorRequests,setAuthorRequests]=useState([]),[authorProfileForm,setAuthorProfileForm]=useState(false),[authorDraft,setAuthorDraft]=useState({full_name:'',contact_email:'',professional_title:'',affiliation:'',biography:'',expertise:'',consent:false}),[authorWorking,setAuthorWorking]=useState(false);
 const[authorTalent,setAuthorTalent]=useState(null);
 const[query,setQuery]=useState(''),[kind,setKind]=useState('All'),[selected,setSelected]=useState(null),[adminOpen,setAdminOpen]=useState(false),[reviewer,setReviewer]=useState(REVIEWERS[0]),[code,setCode]=useState(''),[token,setToken]=useState(''),[reviewItems,setReviewItems]=useState([]),[reviewFilter,setReviewFilter]=useState('pending'),[reviewSearch,setReviewSearch]=useState(''),[feedback,setFeedback]=useState({}),[working,setWorking]=useState('');
 const refresh=()=>request('list').then(d=>setPosts(d.items||[])).catch(e=>setNotice(e.message)).finally(()=>setLoading(false));
 useEffect(()=>{refresh();request('authors').then(setAuthorData).catch(()=>{});request('featured').then(d=>setFeaturedId(d.publication_id)).catch(()=>{});},[]);
 const submit=async e=>{
  e.preventDefault();setNotice('');
  const entry={...form,name:cleanPublicationText(form.name),email:cleanPublicationText(form.email).toLowerCase(),phone:cleanPublicationText(form.phone),country:cleanPublicationText(form.country),affiliation:cleanPublicationText(form.affiliation),title:cleanPublicationText(form.title),kind:cleanPublicationText(form.kind),summary:cleanPublicationText(form.summary),article_text:cleanPublicationText(form.article_text),document_url:cleanPublicationReference(form.document_url),consent:form.consent===true};
  const problem=publicationProblem(entry);
  if(problem){setNotice(problem);return}
  setSending(true);
  try{const saved=await request('submit',{entry});if(!saved?.ok||!saved?.id)throw new Error('WOMATE could not confirm the saved submission. Please try again.');setSubmissionId(saved.id);setForm(empty);setSuccess(true)}catch(err){setNotice(err.message)}finally{setSending(false)}
 };
 const login=async e=>{e.preventDefault();setNotice('');setWorking('login');try{const d=await request('login',{reviewer,code});setToken(d.token);setCode('');const q=await request('queue',{},d.token);setReviewItems(q.items||[]);await refreshAuthorQueue(d.token)}catch(e){setNotice(e.message)}finally{setWorking('')}};
 const refreshQueue=async t=>{const d=await request('queue',{},t||token);setReviewItems(d.items||[])};
 const decide=async(id,status)=>{setNotice('');setWorking(id);try{await request('review',{id,status,feedback:(feedback[id]||'').trim()},token);await Promise.all([refreshQueue(),refresh()]);setNotice(status==='approved'?'Publication is now live.':'Editorial decision saved.')}catch(e){setNotice(e.message)}finally{setWorking('')}};
 const authorSlug=decodeURIComponent(window.location.pathname.match(/^\/publications\/authors\/([^/]+)\/?$/)?.[1]||'');
 const profile=authorData.authors.find(a=>a.slug===authorSlug);
 const articleId=decodeURIComponent(window.location.pathname.match(/^\/publications\/([^/]+)\/?$/)?.[1]||'');
 const legacyAuthors=posts.filter(p=>!authorData.contributors.some(x=>x.publication_id===p.id)).filter(p=>String(p.name||'').trim());
 const authorsFor=p=>authorData.contributors.filter(x=>x.publication_id===p?.id).sort((a,b)=>a.contributor_order-b.contributor_order).map(x=>authorData.authors.find(a=>a.id===x.author_id)).filter(Boolean);
 const refreshAuthorQueue=async t=>{const d=await request('author_queue',{},t||token);setAuthorRequests(d.items||[])};
 const submitAuthor=async e=>{e.preventDefault();setAuthorWorking(true);setNotice('');try{await request('author_request',{profile:{...authorDraft,expertise:authorDraft.expertise.split(',').map(x=>x.trim()).filter(Boolean)}});setAuthorProfileForm(false);setNotice('Author profile request received for editorial review.')}catch(err){setNotice(err.message)}finally{setAuthorWorking(false)}};
 const article=articleId?posts.find(p=>String(p.id)===articleId):null;
 useEffect(()=>{let alive=true;if(!article?.name){setAuthorTalent(null);return()=>{alive=false}}findTalentAuthor(article.name).then(x=>{if(alive)setAuthorTalent(x)});return()=>{alive=false}},[article?.id,article?.name]);
 const saveArticleText=async p=>{setWorking(p.id);setNotice('');try{await request('update_article',{id:p.id,article_text:articleEdits[p.id]??p.article_text??''},token);await Promise.all([refreshQueue(),refresh()]);setNotice('Article text saved. The HTML pre-render will refresh on the next deployment.')}catch(e){setNotice(e.message)}finally{setWorking('')}};
 const shown=posts.filter(p=>(kind==='All'||p.kind===kind||categoryFor(p)===kind)&&`${p.title} ${p.name} ${p.summary}`.toLowerCase().includes(query.toLowerCase()));
 const queue=reviewItems.filter(p=>(reviewFilter==='all'||p.status===reviewFilter)&&`${p.title} ${p.name} ${p.email}`.toLowerCase().includes(reviewSearch.toLowerCase()));
 if(authorSlug){return <main className="wpub wpubArticlePage"><section className="wpubLibrary"><a className="wpubArticleBack" href="/publications">← All publications</a>{!profile?<><h1>Author profile unavailable</h1><p>This author profile may not yet be approved.</p></>:<article className="wpubAuthorProfile"><Helmet><title>{profile.full_name} | WOMATE Publications</title><meta name="description" content={String(profile.biography||'WOMATE author').slice(0,155)}/><link rel="canonical" href={'https://www.womate.org/publications/authors/'+profile.slug}/></Helmet><span className="wpubKicker">WOMATE / AUTHORS</span><div className="wpubAuthorIdentity">{profile.portrait_url&&<img src={profile.portrait_url} alt={profile.full_name} loading="lazy"/>}<div><h1>{profile.full_name}</h1><p>{[profile.professional_title,profile.affiliation].filter(Boolean).join(' · ')}</p><p>{profile.biography}</p></div></div>{profile.expertise?.length>0&&<p className="wpubExpertise">{profile.expertise.join(' · ')}</p>}<h2>Published work</h2><div className="wpubAuthorWorks">{posts.filter(p=>authorsFor(p).some(a=>a.id===profile.id)).map(p=><a key={p.id} href={publicationPath(p)}><span>{p.kind} · {niceDate(p.published_at)}</span><strong>{p.title}</strong><ArrowUpRight size={17}/></a>)}</div></article>}</section></main>}
 if(articleId){const canonical='https://www.womate.org/publications/'+encodeURIComponent(articleId);const description=article?String(article.summary||'').replace(/\s+/g,' ').slice(0,158):'WOMATE climate research and publications';return <main className="wpub wpubArticlePage"><Helmet><title>{article?article.title+' | WOMATE Publications':'Publication | WOMATE'}</title><meta name="description" content={description}/>{article?<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1"/>:<meta name="robots" content="noindex,nofollow"/>}<link rel="canonical" href={canonical}/><meta property="og:type" content="article"/><meta property="og:title" content={article?.title||'WOMATE Publication'}/><meta property="og:description" content={description}/><meta property="og:url" content={canonical}/>{article&&<script type="application/ld+json">{JSON.stringify({'@context':'https://schema.org','@type':schemaTypeFor(article),headline:article.title,description:article.summary,articleBody:article.article_text||undefined,author:schemaAuthorFor(article,authorTalent),datePublished:article.published_at||undefined,dateModified:article.published_at||undefined,wordCount:String(article.article_text||'').trim()?String(article.article_text).trim().split(/\s+/).length:undefined,publisher:{'@type':'Organization',name:'WOMATE',url:'https://www.womate.org/'},mainEntityOfPage:canonical,url:canonical})}</script>}</Helmet><section className="wpubLibrary"><a href="/publications" className="wpubArticleBack">← All publications</a>{loading?<p>Loading publication…</p>:!article?<><h1>Publication not found</h1><p>This publication may be unavailable or not approved for public display.</p></>:<article className="wpubArticleBody"><span className="wpubKicker">{categoryFor(article)} · {article.kind} · {niceDate(article.published_at)}</span><h1>{article.title}</h1><p className="wpubAuthor">By {authorsFor(article).length?authorsFor(article).map((a,i)=><React.Fragment key={a.id}>{i?', ':''}<a href={'/publications/authors/'+a.slug}>{a.full_name}</a></React.Fragment>):article.name}{article.affiliation?' · '+article.affiliation:''}</p><div className="wpubEditorialOverview"><span className="wpubEyebrow">THE OVERVIEW</span><h2>About this publication.</h2>{String(article.summary||'').split(/\n\s*\n/).filter(Boolean).map((p,i)=><p key={i}>{p}</p>)}</div><PublicationFlipbook key={article.id} publication={article} embed={publicationEmbed(publicationLink(article.document_url))} source={publicationLink(article.document_url)}/><details className="wpubReadMore" open><summary>Publication details and full article transcript</summary><div><p><strong>Author:</strong> {authorTalent?.slug?<a href={'/talent/'+authorTalent.slug}>{article.name}</a>:article.name}</p><p><strong>Category:</strong> {categoryFor(article)}</p><p><strong>Published:</strong> {niceDate(article.published_at)}</p>{article.article_text&&<section className="wpubTranscript">{transcriptParagraphs(article.article_text).map((p,i)=><p key={i}>{p}</p>)}</section>}</div></details><section className="wpubArticleContributors"><h2>About the {authorsFor(article).length>1?'authors':'author'}</h2>{authorsFor(article).length===0&&<div className="wpubContributorBio wpubContributorLegacy">{publicationLead(article)?.portrait?<img className="wpubContributorPortrait" src={publicationLead(article).portrait} alt={publicationLead(article).name} loading="lazy"/>:<div className="wpubAuthorAvatar" aria-hidden="true">{String(article.name||'A').trim().slice(0,1).toUpperCase()}</div>}<div><h3>{article.name}</h3>{article.affiliation&&<p className="wpubContributorRole">{article.affiliation}</p>}{publicationLead(article)&&<div className="wpubContributorLead"><span>{publicationLead(article).team?'Research lead':'Featured contributor'}</span><h4>{publicationLead(article).name}</h4><p>{publicationLead(article).role}</p>{publicationLead(article).bio&&<p>{publicationLead(article).bio}</p>}<a href={publicationLead(article).url}>{publicationLead(article).label} <ArrowUpRight size={15}/></a></div>}{!publicationLead(article)&&<p className="wpubContributorContext">Contributor to this WOMATE publication. Additional biography and portrait will appear after editorial verification.</p>}</div></div>}{authorsFor(article).map(a=><div key={a.id} className="wpubContributorBio">{a.portrait_url&&<img src={a.portrait_url} alt={a.full_name} loading="lazy"/>}<div><h3><a href={'/publications/authors/'+a.slug}>{a.full_name}</a></h3><p>{[a.professional_title,a.affiliation].filter(Boolean).join(' · ')}</p><p>{a.biography}</p></div></div>)}</section><p className="wpubPublicationNote">WOMATE editorially reviews contributions. Views expressed remain those of their authors.</p></article>}</section></main>}
 return <main className="wpub"><section className="wpubHero"><div className="wpubHeroLayout"><div><h1>Ideas worth<br/><em>sharing.</em></h1><p>Research and ideas advancing climate action.</p><div className="wpubHeroActions"><button className="wpubLime" onClick={()=>{setFormOpen(true);setSuccess(false);setNotice('')}}>Submit your work <ArrowUpRight size={17}/></button><a href="#wpubLibrary">Explore publications <ChevronDown size={16}/></a></div></div><div className="wpubHeroVisual" aria-hidden="true"><img src="/assets/img/womate-publications-hero.webp" alt=""/></div></div></section>
 <section id="wpubLibrary" className="wpubLibrary"><div className="wpubSectionTop"><div><span>THE LIBRARY</span><h2>Explore research.</h2></div><div className="wpubTools"><label className="wpubSearch"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search publications" aria-label="Search publications"/></label><select aria-label="Publication category" value={kind} onChange={e=>setKind(e.target.value)}><option>All</option>{EDITORIAL_CATEGORIES.map(t=><option key={t}>{t}</option>)}{LIBRARY_TYPES.map(t=><option key={t}>{t}</option>)}</select></div></div>



 {featuredId&&posts.some(p=>p.id===featuredId)&&<a className="wpubFeatured" href={publicationPath(posts.find(p=>p.id===featuredId))}><span className="wpubKicker">EDITOR'S SELECTION</span><h3>{posts.find(p=>p.id===featuredId).title}</h3><p>{posts.find(p=>p.id===featuredId).summary}</p><span>Read featured publication <ArrowUpRight size={17}/></span></a>}
 {loading?<div className="wpubEmpty">Loading publications…</div>:shown.length?<div className="wpubGrid">{shown.map(p=><article key={p.id} className="wpubCard"><div className="wpubCardMeta"><span>{categoryFor(p)}</span><time>{niceDate(p.published_at)}</time></div><PublicationFlipbook publication={p} embed={publicationEmbed(publicationLink(p.document_url))} source={publicationLink(p.document_url)} compact/><h3>{p.title}</h3><p className="wpubCardSummary">{String(p.summary||"").slice(0,220)}{String(p.summary||"").length>220?"…":""}</p><div className="wpubCardFoot"><span>{p.name}{p.affiliation?` · ${p.affiliation}`:''}</span><a href={publicationPath(p)}>Read publication <ArrowUpRight size={16}/></a></div></article>)}</div>:<div className="wpubEmpty"><FileText size={28}/><h3>{query||kind!=='All'?'No matching publications.':'Our publications library is taking shape.'}</h3><p>{query||kind!=='All'?'Try another search or category.':'Have work worth sharing? Submit it for editorial review.'}</p><button className="wpubOutline" onClick={()=>{setFormOpen(true);setSuccess(false)}}>Submit a publication</button></div>}
 <div className="wpubInvite"><div><h2>Share your research.</h2><p>Have work worth sharing? Submit it for review.</p></div><button className="wpubLime" onClick={()=>{setFormOpen(true);setSuccess(false);setNotice('')}}>Submit a publication <ArrowUpRight size={17}/></button></div>
 <div className="wpubAuthorCall"><h2>Meet our contributors.</h2><p>Explore the researchers and practitioners behind WOMATE's publications.</p><div className="wpubAuthorDirectory wpubAuthorGallery">{authorData.authors.map(a=><a className="wpubAuthorTile" href={'/publications/authors/'+a.slug} key={a.id}><div className="wpubAuthorTileVisual">{a.portrait_url?<img src={a.portrait_url} alt="" loading="lazy"/>:<span className="wpubAuthorAvatar" aria-hidden="true">{a.full_name.slice(0,1)}</span>}</div><div className="wpubAuthorTileCopy"><h3>{a.full_name}</h3><p>{[a.professional_title,a.affiliation].filter(Boolean).join(' · ')||'WOMATE contributor'}</p><span>View profile <ArrowUpRight size={15}/></span></div></a>)}{legacyAuthors.map(p=><a className="wpubAuthorTile" href={publicationPath(p)} key={'legacy-'+p.id}><div className="wpubAuthorTileVisual">{publicationLead(p)?.portrait?<img src={publicationLead(p).portrait} alt={publicationLead(p).name} loading="lazy"/>:<span className="wpubAuthorAvatar" aria-hidden="true">{p.name.trim().slice(0,1).toUpperCase()}</span>}</div><div className="wpubAuthorTileCopy"><h3>{p.name}</h3><p>{publicationLead(p)?.team?`Research lead: ${publicationLead(p).name}`:publicationLead(p)?.role||p.affiliation||'WOMATE publication contributor'}</p><span>Read contribution <ArrowUpRight size={15}/></span></div></a>)}</div><button className="wpubOutline" onClick={()=>{setAuthorProfileForm(true);setNotice('')}}>Request an author profile</button></div>
 <div className="wpubAdminEntry"><button aria-label="Editorial access" title="Editorial access" onClick={()=>{setAdminOpen(true);setNotice('')}}><ChevronDown size={14}/> Editorial access</button></div></section>
 {authorProfileForm&&<div className="wpubOverlay" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setAuthorProfileForm(false)}}><section className="wpubDialog" role="dialog" aria-modal="true" aria-label="Request author profile"><button className="wpubClose" aria-label="Close" onClick={()=>setAuthorProfileForm(false)}><X/></button><h2>Author profile request.</h2><p className="wpubIntro">All author details are reviewed before publication.</p><form className="wpubForm" onSubmit={submitAuthor}>{[['full_name','Full name'],['contact_email','Contact email'],['professional_title','Professional title'],['affiliation','Institution'],['expertise','Areas of expertise (comma separated)']].map(([k,l])=><label key={k}>{l}<input required={k==='full_name'||k==='contact_email'} type={k==='contact_email'?'email':'text'} value={authorDraft[k]} onChange={e=>setAuthorDraft({...authorDraft,[k]:e.target.value})}/></label>)}<label>Biography<textarea required rows={5} value={authorDraft.biography} onChange={e=>setAuthorDraft({...authorDraft,biography:e.target.value})}/></label><label className="wpubConsent"><input type="checkbox" required checked={authorDraft.consent} onChange={e=>setAuthorDraft({...authorDraft,consent:e.target.checked})}/>I consent to editorial review and publication of approved profile details.</label>{notice&&<p role="alert" className="wpubError">{notice}</p>}<button className="wpubLime" disabled={authorWorking} type="submit">{authorWorking?'Submitting…':'Submit profile request'}</button></form></section></div>}
 {selected&&<div className="wpubOverlay" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setSelected(null)}}><section className="wpubDialog wpubReaderDialog" role="dialog" aria-modal="true" aria-label={selected.title}><button className="wpubClose" onClick={()=>setSelected(null)} aria-label="Close"><X/></button><span className="wpubKicker">{selected.kind} · {niceDate(selected.published_at)}</span><h2>{selected.title}</h2><p className="wpubAuthor">{selected.name}{selected.affiliation?` · ${selected.affiliation}`:''}</p><p className="wpubAbstract">{selected.summary}</p><div className="wpubReader"><div className="wpubReaderHead"><span><BookOpen size={16}/> Publication reader</span>{publicationLink(selected.document_url)&&<a href={publicationLink(selected.document_url)} target="_blank" rel="noopener noreferrer">Open original <ArrowUpRight size={14}/></a>}</div>{publicationEmbed(publicationLink(selected.document_url))?<iframe key={selected.id} src={publicationEmbed(publicationLink(selected.document_url))} title={`Read ${selected.title}`} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/>:<div className="wpubReaderFallback"><FileText size={27}/><p>WOMATE received the document reference below. If it contains a usable web link, use the Open original button above.</p><p className="wpubDocumentReference">{selected.document_url}</p></div>}</div></section></div>}
 {formOpen&&<div className="wpubOverlay" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setFormOpen(false)}}><section className="wpubDialog wpubFormDialog" role="dialog" aria-modal="true" aria-label="Submit a publication"><button className="wpubClose" onClick={()=>setFormOpen(false)} aria-label="Close"><X/></button>{success?<div className="wpubSuccess"><Check size={37}/><h2>Successfully submitted.</h2><p>Your publication has been saved in WOMATE's editorial queue for Admin review. Submission reference: <b>{submissionId}</b>. Submission does not guarantee publication; WOMATE will review it before publishing.</p><button className="wpubLime" onClick={()=>setFormOpen(false)}>Back to publications</button></div>:<><span className="wpubKicker">CONTRIBUTE</span><h2>Submit your work.</h2><p className="wpubIntro">Share your work and a link to the document. Avoid sensitive personal information.</p><form className="wpubForm" onSubmit={submit}><div className="wpubFields"><label>Full name *<input maxLength={120} value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label><label>Email *<input type="text" maxLength={200} value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label><label>Phone number *<input type="tel" maxLength={40} value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/></label><label>Country *<input maxLength={100} value={form.country} onChange={e=>setForm({...form,country:e.target.value})}/></label><label>Affiliation / programme (optional)<input maxLength={160} value={form.affiliation} onChange={e=>setForm({...form,affiliation:e.target.value})} placeholder="She Leads, The Circle, institution…"/></label><label>Publication type *<select value={form.kind} onChange={e=>setForm({...form,kind:e.target.value})}>{TYPES.map(t=><option key={t}>{t}</option>)}</select></label></div><label>Publication title *<input maxLength={180} value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/></label><label>Abstract / summary *<textarea rows={5} maxLength={2500} value={form.summary} onChange={e=>setForm({...form,summary:e.target.value})} placeholder="Explain the main question, approach and key insights (at least 40 characters)."/></label><label>Full article text (recommended for web publishing and Google indexing)<textarea rows={9} maxLength={50000} value={form.article_text} onChange={e=>setForm({...form,article_text:e.target.value})} placeholder="Paste the approved article text here. Use blank lines between paragraphs. This becomes the readable article on WOMATE, while the source document remains embedded below."/></label><label>Document / evidence reference *<textarea rows={3} maxLength={1500} value={form.document_url} onChange={e=>setForm({...form,document_url:e.target.value})} placeholder="Paste the link or reference exactly as you have it. Any platform or readable text is accepted."/></label><label className="wpubConsent"><input type="checkbox" checked={form.consent} onChange={e=>setForm({...form,consent:e.target.checked})}/><span>I consent to WOMATE reviewing this submission and, if approved, publishing the title, article text (when supplied), summary, author details and document reference. If this is not checked, WOMATE can still receive the submission but must obtain consent before publishing it.</span></label>{notice&&<p className="wpubError" role="alert">{notice}</p>}<button className="wpubLime" disabled={sending}>{sending?'Submitting…':'Send for editorial review'} <ArrowUpRight size={16}/></button></form></>}</section></div>}
 {adminOpen&&<div className="wpubOverlay" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget){setAdminOpen(false);setToken('')}}}><section className="wpubDialog wpubAdminDialog" role="dialog" aria-modal="true" aria-label="WOMATE editorial dashboard"><button className="wpubClose" onClick={()=>{setAdminOpen(false);setToken('');setNotice('')}} aria-label="Close"><X/></button>{!token?<><span className="wpubKicker"><LockKeyhole size={13}/> RESTRICTED EDITORIAL ACCESS</span><h2>Editorial sign in.</h2><p className="wpubIntro">For authorised WOMATE reviewers only.</p><form className="wpubForm" onSubmit={login}><label>Reviewer<select value={reviewer} onChange={e=>setReviewer(e.target.value)}>{REVIEWERS.map(n=><option key={n}>{n}</option>)}</select></label><label>Editorial access code<input type="password" required value={code} onChange={e=>setCode(e.target.value)} autoComplete="off"/></label>{notice&&<p className="wpubError" role="alert">{notice}</p>}<button className="wpubLime" disabled={working==='login'}>{working==='login'?'Checking…':'Enter dashboard'}</button></form></>:<><span className="wpubKicker">WOMATE / EDITORIAL DESK</span><h2>Publication reviews.</h2><p className="wpubIntro">Review submissions before publishing.</p><div className="wpubReviewTools"><label className="wpubSearch"><Search size={16}/><input value={reviewSearch} onChange={e=>setReviewSearch(e.target.value)} placeholder="Search title, author or email"/></label><select value={reviewFilter} onChange={e=>setReviewFilter(e.target.value)}><option value="pending">Pending</option><option value="approved">Approved</option><option value="declined">Declined</option><option value="all">All submissions</option></select><button onClick={()=>refreshQueue().catch(e=>setNotice(e.message))}>Refresh</button></div><div className="wpubReviewList">{queue.length?queue.map(p=><article key={p.id}><div className="wpubCardMeta"><span>{p.kind} · {p.status}</span><time>{niceDate(p.created_at)}</time></div><h3>{p.title}</h3><p>{p.summary}</p><p className="wpubReviewerMeta"><b>{p.name}</b> · {p.country} {p.affiliation?` · ${p.affiliation}`:''}<br/><a href={`mailto:${p.email}`}>{p.email}</a> · {p.phone}</p>{publicationLink(p.document_url)?<a href={publicationLink(p.document_url)} target="_blank" rel="noopener noreferrer">Open submitted document <ArrowUpRight size={14}/></a>:<p className="wpubDocumentReference"><b>Submitted document reference:</b> {p.document_url}</p>}<div className="wpubEditorialField"><label>Full article text for public reading and Google indexing<textarea rows={7} maxLength={50000} value={articleEdits[p.id]??p.article_text??''} onChange={e=>setArticleEdits(v=>({...v,[p.id]:e.target.value}))} placeholder="Paste article text here, separated into paragraphs. Keep the original document attached below."/></label><button className="wpubEditorialSave" type="button" disabled={working===p.id} onClick={()=>saveArticleText(p)}>Save article text</button></div><div className="wpubEditorialField"><label>Editorial notes / feedback<textarea rows={2} value={feedback[p.id]??p.feedback??''} onChange={e=>setFeedback({...feedback,[p.id]:e.target.value})} placeholder="Optional internal decision note or feedback for follow-up"/></label></div><div className="wpubReviewActions"><button disabled={working===p.id} onClick={()=>decide(p.id,'approved')}>Approve & publish</button><button disabled={working===p.id} onClick={()=>decide(p.id,'declined')}>Decline</button></div></article>):<div className="wpubEmpty">No submissions in this view.</div>}</div><section className="wpubEditorialAuthors"><div className="wpubEditorialPanel"><div className="wpubEditorialPanelHead"><span>01 / CURATION</span><h3>Editor's selection</h3><p>Choose an approved publication to highlight in the library.</p></div><form className="wpubEditorialForm" onSubmit={async e=>{e.preventDefault();const id=new FormData(e.currentTarget).get('featured');setWorking('featured');try{await request('set_featured',{publication_id:id},token);setFeaturedId(id);setNotice('Featured publication updated.')}catch(err){setNotice(err.message)}finally{setWorking('')}}}><label>Featured publication<select name="featured" defaultValue={featuredId||''} required><option value="" disabled>Choose publication</option>{reviewItems.filter(p=>p.status==='approved').map(p=><option value={p.id} key={p.id}>{p.title}</option>)}</select></label><button type="submit" disabled={working==='featured'}>Set featured publication</button></form></div><div className="wpubEditorialPanel"><div className="wpubEditorialPanelHead"><span>02 / CONTRIBUTORS</span><h3>Author profile reviews</h3><p>Review requests before making an author profile public.</p></div><button type="button" onClick={()=>refreshAuthorQueue().catch(e=>setNotice(e.message))}>Refresh author requests</button>{authorRequests.filter(x=>x.status==='pending').map(a=><article key={a.id}><h3>{a.proposed_profile?.full_name}</h3><p>{[a.proposed_profile?.professional_title,a.proposed_profile?.affiliation].filter(Boolean).join(' · ')}</p><p>{a.proposed_profile?.biography}</p><p>Contact: {a.contact_email}</p><div className="wpubReviewActions"><button onClick={async()=>{setWorking(a.id);try{await request('author_review',{id:a.id,status:'approved'},token);await refreshAuthorQueue();const d=await request('authors');setAuthorData(d);setNotice('Author profile approved.')}catch(e){setNotice(e.message)}finally{setWorking('')}}} disabled={working===a.id}>Verify & approve</button><button disabled={working===a.id} onClick={async()=>{setWorking(a.id);try{await request('author_review',{id:a.id,status:'rejected'},token);await refreshAuthorQueue();setNotice('Author request rejected.')}catch(e){setNotice(e.message)}finally{setWorking('')}}}>Reject</button></div></article>)}</div><div className="wpubEditorialPanel"><div className="wpubEditorialPanelHead"><span>03 / ATTRIBUTION</span><h3>Verified publication attribution</h3><p>Link an approved author to an existing publication only after independently verifying the identity and attribution.</p></div><form className="wpubAuthorLinkForm" onSubmit={async e=>{e.preventDefault();const fd=new FormData(e.currentTarget);if(!fd.get('verified'))return;setWorking('link');try{await request('author_link',{publication_id:fd.get('publication'),author_id:fd.get('author'),contributor_order:Number(fd.get('order'))||1,identity_verified:true},token);setAuthorData(await request('authors'));setNotice('Verified contributor linked.')}catch(err){setNotice(err.message)}finally{setWorking('')}}}><label>Publication<select name="publication" required>{reviewItems.filter(x=>x.status==='approved').map(p=><option key={p.id} value={p.id}>{p.title}</option>)}</select></label><label>Approved author<select name="author" required>{authorData.authors.map(a=><option key={a.id} value={a.id}>{a.full_name}</option>)}</select></label><label>Contributor order<input type="number" name="order" min="1" max="100" defaultValue="1"/></label><label className="wpubConsent"><input type="checkbox" name="verified" required/>I have independently verified this person's authorship of the selected publication.</label><button type="submit" disabled={working==='link'||!authorData.authors.length}>Link verified author</button></form></div></section>{notice&&<p className="wpubError" role="status">{notice}</p>}<button className="wpubLogout" onClick={()=>{setToken('');setReviewItems([])}}>Sign out</button></>}</section></div>}
 </main>;
}
