import "jsr:@supabase/functions-js/edge-runtime.d.ts";
const base=Deno.env.get("SUPABASE_URL")||"",legacy=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")||"";
let service="";try{service=JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS")||"{}").default||""}catch{}service=service||legacy;
const respond=(data:unknown,status=200)=>new Response(JSON.stringify(data),{status,headers:{"content-type":"application/json","access-control-allow-origin":"https://www.womate.org","access-control-allow-headers":"authorization,apikey,content-type","access-control-allow-methods":"POST,OPTIONS"}});
async function rpc(name:string,args:unknown,token:string){const r=await fetch(base+"/rest/v1/rpc/"+name,{method:"POST",headers:{apikey:service,Authorization:"Bearer "+token,"content-type":"application/json"},body:JSON.stringify(args)});const b=await r.json().catch(()=>null);if(!r.ok)throw Error(b?.message||"Database request failed");return b}
const team=["asaagyebiadjei@gmail.com","habu4142@gmail.com","phillipaaidoo12345@gmail.com","rubydbrown08@gmail.com"];
Deno.serve(async req=>{
 if(req.method==="OPTIONS")return respond({ok:true});if(req.method!=="POST")return respond({error:"Method not allowed"},405);
 const bearer=req.headers.get("authorization")||"";if(!bearer.startsWith("Bearer "))return respond({error:"Sign in required"},401);
 let meetingId="",external="",internal="";
 try{
  const auth=await fetch(base+"/auth/v1/user",{headers:{apikey:service,Authorization:bearer}});if(!auth.ok)return respond({error:"Sign in required"},401);
  const input=await req.json();if(typeof input?.meeting!=="string")return respond({error:"Meeting ID required"},400);meetingId=input.meeting;
  const client=Deno.env.get("GOOGLE_CLIENT_ID")||"",secret=Deno.env.get("GOOGLE_CLIENT_SECRET")||"",refresh=Deno.env.get("GOOGLE_REFRESH_TOKEN")||"";
  if(!client||!secret||!refresh||!service)return respond({error:"WOMATE Google integration not configured"},503);
  const tokenResponse=await fetch("https://oauth2.googleapis.com/token",{method:"POST",headers:{"content-type":"application/x-www-form-urlencoded"},body:new URLSearchParams({client_id:client,client_secret:secret,refresh_token:refresh,grant_type:"refresh_token"})});
  const token=await tokenResponse.json();if(!tokenResponse.ok||!token.access_token)throw Error("WOMATE Google authorization failed");
  // Verify Calendar permission BEFORE claiming any draft or sending an invitation.
  const probe=await fetch("https://www.googleapis.com/calendar/v3/users/me/calendarList/primary",{headers:{Authorization:"Bearer "+token.access_token}});
  if(!probe.ok)return respond({error:"WOMATE Google token lacks Calendar access. Reauthorize the existing Google OAuth connection with calendar.events scope before sending."},409);
  const m=await rpc("womate_asia_partner_meeting_claim",{p_meeting:meetingId},bearer.slice(7));
  if(!m)return respond({error:"Meeting already processed, unavailable, or in the past"},409);
  if(!m.partner_email||!/^\S+@\S+\.\S+$/.test(m.partner_email))throw Error("Institution email required");
  const common={summary:m.title,description:m.agenda||"",start:{dateTime:m.starts_at,timeZone:m.time_zone},end:{dateTime:m.ends_at,timeZone:m.time_zone},location:m.location||""};
  async function create(event:unknown){const r=await fetch("https://www.googleapis.com/calendar/v3/calendars/primary/events?sendUpdates=all",{method:"POST",headers:{Authorization:"Bearer "+token.access_token,"content-type":"application/json"},body:JSON.stringify(event)});const data=await r.json();if(!r.ok||!data.id)throw Error("Google Calendar declined event creation: "+(data.error?.message||r.status));return data.id}
  external=await create({...common,attendees:[{email:m.partner_email}],visibility:"default",guestsCanInviteOthers:false,guestsCanSeeOtherGuests:false});
  // Internal event is separate; institution cannot view internal guests.
  internal=await create({...common,summary:"WOMATE internal | "+m.title,description:"Internal team invitation. Partner: "+m.institution+"\n"+(m.agenda||""),attendees:team.map(email=>({email})),visibility:"private",guestsCanInviteOthers:false,guestsCanSeeOtherGuests:false});
  await rpc("womate_asia_partner_meeting_finish",{p_meeting:meetingId,p_external:external,p_internal:internal,p_status:"scheduled"},service);
  return respond({ok:true,status:"scheduled"});
 }catch(e){
  if(meetingId&&external){try{await rpc("womate_asia_partner_meeting_finish",{p_meeting:meetingId,p_external:external,p_internal:internal,p_status:"error"},service)}catch{}}
  else if(meetingId){try{await rpc("womate_asia_partner_meeting_finish",{p_meeting:meetingId,p_external:"",p_internal:"",p_status:"error"},service)}catch{}}
  return respond({error:String(e instanceof Error?e.message:e),partial_external_invitation:Boolean(external)},400);
 }
});