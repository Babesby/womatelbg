import "jsr:@supabase/functions-js/edge-runtime.d.ts";
const base=Deno.env.get("SUPABASE_URL")||"";
const legacy=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")||"";let service="";try{service=JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS")||"{}").default||""}catch{}service=service||legacy;
const respond=(v:unknown,status=200)=>new Response(JSON.stringify(v),{status,headers:{"content-type":"application/json","access-control-allow-origin":"https://www.womate.org","access-control-allow-headers":"authorization,apikey,content-type","access-control-allow-methods":"POST,OPTIONS"}});
async function rpc(name:string,args:unknown,token:string){const r=await fetch(base+"/rest/v1/rpc/"+name,{method:"POST",headers:{apikey:service,Authorization:"Bearer "+token,"content-type":"application/json"},body:JSON.stringify(args)});const data=await r.json().catch(()=>null);if(!r.ok)throw Error(data?.message||"Database request failed");return data;}
function encode(s:string){const bytes=new TextEncoder().encode(s);let binary="";for(const b of bytes)binary+=String.fromCharCode(b);return btoa(binary).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"");}
function header(s:string){return s.replace(/[\r\n]/g," ").trim();}
Deno.serve(async req=>{
 if(req.method==="OPTIONS")return respond({ok:true});
 if(req.method!=="POST")return respond({error:"Method not allowed"},405);
 const bearer=req.headers.get("authorization")||"";
 if(!bearer.startsWith("Bearer "))return respond({error:"Sign in required"},401);
 if(!base||!service)return respond({error:"Integration unavailable"},503);
 const auth=await fetch(base+"/auth/v1/user",{headers:{apikey:service,Authorization:bearer}});
 if(!auth.ok)return respond({error:"Sign in required"},401);
 const input=await req.json().catch(()=>null);
 if(typeof input?.meeting!=="string"||!Array.isArray(input?.recipients)||input.recipients.length<1||input.recipients.length>20||input.confirm!==true)return respond({error:"Review and explicitly approve 1–20 recipients"},400);
 const client=Deno.env.get("GOOGLE_CLIENT_ID")||"",secret=Deno.env.get("GOOGLE_CLIENT_SECRET")||"",refresh=Deno.env.get("GOOGLE_REFRESH_TOKEN")||"";
 if(!client||!secret||!refresh)return respond({error:"WOMATE Gmail not configured"},503);
 try{
  const deliveries=await rpc("womate_meeting_report_queue",{p_meeting:input.meeting,p_recipients:input.recipients},bearer.slice(7));
  const tokenResponse=await fetch("https://oauth2.googleapis.com/token",{method:"POST",headers:{"content-type":"application/x-www-form-urlencoded"},body:new URLSearchParams({client_id:client,client_secret:secret,refresh_token:refresh,grant_type:"refresh_token"})});
  const token=await tokenResponse.json();if(!tokenResponse.ok||!token.access_token)return respond({error:"WOMATE Gmail authorization unavailable; no report sent",deliveries},503);
  const results=[];
  for(const entry of deliveries){
   if(entry.status!=="queued"){results.push({recipient:entry.recipient,status:entry.status});continue;}
   const d=await rpc("womate_meeting_report_claim",{p_id:entry.id},service);
   if(!d){results.push({recipient:entry.recipient,status:"already processed or report changed"});continue;}
   try{
    const report=d.report||{};
    const body=["WOMATE — Meeting report",d.title,"","Attendance:",report.attendance||"Not recorded","","Decisions and outcomes:",report.decisions||"Not recorded","","Commitments and owners:",report.commitments||"Not recorded","","Follow-up actions and deadlines:",report.next_steps||"Not recorded","","Sent by WOMATE"].join("\n");
    const subject="WOMATE meeting report: "+d.title;
    const raw=encode(["From: WOMATE <womatead@gmail.com>","To: "+header(d.recipient),"Subject: =?UTF-8?B?"+btoa(Array.from(new TextEncoder().encode(subject),b=>String.fromCharCode(b)).join(""))+"?=","MIME-Version: 1.0","Content-Type: text/plain; charset=UTF-8","Content-Transfer-Encoding: base64","",btoa(Array.from(new TextEncoder().encode(body),b=>String.fromCharCode(b)).join(""))].join("\r\n"));
    const response=await fetch("https://gmail.googleapis.com/gmail/v1/users/me/messages/send",{method:"POST",headers:{Authorization:"Bearer "+token.access_token,"content-type":"application/json"},body:JSON.stringify({raw})});
    const sent=await response.json().catch(()=>({}));
    if(!response.ok||!sent.id)throw Error("Gmail did not confirm acceptance");
    await rpc("womate_meeting_report_finish",{p_id:d.id,p_sent:true,p_gmail_id:sent.id},service);
    results.push({recipient:d.recipient,status:"sent"});
   }catch(e){
    await rpc("womate_meeting_report_finish",{p_id:d.id,p_sent:false,p_error:String(e).slice(0,300)},service).catch(()=>{});
    results.push({recipient:d.recipient,status:"uncertain",message:"Check Gmail and delivery audit before retrying"});
   }
  }
  return respond({ok:true,results});
 }catch(e){return respond({error:e instanceof Error?e.message:"Report dispatch failed"},400);}
});