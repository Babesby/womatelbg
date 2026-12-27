import "jsr:@supabase/functions-js/edge-runtime.d.ts";
const base=Deno.env.get("SUPABASE_URL")||"",legacy=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")||"";
let service="";try{service=JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS")||"{}").default||""}catch{}service=service||legacy;
const reply=(x:unknown,status=200)=>new Response(JSON.stringify(x),{status,headers:{"content-type":"application/json","access-control-allow-origin":"https://www.womate.org","access-control-allow-headers":"authorization,apikey,content-type","access-control-allow-methods":"POST,OPTIONS"}});
async function rpc(name:string,args:unknown,token:string){const r=await fetch(base+"/rest/v1/rpc/"+name,{method:"POST",headers:{apikey:service,Authorization:"Bearer "+token,"content-type":"application/json"},body:JSON.stringify(args)});const v=await r.json().catch(()=>null);if(!r.ok)throw Error(v?.message||"Database operation failed");return v;}
Deno.serve(async req=>{
 if(req.method==="OPTIONS")return reply({ok:true});
 if(req.method!=="POST")return reply({error:"Method not allowed"},405);
 const bearer=req.headers.get("authorization")||"";if(!bearer.startsWith("Bearer "))return reply({error:"Sign in required"},401);
 if(!base||!service)return reply({error:"Calendar service unavailable"},503);
 const auth=await fetch(base+"/auth/v1/user",{headers:{apikey:service,Authorization:bearer}});if(!auth.ok)return reply({error:"Sign in required"},401);
 const input=await req.json().catch(()=>null);
 if(typeof input?.meeting!=="string"||!["update","cancel"].includes(input.action)||input.confirm!==true)return reply({error:"Meeting, action and confirmation required"},400);
 const client=Deno.env.get("GOOGLE_CLIENT_ID")||"",secret=Deno.env.get("GOOGLE_CLIENT_SECRET")||"",refresh=Deno.env.get("GOOGLE_REFRESH_TOKEN")||"";
 if(!client||!secret||!refresh)return reply({error:"Google Calendar not configured"},503);
 let op=null;
 try{
  const t=await fetch("https://oauth2.googleapis.com/token",{method:"POST",headers:{"content-type":"application/x-www-form-urlencoded"},body:new URLSearchParams({client_id:client,client_secret:secret,refresh_token:refresh,grant_type:"refresh_token"})});
  const token=await t.json();if(!t.ok||!token.access_token)return reply({error:"Google Calendar authorization failed; no changes made"},503);
  const scope=await fetch("https://oauth2.googleapis.com/tokeninfo?access_token="+encodeURIComponent(token.access_token));const scopes=await scope.json().catch(()=>({}));if(!scope.ok||!String(scopes.scope||"").split(/\s+/).some((v:string)=>v==="https://www.googleapis.com/auth/calendar.events"||v==="https://www.googleapis.com/auth/calendar"))return reply({error:"WOMATE calendar permission unavailable"},409);
  const payload=input.action==="update"?{title:input.title,agenda:input.agenda||"",starts_at:input.starts_at,ends_at:input.ends_at,time_zone:input.time_zone||"Africa/Accra",location:input.location||""}:{};
  op=await rpc("womate_meeting_calendar_begin",{p_meeting:input.meeting,p_action:input.action,p_payload:payload},bearer.slice(7));
  const common={summary:payload.title,description:payload.agenda,start:{dateTime:payload.starts_at,timeZone:payload.time_zone},end:{dateTime:payload.ends_at,timeZone:payload.time_zone},location:payload.location};
  for(const side of ["external","internal"]){
   if(op[side+"_done"])continue;
   const id=op[side+"_id"];const endpoint="https://www.googleapis.com/calendar/v3/calendars/primary/events/"+encodeURIComponent(id)+"?sendUpdates=all";
   const method=input.action==="cancel"?"DELETE":"PATCH";
   const event=side==="internal"?{...common,summary:"WOMATE internal | "+payload.title,description:"Internal team invitation. Partner: "+op.institution+"\n"+payload.agenda,visibility:"private"}:common;
   const res=await fetch(endpoint,{method,headers:{Authorization:"Bearer "+token.access_token,"content-type":"application/json"},...(method==="PATCH"?{body:JSON.stringify(event)}:{})});
   if(!res.ok&&!(method==="DELETE"&&res.status===410))throw Error("Google "+side+" event "+method+" failed ("+res.status+"): "+(await res.text()).slice(0,200));
   await rpc("womate_meeting_calendar_progress",{p_operation:op.operation,p_side:side},service);
  }
  await rpc("womate_meeting_calendar_complete",{p_operation:op.operation},service);
  return reply({ok:true,status:input.action==="cancel"?"cancelled":"updated"});
 }catch(e){
  if(op?.operation)await rpc("womate_meeting_calendar_progress",{p_operation:op.operation,p_side:"error",p_error:String(e).slice(0,300)},service).catch(()=>{});
  return reply({error:String(e instanceof Error?e.message:e),recovery_required:Boolean(op)},409);
 }
});