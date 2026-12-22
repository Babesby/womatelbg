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
const emailLogo='<img src="https://www.womate.org/assets/img/logo.svg" width="230" alt="WOMATE — Women in Climate" style="display:block;width:230px;max-width:100%;height:auto;margin:0 auto;border:0">';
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
async function liveAsiaApplicationCounts(){
 const count=async filter=>{
  const r=await fetch(SUPABASE_URL+"/rest/v1/womate_cohort_applications?select=id&cohort_key=eq.she-leads-asia-c1-2027"+filter+"&limit=1",{headers:{apikey:SERVICE_KEY,Authorization:"Bearer "+SERVICE_KEY,Prefer:"count=exact"}});
  if(!r.ok)throw Error("Cannot verify live Asia application totals");
  const range=r.headers.get("content-range")||"";
  const n=Number(range.split("/").pop());
  if(!range.includes("/")||!Number.isSafeInteger(n))throw Error("Application count unavailable");
  return n;
 };
 return {received:await count(""),selected:await count("&status=eq.selected")};
}
function isAsiaPrestigeEligible(row,p,isPreview){return row.cohort_key==="she-leads-asia-c1-2027"&&((!isPreview&&p.live_application_count>2000)||(isPreview&&p.prestige_demo===true&&p.live_application_count===2501));}
function selection2027Email(row,p,deadline,isPreview){
 const safe=s=>esc(s);
 const firstName=String(row.recipient_name||"participant").trim().split(/\s+/)[0];
 const isAsia=row.cohort_key==="she-leads-asia-c1-2027";
 const prestige=isAsiaPrestigeEligible(row,p,isPreview);
 const region=isAsia?"Asia":"Africa",ordinal=isAsia?"1":"3";
 const formatDate=value=>value&&Number.isFinite(Date.parse(value))?new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"}).format(new Date(value)):"";
 const programmeStart=isAsia?formatDate(p.cohort_starts_at):"",firstSession=isAsia?formatDate(p.first_session_at):"";
 const displayDeadline=new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"long",year:"numeric",hour:"numeric",minute:"2-digit",timeZone:"UTC",timeZoneName:"short"}).format(deadline);
 const youtube="https://www.youtube.com/@womategh",group="https://chat.whatsapp.com/Dc1FruYOtjy3OQaOxJqlic",channel="https://whatsapp.com/channel/0029Vb8vqDA0rGiKGUnnDA3A";
 const header=isAsia?'<img src="https://www.womate.org/assets/asia/selection-email-header.jpg" width="640" alt="WOMATE — You have been selected for She Leads Asia, 2027 Cohort 1" style="display:block;width:100%;max-width:640px;height:auto;border:0"/>':'<div style="background:#073B39;padding:22px;color:#fff">'+emailLogo+'<h1 style="font:700 29px/1.2 Arial,sans-serif;color:#fff;margin:20px 0 0">You have been selected!</h1></div>';
 const footer=isAsia?'<img src="https://www.womate.org/assets/asia/selection-email-footer.jpg" width="640" alt="WOMATE She Leads Asia · Climate Mentorship Programme · 2027 Cohort 1" style="display:block;width:100%;max-width:640px;height:auto;border:0"/>':'';
 const step=(number,title,description,url,label,tag="")=>`<tr><td width="38" valign="top" style="width:38px;padding:17px 7px 17px 0;border-bottom:1px solid #e0eae3;color:#0e4d4a;font-size:14px;font-weight:700;line-height:1.5">${number}</td><td valign="top" style="padding:17px 0;border-bottom:1px solid #e0eae3"><p style="font-size:15px;line-height:1.45;font-weight:700;color:#073b39;margin:0 0 5px">${title}${tag?` <span style="font-size:11px;font-weight:600;color:#5a795e">(${tag})</span>`:""}</p><p style="font-size:14px;line-height:1.55;color:#425d53;margin:0 0 8px">${description}</p>${url?`<a href="${safe(url)}" style="display:inline-block;font-size:14px;line-height:1.5;color:#0e4d4a;font-weight:700;text-decoration:none" target="_blank">${label}</a>`:""}</td></tr>`;
 // The approved curriculum and programme schedule are unchanged.
 const modules=isAsia?["Climate risk across Asian communities","Gender-responsive resilience & adaptation","Regional climate solutions & responsible innovation","Governance, finance & public influence","Cross-regional leadership & professional pathways"]:["Climate realities, risk & evidence","Gender, justice & inclusive adaptation","Climate governance, policy & public voice","Community action, innovation & delivery","Leadership, collaboration & professional pathways"];
 const moduleRows=modules.map((title,i)=>`<tr><td width="28" valign="top" style="color:#43715b;font-size:12px;padding:6px 6px 6px 0;font-weight:700">${String(i+1).padStart(2,"0")}</td><td style="font-size:14px;line-height:1.5;color:#173f34;padding:6px 0">${safe(title)}</td></tr>`).join("");
 return `<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>WOMATE She Leads ${region} Selection</title><style>@media only screen and (max-width:480px){.mail-outer{padding:0!important}.mail-content{padding:20px 16px!important}.mail-deadline{padding:14px!important}.mail-cta{display:block!important;text-align:center!important}}</style></head>
 <body style="margin:0;padding:0;background:#f2f6f2;color:#123d32;font-family:Arial,Helvetica,sans-serif">
 <div style="display:none;font-size:1px;max-height:0;max-width:0;opacity:0;overflow:hidden">Your She Leads ${region} selection — reveal your code and confirm your offer.</div>
 <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="width:100%;background:#f2f6f2"><tr><td align="center" class="mail-outer" style="padding:24px 12px">
 <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="width:100%;max-width:640px;background:#fff;border-collapse:collapse;table-layout:fixed">
 <tr><td>${header}</td></tr>
 ${isPreview?`<tr><td class="mail-content" style="background:#eef4e5;padding:12px 26px;color:#315d46;font-size:12px;font-weight:700">TEST PREVIEW — NOT AN OFFICIAL ADMISSION OR RESERVED SEAT. ${p.prestige_demo===true?"SIMULATED 2,501 APPLICATIONS — NOT ACTUAL CANOPY DATA.":""}</td></tr>`:""}
 <tr><td class="mail-content" style="padding:26px 26px 20px;overflow-wrap:break-word">
 <p style="font-size:16px;line-height:1.5;color:#073b39;font-weight:700;margin:0 0 12px">Dear ${safe(firstName)},</p>
 <p style="font-size:15px;line-height:1.7;color:#3a574c;margin:0 0 16px">We are delighted to confirm your selection for the <strong>She Leads Climate Mentorship Programme — ${region} Cohort ${ordinal}, 2027.</strong>${prestige?` You are among 1,000 participants selected from ${Number(p.live_application_count).toLocaleString("en-GB")} applications received for this cohort.`:""}</p>
 <p style="font-size:15px;line-height:1.65;color:#3a574c;margin:0 0 20px">${programmeStart?`Programme onboarding begins <strong>${safe(programmeStart)}</strong>. `:""}${firstSession?`Your first live session is scheduled for <strong>${safe(firstSession)}</strong>. `:""}Your five-week learning experience includes expert-led live sessions, Canopy lessons, practical assignments and a community of emerging climate leaders.</p>
 <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="width:100%;background:#eef6e9;border-radius:8px"><tr><td class="mail-deadline" style="padding:16px 18px"><p style="font-size:12px;font-weight:700;color:#42674e;margin:0 0 5px">Accept your offer by</p><p style="font-size:17px;line-height:1.4;font-weight:700;color:#073b39;margin:0">${safe(displayDeadline)}</p><p style="font-size:12px;line-height:1.5;color:#526b5a;margin:6px 0 0">Your offer is valid for ${p.reopened_offer===true?'24 hours':'seven days'}.</p></td></tr></table>
 <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="width:100%;margin:16px 0 0"><tr><td align="center" bgcolor="#0e4d4a" style="background:#0e4d4a;border-radius:8px"><a class="mail-cta" href="${safe(p.scratch_path)}" target="_blank" style="display:block;padding:14px 12px;color:#fff;font-size:15px;line-height:1.4;font-weight:700;text-decoration:none">Reveal my selection code</a></td></tr></table>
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
 <p style="font-size:13px;line-height:1.5;margin:0"><a href="${channel}" style="color:#0e4d4a;font-weight:700;text-decoration:none">Follow WOMATE’s WhatsApp channel</a> (optional).</p>
 </td></tr>
 <tr><td class="mail-content" bgcolor="#ffffff" style="padding:18px 26px 16px;background-color:#ffffff;overflow-wrap:break-word;border-top:1px solid #e7eee8">
 <h2 style="font-size:20px;line-height:1.3;color:#073b39;margin:0 0 10px">Your five learning modules</h2>
 <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse">${moduleRows}</table>
 <p style="font-size:14px;line-height:1.6;color:#425d53;margin:12px 0 0">Your Certificate of Completion is earned through the published lesson, assignment and live-attendance requirements, subject to WOMATE’s final review.</p>
 </td></tr>
 <tr><td class="mail-content" style="padding:24px 26px"><p style="font-size:15px;line-height:1.65;color:#3a574c;margin:0 0 8px">Congratulations once again. We look forward to learning alongside you.</p><p style="font-size:14px;line-height:1.65;color:#3a574c;margin:0">Warm regards,<br><strong>WOMATE Team</strong></p></td></tr>
 ${footer?`<tr><td>${footer}</td></tr>`:""}
 <tr><td align="center" style="padding:12px 14px;font-size:11px;line-height:1.6;color:#658075"><a href="https://www.womate.org" style="color:#0e4d4a">womate.org</a> · <a href="mailto:womatead@gmail.com" style="color:#0e4d4a">womatead@gmail.com</a></td></tr>
 </table></td></tr></table></body></html>`;
}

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
 "Your Canopy workspace is ready."
 ]:isSpeaker?[
 "We are honoured to welcome your expertise and distinguished professional voice to our inaugural Asian cohort. Your interview-style session will take place live on YouTube, with an anticipated audience of over 1,000 learners across Asia. This presents a prestigious international platform to share your expertise, inspire emerging women climate leaders and contribute to meaningful regional climate dialogue.",
 "Your approved Speaker Guide is attached, including session details and preparation instructions.",
 "To prepare your official session artwork, kindly reply with a high-resolution portrait photograph, your preferred name and professional title, institutional affiliation (if applicable), a brief professional biography, and your proposed presentation or discussion title."
 ]:[
 "We are delighted to welcome you as a Programme Host for our inaugural Asian cohort. You will host a live session on YouTube, engaging an anticipated audience of over 1,000 learners across Asia. Your professional presence will be instrumental in shaping this international learning experience, facilitating insightful conversations and inspiring the next generation of women climate leaders.",
 "Your approved Host Session Instruction Sheet is attached, including the session structure and moderation guide.",
 "To prepare your official session artwork, kindly reply with a high-resolution portrait photograph, your preferred name and professional title, institutional affiliation (if applicable), and a brief professional biography."
 ];
 const onboarding=(p.role_key==="coordinators"||p.role_key==="hosts")?'<h2 style="font-size:19px;color:#fff;margin:24px 0 12px">Onboarding &amp; communications</h2>'+para("Please join the official She Leads Asia Coordinators WhatsApp group for onboarding, session preparation, technical arrangements and programme communications with the WOMATE team.")+'<p style="margin:18px 0 24px"><a href="https://chat.whatsapp.com/KA96C4lLPUx475nDgQxhp9" style="background:#C6FF52;color:#073b39;padding:13px 18px;font-weight:700;text-decoration:none;display:inline-block;border-radius:6px">Join the Coordinators WhatsApp Group</a></p>':"";
 const cta=isCoordinator?'<table role="presentation" cellspacing="0" cellpadding="0" style="margin:24px 0"><tr><td style="background:#C6FF52;border-radius:9px"><a href="https://www.womate.org/canopy/team-access" style="display:inline-block;padding:15px 25px;color:#073b39;font-size:15px;font-weight:700;text-decoration:none;border-radius:9px">Open your Canopy workspace</a></td></tr></table>':"";
 const afterCta=isCoordinator?'<p style="font-size:14px;line-height:1.7;color:#fff;margin:12px 0 20px">Before clicking the button above, sign in to Canopy with the email address used for your WOMATE application and stay signed in. If you do not have a Canopy account, create one and verify your email first. Once signed in, return to this email and click Open your Canopy workspace, then select Continue to dashboard.</p>':"";
 const flag=preview?'<p style="font-size:13px;line-height:1.5;padding:12px;background:#164e48;color:#fff;border-left:3px solid #C6FF52">TEST PREVIEW ONLY — no actual selection, appointment or access granted. The attached guide is a sample approved module guide.</p>':"";
 return '<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"></head><body style="margin:0;background:#f2f6f3;font-family:Arial,Helvetica,sans-serif"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f2f6f3"><tr><td align="center" style="padding:24px 10px"><table role="presentation" data-womate-standard="true" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;border-collapse:collapse;background:#073B39">'+standardHeaderRow()+'<tr><td bgcolor="#073B39" style="background:#073B39;padding:32px 26px;color:#fff">'+flag+'<div style="font-size:11px;letter-spacing:1.6px;color:#C6FF52;font-weight:700;margin-bottom:12px">'+(isCoordinator?"WOMATE 2027 INTERNSHIP":"SHE LEADS CLIMATE MENTORSHIP · ASIA 2027")+'</div><h1 style="font:700 31px/1.17 Georgia,serif;color:#fff;margin:0 0 24px">Congratulations on your selection.</h1>'+para("Dear "+name+",")+para(isCoordinator?"Congratulations on your selection for the WOMATE 2027 internship as a Learning Experience Coordinator, supporting She Leads Asia Cohort 1 and Africa Cohort 3.":"On behalf of WOMATE, we are delighted to confirm your selection as "+role+" for the She Leads Climate Mentorship Programme, Asia Cohort 1, 2027. Thank you for confirming your availability and interest during the application process.")+'<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#164e48;margin:20px 0 24px;border-left:3px solid #C6FF52">'+info+'</table>'+details.map(para).join("")+onboarding+cta+afterCta+para("We look forward to working with you to create a meaningful and inspiring learning experience for our participants.")+'<p style="font-size:15px;line-height:1.6;color:#fff;margin:24px 0 0">Warm regards,<br><strong>WOMATE Programme Team</strong><br>Women in Climate</p></td></tr>'+standardFooterRow()+'</table></td></tr></table></body></html>';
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


  // Isolated staff selection previews. This queue is separate from applicants and appointments.
  const staffTest=await rest("rpc/womate_claim_staff_mail_test",{method:"POST",body:"{}"});
  if(staffTest?.module_id){
    let messageId=null;
    try{
      const token=await gmailAccessToken();
      const subject="[TEST] WOMATE Asia 2027 "+staffTest.role_label+" Selection · Module "+staffTest.module_id;
      const result=await sendGmail(token,"phillipaaidoo12345@gmail.com",subject,staffSelectionEmail(staffTest,true),"",false,staffGuideAttachment(staffTest));
      messageId=result.id||null;
    }catch(e){console.error("Staff selection test delivery uncertain",String(e?.message||e).slice(0,200))}
    await rest("rpc/womate_finish_staff_mail_test",{method:"POST",body:JSON.stringify({p_role:staffTest.role_key,p_module:staffTest.module_id,p_message:messageId})});
    return json({ok:!!messageId,staff_test:true,role:staffTest.role_key,module:staffTest.module_id,gmail_message_id:messageId,applicant_queue_unchanged:true});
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
      // Original offers receive seven days; reopened offers receive 24 hours.
      // The clock starts when Gmail accepts the individual message.
      const offerTime=new Date();
      const reopenedOffer=row.template_key==='selected'&&p.reopened_offer===true;
      const acceptanceDays=reopenedOffer?1:7;
      const expiryTime=new Date(offerTime.getTime()+acceptanceDays*24*60*60*1000);
      if(row.template_key==="selected")p.offer_deadline=expiryTime.toUTCString();
      const selectedAsia=row.template_key==="selected"&&row.cohort_key==="she-leads-asia-c1-2027";
      const selectedAfrica=row.template_key==="selected"&&row.cohort_key==="she-leads-climate-c3-2027";
      const selected2027=selectedAsia||selectedAfrica;
      const testPreview=selected2027&&p.test_preview===true&&p.participant_view!==true;
      if(selectedAsia){try{const counts=await liveAsiaApplicationCounts();p.live_application_count=counts.received;p.live_selected_count=counts.selected;}catch(e){console.warn("Prestige copy suppressed: live application totals unavailable");p.live_application_count=0;p.live_selected_count=0;}} if(testPreview&&p.prestige_demo===true){p.live_application_count=2501;}
      if(selectedAsia){const cohorts=await rest("canopy_programme_cohorts?cohort_key=eq.she-leads-asia-c1-2027&select=starts_at,delivery_rules");const cohort=cohorts?.[0];if(!cohort?.starts_at||!cohort?.delivery_rules?.live_sessions?.["01"]?.starts_at)throw Error("Asia programme schedule missing; delivery held");p.cohort_starts_at=cohort.starts_at;p.first_session_at=cohort.delivery_rules.live_sessions["01"].starts_at;}
      if(selectedAfrica&&!testPreview)throw Error("Africa 2027 selection delivery held pending programme activation");
      if(selected2027&&!p.scratch_path)throw new Error("Missing secure 2027 selection scratch link; delivery held");
      const subject=testPreview?"[TEST PREVIEW — NOT AN ADMISSION] WOMATE selection":reopenedOffer?"Your WOMATE admission offer has been reopened":selected2027?"Congratulations — Your WOMATE She Leads "+(selectedAsia?"Asia":"Africa")+" selection":apply(tpl.subject_template,p);
      const heading=testPreview?"Your selection experience — preview":selected2027?"Congratulations. You have been selected.":apply(tpl.heading,p);
      const bodyText=selected2027?[
        testPreview?"TEST PREVIEW ONLY — This message demonstrates the selection and scratch-card experience. It is not an admissions decision or a reserved place.":"We are delighted to offer you a place in She Leads Asia · Cohort 1, 2027.",
        "",
        "YOUR SELECTION — ACTION REQUIRED",
        testPreview?"Open your private scratch card to see how a selected applicant reveals their code. The acceptance action is a demonstration only. No admission or enrolment will result.":"Open your private selection card to reveal your personal code, then accept your offer by "+p.offer_deadline+". Please keep the link and code private.",
        "",
        "MANDATORY NEXT STEPS",
        "1. Subscribe to the official WOMATE YouTube channel: https://www.youtube.com/@womategh",
        "2. Join the official Asia Cohort WhatsApp group: https://chat.whatsapp.com/Dc1FruYOtjy3OQaOxJqlic",
        "",
        "OPTIONAL",
        "Follow the WOMATE WhatsApp channel: https://whatsapp.com/channel/0029Vb8vqDA0rGiKGUnnDA3A",
        "",
        "YOUR JOURNEY",
        "Five climate-learning modules, live sessions, assignments and community learning follow the published cohort schedule. After accepting your offer, sign in to Canopy with your application email and complete onboarding.",
        "",
        "We look forward to the leadership and ideas you will bring.",
        "",
        "With warm congratulations,",
        "The WOMATE Team"
      ].join("\n"):apply(tpl.body_template,p);
      const ctaLabel=testPreview?"Open test scratch card":selected2027?"Open my secure selection card":apply(tpl.cta_label||"",p);
      const ctaUrl=selected2027?p.scratch_path:apply(tpl.cta_path||"",p);
      const finalStaffSelection=row.template_key==='asia_team_final_selection';
      const html=finalStaffSelection?staffSelectionEmail(p):selected2027
          ?selection2027Email(row,p,expiryTime,testPreview)
          :(row.template_key==="selected"?legacyEmailHtml:emailHtml)(heading,bodyText,ctaLabel,ctaUrl,String(p.decision_note||""),false,row.recipient_name);
      if(row.cohort_key==="she-leads-asia-c1-2027"&&!recruitment){
        const rendered=[subject,heading,bodyText,html].join(" ").replace(/<[^>]*>/g," ").replace(/\s+/g," ");
        if(/\{\{\s*[a-z0-9_]+\s*\}\}/i.test(rendered))throw Error("Unresolved participant email placeholder; delivery held");
        if(/minimum remains 10 lessons|3 satisfactorily reviewed assignments|attendance at 3 of 5 live sessions|WOMATE Participation & Assessment Policy|individual mission contribution/i.test(rendered))throw Error("Legacy assessment policy in Asia 2027 participant email; delivery held");
      }
      dispatchStarted=true;
      const msg=await sendGmail(accessToken,row.recipient_email,finalStaffSelection&&p.role_key==="coordinators"?"Your WOMATE 2027 Internship Placement Is Confirmed":subject,html,selectedAsia&&p.test_preview!==true&&p.participant_view!==true&&String(row.recipient_email).trim().toLowerCase()!=="phillipaaidoo12345@gmail.com"?"phillipaaidoo12345@gmail.com":"",row.template_key==="selected",finalStaffSelection?staffGuideAttachment(p):null);
      gmailAccepted=true;
      // Atomic DB finalization updates the real deadline, selection-card
      // expiry and mail ledger together. Never retry an accepted message.
      if(recruitment){
        const saved=await rest("womate_admissions_email_queue?id=eq."+row.id+"&status=eq.sending",{method:"PATCH",headers:{Prefer:"return=representation"},body:JSON.stringify({status:"sent",sent_at:offerTime.toISOString(),gmail_message_id:msg.id,last_error:null,updated_at:new Date().toISOString(),payload:finalStaffSelection?{role_label:p.role_label,module_id:p.module_id,guide_title:p.guide_title,guide_version:p.guide_version}:{role_label:p.role_label}})});
        if(!Array.isArray(saved)||saved.length!==1)throw new Error("Recruitment mail finalization failed");
      }else await rest("rpc/womate_mail_confirm_offer_delivery",{method:"POST",body:JSON.stringify({
        p_queue:row.id,p_gmail_message_id:msg.id,p_sent_at:offerTime.toISOString(),p_acceptance_days:acceptanceDays
      })});
      sent++;
    }catch(e){
      if(!claimed)continue;
      const attempts=Number(row.attempts||0)+1;
      const ambiguousDispatch=dispatchStarted&&(!e?.gmailStatus||e.gmailStatus>=500);
      const mins=Math.min(360,Math.max(5,Math.pow(2,Math.min(attempts,6))*5));
      const err=String(e instanceof Error?e.message:e).slice(0,1000);
      // If Gmail already accepted the message, leave it in 'sending' for
      // administrator reconciliation. Marking failed would resend it twice.
      try{await rest("womate_admissions_email_queue?id=eq."+row.id,{method:"PATCH",body:JSON.stringify(gmailAccepted||ambiguousDispatch?
        {status:"sending",last_error:"Delivery outcome uncertain or accepted; manual reconciliation required: "+err,updated_at:new Date().toISOString()}:
        {status:recruitment&&attempts>=5?"cancelled":"failed",last_error:err,next_attempt_at:new Date(Date.now()+mins*60000).toISOString(),updated_at:new Date().toISOString()}
      )})}catch{}
      failed++;
    }
  }
  return json({ok:true,processed:rows.length,sent,failed});
});

