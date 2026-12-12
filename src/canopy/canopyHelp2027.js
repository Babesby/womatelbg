// Shared Ask Canopy interface, region-specific verified answers. No guesswork about
// unconfirmed speakers, session times, assignment grace or final certificates.
import {getCanopy2027Curriculum} from './canopyCurricula2027';
import {canopyPost2026Runtime} from './canopyCohortRuntime2027';
const date=iso=>iso?new Date(iso+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}):'To be announced';
const take=q=>String(q||'').toLowerCase();
export function matchCanopy2027HelpQuestion(query,cohortKey){
 const cohort=getCanopy2027Curriculum(cohortKey),runtime=canopyPost2026Runtime(cohortKey);
 if(!cohort||!runtime)return{title:'Canopy Help',answer:'This cohort could not be verified. Please reopen your assigned Canopy classroom.',route:'/canopy/classroom',actionLabel:'Open classroom'};
 const q=take(query),region=runtime.region||cohort.region;
 const detail=(title,answer,route='/canopy/classroom',actionLabel='Open Canopy')=>({title,answer,route,actionLabel});
 if(region==='Asia'){
  const sessions='Thursday 11 March, 18 March, 25 March, 1 April and 8 April 2027, in module order. Each session runs 11:00 AM–12:30 PM GMT (90 minutes). Pakistan 4:00–5:30 PM; India and Sri Lanka 4:30–6:00 PM; Bangladesh 5:00–6:30 PM; Thailand and Vietnam 6:00–7:30 PM; Singapore, Malaysia, Philippines and China 7:00–8:30 PM; Japan and South Korea 8:00–9:30 PM.';
  if(/password|private code|personal data|another learner|answer key|quiz answers|do my assignment|bypass/.test(q))return detail('Safe learning support','Do not share passwords, private selection codes or other learners’ details. I can explain learning processes but cannot reveal answer keys, complete assessed work, bypass access controls or change grades. Use the official support channel for account issues.','/canopy/help','Get support');
  if(/speaker|host|moderator|coordinator|partner/.test(q)&&/apply|application|recruit|volunteer/.test(q))return detail('Asia delivery team','Guest speakers and hosts choose a preferred module and confirm availability for its scheduled session. Learning Experience Coordinators are recruited internally from verified WOMATE alumni. Institutions use the partnership enquiry. Application does not guarantee appointment.','/she-leads/asia','Explore Asia programme');
  if(/live|session|timezone|time zone|thursday|youtube|recording|replay/.test(q)&&!/assignment|challenge/.test(q))return detail('Asia live sessions',sessions+' Speakers, join links and any authorised recordings will be published by WOMATE when confirmed. Do not assume recordings replace attendance.','/canopy/schedule','View schedule');
  if(/fee|free|cost|payment|who can apply|eligibility|application deadline|when.*apply/.test(q)&&!/certificate|graduat/.test(q))return detail('Asia admissions','The standard programme is free and competitive, for undergraduates, recent graduates and emerging women leaders across Asia. Applications run 1 January–15 February 2027, with selection announcements planned for 22 February. Accept your offer within seven days of delivery. Programme opens 1 March; onboarding deadline 7 March.','/she-leads/asia','View programme');
 }
 const entries=cohort.modules.map((m,i)=>'Module '+(i+1)+' — '+m.title+': '+date(runtime.moduleReleaseDates[m.id])).join('\n');
 if(/climate crush|word search|myth buster|matching game/.test(q))return detail('Learning games','Each Asia module includes practice activities. Game points are for practice, not academic grades. Open your module lessons to play.','/canopy/course/she-leads','Open course');
 if(/canvas|campaign graphic/.test(q))return detail('CanopyCanvas','Create your climate campaign graphic, download it, and share evidence only with authorised reviewers.','/canopy/canvas','Open CanopyCanvas');
 if(/selection|selected|scratch|card|code|offer|admission|accept/.test(q))
  return detail('Your selection and acceptance',
   'An official WOMATE selection email provides your private selection card. Reveal its code, then use your application email and code to create your personalised “I Have Been Selected” graphic. Scratching does not accept the offer: you must separately choose Accept my offer before the personal seven-day deadline. A Canopy login alone does not confirm selection.',
   '/selected','Create my selected card');
 if(/schedule|timeline|week|module|open|start|course/.test(q)&&!/assignment|submit|score/.test(q))
  return detail(region+' cohort schedule',
   'Your '+runtime.shortName+' programme opens '+date(runtime.programmeOpenDate)+'. Modules unlock together each week.\n'+entries+'\nPlanned graduation: '+date(runtime.graduationDate)+'. '+(region==='Asia'?'Live sessions: Thursdays 11:00 AM–12:30 PM GMT, 11 March–8 April. Join links will be announced by WOMATE.':'Live-session join links and exact times will be announced by WOMATE.')+'',
   '/canopy/course/she-leads','View modules');
 if(/live|speaker|youtube|session|thursday|meet/.test(q))
  return detail('Live sessions and speaker challenges',
   'Your '+region+' cohort follows five module weeks starting '+date(runtime.moduleReleaseDates['01'])+'. Speakers, live-session times, broadcasts and weekly images are published by WOMATE in Canopy. Do not use Cohort 2 (2026) session times or links for this programme. Check notifications for verified instructions.',
   '/canopy/notifications','Check announcements');
 if(/assignment|draft|save|attempt|score|grade|revision|evidence|practical|submit|deadline/.test(q))
  return detail('Assignments and feedback',
   'Your five '+region+' assignments use the prompts and practical challenges shown in your own module cards. Cohort 2-style paragraph, practical evidence and speaker challenge workflows are being aligned for 2027. Until that release is verified, follow only the submission fields and deadlines currently displayed in your Canopy classroom. Your final score and reviewer remarks are published following WOMATE assessment; never assume a quiz score is a final grade.',
   '/canopy/assignments','Open assignments');
 if(/certificate|graduat|completion|eligible|attendance/.test(q))
  return detail('Graduation and certification',
   'The '+region+' cohort graduation target is '+date(runtime.graduationDate)+'. Complete the approved learning, assignment and attendance requirements shown in Canopy. WOMATE verifies eligibility before issuing a Certificate of Completion. Selection alone does not earn a certificate. The final 2027 eligibility rules will be published by programme administrators.',
   '/canopy/certificate','View certificates');
 if(/password|login|sign in|account|profile/.test(q))
  return detail('Canopy access',
   'Use the same email address as your WOMATE application. A selected participant must accept the offer before account linkage and cohort access can be completed. If you cannot sign in, use the password reset process rather than creating duplicate accounts.',
   '/canopy/login','Open sign in');
 if(/complain|help|support|report|problem|technical|stuck/.test(q))
  return detail('Support and complaints',
   'You can raise a concern privately through Canopy Help & Complaints. WOMATE staff review the message and can respond through the existing workflow. Include the screen and module where the issue occurred, but never share your password or private selection code.',
   '/canopy/help','Contact WOMATE');
 return detail('Ask Canopy · '+region,
   'I can help with your verified '+region+' 2027 module schedule, selection card, assignment rules, live sessions, graduation and Canopy access. Please ask about one of these topics. For unconfirmed details, check your Canopy notices or ask WOMATE staff.',
   '/canopy/classroom','Open classroom');
}
