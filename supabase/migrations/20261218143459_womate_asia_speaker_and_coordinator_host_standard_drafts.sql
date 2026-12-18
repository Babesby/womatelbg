-- Versioned Asia 2027 speaker and coordinator guides aligned with approved host sheets.
-- Preserve prior versions, publication boundaries and all assessment rules.
do $docs$
begin
 if (select count(*) from private.womate_asia_documents d where d.id in ('speaker','coordinator') and d.version=2 and d.status='draft' and not exists(select 1 from private.womate_asia_documents newer where newer.id=d.id and newer.version>d.version)) <> 2 then
  raise exception 'Expected latest unapproved v2 guides; review before updating';
 end if;
 insert into private.womate_asia_documents (id,version,title,category,audience,body,status)
 select id,3,title,category,audience,case id when 'speaker' then $speaker$# Guest Speaker / Expert Session Guide
WOMATE · She Leads Climate Mentorship Programme 2027 · Asia Cohort 1
You bring the expertise and practical insight. The Host Coordinator leads a lively on-camera interview; your Learning Experience Coordinator oversees the learning experience behind the scenes. This guide takes you from preparation to your final message and weekly challenge.
## Session Assignment
| Item | Details |
| --- | --- |
| Role | Guest Speaker / Expert for the confirmed module |
| Format | 90-minute interview, podcast-style conversation with live audience chat |
| Platform | WOMATE YouTube Live |
| Channel | WOMATE (Women in Climate) |
| Live session | Assigned Thursday, 11:00–12:30 UTC (GMT) |
| Join | 10:45 UTC; convert this to your local time |
| Host and coordinator | Introduced by WOMATE; rehearsal and private joining details shared separately |
| Module | Live session (UTC) |
| --- | --- |
| 01 · Climate Risk Across Asian Communities | Thursday 11 March 2027, 11:00–12:30 |
| 02 · Gender-Responsive Resilience & Adaptation | Thursday 18 March 2027, 11:00–12:30 |
| 03 · Regional Climate Solutions & Responsible Innovation | Thursday 25 March 2027, 11:00–12:30 |
| 04 · Governance, Finance & Public Influence | Thursday 1 April 2027, 11:00–12:30 |
| 05 · Cross-Regional Leadership & Professional Pathways | Thursday 8 April 2027, 11:00–12:30 |
Your assignment is the confirmed module only. Check the latest official schedule with your coordinator before the session; never use a previous cohort's date or access details.
## Purpose and Your Role
- Bring relevant expertise, evidence-informed explanations and real, practical examples that resonate with emerging women climate leaders across Asia.
- Engage in a conversation, not a formal lecture. You may use a short approved visual or slide when it makes an explanation clearer; a slide deck is not a substitute for conversation.
- Work with your Learning Experience Coordinator to agree the focus, learning outcomes, interview prompts, case examples, and any approved resources.
- Design and explain the weekly speaker challenge yourself, based on the lessons and outcomes you want participants to take away.
- The host owns the on-camera flow. The coordinator stays in the live chat, supports participant engagement and handles programme instructions behind the scenes. You do not need Canopy dashboard or learner database access.
## Before the Session
1. Confirm your availability, assigned module, local time and rehearsal with your Learning Experience Coordinator.
2. Send your preferred name, title, short professional biography, name pronunciation and approved photograph where appropriate. Agree recording and material-sharing permissions separately.
3. Review the module learning objectives and the interview guide from your coordinator. Prepare accessible explanations, a few genuine regional examples, practical tips and source information.
4. Prepare one practical, creative challenge that can be understood without specialist resources. Explain its intended learning outcome to the coordinator before the broadcast so instructions can be prepared consistently.
5. Attend the practice and technical check. Test the approved private joining route, camera, microphone, internet and power. Agree a backup communication method.
6. Join by 10:45 UTC on session day and confirm privately that the host and coordinator can see and hear you.
### Look Camera-Ready
Keep the setting neat, lighting from the front, camera at eye level, sound clear and background free of private information. Silence notifications. Where comfortable, incorporate green or white. Use the device and connection you rehearsed with.
### Connect Privately
Use the approved guest joining instructions provided by the host or coordinator, not the public viewer link. You do not need the WOMATE channel password. Never forward the private link, request channel administration privileges, publish learner details or access private participant records.
## Live Session Flow
The host manages pacing. The coordinator can adjust the timings if the conversation needs it.
| Time UTC | Your contribution |
| --- | --- |
| 10:45–11:00 | Join, test sound and picture; coordinate privately. |
| 11:00–11:10 | Listen to the welcome and introduction; greet participants briefly. |
| 11:10–12:05 | Discuss the five guiding questions; use practical examples, answer naturally and respond to selected live-chat questions directed through the host. |
| 12:05–12:20 | Explain the weekly challenge clearly and allow time for questions about what participants should accomplish. |
| 12:20–12:30 | Offer one final actionable lesson or piece of advice; thank participants and let the host close the broadcast. |
### Make the Conversation Meaningful
- Explain concepts in plain language first, then build depth; define specialist terms and use concrete examples.
- Be honest about uncertainty and explain context, barriers and trade-offs. Distinguish your own opinion from evidence. Disclose conflicts or relevant AI use.
- Avoid reading prepared answers word for word. Pause, listen, build on the host's natural follow-up and respond respectfully to different perspectives.
- Account for the diversity of Asian communities and avoid generalisations. Give women a role as climate leaders and decision-makers, not simply beneficiaries.
- Avoid unsupported promises of employment, funding, qualifications or programme outcomes.
## The Weekly Speaker Challenge
> Your challenge is the opportunity for participants to turn learning into practical, creative climate action.
Question 6 of the host interview guide is the challenge question. Design one challenge that reflects your session's actual learning outcomes, not a new unrelated assignment.
### What to prepare
- State one clear task in accessible language: what participants will do, why, and what evidence or output will show learning.
- Allow reasonable creativity and low-resource approaches that work across countries, devices and contexts. Never require unsafe activity, expensive tools or disclosure of identifiable personal information.
- Explain what a meaningful response would demonstrate without providing a model answer or doing assessed work for participants.
- Provide the challenge wording and any permitted source or resource to your coordinator; confirm the final wording after the live session.
### On air
Explain the challenge and the result you want participants to achieve. Make it motivating and actionable. Give enough time for the host to clarify it. The coordinator will send any approved reminders to the host privately.
### After the broadcast
The Learning Experience Coordinator and WOMATE publish the formal instructions, accepted submission format, deadline and grace period in Canopy. Do not independently set or alter assessment marks, eligibility, deadlines, attempts or submission requirements. The programme's published assessment structure remains unchanged.
## After the Session
- Stay briefly available to the Learning Experience Coordinator to check that the challenge wording and any resources are accurate.
- Confirm permitted sharing and credit for any materials; do not upload confidential or identifiable third-party information.
- Flag any unanswered technical questions, correction to a claim, concern or useful observation privately. Share any agreed materials through the authorised channel.
- Do not contact individual learners outside approved channels or provide private answers to assessed tasks.
## If Something Goes Wrong
| Situation | What to do |
| --- | --- |
| Your connection fails | Rejoin using the approved link; notify your coordinator via the backup route. |
| Audio or video fails | Inform the host and coordinator; follow the agreed backup approach. |
| You do not know an answer | Say so and offer a reliable source or follow-up, not speculation. |
| An inappropriate question appears | Stay professional and let the host/coordinator moderate. |
| Conversation runs over | Prioritise the strongest remaining takeaway and preserve time for the challenge. |
| Privacy or serious conduct concern | Stop sharing sensitive material, record relevant facts privately and escalate to the coordinator. |
## Professional Standards
Communicate respectfully, fairly and without discrimination or harassment. Maintain professional boundaries, use inclusive language and respect material ownership and consent. Follow approved escalation routes; do not investigate serious concerns alone. Never disclose private broadcast access or confidential participant information.
## At a Glance
> PREPARE → REHEARSE → JOIN EARLY → CONVERSE → EXPLAIN THE CHALLENGE → SHARE A FINAL THOUGHT → FOLLOW UP
Your expertise makes the session valuable. Be clear, practical and human. Help participants leave with something they can put into action.$speaker$ else $coordinator$# Learning Experience Coordinator Handbook
WOMATE · She Leads Climate Mentorship Programme 2027 · Asia Cohort 1
You own the learning experience for your assigned module. You are fully in charge of the live session behind the scenes, while the Host Coordinator leads the on-camera conversation and the speaker brings the expertise. Stay in the live chat and support the host by direct message throughout; there is no on-air handover.
## Your Appointment
| Item | Detail |
| --- | --- |
| Role | Learning Experience Coordinator (combined alumni role) |
| Eligibility | Verified WOMATE alumni; reliability, familiarity with Canopy and learner support |
| Scope | Assigned module only; preparation, delivery, assessment support and follow-up |
| Reporting | Programme Manager; Deputy Programme Manager for delegated operational coordination |
| Delivery | Remote; WOMATE YouTube Live and Canopy |
| Live session | 11:00–12:30 UTC; join by 10:45 UTC |
| Participant support | Includes learner-support duties formerly assigned to Learning Fellows; no separate fellow appointment |
| Module | Live session (UTC) |
| --- | --- |
| 01 · Climate Risk Across Asian Communities | Thursday 11 March 2027, 11:00–12:30 |
| 02 · Gender-Responsive Resilience & Adaptation | Thursday 18 March 2027, 11:00–12:30 |
| 03 · Regional Climate Solutions & Responsible Innovation | Thursday 25 March 2027, 11:00–12:30 |
| 04 · Governance, Finance & Public Influence | Thursday 1 April 2027, 11:00–12:30 |
| 05 · Cross-Regional Leadership & Professional Pathways | Thursday 8 April 2027, 11:00–12:30 |
Graduation is scheduled for 22 April 2027. Follow the current Canopy timetable for the assigned module, submission opening, due date and grace period; confirm changes with authorised leadership before communicating them.
## Your Role and Responsibilities
- Coordinate the complete learning experience, from module readiness to assessment follow-up and the module report.
- Work with the Programme Manager and Deputy, assigned speaker and host. You lead learning, the host leads the broadcast, and the speaker determines the challenge based on intended learning outcomes.
- Support learners with navigation, understanding instructions, resources and constructive feedback. Never complete assessed work on a learner's behalf.
- Maintain accurate attendance, learner progress and review records in Canopy within assigned permissions; use the official dashboard rather than creating competing private trackers.
## First Actions
1. Confirm appointment, assigned module and official contacts with the Programme Manager or Deputy.
2. Sign in to your existing Canopy account and open your assigned Asia 2027 staff workspace. If access or module scope is incorrect, report it; do not use another person's account.
3. Review the module's objectives, lessons, assignment requirements, current dates, live-session plan and published participant guidance.
4. Contact the assigned speaker and Host Coordinator. Agree rehearsal, preparation requirements and the private incident/communication route.
5. Confirm responsibilities, learning outcomes, upcoming deadlines and the reporting rhythm with leadership.
## Before the Session
### Prepare Your Learning Workspace
- Verify module readiness: published lessons, approved resources, correct links, assignment instructions, deadline and grace period.
- Look for missing or inaccessible material and report discrepancies to the authorised owner. Do not independently alter programme curriculum, assessment rules or dates.
- Familiarise yourself with the module-specific Host Coordinator Session Instruction Sheet and share the relevant approved instructions through WOMATE's authorised channels.
### Connect with Your Speaker
- Confirm their name, title, pronunciation, biography, photo and agreed permissions; pass the approved introduction and interview prompts to the host.
- Agree the topic, intended outcomes, accessible examples, interview style and the expected final challenge. Ask the speaker to prepare one practical challenge based on their learning objectives.
- Clarify that the challenge is delivered by the speaker on air; you coordinate the formal publication and submission format afterward.
- Agree any resources, sharing permission, potential backup and accessibility considerations. Do not promise unauthorised media use, payments, sponsorships or employment.
### Brief Your Host
- Supply the correct module context, speaker introduction, private guest joining instructions, interview guide, session timing and special notes.
- Confirm the correct scheduled WOMATE livestream and the host's authorised channel access through WOMATE. The host has no Canopy dashboard or learner database access.
- Do not send passwords or broad management access. The public viewer link is not the speaker's joining link.
- Arrange and attend the rehearsal; test camera, audio, internet, screen sharing if relevant, speaker joining route and the private direct-message channel.
- Agree how the host will receive selected chat questions, time checks, challenge wording and programme reminders. The host will not hand over on air to you.
### Readiness Check
| Check | Confirm |
| --- | --- |
| Learning | Correct module, approved materials, assignments and current dates |
| People | Host and speaker confirmed; introduction, time zone and contacts checked |
| Broadcast | Correct scheduled WOMATE livestream; guest connection and backup tested |
| Communication | Public viewer link distinguished from private access; participant reminder approved |
| Canopy | Assigned staff access verified and attendance/review tools ready |
| Escalation | Manager/Deputy informed of any unresolved readiness risks |
## Live Session Flow
Suggested pacing from the approved host standard. Adjust behind the scenes as needed without altering published learning requirements.
| Time UTC | Your responsibility |
| --- | --- |
| 10:45–11:00 | Join early, verify speaker/host readiness, test audio/connection and check the chat/DM route. |
| 11:00–11:10 | Confirm the stream has started; support welcome, monitor chat and privately alert the host to any issue. |
| 11:10–12:05 | Monitor learning quality and participant engagement; surface strong questions, useful comments and areas needing clarification by DM. Track timing and attendance evidence. |
| 12:05–12:20 | Protect time for the speaker to explain the challenge; capture exact wording and any clarifications. |
| 12:20–12:30 | DM the host with approved assignment reminders, final session details and any other learning information. Let the host close naturally. |
| After close | Confirm broadcast ended, check replay availability and report any immediate incident. |
### Manage the Live Chat
- Welcome participants warmly; invite short responses and reflections that support the module's learning outcomes.
- Identify good questions rather than forwarding every comment; note common misconceptions, access barriers and learner concerns.
- DM the host selected questions and concise prompts. Do not interrupt or take over the live conversation.
- Keep the chat inclusive; use only authorised moderation permissions and avoid exposing participant data. Escalate serious issues privately.
### Attendance and Learning Evidence
Use the authorised attendance workflow and approved evidence; do not infer attendance simply from registration or unaudited comments. Correct errors through the authorised process. Record uncertainties as such, not as verified attendance; do not promise graduation.
## The Weekly Speaker Challenge
The speaker decides one practical challenge based on the session's intended outcomes. Question 6 is reserved for this challenge. The host introduces the prompt and gives the speaker sufficient time to explain it.
1. Before the session, agree the intended learning outcome, accessibility and provisional task with the speaker.
2. During the live session, capture the actual challenge wording, intended output and any necessary clarifications. Ask the host by DM to clarify ambiguities before closing where possible.
3. Afterward, confirm the final wording with the speaker and authorised programme team.
4. Ensure approved instructions are available through Canopy at the scheduled time, including permitted evidence format and published deadline. If your workspace does not grant publishing permission, send the final content to the authorised publisher and verify the result.
5. Communicate only the approved instructions through authorised channels. Do not set a different deadline, change the marking rubric or provide a model answer.
## Assignment Support and Review
| Published component | Marks |
| --- | --- |
| Paragraph response | 25 |
| Practical evidence | 25 |
| Speaker challenge | 50 |
| Total · pass mark | 100 · 80/100 |
- Remind participants to follow the published instructions, including the minimum 80-word paragraph and accessible HTTPS evidence links for required practical and speaker-challenge submissions.
- Provide navigation help and learning guidance. Verify accessible evidence; apply only the approved component rubric and available review actions for your assigned module.
- Distinguish actual evidence from claims. Record feedback clearly, identify authorised revisions where applicable, and disclose or escalate conflicts of interest.
- Do not alter grades outside approved review permissions, change attempt limits or deadline rules, promise certificate eligibility, or do participants' work for them.
- Send disputed assessment issues or requests outside your scope to designated leadership. Knowledge checks and educational games support learning; they do not add assignment marks.
## After Each Session
- Confirm with the host that the broadcast ended and verify the recording/replay link with its authorised owner.
- Check final challenge wording, permitted speaker materials, approved resources, deadlines and any publication actions.
- Confirm Canopy attendance and review records are accurate; note any missing or disputed evidence for follow-up.
- Monitor the authorised learner progress and review queues; provide timely support and approved feedback during the submission and grace periods.
- Keep participant names, scores and sensitive records confidential; communicate via approved routes. No parallel private spreadsheets of learner records unless expressly authorised.
- Complete a concise module report and tell the Manager/Deputy about outstanding dependencies, incidents or decisions.
## Module Report
| Section | Include |
| --- | --- |
| Delivery | Module/date, delivered as planned or deviations; replay/resource readiness |
| Engagement | Themes, questions and qualitative observations; aggregate indicators available in Canopy |
| Attendance and review | Verified records, submission/review progress and unresolved cases |
| Challenge | Confirmed prompt, formal instructions available or pending, barriers |
| Support | Common learner queries, access problems, follow-up actions |
| Speaker and host | Readiness, delivery observations and agreed follow-up |
| Risks and actions | Escalations, action owner, deadline and outstanding decisions |
| Next module | Practical recommendations and relevant handover to the Manager/Deputy |
Submit this through the approved Canopy report workflow. Where a report requires leadership action or a dedicated submission channel is unavailable, use the authorised programme reporting route rather than inventing a second record.
## If Something Goes Wrong
| Situation | What to do |
| --- | --- |
| Speaker cancels or disconnects | Inform host and Manager/Deputy privately, activate the agreed contingency and avoid announcing unapproved changes. |
| Host technical issue | Use direct message/backup route; coordinate with approved channel owner and keep instructions accurate. |
| Inappropriate chat | Minimise disruption; moderate within permissions, preserve necessary facts and escalate serious conduct privately. |
| Learner cannot access the module | Confirm authorised account and assigned cohort; troubleshoot links or escalate to technical support. |
| Disputed assignment or attendance | Document factual evidence, use the published process and refer to authorised leadership. |
| Session changes | Obtain authorised confirmation, verify Canopy and all published notices; no conflicting instructions. |
| Safeguarding or privacy concern | Minimise exposure, preserve relevant facts, escalate immediately and do not investigate alone. |
## Professional Standards and Boundaries
Treat colleagues and participants respectfully and fairly, without discrimination or harassment. Use inclusive language and maintain professional boundaries. Work exclusively with assigned, authorised Canopy records. Never share credentials, private broadcast links publicly, confidential learner information or unofficial grades. Escalate policy changes, material risks, speaker replacement, serious incidents or commitments to the Programme Manager or authorised WOMATE leadership.
## Your Module at a Glance
> PREPARE → BRIEF SPEAKER AND HOST → REHEARSE → MONITOR LIVE CHAT → CONFIRM CHALLENGE → SUPPORT AND REVIEW → REPORT
Success means an organised learning experience, timely support, accurate Canopy records, an effective broadcast and clear follow-through. You are the person who brings all the learning pieces together.$coordinator$ end,'draft'
 from private.womate_asia_documents where id in ('speaker','coordinator') and version=2;
end $docs$;
