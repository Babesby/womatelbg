// Browser-memory only. Scope by the exact authenticated token and RPC arguments.
// Only explicit, audited reads use this; mutations never enter the cache.
export function createReadCache({now=Date.now,maxEntries=48}={}){
 const entries=new Map();
 const keyOf=(scope,name,args)=>JSON.stringify([scope,name,args]);
 function clear(){entries.clear()}
 function invalidate(scope,names){
  for(const [key,entry] of entries)if(entry.scope===scope&&(!names||names.includes(entry.name)))entries.delete(key);
 }
 function read(scope,name,args,request,{ttl=0}={}){
  if(!scope)return Promise.resolve().then(request);
  const key=keyOf(scope,name,args),old=entries.get(key);
  if(old&&(old.pending||old.expires>now()))return old.promise;
  entries.delete(key);
  const entry={scope,name,pending:true,expires:0,promise:null};
  entry.promise=Promise.resolve().then(request).then(value=>{
   if(entries.get(key)===entry){
    entry.pending=false;entry.expires=now()+ttl;
    if(!ttl)entries.delete(key);
   }
   return value;
  },error=>{if(entries.get(key)===entry)entries.delete(key);throw error});
  entries.set(key,entry);
  // Bound retained payloads; do not evict active requests.
  for(const [k,e] of entries){if(entries.size<=maxEntries)break;if(!e.pending)entries.delete(k)}
  return entry.promise;
 }
 return {read,invalidate,clear};
}
export const canopyReadCache=createReadCache();
export const sessionScope=s=>s?.user?.id&&s?.access_token?JSON.stringify([s.user.id,s.access_token]):null;
