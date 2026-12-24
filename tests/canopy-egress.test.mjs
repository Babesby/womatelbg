import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,readFile,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createReadCache} from '../src/canopy/canopyReadCache.mjs';

test('read cache coalesces; keys isolate exact auth, cohort and view; TTL expires',async()=>{
 let now=0,calls=0;const c=createReadCache({now:()=>now});
 const work=()=>++calls;
 assert.deepEqual(await Promise.all([c.read('a','workspace',{cohort:'asia'},work,{ttl:15}),c.read('a','workspace',{cohort:'asia'},work,{ttl:15})]),[1,1]);
 assert.equal(await c.read('a','workspace',{cohort:'asia'},work,{ttl:15}),1);
 assert.equal(await c.read('b','workspace',{cohort:'asia'},work,{ttl:15}),2);
 assert.equal(await c.read('a','workspace',{cohort:'africa'},work,{ttl:15}),3);
 now=16;assert.equal(await c.read('a','workspace',{cohort:'asia'},work,{ttl:15}),4);
});
test('errors never cache; admin in-flight only; invalidated response cannot refill cache',async()=>{
 const c=createReadCache();let calls=0;
 await assert.rejects(c.read('a','work',{},()=>{throw Error('failed')},{ttl:100}));
 assert.equal(await c.read('a','work',{},()=>++calls,{ttl:100}),1);
 let resolve;const old=c.read('a','admin',{},()=>new Promise(r=>{resolve=r}),{ttl:100});
 await Promise.resolve();c.invalidate('a');
 assert.equal(await c.read('a','admin',{},()=>++calls,{ttl:100}),2);
 resolve('old');assert.equal(await old,'old');
 assert.equal(await c.read('a','admin',{},()=>++calls,{ttl:100}),2);
 await c.read('a','admin2',{},()=>++calls);
 await c.read('a','admin2',{},()=>++calls);
 assert.equal(calls,4);
 c.clear();assert.equal(await c.read('a','admin',{},()=>++calls,{ttl:100}),5);
});
test('real APIs preserve writes, page boundaries and safe expired-session handling',async()=>{
 const dir=await mkdtemp(join(tmpdir(),'canopy-egress-'));
 const oldFetch=globalThis.fetch,oldStorage=globalThis.localStorage,oldWindow=globalThis.window;
 try{
  for(const file of ['canopyApi.js','canopyLearningApi.js','canopyMfaApi.js','canopyReadCache.mjs']){
   let source=await readFile(new URL('../src/canopy/'+file,import.meta.url),'utf8');
   source=source.replaceAll('import.meta.env', '({VITE_CANOPY_SUPABASE_URL:"https://mock.invalid",VITE_CANOPY_SUPABASE_ANON_KEY:"mock"})').replace("from './canopyApi'","from './canopyApi.mjs'");
   await writeFile(join(dir,file.replace(/\.js$/,'.mjs')),source);
  }
  const storage=new Map();globalThis.localStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
  globalThis.window=new EventTarget();
  const api=await import(pathToFileURL(join(dir,'canopyApi.mjs')));
  const learning=await import(pathToFileURL(join(dir,'canopyLearningApi.mjs')));
  const session={user:{id:'user-a'},access_token:'token-a',expires_at:Math.floor(Date.now()/1000)+3600};
  api.storeSession(session);const calls=[];
  const notifications=Array.from({length:26},(_,i)=>({id:String(100-i),created_at:'2027-01-01T00:00:00Z',title:'Title',type:'notice',body:'body',link:null,read_at:null}));
  globalThis.fetch=async(url,options={})=>{
   const u=new URL(url);calls.push({u,options});
   if(options.method==='HEAD')return new Response(null,{headers:{'content-range':'*/125'}});
   if(options.method==='PATCH')return new Response(null,{status:204});
   if(u.pathname.endsWith('/canopy_notifications'))return Response.json(u.searchParams.has('or')?[notifications[25]]:notifications);
   return Response.json({lessons:['01.1']});
  };
  const cohort='she-leads-asia-c1-2027';
  const initial=await Promise.all([learning.getCohortWorkspace(cohort,session),learning.getCohortWorkspace(cohort,session),learning.getCohortWorkspace(cohort,session)]);
  assert.equal(initial.length,3);assert.equal(calls.length,1);
  await learning.getCohortWorkspace(cohort,session);assert.equal(calls.length,1);
  await learning.completeCohortLesson(cohort,'01.2',session);
  await learning.getCohortWorkspace(cohort,session);assert.equal(calls.length,3);
  await learning.getCohortWorkspace('other-cohort',session);assert.equal(calls.length,4);
  await learning.getScopedOperations(cohort,'overview',session);await learning.getScopedOperations(cohort,'overview',session);assert.equal(calls.length,6);
  const other={...session,user:{id:'user-b'},access_token:'token-b'};api.storeSession(other);
  await learning.getCohortWorkspace(cohort,other);assert.equal(calls.length,7);
  assert.equal(calls.at(-1).options.headers.Authorization,'Bearer token-b');
  api.storeSession(session);
  const first=await api.getCanopyNotificationPage(session);assert.equal(first.items.length,25);assert.equal(first.next.id,'76');
  assert.equal(calls.at(-1).u.searchParams.get('limit'),'26');
  assert.equal(calls.at(-1).u.searchParams.get('select'),'id,type,title,body,link,created_at,read_at');
  const next=await api.getCanopyNotificationPage(session,first.next);
  assert.equal(next.items[0].id,'75');assert.equal(next.next,null);
  assert.match(calls.at(-1).u.searchParams.get('or'),/id.lt.76/);
  assert.equal(await api.getUnreadNotificationCount(session),125);
  assert.equal(calls.at(-1).options.method,'HEAD');
  assert.equal(calls.at(-1).options.headers.Prefer,'count=exact');
  await api.markAllNotificationsRead(session,{minimal:true});assert.equal(calls.at(-1).options.headers.Prefer,'return=minimal');
  await api.markNotificationRead(session,'76');assert.equal(calls.at(-1).options.headers.Prefer,'return=representation');
  const mfa=await import(pathToFileURL(join(dir,'canopyMfaApi.mjs')));
  let expiredEvents=0;window.addEventListener('canopy-session-expired',()=>expiredEvents++);
  const revoked={code:'session_not_found',msg:'Session from session_id claim in JWT does not exist'};
  globalThis.fetch=async()=>Response.json(revoked,{status:403});
  await assert.rejects(mfa.getCanopyMfaStatus(),{code:'CANOPY_SESSION_ENDED'});
  assert.equal(api.getStoredSession(),null);assert.equal(expiredEvents,1);
  assert.equal(await api.refreshSession(session),null);
  api.storeSession(other);
  assert.equal(api.canopyApiError(revoked,403,session.access_token).code,'CANOPY_SESSION_ENDED');
  assert.equal(api.getStoredSession().access_token,other.access_token);assert.equal(expiredEvents,1);
  assert.equal(await api.refreshSession(session),null);
  const quota=api.canopyApiError({message:'Quota exceeded'},402,other.access_token);
  assert.equal(quota.message,'Quota exceeded');assert.equal(api.getStoredSession().access_token,other.access_token);
  const permission=api.canopyApiError({message:'Permission denied',code:'42501'},403,other.access_token);
  assert.equal(permission.code,'42501');assert.equal(api.getStoredSession().access_token,other.access_token);
  globalThis.fetch=async()=>Response.json(revoked,{status:401});
  await assert.rejects(learning.getCohortWorkspace('revoked-cohort',other),{code:'CANOPY_SESSION_ENDED'});
  assert.equal(api.getStoredSession(),null);assert.equal(expiredEvents,2);
  api.storeSession({...session,refresh_token:'refresh-a',expires_at:1});
  globalThis.fetch=async()=>Response.json({error_code:'refresh_token_not_found',msg:'Invalid Refresh Token: Refresh Token Not Found'},{status:400});
  await assert.rejects(api.refreshSession(api.getStoredSession()),{code:'CANOPY_SESSION_ENDED'});
  assert.equal(api.getStoredSession(),null);assert.equal(expiredEvents,3);
  api.storeSession(session);
  let logoutUrl;globalThis.fetch=async(url)=>{logoutUrl=new URL(url);return new Response(null,{status:204})};
  await api.signOut();assert.equal(logoutUrl.searchParams.get('scope'),'local');assert.equal(api.getStoredSession(),null);

 }finally{globalThis.fetch=oldFetch;globalThis.localStorage=oldStorage;globalThis.window=oldWindow;await rm(dir,{recursive:true,force:true})}
});

test('fixture estimate compares body bytes; not production billing',()=>{
 const rows=Array.from({length:100},(_,i)=>({id:'00000000-0000-4000-8000-'+String(i).padStart(12,'0'),user_id:'00000000-0000-4000-8000-000000000999',type:'assignment_reminder',title:'Assignment deadline reminder',body:'Please review the module assignment and submit all required evidence before the weekly deadline. '.repeat(3),link:'/canopy/assignments',created_at:'2027-03-01T12:00:00Z',read_at:null,cleared_at:null,fingerprint:'synthetic-notification-'+i}));
 const fields=['id','type','title','body','link','created_at','read_at'];
 const bytes=x=>Buffer.byteLength(JSON.stringify(x));
 const before=bytes(rows),after=bytes(rows.slice(0,26).map(row=>Object.fromEntries(fields.map(k=>[k,row[k]]))));
 assert.equal(before,60391);assert.equal(after,12871);
 assert.equal(bytes(rows.map(({id})=>({id}))),4601);
 assert.ok(after<before*.25);
});
