import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const SUPABASE_URL=Deno.env.get("SUPABASE_URL")||"";
const legacyService=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")||"";
let secretKey="";
try{secretKey=JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS")||"{}").default||""}catch{}
const SERVICE_KEY=secretKey||legacyService;
const GOOGLE_CLIENT_ID=Deno.env.get("GOOGLE_CLIENT_ID")||"";
const GOOGLE_CLIENT_SECRET=Deno.env.get("GOOGLE_CLIENT_SECRET")||"";
const GOOGLE_REFRESH_TOKEN=Deno.env.get("GOOGLE_REFRESH_TOKEN")||"";
const WOMATE_GMAIL_FROM=Deno.env.get("WOMATE_GMAIL_FROM")||"womatead@gmail.com";
const WOMATE_GMAIL_NAME=Deno.env.get("WOMATE_GMAIL_NAME")||"WOMATE";

function json(data,status=200){return new Response(JSON.stringify(data),{status,headers:{"content-type":"application/json"}})}
function b64url(input){
  const bytes=new TextEncoder().encode(input);let bin="";
  for(const b of bytes)bin+=String.fromCharCode(b);
  return btoa(bin).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"");
}
function esc(s){return String(s||"").replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]||c})}
function apply(s,p){return String(s||"").replace(/{{\s*([a-z0-9_]+)\s*}}/gi,function(_,k){return String((p&&p[k])??"")})}

async function rest(path,init={}){
  const headers=Object.assign({apikey:SERVICE_KEY,Authorization:"Bearer "+SERVICE_KEY,"Content-Type":"application/json"},init.headers||{});
  const r=await fetch(SUPABASE_URL+"/rest/v1/"+path,Object.assign({},init,{headers}));
  const raw=await r.text();let data=null;try{data=raw?JSON.parse(raw):null}catch{data=raw}
  if(!r.ok)throw new Error(typeof data==="string"?data:(data&&data.message)||"Supabase request failed");
  return data;
}

async function gmailAccessToken(){
  const body=new URLSearchParams({client_id:GOOGLE_CLIENT_ID,client_secret:GOOGLE_CLIENT_SECRET,refresh_token:GOOGLE_REFRESH_TOKEN,grant_type:"refresh_token"});
  const r=await fetch("https://oauth2.googleapis.com/token",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body});
  const data=await r.json();
  if(!r.ok||!data.access_token)throw new Error(data.error_description||data.error||"Could not refresh Gmail access token");
  return data.access_token;
}

function legacyEmailHtml(heading,body,ctaLabel,ctaUrl,decisionNote,selectedAsia=false,recipientName=''){
  const note=decisionNote?'<div style="margin:22px 0;padding:16px 18px;border-radius:14px;background:#f2f7f4;color:#2f5147;line-height:1.55"><strong>WOMATE note</strong><br>'+esc(decisionNote)+'</div>':"";
  const cta=ctaLabel&&ctaUrl?'<p style="margin:26px 0 0"><a href="'+esc(ctaUrl)+'" style="display:inline-block;background:#073B39;color:#fff;text-decoration:none;font-weight:700;padding:12px 18px;border-radius:999px">'+esc(ctaLabel)+'</a></p>':"";
  const topBanner=selectedAsia?'<tr><td><img src="https://www.womate.org/assets/asia/selected-congratulations.avif" alt="Congratulations! You have been selected" width="640" style="width:100%;max-width:640px;height:auto;display:block;border:0"/></td></tr>':'';
  const hello=selectedAsia?'<p style="margin:0 0 18px;font-size:16px;color:#073B39;font-weight:700">Dear '+esc(recipientName?.split(' ')[0]||'participant')+',</p>':'';
  return '<!doctype html><html><body style="margin:0;background:#f5f8f6;font-family:Arial,Helvetica,sans-serif;color:#073B39"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f5f8f6;padding:30px 14px"><tr><td align="center"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;background:#fff;border:1px solid #dce8e1;border-radius:22px;overflow:hidden">'+topBanner+'<tr><td style="background:#073B39;padding:24px 28px;color:#fff"><div style="font-size:11px;font-weight:800;letter-spacing:.12em;color:#C6FF52">'+(selectedAsia?'SHE LEADS ASIA · COHORT 1 · 2027':'WOMATE · SHE LEADS CLIMATE MENTORSHIP')+'</div></td></tr><tr><td style="padding:34px 28px">'+hello+'<h1 style="font-size:30px;line-height:1.08;margin:0 0 16px;color:#073B39">'+esc(heading)+'</h1><div style="font-size:15px;line-height:1.7;color:#38584e">'+esc(body).replace(/\r?\n/g,"<br>")+'</div>'+note+cta+'<p style="margin:30px 0 0;padding-top:20px;border-top:1px solid #e0e9e4;font-size:12px;line-height:1.55;color:#6a7e77">WOMATE · Driving inclusive climate action with technology<br><a href="https://www.womate.org" style="color:#073B39">womate.org</a> · womatead@gmail.com</p></td></tr></table></td></tr></table></body></html>';
}

// Shared non-selection email identity. Selection artwork and content are excluded.
const standardFooterUrl="https://www.womate.org/assets/asia/selection-email-footer.jpg";
function standardHeaderRow(){
  return '<tr><td align="center" style="padding:26px 20px;background:#fff;text-align:center">'+emailLogo+'</td></tr>';
}
function standardFooterRow(){
  return '<tr><td bgcolor="#ffffff" style="background:#fff;padding:0"><img src="'+standardFooterUrl+'" width="640" alt="WOMATE — Women in Climate" style="display:block;width:100%;max-width:640px;height:auto;border:0"/></td></tr><tr><td align="center" style="background:#fff;padding:12px 18px;color:#45675c;font-size:12px;line-height:1.6"><a href="https://www.womate.org" style="color:#0e4d4a">womate.org</a> · <a href="mailto:womatead@gmail.com" style="color:#0e4d4a">womatead@gmail.com</a></td></tr>';
}
function emailHtml(heading,body,ctaLabel,ctaUrl,decisionNote,selectedAsia=false,recipientName=''){
  const note=decisionNote?'<div style="margin:22px 0 0;padding:14px 16px;border-left:3px solid #C6FF52;background:#164e48;color:#fff;font-size:13px;line-height:1.6"><strong>WOMATE note</strong><br>'+esc(decisionNote)+'</div>':"";
  const cta=ctaLabel&&ctaUrl?'<p style="margin:26px 0 0"><a href="'+esc(ctaUrl)+'" style="display:inline-block;background:#fff;color:#073B39;text-decoration:none;font-weight:700;padding:13px 20px;border-radius:6px">'+esc(ctaLabel)+'</a></p>':"";
  const paragraphs=esc(body).split(/\r?\n\s*\r?\n/).map(p=>'<p style="font-size:16px;line-height:1.75;color:#fff;margin:0 0 16px">'+p.replace(/\r?\n/g,"<br>")+'</p>').join("");
  return '<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"></head><body style="margin:0;padding:0;background:#f2f6f3;color:#fff;font-family:Arial,Helvetica,sans-serif"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f2f6f3"><tr><td align="center" style="padding:24px 10px"><table role="presentation" data-womate-standard="true" width="100%" cellspacing="0" cellpadding="0" style="width:100%;max-width:640px;background:#073B39;border-collapse:collapse">'+standardHeaderRow()+'<tr><td bgcolor="#073B39" style="background:#073B39;color:#fff;padding:34px 28px"><div style="color:#C6FF52;font-weight:700;font-size:11px;letter-spacing:1.4px;margin:0 0 13px">WOMATE · SHE LEADS</div><h1 style="font:700 30px/1.18 Georgia,serif;margin:0 0 22px;color:#fff">'+esc(heading)+'</h1>'+paragraphs+note+cta+'<p style="margin:26px 0 0;font-size:15px;line-height:1.6;color:#fff">Warm regards,<br><strong>WOMATE Team</strong></p></td></tr>'+standardFooterRow()+'</table></td></tr></table></body></html>';
}

// RFC 2047 subjects and base64 MIME bodies prevent broken UTF-8 characters.
function mimeBase64(value){
 const bytes=new TextEncoder().encode(String(value||""));let data="";
 for(const byte of bytes)data+=String.fromCharCode(byte);
 return btoa(data);
}
function mimeLines(value){return mimeBase64(value).match(/.{1,76}/g)?.join("\r\n")||""}
function mimeSubject(value){
 const clean=String(value||"").replace(/[\r\n]+/g," ").trim();
 if(/^[\x20-\x7e]*$/.test(clean))return clean;
 const encoder=new TextEncoder(),words=[];let part="";
 for(const char of clean){
  if(part&&encoder.encode(part+char).length>42){words.push("=?UTF-8?B?"+mimeBase64(part)+"?=");part=""}
  part+=char;
 }
 if(part)words.push("=?UTF-8?B?"+mimeBase64(part)+"?=");
 return words.join(" ");
}
function selection2027Email(row,p,deadline,isPreview){
 const safe=s=>esc(s);
 const firstName=String(row.recipient_name||"participant").trim().split(/\s+/)[0];
 const isAsia=row.cohort_key==="she-leads-asia-c1-2027";
 const region=isAsia?"Asia":"Africa",ordinal=isAsia?"1":"3",start=isAsia?"8 March 2027":"11 October 2027";
 const displayDeadline=new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"long",year:"numeric",hour:"numeric",minute:"2-digit",timeZone:"UTC",timeZoneName:"short"}).format(deadline);
 const youtube="https://www.youtube.com/@womategh",group="https://chat.whatsapp.com/Kl9MuJX2TrVEzKoCSx8DOU",channel="https://whatsapp.com/channel/0029Vb8vqDA0rGiKGUnnDA3A";
 const header=isAsia?'<img src="https://www.womate.org/assets/asia/selection-email-header.jpg" width="640" alt="WOMATE — You have been selected for She Leads Asia, 2027 Cohort 1" style="display:block;width:100%;max-width:640px;height:auto;border:0"/>':'<div style="background:#073B39;padding:22px;color:#fff">'+emailLogo+'<h1 style="font:700 29px/1.2 Arial,sans-serif;color:#fff;margin:20px 0 0">You have been selected!</h1></div>';
 const footer=isAsia?'<img src="https://www.womate.org/assets/asia/selection-email-footer.jpg" width="640" alt="WOMATE She Leads Asia · Climate Mentorship Programme · 2027 Cohort 1" style="display:block;width:100%;max-width:640px;height:auto;border:0"/>':'';
 const step=(number,title,description,url,label,tag="")=>`<tr><td width="38" valign="top" style="width:38px;padding:17px 7px 17px 0;border-bottom:1px solid #e0eae3;color:#0e4d4a;font-size:14px;font-weight:700;line-height:1.5">${number}</td><td valign="top" style="padding:17px 0;border-bottom:1px solid #e0eae3"><p style="font-size:15px;line-height:1.45;font-weight:700;color:#073b39;margin:0 0 5px">${title}${tag?` <span style="font-size:11px;font-weight:600;color:#5a795e">(${tag})</span>`:""}</p><p style="font-size:14px;line-height:1.55;color:#425d53;margin:0 0 8px">${description}</p>${url?`<a href="${safe(url)}" style="display:inline-block;font-size:14px;line-height:1.5;color:#0e4d4a;font-weight:700;text-decoration:underline;text-underline-offset:3px" target="_blank">${label} &rarr;</a>`:""}</td></tr>`;
 // The approved curriculum and programme schedule are unchanged.
 const modules=isAsia?["Climate risk across Asian communities","Gender-responsive resilience & adaptation","Regional climate solutions & responsible innovation","Governance, finance & public influence","Cross-regional leadership & professional pathways"]:["Climate realities, risk & evidence","Gender, justice & inclusive adaptation","Climate governance, policy & public voice","Community action, innovation & delivery","Leadership, collaboration & professional pathways"];
 const moduleRows=modules.map((title,i)=>`<tr><td width="28" valign="top" style="color:#43715b;font-size:12px;padding:6px 6px 6px 0;font-weight:700">${String(i+1).padStart(2,"0")}</td><td style="font-size:14px;line-height:1.5;color:#173f34;padding:6px 0">${safe(title)}</td></tr>`).join("");
 return `<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>WOMATE She Leads ${region} Selection</title><style>@media only screen and (max-width:480px){.mail-outer{padding:0!important}.mail-content{padding:20px 16px!important}.mail-deadline{padding:14px!important}.mail-cta{display:block!important;text-align:center!important}}</style></head>
 <body style="margin:0;padding:0;background:#f2f6f2;color:#123d32;font-family:Arial,Helvetica,sans-serif">
 <div style="display:none;font-size:1px;max-height:0;max-width:0;opacity:0;overflow:hidden">Your She Leads ${region} selection — reveal your code and confirm your offer.</div>
 <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="width:100%;background:#f2f6f2"><tr><td align="center" class="mail-outer" style="padding:24px 12px">
 <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="width:100%;max-width:640px;background:#fff;border-collapse:collapse;table-layout:fixed">
 <tr><td>${header}</td></tr>
 ${isPreview?'<tr><td class="mail-content" style="background:#eef4e5;padding:12px 26px;color:#315d46;font-size:12px;font-weight:700">TEST PREVIEW — NOT AN OFFICIAL ADMISSION OR RESERVED SEAT.</td></tr>':''}
 <tr><td class="mail-content" style="padding:26px 26px 20px;overflow-wrap:break-word">
 <p style="font-size:16px;line-height:1.5;color:#073b39;font-weight:700;margin:0 0 12px">Dear ${safe(firstName)},</p>
 <p style="font-size:15px;line-height:1.7;color:#3a574c;margin:0 0 16px">We are delighted to welcome you as a selected participant in the <strong>She Leads Climate Mentorship Programme — ${region} Cohort ${ordinal}, 2027.</strong></p>
 <p style="font-size:15px;line-height:1.65;color:#3a574c;margin:0 0 20px">Beginning <strong>${start}</strong>, your five-week experience includes expert-led live sessions, Canopy lessons, practical assignments and a community of emerging climate leaders.</p>
 <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="width:100%;background:#eef6e9;border-radius:8px"><tr><td class="mail-deadline" style="padding:16px 18px"><p style="font-size:12px;font-weight:700;color:#42674e;margin:0 0 5px">Accept your offer by</p><p style="font-size:17px;line-height:1.4;font-weight:700;color:#073b39;margin:0">${safe(displayDeadline)}</p><p style="font-size:12px;line-height:1.5;color:#526b5a;margin:6px 0 0">Your offer is valid for seven days.</p></td></tr></table>
 <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="width:100%;margin:16px 0 0"><tr><td align="center" bgcolor="#0e4d4a" style="background:#0e4d4a;border-radius:8px"><a class="mail-cta" href="${safe(p.scratch_path)}" target="_blank" style="display:block;padding:14px 12px;color:#fff;font-size:15px;line-height:1.4;font-weight:700;text-decoration:none">Reveal my selection code &rarr;</a></td></tr></table>
 <p style="font-size:12px;line-height:1.5;color:#61776d;margin:9px 0 0">Keep your selection link and personal code private.</p>
 </td></tr>
 <tr><td class="mail-content" style="padding:6px 26px 22px;overflow-wrap:break-word">
 <h2 style="font-size:21px;line-height:1.3;color:#073b39;margin:10px 0 0">Your next steps</h2>
 <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="width:100%;border-collapse:collapse;table-layout:fixed">
 ${step("01","Reveal your code","Scratch your private card, then follow the required links before confirming your offer.",p.scratch_path,"Open selection card","Required")}
 ${step("02","Subscribe on YouTube","Our weekly live sessions take place on the official WOMATE channel.",youtube,"Subscribe to WOMATE","Required")}
 ${isAsia?step("03","Join the Asia cohort group","Join the official WhatsApp group for programme announcements and reminders.",group,"Join WhatsApp group","Required"):step("03","Cohort community","WOMATE will share the official Africa cohort group invitation separately.","","","")}
 ${step("04","Create your selection graphic","Use your application email and selection code. Add your photograph and download the graphic to share.","https://www.womate.org/selected","Create my graphic","Optional")}
 ${step("05","Enter Canopy","After accepting, sign in with your application email and complete onboarding.","https://www.womate.org/canopy","Open Canopy","Required")}
 </table>
 <p style="font-size:12px;line-height:1.55;color:#526b5a;margin:13px 0 10px">Complete the required actions before confirming. WOMATE will verify them. Sharing your selection graphic is optional.</p>
 <p style="font-size:13px;line-height:1.5;margin:0"><a href="${channel}" style="color:#0e4d4a;font-weight:700;text-decoration:underline">Follow WOMATE’s WhatsApp channel</a> (optional).</p>
 </td></tr>
 <tr><td class="mail-content" style="padding:24px 26px;background:#f5f9f4;overflow-wrap:break-word">
 <h2 style="font-size:20px;line-height:1.3;color:#073b39;margin:0 0 10px">Your five learning modules</h2>
 <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse">${moduleRows}</table>
 <p style="font-size:14px;line-height:1.65;color:#425d53;margin:18px 0 0">Your Certificate of Completion is earned through the published lesson, assignment and live-attendance requirements, subject to WOMATE’s final review.</p>
 </td></tr>
 <tr><td class="mail-content" style="padding:24px 26px"><p style="font-size:15px;line-height:1.65;color:#3a574c;margin:0 0 8px">Congratulations once again. We look forward to learning alongside you.</p><p style="font-size:14px;line-height:1.65;color:#3a574c;margin:0">Warm regards,<br><strong>WOMATE Team</strong></p></td></tr>
 ${footer?`<tr><td>${footer}</td></tr>`:""}
 <tr><td align="center" style="padding:12px 14px;font-size:11px;line-height:1.6;color:#658075"><a href="https://www.womate.org" style="color:#0e4d4a">womate.org</a> · <a href="mailto:womatead@gmail.com" style="color:#0e4d4a">womatead@gmail.com</a></td></tr>
 </table></td></tr></table></body></html>`;
}

function staffAppointmentEmail(row,p){

 const name=esc(row.recipient_name||'Programme team member');
 const role=esc(p.role_label||'Programme team member');
 const module=esc(p.module_label||'Awaiting confirmation');
 const schedule=esc(p.session_schedule||'To be confirmed');
 const instructions=esc(p.onboarding_instructions||'');

 function allowedUrl(raw,host,paths){
  try{
   const u=new URL(String(raw||''));
   if(u.protocol!=='https:'||
      u.hostname!==host||
      u.username||u.password||
      u.port||
      !paths.includes(u.pathname))return '';
   return u.href;
  }catch{
   return '';
  }
 }

 const onboarding=allowedUrl(
  p.onboarding_url,
  'www.womate.org',
  [
   '/canopy/team-access',
   '/she-leads/asia/speakers',
   '/she-leads/asia/hosts'
  ]
 );

 const calendar=allowedUrl(
  p.calendar_url,
  'calendar.google.com',
  ['/calendar/render']
 );

 const button=(label,url,primary=true)=>url?`
 <table role="presentation" cellspacing="0" cellpadding="0"
 style="margin:18px 0">
 <tr><td style="background:${primary?'#073B39':'#edf5e9'};
 border-radius:6px;border:1px solid #073B39">
 <a href="${esc(url)}"
 style="display:inline-block;padding:14px 20px;
 color:${primary?'#ffffff':'#073B39'};
 text-decoration:none;font-weight:700;font-size:14px">
 ${esc(label)}
 </a>
 </td></tr>
 </table>`:'';

 return `<!doctype html>
 <html lang="en">
 <head>
 <meta charset="UTF-8">
 <meta name="viewport" content="width=device-width,initial-scale=1">
 <title>Your WOMATE appointment</title>
 </head>

 <body style="margin:0;background:#f1f6f2;
 font-family:Arial,Helvetica,sans-serif;color:#173d35">

 <table role="presentation" width="100%" cellspacing="0"
 cellpadding="0" style="background:#f1f6f2">

 <tr><td align="center" style="padding:28px 12px">

 <table role="presentation" width="100%" cellspacing="0"
 cellpadding="0" style="max-width:640px;background:#fff;
 border:1px solid #dce8df">

 <tr><td style="background:#073B39;padding:26px 30px;color:#fff">

 <div style="font-size:28px;font-weight:800;letter-spacing:1px">
 WOMATE<span style="color:#C6FF52">.</span>
 </div>

 <div style="font-size:10px;letter-spacing:2px;color:#d0e7de">
 WOMEN IN CLIMATE
 </div>

 </td></tr>

 <tr><td style="background:#0E4D4A;padding:32px 30px;color:#fff">

 <div style="color:#C6FF52;font-size:11px;font-weight:700;
 letter-spacing:1.5px">
 SHE LEADS ASIA · COHORT 1 · 2027
 </div>

 <h1 style="font:700 32px/1.15 Georgia,serif;margin:14px 0">
 Your appointment is confirmed.
 </h1>

 <p style="font-size:14px;line-height:1.6;color:#dfefe7">
 Welcome to the programme delivery team.
 </p>

 </td></tr>

 <tr><td style="padding:30px">

 <p style="font-size:15px;font-weight:700">Dear ${name},</p>

 <p style="font-size:15px;line-height:1.7">
 Thank you for accepting your engagement with WOMATE.
 We are pleased to confirm your appointment for She Leads Asia 2027.
 </p>

 <table role="presentation" width="100%" cellspacing="0"
 cellpadding="0" style="margin:24px 0;background:#f3f8f0;
 border-left:4px solid #91bd58">

 <tr><td style="padding:22px">

 <div style="font-size:10px;letter-spacing:1.5px;
 font-weight:700;color:#416b49">YOUR APPOINTMENT</div>

 <h2 style="font-size:22px;margin:12px 0;color:#073B39">
 ${role}
 </h2>

 <p style="font-size:14px;margin:8px 0">
 <strong>Assigned module:</strong> ${module}
 </p>

 <p style="font-size:14px;line-height:1.6;margin:8px 0">
 <strong>Live session:</strong><br>${schedule}
 </p>

 </td></tr>
 </table>

 <h2 style="font-size:22px;color:#073B39">Your next steps</h2>

 <p style="font-size:14px;line-height:1.8">${instructions}</p>

 ${button(
   p.role_label==='Learning Experience Coordinator'
   ?'Activate my staff appointment'
   :'View programme information',
   onboarding
 )}

 <hr style="border:0;border-top:1px solid #dce8df;margin:28px 0">

 <h2 style="font-size:21px;color:#073B39">Programme calendar</h2>

 <p style="font-size:14px;line-height:1.7">
 Reserve your confirmed session in your calendar.
 Broadcast and rehearsal information will be communicated
 by the programme team.
 </p>

 ${button('Add session to Google Calendar',calendar,false)}

 <p style="font-size:14px;line-height:1.7;margin-top:28px">
 We look forward to your contribution.
 <br><br>
 <strong>The WOMATE Team</strong>
 </p>

 </td></tr>

 <tr><td style="background:#073B39;padding:24px 30px;color:#d5e8df">

 <strong style="font-size:16px;color:#fff">WOMATE</strong>

 <p style="font-size:12px;line-height:1.7">
 Women in Climate<br>
 <a href="https://www.womate.org"
 style="color:#C6FF52">womate.org</a>
 </p>

 </td></tr>
 </table>
 </td></tr>
 </table>
 </body>
 </html>`;

}

// Rasterised directly from the official website logo; inline for Gmail compatibility.
const WOMATE_LOGO_PNG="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";
const emailLogo='<img src="cid:womate-logo" width="172" alt="WOMATE — Women in Climate" style="display:inline-block;width:172px;max-width:100%;height:auto;border:0;background:#fff;border-radius:4px;vertical-align:middle"/>';
function legacyBrandEmailHtml(html){
 const legacy=/<div\b[^>]*>\s*WOMATE\s*<span\b[^>]*>\s*\.\s*<\/span>\s*<\/div>(?:\s*<div\b[^>]*>\s*WOMEN IN CLIMATE\s*<\/div>)?/gi;
 html=html.replace(legacy,emailLogo);
 if(!html.includes('cid:womate-logo')&&!html.includes('/assets/asia/selection-email-header.jpg')){
   const generic=/<div\b[^>]*>\s*(?:WOMATE · SHE LEADS CLIMATE MENTORSHIP|SHE LEADS ASIA · COHORT 1 · 2027)\s*<\/div>/i;
   if(generic.test(html))html=html.replace(generic,emailLogo);
   else html=html.replace(/(<body\b[^>]*>)/i,'$1<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:18px;background:#fff">'+emailLogo+'</td></tr></table>');
 }
 return html;
}

// The detailed appointment letters already contain programme-specific green hero
// sections and approved text. Standardize only their decorative identity rows.
function brandEmailHtml(html,selected=false){
  if(selected)return legacyBrandEmailHtml(html);
  if(html.includes('data-womate-standard="true"'))return html;
  const header=/<tr>\s*<td\b[^>]*>\s*<(?:div|strong)\b[^>]*>\s*WOMATE\s*<span\b[^>]*>\s*\.\s*<\/span>\s*<\/(?:div|strong)>\s*<div\b[^>]*>\s*WOMEN IN CLIMATE\s*<\/div>\s*<\/td>\s*<\/tr>/i;
  const footer=/<tr>\s*<td\b[^>]*>\s*(?:<strong\b[^>]*>\s*WOMATE\s*<\/strong>|<a\b[^>]*>\s*www\.womate\.org\s*<\/a>)[\s\S]*?<\/td>\s*<\/tr>(?=\s*<\/table>\s*<\/td>\s*<\/tr>\s*<\/table>\s*<\/body>)/i;
  if(!header.test(html)||!footer.test(html))throw Error("Unrecognized non-selection email layout; held to preserve approved content");
  return html.replace(header,standardHeaderRow()).replace(footer,standardFooterRow());
}


// Final staff selection letters: no response/acceptance or separate appointment confirmation.
function staffSelectionEmail(p,preview=false){
 const role=String(p.role_label||"Programme team member");
 const name=String(p.name||"").trim();
 const isCoordinator=p.role_key==="coordinators",isSpeaker=p.role_key==="speakers";
 const para=t=>'<p style="font-size:15px;line-height:1.72;color:#fff;margin:0 0 16px">'+esc(t)+'</p>';
 const info=[["Role",role],["Programme",isCoordinator?"WOMATE 2027 Internship · She Leads Asia Cohort 1 and Africa Cohort 3":"She Leads Climate Mentorship Programme · Asia Cohort 1, 2027"],["Module",p.module_label+" · "+p.module_topic],["Live session",p.session_schedule]].map(([k,v])=>'<tr><td style="padding:11px 8px;color:#c6e1d5;font-size:12px;font-weight:bold;border-bottom:1px solid #42716a;width:30%;vertical-align:top">'+esc(k)+'</td><td style="padding:11px 8px;color:#fff;font-size:14px;font-weight:bold;border-bottom:1px solid #42716a;line-height:1.5">'+esc(v)+'</td></tr>').join("");
 const details=isCoordinator?[
 "As a WOMATE 2026 graduate selected for our 2027 internship, you will support learning across She Leads Asia Cohort 1 and Africa Cohort 3, coordinating with participants and the programme delivery team.",
 "Your approved module-specific Coordinator Handbook is attached. Please review it before the module begins.",
 "To access your assigned Canopy staff workspace, sign in using the email address provided in your application and activate your appointment. No further confirmation of interest is required."
 ]:isSpeaker?[
 "We are honoured to welcome your expertise and distinguished professional voice to our inaugural Asian cohort. Your interview-style session will take place live on YouTube, with an anticipated audience of over 1,000 learners across Asia. This presents a prestigious international platform to share your expertise, inspire emerging women climate leaders and contribute to meaningful regional climate dialogue.",
 "Your approved Speaker Guide is attached, including session details and preparation instructions.",
 "To prepare your official session artwork, kindly reply with a high-resolution portrait photograph, your preferred name and professional title, institutional affiliation (if applicable), a brief professional biography, and your proposed presentation or discussion title."
 ]:[
 "We are delighted to welcome you as a Programme Host for our inaugural Asian cohort. You will host a live session on YouTube, engaging an anticipated audience of over 1,000 learners across Asia. Your professional presence will be instrumental in shaping this international learning experience, facilitating insightful conversations and inspiring the next generation of women climate leaders.",
 "Your approved Host Session Instruction Sheet is attached, including the session structure and moderation guide.",
 "To prepare your official session artwork, kindly reply with a high-resolution portrait photograph, your preferred name and professional title, institutional affiliation (if applicable), and a brief professional biography."
 ];
 const onboarding=!preview&&(p.role_key==="coordinators"||p.role_key==="hosts")?'<h2 style="font-size:19px;color:#fff;margin:24px 0 12px">Onboarding &amp; communications</h2>'+para("Please join the official She Leads Asia Coordinators WhatsApp group for onboarding, session preparation, technical arrangements and programme communications with the WOMATE team.")+'<p style="margin:18px 0 24px"><a href="https://chat.whatsapp.com/JljwDMAiAG8KbuOgqj73O4" style="background:#C6FF52;color:#073b39;padding:13px 18px;font-weight:700;text-decoration:none;display:inline-block;border-radius:6px">Join the Coordinators WhatsApp Group</a></p>':"";
 const cta=isCoordinator&&!preview?'<p style="margin:22px 0"><a href="https://www.womate.org/canopy/team-access" style="background:#fff;color:#073b39;padding:13px 18px;font-weight:700;text-decoration:none;display:inline-block;border-radius:6px">Open Canopy</a></p>':"";
 const flag=preview?'<p style="font-size:13px;line-height:1.5;padding:12px;background:#164e48;color:#fff;border-left:3px solid #C6FF52">TEST PREVIEW ONLY — no actual selection, appointment or access granted. The attached guide is a sample approved module guide.</p>':"";
 return '<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"></head><body style="margin:0;background:#f2f6f3;font-family:Arial,Helvetica,sans-serif"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f2f6f3"><tr><td align="center" style="padding:24px 10px"><table role="presentation" data-womate-standard="true" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;border-collapse:collapse;background:#073B39">'+standardHeaderRow()+'<tr><td bgcolor="#073B39" style="background:#073B39;padding:32px 26px;color:#fff">'+flag+'<div style="font-size:11px;letter-spacing:1.6px;color:#C6FF52;font-weight:700;margin-bottom:12px">'+(isCoordinator?"WOMATE 2027 INTERNSHIP":"SHE LEADS CLIMATE MENTORSHIP · ASIA 2027")+'</div><h1 style="font:700 31px/1.17 Georgia,serif;color:#fff;margin:0 0 24px">Congratulations on your selection.</h1>'+para("Dear "+name+",")+para(isCoordinator?"Congratulations on your selection for the WOMATE 2027 internship as a Learning Experience Coordinator, supporting She Leads Asia Cohort 1 and Africa Cohort 3.":"On behalf of WOMATE, we are delighted to confirm your selection as "+role+" for the She Leads Climate Mentorship Programme, Asia Cohort 1, 2027. Thank you for confirming your availability and interest during the application process.")+'<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#164e48;margin:20px 0 24px;border-left:3px solid #C6FF52">'+info+'</table>'+details.map(para).join("")+onboarding+cta+para("We look forward to working with you to create a meaningful and inspiring learning experience for our participants.")+'<p style="font-size:15px;line-height:1.6;color:#fff;margin:24px 0 0">Warm regards,<br><strong>WOMATE Programme Team</strong><br>Women in Climate</p></td></tr>'+standardFooterRow()+'</table></td></tr></table></body></html>';
}
// The approved guide is attached as a readable, printable, script-free HTML document.
function staffGuideAttachment(p){
 const inline=t=>esc(t).replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>");
 const lines=String(p.guide_body||"").split(/\r?\n/);
 if(!lines.some(x=>x.trim()))throw Error("Approved assigned guide required");
 let out="",table=false,list=false;
 const closeTable=()=>{if(table){out+="</tbody></table>";table=false}};
 const closeList=()=>{if(list){out+="</ul>";list=false}};
 for(const raw of lines){
  const l=raw.trim();
  if(/^\s*\|/.test(l)){
   closeList();
   if(/^\|[\s:|-]+\|?$/.test(l))continue;
   const cells=l.replace(/^\||\|$/g,"").split("|").map(x=>inline(x.trim()));
   const tag=table?"td":"th";
   if(!table){out+='<table><tbody>';table=true}
   out+="<tr>"+cells.map(x=>"<"+tag+">"+x+"</"+tag+">").join("")+"</tr>";continue;
  }
  closeTable();
  if(/^[-*]\s+/.test(l)){if(!list){out+="<ul>";list=true}out+="<li>"+inline(l.replace(/^[-*]\s+/,""))+"</li>";continue}
  closeList();
  if(!l)continue;
  const head=/^(#{1,4})\s+(.+)$/.exec(l);
  if(head){const tag=head[1].length===1?"h1":"h2";out+="<"+tag+">"+inline(head[2])+"</"+tag+">"}
  else if(/^[-*_]{3,}$/.test(l)){out+="<hr>"}
  else{out+="<p>"+inline(l)+"</p>"}
 }
 closeTable();closeList();
 const role=p.role_key==="speakers"?"speaker-guide":p.role_key==="hosts"?"host-session-sheet":"coordinator-handbook";
 const module=/^0[1-5]$/.test(p.module_id)?p.module_id:"01";
 const html='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(p.guide_title)+'</title><style>body{font:15px/1.65 Arial,sans-serif;max-width:820px;margin:32px auto;padding:0 22px;color:#173c33;background:#fff}header{border-bottom:4px solid #0e4d4a;padding-bottom:14px;margin-bottom:24px;font-weight:bold;color:#073b39}h1{font:700 29px/1.2 Georgia,serif;color:#073b39}h2{font:700 20px/1.25 Arial,sans-serif;color:#073b39;margin-top:25px}p{margin:10px 0}table{width:100%;border-collapse:collapse;margin:14px 0;overflow-wrap:anywhere}th,td{border:1px solid #d4e2de;padding:9px;text-align:left;vertical-align:top}th{background:#eaf2eb}hr{border:0;border-top:1px solid #d4e2de}footer{margin-top:32px;padding-top:16px;border-top:1px solid #d4e2de;font-size:12px}@media print{body{margin:0;padding:0}h2{break-after:avoid}tr{break-inside:avoid}}</style></head><body><header>WOMATE · She Leads Asia 2027</header>'+out+'<footer>'+esc(p.guide_title)+' · Approved version '+esc(p.guide_version)+' · WOMATE</footer></body></html>';
 return {filename:"WOMATE-"+role+"-module-"+module+".html",html};
}

async function sendGmail(accessToken,to,subject,html,bcc="",selected=false,attachment=null){
 html=brandEmailHtml(html,selected);
 const text=html.replace(/<br\s*\/?>/gi,"\n").replace(/<\/p>/gi,"\n\n")
   .replace(/<[^>]+>/g," ").replace(/&amp;/g,"&").replace(/&lt;/g,"<")
   .replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'").trim();
 const boundary="womate_"+crypto.randomUUID().replaceAll("-","");
 const related=boundary+"_related";
 const mixed=boundary+"_mixed";
 const raw=[
  "From: "+mimeSubject(WOMATE_GMAIL_NAME)+" <"+WOMATE_GMAIL_FROM+">",
  "To: "+String(to).replace(/[\r\n]/g,""),
  ...(bcc ? ["Bcc: "+String(bcc).replace(/[\r\n]/g,"")] : []),
  "Subject: "+mimeSubject(subject),
  "MIME-Version: 1.0",
  ...(attachment?['Content-Type: multipart/mixed; boundary="'+mixed+'"',"","--"+mixed]:[]),
  'Content-Type: multipart/related; boundary="'+related+'"',
  "",
  "--"+related,
  'Content-Type: multipart/alternative; boundary="'+boundary+'"',
  "",
  "--"+boundary,
  'Content-Type: text/plain; charset="UTF-8"',
  "Content-Transfer-Encoding: base64",
  "",
  mimeLines(text),
  "",
  "--"+boundary,
  'Content-Type: text/html; charset="UTF-8"',
  "Content-Transfer-Encoding: base64",
  "",
  mimeLines(html),
  "",
  "--"+boundary+"--",
  "",
  ...(html.includes('cid:womate-logo')?[
  "--"+related,
  'Content-Type: image/png; name="womate.png"',
  "Content-Transfer-Encoding: base64",
  "Content-ID: <womate-logo>",
  'Content-Disposition: inline; filename="womate.png"',
  "",
  WOMATE_LOGO_PNG.match(/.{1,76}/g).join("\r\n"),
  "",
  ]:[]),
  "--"+related+"--",
  ...(attachment?["","--"+mixed,'Content-Type: text/html; charset="UTF-8"; name="'+attachment.filename+'"','Content-Disposition: attachment; filename="'+attachment.filename+'"',"Content-Transfer-Encoding: base64","",mimeLines(attachment.html),"","--"+mixed+"--"]:[])
 ].join("\r\n");
 const r=await fetch("https://gmail.googleapis.com/gmail/v1/users/me/messages/send",{method:"POST",headers:{Authorization:"Bearer "+accessToken,"Content-Type":"application/json"},body:JSON.stringify({raw:b64url(raw)})});
 const data=await r.json();
 if(!r.ok){const err=new Error((data.error&&data.error.message)||"Gmail send failed");err.gmailStatus=r.status;throw err;}
 return data;
}


function managementExtensionHtml(row){
  const larona=row.staff_role==='programme_lead';
  const first=larona?'Larona':'Makaria';
  const role=larona?'Programme & Monitoring Manager':'Deputy Programme & Monitoring Manager';
  const appreciative=larona?'Your leadership, dedication and voluntary service throughout the 2026 programme have been deeply appreciated.':'Your commitment, professionalism and voluntary service throughout the 2026 programme have been deeply appreciated.';
  const intro=larona?'Following your outstanding contribution as ':'Following your dedicated contribution as ';
  const rows=[['Position',role],['Programme','She Leads Asia 2027 · Cohort 1'],['Duration','March – 22 April 2027'],['Work arrangement','Remote'],['Appreciation stipend','GHS 500']].map(([label,value])=>'<tr><td style="padding:10px 12px;border-bottom:1px solid #dfe8df;font-size:13px;color:#476459;vertical-align:top;width:35%">'+esc(label)+'</td><td style="padding:10px 12px;border-bottom:1px solid #dfe8df;font-size:14px;font-weight:700;color:#073B39">'+esc(value)+'</td></tr>').join('');
  const para=(value)=>'<p style="margin:0 0 16px;font-size:15px;line-height:1.7;color:#38584e">'+esc(value)+'</p>';
  return '<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Extension of Appointment</title></head><body style="margin:0;padding:0;background:#f3f7f3;font-family:Arial,Helvetica,sans-serif;color:#073B39"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f3f7f3"><tr><td align="center" style="padding:22px 10px"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;background:white;border:1px solid #dce8df"><tr><td style="padding:24px;background:#073B39;color:white"><div style="font-size:28px;font-weight:800;letter-spacing:.7px;color:white">WOMATE<span style="color:#C6FF52">.</span></div><div style="font-size:11px;letter-spacing:1.5px;margin-top:4px;color:#d5e8de">WOMEN IN CLIMATE</div></td></tr><tr><td style="background:#0e4d4a;padding:24px;color:#fff;border-bottom:4px solid #C6FF52"><div style="font-size:11px;letter-spacing:1.2px;font-weight:bold;color:#C6FF52">SHE LEADS ASIA · COHORT 1 · 2027</div><h1 style="font:700 30px/1.15 Georgia,serif;margin:12px 0 0;color:#fff">Extension of Appointment</h1></td></tr><tr><td style="padding:24px"><p style="font-size:16px;font-weight:bold;margin:0 0 16px">Dear '+esc(first)+',</p>'+para(intro+role+' during the She Leads Climate Mentorship Programme 2026, we are delighted to invite you to continue in the same capacity for our upcoming Asia 2027 cohort.')+para(appreciative)+'<h2 style="font:700 19px/1.4 Arial,sans-serif;color:#073B39;margin:24px 0 12px">Your 2027 appointment</h2><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f2f7ed;margin:0 0 24px">'+rows+'</table>'+para('Your role and responsibilities will remain consistent with your 2026 appointment. Your existing Canopy account will also provide access to the dedicated Asia 2027 staff workspace.')+para('In recognition of your time and contribution to the upcoming programme, the appreciation stipend will be payable upon completion of the 2027 programme.')+para('As WOMATE continues to grow and expand its operations, we hope to explore opportunities for permanent staff appointments with competitive remuneration. We greatly value your contribution and would be delighted to have you grow with us.')+para('Kindly confirm your acceptance and availability by responding to this email.')+para('We look forward to another successful programme together.')+'<p style="font-size:15px;line-height:1.7;margin:24px 0 0;color:#38584e">Warm regards,<br><strong style="color:#073B39">Phillipa Aidoo</strong><br>Co-founder &amp; Chief Operating Officer<br>WOMATE (Women in Climate)</p></td></tr><tr><td style="padding:22px 24px;background:#073B39;color:#d5e8de;font-size:12px;line-height:1.7"><a href="https://www.womate.org" style="color:#C6FF52;text-decoration:none;font-weight:700">www.womate.org</a><br>Knowledge · Technology · Community</td></tr></table></td></tr></table></body></html>';
}
async function dispatchManagementExtensions(){
 if(WOMATE_GMAIL_FROM.toLowerCase()!=='womatead@gmail.com')return json({ok:false,error:'Unexpected sender; dispatch held'},409);
 const token=await gmailAccessToken();
 const rows=await rest('rpc/womate_claim_asia_management_extensions',{method:'POST',body:'{}'});
 const results=[];
 for(const row of rows){
  let accepted=false;let msgId=null;
  try{
   const msg=await sendGmail(token,row.recipient_email,'Extension of Appointment | She Leads Asia 2027',managementExtensionHtml(row));
   accepted=true;msgId=msg.id;
   if(!msgId)throw Error('Gmail did not return a message ID');
   const saved=await rest('rpc/womate_finish_asia_management_extension',{method:'POST',body:JSON.stringify({p_assignment:row.assignment_id,p_status:'sent',p_message_id:msgId,p_error:null})});
   if(saved!==true)throw Error('Mail accepted, ledger finalization uncertain');
   results.push({assignment_id:row.assignment_id,status:'sent',message_id:msgId});
  }catch(e){
   const status=accepted||!e?.gmailStatus||e.gmailStatus>=500?'uncertain':'failed';
   try{await rest('rpc/womate_finish_asia_management_extension',{method:'POST',body:JSON.stringify({p_assignment:row.assignment_id,p_status:status,p_message_id:msgId,p_error:String(e?.message||e).slice(0,400)})});}catch{}
   results.push({assignment_id:row.assignment_id,status});
  }
 }
 return json({ok:results.every(r=>r.status==='sent'),processed:results.length,results,admissions_queue_unchanged:true});
}

Deno.serve(async function(req){
  if(req.method!=="POST")return json({error:"POST required"},405);
  if(!SUPABASE_URL||!SERVICE_KEY)return json({error:"Supabase service configuration missing"},503);
  const workerToken=req.headers.get("x-womate-mail-secret")||"";
  let auth=false;
  try{auth=await rest("rpc/womate_mail_worker_authorize",{method:"POST",body:JSON.stringify({p_token:workerToken})})}catch{}
  if(auth!==true)return json({error:"Mail worker disabled or unauthorized"},401);
  if(!GOOGLE_CLIENT_ID||!GOOGLE_CLIENT_SECRET||!GOOGLE_REFRESH_TOKEN)return json({error:"WOMATE Gmail OAuth is not configured yet"},503);
  // Isolated, authenticated diagnostics never touch the admissions queue.
  // All test mail goes to the configured WOMATE sender, never arbitrary recipients.
  const diagnostic=await req.json().catch(()=>({}));
  if(diagnostic?.action==='send_management_extensions'){
    try{return await dispatchManagementExtensions()}catch(e){return json({ok:false,stage:'management_extension',error:String(e?.message||e).slice(0,400)},502)}
  }
  if(diagnostic?.action==="check_oauth"||diagnostic?.action==="send_self_test"){
    try{
      const accessToken=await gmailAccessToken();
      if(diagnostic.action==="check_oauth")return json({ok:true,oauth:"refresh_succeeded",queue_unchanged:true});
      const html=emailHtml("WOMATE Gmail delivery test","This is an isolated admissions-mail delivery test. No applicant has been contacted.",null,null,null);
      const recipient=WOMATE_GMAIL_FROM;
      const result=await sendGmail(accessToken,recipient,"WOMATE admissions mail test",html);
      return json({ok:true,oauth:"refresh_succeeded",gmail_message_id:result.id||null,recipient,queue_unchanged:true,inbox_receipt_verified:false});
    }catch(e){return json({ok:false,stage:"gmail_diagnostic",error:String(e instanceof Error?e.message:e).slice(0,400)},502)}
  }


  // Isolated coordinator preview: fixed recipient, no applicant or staff assignment changes.
  const coordinatorTest=await rest("rpc/womate_claim_coordinator_mail_test",{method:"POST",body:"{}"});
  if(coordinatorTest?.module_id){
    let messageId=null;
    try{
      const token=await gmailAccessToken();
      const result=await sendGmail(token,"phillipaaidoo12345@gmail.com","[TEST] Your WOMATE 2027 Internship Placement Is Confirmed · Module "+coordinatorTest.module_id,staffSelectionEmail(coordinatorTest,true),"",false,staffGuideAttachment(coordinatorTest));
      messageId=result.id||null;
    }catch(e){console.error("Coordinator preview delivery uncertain",String(e?.message||e).slice(0,200))}
    await rest("rpc/womate_finish_coordinator_mail_test",{method:"POST",body:JSON.stringify({p_module:coordinatorTest.module_id,p_message:messageId})});
    return json({ok:!!messageId,coordinator_test:true,module:coordinatorTest.module_id,gmail_message_id:messageId,applicant_queue_unchanged:true});
  }
  // WOMATE policy: send at most 200 admissions messages in any rolling 24 hours.
  // Small batches avoid bursts and preserve Gmail allowance for regular account use.
  const DAILY_LIMIT=200;
  const BATCH_LIMIT=2;
  const now=Date.now();
  const dayStart=encodeURIComponent(new Date(now-24*60*60*1000).toISOString());
  const hourStart=encodeURIComponent(new Date(now-60*60*1000).toISOString());
  const sentDay=await rest("womate_admissions_email_queue?select=id&status=eq.sent&sent_at=gte."+dayStart+"&limit=201");
  const sentHour=await rest("womate_admissions_email_queue?select=id&status=eq.sent&sent_at=gte."+hourStart+"&limit=25");
  const available=Math.max(0,Math.min(DAILY_LIMIT-(sentDay?.length||0),20-(sentHour?.length||0),BATCH_LIMIT));
  if(available===0)return json({ok:true,processed:0,sent:0,failed:0,paused_for_rate_limit:true,daily_limit:DAILY_LIMIT});
  const cutoff=encodeURIComponent(new Date(now).toISOString());
  const rows=await rest("womate_admissions_email_queue?select=*&status=in.(pending,failed)&template_key=neq.waitlisted&next_attempt_at=lte."+cutoff+"&order=created_at.asc&limit="+available);
  if(!Array.isArray(rows)||rows.length===0)return json({ok:true,processed:0,sent:0,failed:0});

  const accessToken=await gmailAccessToken();
  let sent=0,failed=0;
  for(const row of rows){
    let gmailAccepted=false,dispatchStarted=false,claimed=false;
    const recruitment=!!row.recruitment_application_id;
    try{
      const claim=await rest("womate_admissions_email_queue?id=eq."+row.id+"&status=in.(pending,failed)&attempts=eq."+Number(row.attempts||0)+"&next_attempt_at=lte."+cutoff,{method:"PATCH",headers:{Prefer:"return=representation"},body:JSON.stringify({status:"sending",attempts:Number(row.attempts||0)+1,updated_at:new Date().toISOString()})});
      if(!Array.isArray(claim)||claim.length!==1)continue;
      claimed=true;
      const templates=await rest("womate_admissions_email_templates?template_key=eq."+encodeURIComponent(row.template_key)+"&active=eq.true&select=*");
      const tpl=templates&&templates[0];
      if(!tpl)throw new Error("Email template not found");
      const p={...(row.payload||{})};

      if(row.template_key==="asia_team_final_selection"){
        const allowed=await rest("rpc/womate_asia_validate_final_selection_mail",{method:"POST",body:JSON.stringify({p_queue:row.id})});
        if(allowed!==true)throw Error("Final selection mail held: appointment, module, guide or delivery configuration no longer matches");
      }
      if(row.template_key==="asia_team_staff_onboarding"){

        const guard=await rest(
          "rpc/womate_asia_validate_staff_mail",
          {
            method:"POST",
            body:JSON.stringify({
              p_queue_id:row.id
            })
          }
        );

        if(guard?.allowed!==true){

          const paused=guard?.reason==="paused";

          await rest(
            "womate_admissions_email_queue?id=eq."
            +row.id+"&status=eq.sending",
            {
              method:"PATCH",
              body:JSON.stringify({
                status:paused?"pending":"cancelled",
                attempts:paused?Number(row.attempts||0):
                  Number(row.attempts||0)+1,
                next_attempt_at:paused?"infinity":
                  new Date().toISOString(),
                last_error:String(
                  guard?.reason||"Appointment validation failed"
                ),
                updated_at:new Date().toISOString()
              })
            }
          );

          continue;

        }

        p.module_label=guard.module_label;
        p.session_schedule=guard.session_schedule;
        p.calendar_url=guard.calendar_url||"";

      }
      // Every selected person receives seven full days beginning when Gmail
      // accepts their own email, regardless of their batch position.
      const offerTime=new Date();
      const expiryTime=new Date(offerTime.getTime()+7*24*60*60*1000);
      if(row.template_key==="selected")p.offer_deadline=expiryTime.toUTCString();
      const selectedAsia=row.template_key==="selected"&&row.cohort_key==="she-leads-asia-c1-2027";
      const selectedAfrica=row.template_key==="selected"&&row.cohort_key==="she-leads-climate-c3-2027";
      const selected2027=selectedAsia||selectedAfrica;
      const testPreview=selected2027&&p.test_preview===true&&p.participant_view!==true;
      if(selected2027&&!p.scratch_path)throw new Error("Missing secure 2027 selection scratch link; delivery held");
      const hostSnapshot=row.template_key==="asia_team_staff_onboarding"&&row.cohort_key==="she-leads-asia-c1-2027"&&p.role_label==="Programme Host / Moderator"?p.host_appointment:null;
      if(row.template_key==="asia_team_staff_onboarding"&&p.role_label==="Programme Host / Moderator"&&(!hostSnapshot?.guide_approved||!hostSnapshot?.html||!hostSnapshot?.subject))throw Error("Approved Host Guide snapshot missing; delivery held");
      if(hostSnapshot&&String(hostSnapshot.session_schedule).replace(" – "," - ")!==String(p.session_schedule))throw Error("Host session changed after confirmation; delivery held for administrator review");
      const subject=hostSnapshot?hostSnapshot.subject:testPreview?"[TEST PREVIEW — NOT AN ADMISSION] WOMATE selection":selected2027?"Congratulations — Your WOMATE She Leads "+(selectedAsia?"Asia":"Africa")+" selection":apply(tpl.subject_template,p);
      const heading=testPreview?"Your selection experience — preview":selected2027?"Congratulations. You have been selected.":apply(tpl.heading,p);
      const bodyText=selected2027?[
        testPreview?"TEST PREVIEW ONLY — This message demonstrates the selection and scratch-card experience. It is not an admissions decision or a reserved place.":"We are delighted to offer you a place in She Leads Asia · Cohort 1, 2027.",
        "",
        "YOUR SELECTION — ACTION REQUIRED",
        testPreview?"Open your private scratch card to see how a selected applicant reveals their code. The acceptance action is a demonstration only. No admission or enrolment will result.":"Open your private selection card to reveal your personal code, then accept your offer by "+p.offer_deadline+". Please keep the link and code private.",
        "",
        "MANDATORY NEXT STEPS",
        "1. Subscribe to the official WOMATE YouTube channel: https://www.youtube.com/@womategh",
        "2. Join the official Asia Cohort WhatsApp group: https://chat.whatsapp.com/Kl9MuJX2TrVEzKoCSx8DOU",
        "",
        "OPTIONAL",
        "Follow the WOMATE WhatsApp channel: https://whatsapp.com/channel/0029Vb8vqDA0rGiKGUnnDA3A",
        "",
        "YOUR JOURNEY",
        "Five climate-learning modules, live sessions, assignments and community learning begin 8 March 2027. After accepting your offer, sign in to Canopy with your application email and complete onboarding.",
        "",
        "We look forward to the leadership and ideas you will bring.",
        "",
        "With warm congratulations,",
        "The WOMATE Team"
      ].join("\n"):apply(tpl.body_template,p);
      const ctaLabel=testPreview?"Open test scratch card":selected2027?"Open my secure selection card":apply(tpl.cta_label||"",p);
      const ctaUrl=selected2027?p.scratch_path:apply(tpl.cta_path||"",p);
      const finalStaffSelection=row.template_key==='asia_team_final_selection';
      const html=finalStaffSelection?staffSelectionEmail(p):hostSnapshot?hostSnapshot.html:row.template_key==="asia_team_staff_onboarding"
        &&row.cohort_key==="she-leads-asia-c1-2027"
        &&recruitment
        ?staffAppointmentEmail(row,p)
        :selected2027
          ?selection2027Email(row,p,expiryTime,testPreview)
          :(row.template_key==="selected"?legacyEmailHtml:emailHtml)(heading,bodyText,ctaLabel,ctaUrl,String(p.decision_note||""),false,row.recipient_name);
      dispatchStarted=true;
      const msg=await sendGmail(accessToken,row.recipient_email,finalStaffSelection&&p.role_key==="coordinators"?"Your WOMATE 2027 Internship Placement Is Confirmed":subject,html,selectedAsia&&p.test_preview!==true&&p.participant_view!==true&&String(row.recipient_email).trim().toLowerCase()!=="phillipaaidoo12345@gmail.com"?"phillipaaidoo12345@gmail.com":"",row.template_key==="selected",finalStaffSelection?staffGuideAttachment(p):null);
      gmailAccepted=true;
      // Atomic DB finalization updates the real deadline, selection-card
      // expiry and mail ledger together. Never retry an accepted message.
      if(recruitment){
        const saved=await rest("womate_admissions_email_queue?id=eq."+row.id+"&status=eq.sending",{method:"PATCH",headers:{Prefer:"return=representation"},body:JSON.stringify({status:"sent",sent_at:offerTime.toISOString(),gmail_message_id:msg.id,last_error:null,updated_at:new Date().toISOString(),payload:finalStaffSelection?{role_label:p.role_label,module_id:p.module_id,guide_title:p.guide_title,guide_version:p.guide_version}:hostSnapshot?{role_label:p.role_label,host_appointment:hostSnapshot}:{role_label:p.role_label}})});
        if(!Array.isArray(saved)||saved.length!==1)throw new Error("Recruitment mail finalization failed");
      }else await rest("rpc/womate_mail_confirm_offer_delivery",{method:"POST",body:JSON.stringify({
        p_queue:row.id,p_gmail_message_id:msg.id,p_sent_at:offerTime.toISOString(),p_acceptance_days:7
      })});
      sent++;
    }catch(e){
      if(!claimed)continue;
      const attempts=Number(row.attempts||0)+1;
      const ambiguousRecruitment=recruitment&&dispatchStarted&&(!e?.gmailStatus||e.gmailStatus>=500);
      const mins=Math.min(360,Math.max(5,Math.pow(2,Math.min(attempts,6))*5));
      const err=String(e instanceof Error?e.message:e).slice(0,1000);
      // If Gmail already accepted the message, leave it in 'sending' for
      // administrator reconciliation. Marking failed would resend it twice.
      try{await rest("womate_admissions_email_queue?id=eq."+row.id,{method:"PATCH",body:JSON.stringify(gmailAccepted||ambiguousRecruitment?
        {status:"sending",last_error:"Delivery outcome uncertain or accepted; manual reconciliation required: "+err,updated_at:new Date().toISOString()}:
        {status:recruitment&&attempts>=5?"cancelled":"failed",last_error:err,next_attempt_at:new Date(Date.now()+mins*60000).toISOString(),updated_at:new Date().toISOString()}
      )})}catch{}
      failed++;
    }
  }
  return json({ok:true,processed:rows.length,sent,failed});
});

