const lesson=(id,title,body,keyIdea,question,options,answer,explanation)=>({id,title,body:Array.isArray(body)?body:[body],keyIdea,check:{question,options,answer,explanation}});
const assignment=(title,prompt)=>({title,prompt});

export const CANOPY_2027_CURRICULA=Object.freeze({
 'she-leads-climate-c3-2027':{
  cohortKey:'she-leads-climate-c3-2027',
  name:'She Leads Climate Mentorship · Cohort 3 · 2027',
  shortName:'She Leads Africa · Cohort 3',
  region:'Africa',
  application:'Applications target mid-September 2027',
  session:'Five weeks from October 2027 · exact dates to be announced',
  promise:'Build practical climate leadership from evidence, justice, advocacy, community action and professional direction.',
  overview:'Across five weeks, you will investigate climate realities in African communities, examine who carries risk and who holds power, practise evidence-based advocacy, design a grounded action, and turn your learning into a credible leadership pathway.',
  modules:[
   {
    id:'01',title:'Climate realities, risk & evidence',
    summary:'Read climate change through what communities experience, what evidence can verify and what uncertainty still remains.',
    liveFocus:'Reading local climate risk without overstating evidence',
    assignment:assignment('Local climate evidence brief','Choose one climate-related issue you can observe in your community. Speak with at least three affected people, identify the hazard, exposure and vulnerability, add one credible evidence source, and state clearly what you still do not know.'),
    lessons:[
     lesson('01.1','Weather, climate and lived change',['Start with what people can observe: hotter days, changing rainfall, flooding, crop stress or water shortages. Then separate a short-term weather event from a longer climate pattern.','A credible climate leader does not use one storm or one hot day as proof of climate change. She combines lived experience with evidence over time.'],'Lived experience is essential context, but climate claims need evidence across time.','Which statement is strongest?',['One flood proves the climate has changed.','A flood is local evidence of impact, while longer-term data helps assess climate trends.','Community observations should be ignored when data exists.'],1,'Use both community experience and longer-term evidence, and be clear about what each can show.'),
     lesson('01.2','Hazard, exposure and vulnerability',['A hazard is the climate-related event or trend. Exposure asks who or what is in its path. Vulnerability asks why some people or systems are less able to cope.','The same flood can have very different effects on two households because housing, income, disability, drainage, care responsibilities and access to services differ.'],'Risk becomes clearer when hazard, exposure and vulnerability are examined together.','Two neighbourhoods face the same flood depth. What should you examine next?',['Only the rainfall total.','Differences in exposure, housing, income, services and ability to recover.','Which neighbourhood has more social media posts.'],1,'Risk is shaped by both the hazard and people’s unequal ability to prepare, cope and recover.'),
     lesson('01.3','From observation to credible evidence',['Use evidence that fits the question. Government meteorological data, peer-reviewed research, local authority records, credible civil-society reports and carefully documented community observations can complement one another.','Record the source, date, geography and limits of every claim. Avoid copying impressive numbers without checking whether they apply to your location.'],'Good evidence is relevant, traceable and honest about limitations.','What makes a source useful for a local climate claim?',['It has the largest number in the headline.','It is relevant to the question, traceable and clear about scope and limits.','It agrees with your preferred solution.'],1,'Evidence should be selected for relevance and credibility, not because it supports a preferred conclusion.'),
     lesson('01.4','Choosing a problem worth working on',['A useful problem statement is specific enough to investigate and important enough to matter. “Climate change is bad” is too broad; “repeated heat exposure is disrupting outdoor market work in this district” can be explored.','Before proposing a solution, ask who experiences the problem, what causes it, what is already being tried and what decision you can realistically influence.'],'Start with a specific problem and decision, not a favourite solution.','Which is the strongest starting point?',['We need an app for climate change.','Women vendors report dangerous afternoon heat; we need to understand exposure, coping strategies and feasible protections.','Solar energy is always the answer.'],1,'A grounded problem statement leaves room to investigate causes and appropriate responses.')
    ]
   },
   {
    id:'02',title:'Gender, justice & inclusive adaptation',
    summary:'Understand how climate impacts interact with gender, income, care, disability, age and access to power.',
    liveFocus:'Designing adaptation with people, not for them',
    assignment:assignment('Gender-responsive adaptation map','Map one climate impact in your community. Identify who is most affected, who is missing from decisions, existing coping strategies, possible unintended harms, and one adaptation action that could be shaped with affected people.'),
    lessons:[
     lesson('02.1','Who carries climate risk?',['Climate impacts are not evenly distributed. Income, land rights, mobility, age, disability, gender norms and unpaid care can shape both exposure and ability to recover.','Do not assume “women” are one group. Ask which women, in which place, with which responsibilities, resources and constraints.'],'Climate justice requires attention to differences within communities.','What is the better analysis?',['Women are vulnerable to climate change.','Different women face different risks depending on income, work, care, disability, land and decision-making power.','Everyone experiences climate risk equally.'],1,'Specificity prevents stereotypes and improves adaptation design.'),
     lesson('02.2','Participation, voice and power',['Inviting people to a meeting is not the same as sharing power. Ask who sets the agenda, whose evidence counts, who can speak safely and who can influence the final decision.','Participation should not extract stories without benefit. Explain why you are asking, how information will be used and what people can choose not to share.'],'Meaningful participation includes information, choice, safety and influence.','Which practice is most inclusive?',['Collect stories without explaining their use.','Invite affected people early, explain the purpose, reduce barriers and show how their input affects decisions.','Ask only community leaders to represent everyone.'],1,'Inclusion is stronger when affected people can shape the process and see how their input matters.'),
     lesson('02.3','Adaptation that avoids harm',['An adaptation can solve one problem and create another. A flood barrier may redirect water; a new livelihood may increase unpaid work; a technology may exclude people without devices.','Before acting, identify who benefits, who pays, who maintains the intervention and what could go wrong. Build safeguards into the design.'],'Good adaptation reduces risk without shifting harm to others.','What should happen before an adaptation is launched?',['Assume positive intentions prevent harm.','Test likely benefits, burdens, maintenance needs and unintended effects with affected people.','Choose the most expensive option.'],1,'Adaptation quality depends on anticipating trade-offs and unintended consequences.'),
     lesson('02.4','From needs to adaptation choices',['Compare options against clear criteria: relevance to the local risk, inclusion, affordability, maintenance, environmental effect, evidence and community acceptability.','The goal is not to find a perfect intervention. It is to make a transparent decision that can be tested, learned from and improved.'],'Use explicit criteria to compare adaptation choices.','Why use a decision matrix?',['To make the chosen idea look scientific.','To compare options transparently against agreed criteria and expose trade-offs.','To avoid speaking with affected people.'],1,'A decision matrix makes reasoning visible and helps teams challenge assumptions.')
    ]
   },
   {
    id:'03',title:'Climate governance, policy & public voice',
    summary:'Trace how climate decisions are made and practise turning evidence into a focused public or policy ask.',
    liveFocus:'From evidence to a credible policy ask',
    assignment:assignment('One-decision advocacy brief','Choose one climate-related decision, rule, service or budget issue you can realistically influence. Name the decision-maker, use two credible pieces of evidence, identify affected groups, and write one specific recommendation plus a respectful public message.'),
    lessons:[
     lesson('03.1','Who decides what?',['Climate outcomes are shaped by public agencies, local authorities, businesses, traditional institutions, community groups, funders and households.','Map formal authority and informal influence. The person with the title may not be the only person who can move a decision.'],'Advocacy starts by identifying the actual decision point and the people who influence it.','What makes an influence map useful?',['Listing every organisation you know.','Showing who decides, who influences, who is affected and where engagement could change an outcome.','Focusing only on national government.'],1,'A useful map connects actors to a specific decision rather than producing a generic stakeholder list.'),
     lesson('03.2','Reading policy without getting lost',['Start with the part of a policy that affects your issue: objective, responsible institution, target, budget, implementation mechanism or accountability measure.','Compare what the document promises with what people experience. A policy gap may be about design, financing, implementation, coordination or information.'],'Policy analysis connects written commitments to implementation realities.','What is a practical first step when reading a long policy?',['Read every page before deciding your question.','Identify the section tied to your issue and trace responsibility, target and implementation.','Use only the executive summary for every claim.'],1,'A focused question helps you extract the policy details that matter for action.'),
     lesson('03.3','Making an evidence-based ask',['A strong advocacy ask names the action, the responsible actor, the reason and the intended benefit. “Government should do more” is not actionable.','Use evidence proportionately. Do not claim that one interview proves a national trend. Combine data and lived experience without exaggeration.'],'Specific, evidence-matched asks are easier to act on and evaluate.','Which is the strongest ask?',['Leaders must fix flooding.','The district assembly should publish and enforce a pre-rainy-season drain maintenance schedule for the three highest-risk market zones.','Everyone should care more about climate change.'],1,'A specific ask identifies the actor, action and practical focus.'),
     lesson('03.4','Public communication with integrity',['Climate communication should make evidence understandable without stripping away uncertainty. Use plain language, clear visuals and respectful stories.','Avoid fear-only messaging, fabricated certainty and using people’s images or experiences without permission.'],'Credibility grows when communication is clear, accurate and respectful.','Which practice protects credibility?',['Round numbers up to make the problem urgent.','Explain what the evidence shows, what it does not show and why the issue matters locally.','Use a dramatic image even without consent.'],1,'Trust depends on accuracy, context and ethical use of stories and visuals.')
    ]
   },
   {
    id:'04',title:'Community action, innovation & delivery',
    summary:'Turn a climate idea into a small, ethical and measurable action that can work in real conditions.',
    liveFocus:'Designing small actions that can actually be delivered',
    assignment:assignment('30-day community climate action','Design one small action you could deliver within 30 days. Define the problem, participants, permissions, resources, risks, partner roles, one baseline, one success indicator and how you will learn from the result.'),
    lessons:[
     lesson('04.1','Start small enough to learn',['A pilot should answer a question, not pretend to solve the whole climate crisis. A small intervention can test participation, feasibility, cost, maintenance or behaviour.','Define what you want to learn before deciding what success looks like.'],'A good pilot is small enough to manage and clear enough to learn from.','What is the best pilot goal?',['Prove our solution will scale nationally.','Test whether a defined group can use and maintain the intervention under local conditions.','Generate the most social media attention.'],1,'Pilots reduce uncertainty by testing a focused question in realistic conditions.'),
     lesson('04.2','Partners, permissions and safeguarding',['Community action may require permission from schools, local authorities, landowners, associations or participants. Children and vulnerable groups need additional safeguards.','Clarify roles before launch: who coordinates, who approves, who provides resources, who monitors safety and who owns follow-up.'],'Responsible delivery begins before the activity starts.','What should a project team clarify first?',['Only the launch date.','Permissions, participant safety, roles, resources and what happens if something goes wrong.','Who will design the poster.'],1,'Operational clarity and safeguarding are part of climate leadership, not administrative extras.'),
     lesson('04.3','Measure without pretending',['A baseline describes the starting condition. An indicator tracks a defined change. Neither proves long-term impact on its own.','Choose measures you can realistically collect and interpret. Record unexpected outcomes as well as positive ones.'],'Measure what your action can reasonably influence and distinguish outputs from impact.','Which is an outcome rather than an output?',['50 people attended a workshop.','Participants report and demonstrate a new heat-safety practice one month later.','200 flyers were printed.'],1,'Outputs count what was delivered; outcomes describe a change associated with the activity.'),
     lesson('04.4','Learning, iteration and accountability',['After action, compare what happened with what you expected. Ask participants what helped, what created burden and what should change.','Accountability means documenting limitations and adapting, not hiding what failed.'],'Learning from imperfect results is part of credible leadership.','What should you do when a pilot underperforms?',['Delete the weak results.','Document what happened, seek participant feedback and decide what to change or stop.','Claim success because the activity was completed.'],1,'Transparent learning produces stronger decisions than protecting a success narrative.')
    ]
   },
   {
    id:'05',title:'Leadership, collaboration & professional pathways',
    summary:'Turn your learning into an accountable leadership direction, collaborative practice and visible professional evidence.',
    liveFocus:'Leading beyond the programme',
    assignment:assignment('Climate leadership pathway','Create a 90-day leadership plan with one climate problem you will continue working on, three relationships you will build, one public or professional output, one skill to strengthen, and checkpoints that will keep you accountable.'),
    lessons:[
     lesson('05.1','Leadership without waiting for a title',['Climate leadership can begin with convening people, improving evidence, supporting a community process or making a decision more accountable.','Titles can create authority, but leadership is also demonstrated through responsibility, consistency and service.'],'Leadership is visible in what you take responsibility for and how you work with others.','Which example best demonstrates leadership?',['Waiting until you receive a senior title.','Organising a careful evidence process and bringing the right people together to improve a local decision.','Doing every task alone.'],1,'Leadership can be practised through responsible action and collaboration before formal authority arrives.'),
     lesson('05.2','Collaboration, conflict and credit',['Strong collaboration requires clear expectations, communication, fair credit and a way to resolve disagreement.','Do not use “teamwork” to hide unequal labour. Name responsibilities and acknowledge contributions.'],'Healthy collaboration makes work and credit visible.','What improves collaboration most?',['Assuming everyone knows their role.','Agreeing roles, deadlines, communication norms and how credit will be shared.','Avoiding difficult conversations.'],1,'Clear agreements reduce confusion and make accountability fairer.'),
     lesson('05.3','Build professional evidence, not just claims',['A credible climate profile shows what you learned, built, analysed, communicated or contributed. Evidence can include briefs, verified projects, presentations, research, reflections and reviewed assignments.','Describe your role accurately. Do not claim team results as individual achievements or call an activity “impact” without evidence of change.'],'Professional credibility grows from specific, verifiable evidence.','Which profile statement is strongest?',['Passionate climate leader changing the world.','Produced a reviewed local heat-risk brief using community interviews and two verified data sources.','Expert in every climate topic.'],1,'Specific evidence is more credible than broad self-description.'),
     lesson('05.4','Your next 90 days',['A useful development plan links purpose to concrete actions, relationships, skills and review points.','Choose a pace you can sustain. Leadership grows through repeated practice, reflection and accountability, not one dramatic promise.'],'A good plan names actions, support and checkpoints.','Which 90-day plan is strongest?',['Become a global climate leader.','Complete one local evidence project, meet three relevant practitioners, publish one reviewed output and review progress monthly.','Attend as many events as possible.'],1,'Concrete actions and review points make development plans more accountable.')
    ]
   }
  ]
 },
 'she-leads-asia-c1-2027':{
  "cohortKey": "she-leads-asia-c1-2027",
  "name": "She Leads Climate Mentorship · Cohort 1 · 2027",
  "shortName": "Cohort 1 · 2027 · Asia",
  "region": "Asia",
  "application": "Applications: 1 January–15 February 2027",
  "session": "Programme opens 1 March 2027 · five weekly modules from 8 March · graduation 12 April 2027",
  "promise": "Build climate leadership grounded in Asian communities, regional risk, gender-responsive resilience and practical public action.",
  "overview": "Across five weeks, you will examine climate realities across diverse Asian contexts, explore gender-responsive resilience, work with regional evidence and governance systems, design a locally feasible action, and strengthen your professional leadership pathway.",
  "modules": [
    {
      "id": "01",
      "learningObjective": "Distinguish weather and climate; map hazard, exposure and vulnerability; evaluate local and regional evidence.",
      "title": "Climate risk across Asian communities",
      "summary": "Understand heat, water, food, flood and coastal risks without treating Asia as one climate context.",
      "liveFocus": "Reading climate risk across diverse Asian places",
      "assignment": {
        "title": "Local climate risk portrait",
        "prompt": "Choose one climate-related issue in your community. Speak with at least three affected people, identify hazard, exposure and vulnerability, use one credible country or regional evidence source, and explain which parts of the problem are specific to your place.",
        "practical": "Prepare a one-page risk portrait with hazard, exposure and vulnerability table, dated source log and limitations. Use safe, voluntary and anonymised evidence.",
        "reviewGuide": [
          "Clarity and relevance of the problem",
          "Traceable evidence and honest limitations",
          "Feasibility, inclusion and safeguards",
          "Personal contribution and actionable next steps"
        ]
      },
      "lessons": [
        {
          "id": "01.1",
          "title": "Asia is not one climate story",
          "body": [
            "When you begin working on climate issues in Asia, you will encounter a region that defies a single explanation. The Himalayan foothills, the Mekong Delta and the densely built neighbourhoods of Dhaka experience different combinations of environmental pressure, economic opportunity and institutional capacity. A shared exposure to intense rainfall does not produce identical consequences.",
            "To understand these differences, distinguish the weather you experience today from climate, the long-term statistical patterns and variability of atmospheric conditions. Human-induced greenhouse gas emissions are changing those patterns, but an individual flood or hot day cannot establish the size or cause of a long-term trend by itself. You need observations over time and, where appropriate, attribution research.",
            "Imagine advising three local authorities after unusually intense rainfall. In a hillside settlement, instability threatens roads and homes; in a city, impermeable surfaces and inadequate drainage disrupt services; in a delta, river flooding and salinity threaten livelihoods. The physical hazard matters, yet the distribution of people and assets determines exposure, while their susceptibility to harm and capacity to cope shape vulnerability.",
            "As your analysis develops, you will discover that a climate problem is rarely exclusively environmental. Housing, labour, income, public investment and access to information can determine whose losses are greatest. The IPCC's assessment of Asia describes regional risks alongside substantial variations in adaptive capacity. Your challenge as a climate leader is to interpret that evidence in context rather than substitute a regional average for local knowledge."
          ],
          "keyIdea": "Regional learning should recognise diversity before drawing comparisons.",
          "check": {
            "question": "What is the strongest approach to “Asian climate risk”?",
            "options": [
              "Start with a specific place and compare it carefully with relevant national or regional evidence.",
              "Use one regional average for every country.",
              "Assume coastal risks are the main issue everywhere."
            ],
            "answer": 0,
            "explanation": "Place-specific analysis prevents overgeneralisation while still allowing regional learning."
          },
          "minutes": 12
        },
        {
          "id": "01.2",
          "title": "Heat, water and food systems",
          "body": [
            "If you have ever experienced a heatwave, you may remember the discomfort first. As a climate practitioner, however, you need to look beyond the thermometer. High temperatures alter working conditions, electricity demand, water consumption and the safety of food supply chains. The consequences become clearer when you follow the connections among these systems.",
            "Consider a market operating through a prolonged hot spell. Outdoor vendors may need more rest while earning less income. Refrigeration becomes increasingly important at precisely the time that electricity demand rises. If clean water is scarce, advice about hydration becomes difficult to follow. These interactions illustrate cascading risk: disruption in one system can amplify vulnerability in another.",
            "Water security, similarly, concerns more than rainfall totals. The timing of rainfall, storage infrastructure, water quality, pricing and distribution influence who can reliably access water. Agricultural losses can travel through markets into household budgets, making climate adaptation a matter of economic as well as environmental policy.",
            "You can now distinguish an intervention aimed at the initial hazard from one addressing the pathways through which harm occurs. Shaded working areas reduce exposure; reliable water and cooling services strengthen coping capacity; social protection can help households absorb income shocks. A systems perspective helps you identify combinations of measures rather than expect one intervention to resolve every consequence."
          ],
          "keyIdea": "Climate risks interact through systems people depend on every day.",
          "check": {
            "question": "Why map connected systems?",
            "options": [
              "To make the problem look more complex.",
              "To identify how one climate stress can affect several services, livelihoods and groups.",
              "To avoid choosing a specific problem."
            ],
            "answer": 1,
            "explanation": "System links reveal cascading effects and where practical interventions may matter."
          },
          "minutes": 12
        },
        {
          "id": "01.3",
          "title": "Urban, rural and coastal exposure",
          "body": [
            "As you move from regional patterns to individual places, you begin to see how development choices influence climate risk. Cities concentrate people, buildings and economic activity, while rural livelihoods often depend directly on water, soil and ecosystems. Coastal settlements face particular combinations of sea-level rise, storm surges and salinity, but their capacity to adapt varies considerably.",
            "In a dense urban neighbourhood, the absence of trees and ventilation can intensify heat exposure. Yet a rural household with unreliable irrigation and limited access to markets may face severe livelihood risk from the same period of heat and drought. Neither population can be ranked as universally more vulnerable without examining the actual circumstances.",
            "Imagine comparing an urban heat intervention with a coastal adaptation project. You would need to understand who owns the land, how people earn their livelihoods, which public services function reliably and how hazards change over time. Early-warning systems, secure housing, savings and local knowledge can be important sources of adaptive capacity.",
            "A useful distinction is between reducing exposure and reducing vulnerability. Relocating a facility outside a floodplain may reduce exposure, while improving its drainage and emergency arrangements may reduce vulnerability. The options can involve competing rights, costs and livelihood consequences. Your role is to make those trade-offs visible before recommending action."
          ],
          "keyIdea": "Exposure is shaped by where people live and the systems they rely on.",
          "check": {
            "question": "Which comparison is most useful?",
            "options": [
              "Cities are always more resilient than rural areas.",
              "Coastal communities all face identical risks.",
              "Compare the specific hazards, services, livelihoods and adaptive capacity in each setting."
            ],
            "answer": 2,
            "explanation": "Context determines how climate risks translate into lived consequences."
          },
          "minutes": 12
        },
        {
          "id": "01.4",
          "title": "Evidence from local to regional",
          "body": [
            "A compelling climate story can inspire an audience, but your credibility depends on the quality of its evidence. As you prepare your first professional climate brief, you need to establish exactly what each source can support. An interview describes a person's experience; a meteorological record documents measured conditions; a model projection describes possible future conditions under particular assumptions.",
            "Start with a question whose geographical and temporal boundaries are clear. If you are investigating heat exposure among outdoor workers in one city, a continent-wide statistic may explain why the issue deserves attention, but it cannot establish local working conditions. Local observations, national meteorological records and relevant research can be combined to build a more defensible account.",
            "You should also distinguish observation from inference. A photograph of a flooded street documents flooding at a particular moment. It does not, by itself, demonstrate that climate change caused the flood or that a proposed drainage project would prevent future damage. Establishing those relationships requires additional evidence about rainfall, infrastructure and the proposed intervention.",
            "Your first module culminates in a risk portrait that brings together the hazard, exposed people and assets, vulnerability and credible evidence. The strength of your work lies not in the certainty of your language but in the transparency of your reasoning. When evidence is incomplete, identifying the gap is a professional contribution rather than a failure."
          ],
          "keyIdea": "Evidence should match the location and claim you are making.",
          "check": {
            "question": "When can a regional statistic support a local project?",
            "options": [
              "When its scope is clear and it is used as context rather than as direct proof of a local condition.",
              "Whenever it sounds relevant.",
              "Only when no local people are available to speak with."
            ],
            "answer": 0,
            "explanation": "Regional evidence can frame a problem, but local claims need appropriately local support."
          },
          "minutes": 12
        }
      ],
      "framingQuestion": "How can you understand climate risk without losing the complexity of place?"
    },
    {
      "id": "02",
      "learningObjective": "Analyse unequal risk, mobility, care and health; compare adaptation options with safeguards.",
      "title": "Gender-responsive resilience & adaptation",
      "summary": "Examine how care, work, mobility, migration, safety, health and access to resources shape adaptation.",
      "liveFocus": "Designing resilience around real lives and unequal constraints",
      "assignment": {
        "title": "Gender-responsive resilience plan",
        "prompt": "Map one climate impact and identify how gender, care responsibilities, work, migration, disability, age or income shape people’s ability to respond. Compare two adaptation options and explain safeguards, participation and maintenance.",
        "practical": "Create a two-option adaptation comparison matrix covering beneficiaries, care burdens, safeguards, maintenance and a justified recommendation.",
        "reviewGuide": [
          "Clarity and relevance of the problem",
          "Traceable evidence and honest limitations",
          "Feasibility, inclusion and safeguards",
          "Personal contribution and actionable next steps"
        ]
      },
      "lessons": [
        {
          "id": "02.1",
          "title": "Gender, work and unpaid care",
          "body": [
            "You may already know that climate impacts are unequal. The deeper question is how social arrangements produce those inequalities. Gender influences access to resources, responsibilities, mobility and decision-making, and it interacts with income, age, disability and employment. This means that women cannot be treated as a single category with identical experiences.",
            "Consider a household responding to intermittent water supply. The loss of a reliable service can translate into additional travel, waiting and care responsibilities. If the extra hours fall disproportionately on someone already managing paid employment and unpaid care, the disruption has consequences for income, education and wellbeing that a water-volume indicator alone will not capture.",
            "A gender-responsive analysis also recognises agency. Women organise savings groups, lead research, manage enterprises and contribute knowledge about livelihoods and local environments. You cannot design equitable adaptation by describing women only as beneficiaries while excluding their expertise from decisions.",
            "As you compare responses, examine the distribution of benefits and burdens. A technically effective intervention may still reproduce inequality if its operating hours, financing requirements or governance exclude people who need it. Climate justice requires you to investigate not only what improves, but whose situation improves and who has the power to influence that outcome."
          ],
          "keyIdea": "Gender-responsive adaptation pays attention to both paid and unpaid work.",
          "check": {
            "question": "Which question best tests an adaptation?",
            "options": [
              "Does it use new technology?",
              "Who gains time, safety or income, and who takes on new unpaid work or responsibility?",
              "Is it popular online?"
            ],
            "answer": 1,
            "explanation": "An intervention can look efficient while quietly shifting more work onto people with less power."
          },
          "minutes": 12
        },
        {
          "id": "02.2",
          "title": "Mobility, migration and safety",
          "body": [
            "Movement has long been part of how people respond to changes in economic and environmental conditions. When you encounter a story about climate migration, resist the temptation to attribute every movement to a single climatic cause. Employment, debt, family networks, land access, safety and public policy can interact with environmental pressure.",
            "Imagine a farming household considering seasonal employment in a nearby city after several difficult harvests. Migration may diversify income and reduce financial vulnerability. It may also create new risks through insecure employment, expensive housing or separation from care networks. A household unable to move may face an entirely different set of constraints.",
            "Your analysis should distinguish planned mobility, temporary displacement and involuntary relocation. These are not interchangeable experiences. Rights, informed choice, access to documentation and adequate services matter when evaluating each response. Remaining in place can be a preference, a viable strategy or a consequence of limited options.",
            "A responsible climate leader asks what would make each option safer and genuinely voluntary. You will find that the most useful questions concern the conditions under which people move, stay or return, rather than assuming that movement itself represents either success or failure."
          ],
          "keyIdea": "Mobility can be an adaptation strategy as well as a source of new risk.",
          "check": {
            "question": "What is a better framing of climate-related migration?",
            "options": [
              "Climate change directly causes every move.",
              "Migration is always a failure to adapt.",
              "Climate pressures can interact with economic, social and political factors that shape mobility decisions."
            ],
            "answer": 2,
            "explanation": "Mobility decisions usually reflect several interacting pressures and opportunities."
          },
          "minutes": 12
        },
        {
          "id": "02.3",
          "title": "Health, heat and clean air",
          "body": [
            "Climate change is also a public health challenge. When you examine extreme heat, you are examining the interaction between environmental conditions and the human body's ability to regulate temperature. Exposure varies with occupation, housing and access to cooling, while health status, age and access to care influence vulnerability.",
            "An outdoor worker may be unable to avoid the hottest hours without losing income. An older resident may live in a poorly ventilated home. A warning distributed only through a mobile application may never reach someone without connectivity. Each example shows why the availability of health advice is different from the ability to act on it.",
            "Heat, particulate air pollution and climate-sensitive infectious diseases require distinct forms of evidence and protection. Although environmental pressures can interact, attributing every health outcome to climate change obscures the specific pathways you need to address. Effective public health adaptation combines credible information, protective infrastructure and accessible services.",
            "As you design a response, consider a combination of workplace arrangements, public shade, warning systems and guidance from health authorities. The quality of your proposal depends on whether the people most exposed can actually use it, not simply whether the proposed technology is available."
          ],
          "keyIdea": "Health resilience requires attention to exposure, access and feasible protective action.",
          "check": {
            "question": "Which heat response is most equitable?",
            "options": [
              "Identify high-exposure groups and design protections that work for people without costly private cooling.",
              "Tell everyone to buy air conditioning.",
              "Close public spaces permanently."
            ],
            "answer": 0,
            "explanation": "Equitable adaptation must work for people with different incomes, jobs and housing conditions."
          },
          "minutes": 12
        },
        {
          "id": "02.4",
          "title": "Finance-ready adaptation thinking",
          "body": [
            "A promising adaptation idea becomes more persuasive when you can explain how it will work, what it costs and who will sustain it. Climate finance is not an alternative to a credible community problem statement. It is a means of financing a response whose benefits, risks and implementation requirements have been considered.",
            "Suppose a market association wants to introduce shaded waiting areas and drinking-water facilities. A funding proposal should establish why heat exposure matters, who uses the market, what permissions are required and how installation and maintenance will be financed. It should also consider whether proposed facilities are accessible and fairly located.",
            "As you build your case, distinguish activities, outputs and outcomes. Purchasing shade structures is an activity, the installed structures are outputs, and increased access to shade is an immediate outcome. A reduction in heat-related illness would require further evidence. These distinctions help you avoid overstating what your project achieves.",
            "Your adaptation plan should therefore compare plausible options, make assumptions explicit and explain why the preferred approach offers a responsible use of resources. The ability to connect local needs, realistic costs and safeguards is a valuable professional skill whether you later work in policy, research, enterprise or community development."
          ],
          "keyIdea": "Finance readiness begins with a credible adaptation case, not a grant template.",
          "check": {
            "question": "What strengthens an adaptation funding case most?",
            "options": [
              "Using as many climate buzzwords as possible.",
              "Connecting a verified risk to affected people, a feasible action, safeguards, costs and measurable results.",
              "Promising transformative impact immediately."
            ],
            "answer": 1,
            "explanation": "Funders need to understand why the action is needed, how it will work and how risks will be managed."
          },
          "minutes": 12
        }
      ],
      "framingQuestion": "Whose resilience improves when adaptation succeeds?"
    },
    {
      "id": "03",
      "learningObjective": "Evaluate locally appropriate climate solutions across mobility, food systems, ecosystems and digital tools.",
      "title": "Regional climate solutions & responsible innovation",
      "summary": "Explore mobility, food, nature, technology and community innovation through feasibility, safety and local ownership.",
      "liveFocus": "Choosing innovation that fits the place",
      "assignment": {
        "title": "Responsible solution comparison",
        "prompt": "Compare two locally relevant climate solutions. Assess evidence, readiness, affordability, maintenance, inclusion, environmental trade-offs, local skills, regulation and who would own the solution after a pilot.",
        "practical": "Create a solution comparison sheet covering evidence, costs, accessibility, environmental trade-offs, ownership and a pilot indicator.",
        "reviewGuide": [
          "Clarity and relevance of the problem",
          "Traceable evidence and honest limitations",
          "Feasibility, inclusion and safeguards",
          "Personal contribution and actionable next steps"
        ]
      },
      "lessons": [
        {
          "id": "03.1",
          "title": "Innovation is more than technology",
          "body": [
            "Innovation in climate action is frequently associated with sophisticated technology. As you enter this module, broaden that understanding. A better financing arrangement, a more inclusive public service or a new way of coordinating water use can be innovative when it solves a problem more effectively than existing approaches.",
            "Consider agricultural communities facing unreliable irrigation. Sensors might improve information, but a revised water-sharing agreement or repairs to existing infrastructure might address the underlying constraint more directly. The question is not which option looks most advanced; it is which mechanism produces a credible improvement under local conditions.",
            "Evaluate innovation through evidence, feasibility, accessibility, maintenance and ownership. A promising prototype may fail if spare parts are unavailable, local skills are absent or operating costs exclude intended users. A modest pilot can help establish whether assumptions about behaviour, reliability or costs hold in practice.",
            "You will develop stronger professional judgement by comparing alternatives before selecting a preferred solution. In climate leadership, innovation is ultimately a relationship between a problem, a proposed mechanism and the people and institutions capable of making it work."
          ],
          "keyIdea": "Innovation should be judged by usefulness and fit, not novelty alone.",
          "check": {
            "question": "Which idea is most innovative?",
            "options": [
              "Always the newest technology.",
              "Whatever attracts the most investment.",
              "Any new or improved approach that solves a real problem responsibly and can work in context."
            ],
            "answer": 2,
            "explanation": "Novelty matters less than whether an approach creates useful, responsible improvement."
          },
          "minutes": 12
        },
        {
          "id": "03.2",
          "title": "Green mobility in Asian cities and towns",
          "body": [
            "Transport is a useful example of why climate solutions must be examined as systems. Your daily journey may depend on public transport, walking, a motorcycle or a private vehicle. These choices are shaped by affordability, land use, safety and the availability of reliable services, not simply individual environmental preferences.",
            "Electrifying vehicles can reduce tailpipe emissions, but the broader climate implications depend partly on electricity generation and manufacturing. Replacing every private car with an electric car does not automatically solve congestion, road danger or unequal access. Improving collective transport and safe walking routes can address different dimensions of the same problem.",
            "Imagine advising an Asian town that wants to improve mobility while reducing emissions. You would need to compare service coverage, journey times, affordability, accessibility and maintenance alongside environmental effects. A transport corridor that serves high-income commuters but bypasses lower-income settlements may deliver benefits unevenly.",
            "By analysing the full journey rather than the vehicle alone, you can identify interventions that combine climate mitigation with access to education, employment and essential services. That is the difference between evaluating a product and evaluating a public system."
          ],
          "keyIdea": "Low-carbon mobility must work as a transport system, not just a vehicle choice.",
          "check": {
            "question": "What is missing from a plan that only replaces cars with electric cars?",
            "options": [
              "Questions about public transport, congestion, electricity, affordability, access and urban form.",
              "A logo.",
              "A larger battery."
            ],
            "answer": 0,
            "explanation": "Mobility emissions and access are shaped by the whole transport system."
          },
          "minutes": 12
        },
        {
          "id": "03.3",
          "title": "Food, agriculture and nature-based solutions",
          "body": [
            "Food systems connect the climate to everyday life through production, storage, transport, markets and consumption. When you examine agricultural adaptation, you need to understand not only crop performance but also water access, land tenure, livelihoods and the economic conditions under which farmers make decisions.",
            "Climate-smart agriculture considers productivity, adaptation and mitigation where feasible. These goals can reinforce one another, but trade-offs remain. A new irrigation system may improve reliability while increasing energy use or competition for water. A crop variety may perform well under certain conditions but create costs or market risks elsewhere.",
            "Nature-based solutions require equally careful reasoning. Mangrove restoration can support coastal ecosystems and adaptation where hydrology and ecological conditions are suitable. Planting seedlings without addressing site suitability, land rights or long-term stewardship can fail to deliver the intended benefits.",
            "As you compare a farm-level response with an ecosystem-based approach, investigate how the intervention changes environmental processes and who will maintain it. Your strongest evidence will describe survival, functioning, access or livelihood outcomes rather than simply count activities completed."
          ],
          "keyIdea": "Nature-based solutions need ecological evidence and social safeguards.",
          "check": {
            "question": "What should a mangrove project verify?",
            "options": [
              "Only the number of seedlings available.",
              "Ecological suitability, land and use rights, community livelihoods, maintenance and survival.",
              "Whether mangroves are popular with donors."
            ],
            "answer": 1,
            "explanation": "Restoration succeeds when ecological conditions and local stewardship are both addressed."
          },
          "minutes": 12
        },
        {
          "id": "03.4",
          "title": "Digital and AI tools with judgement",
          "body": [
            "Digital technology can expand the evidence available to climate practitioners. Satellite imagery, community reporting, sensors and AI-assisted analysis can help you understand environmental patterns and communicate findings. Their usefulness, however, depends on the quality and coverage of the underlying data.",
            "Imagine developing a flood map using citizen reports. A district with very few reports may appear less affected, although poor connectivity or limited participation could explain the difference. Missing data are not the same as evidence that a hazard is absent. The map must be interpreted in relation to how observations were collected.",
            "AI presents similar challenges. A generated summary can be fluent while containing invented references or incorrect geographical assumptions. You remain responsible for checking important claims against original evidence, protecting personal information and distinguishing automated suggestions from verified professional judgement.",
            "When designing a digital climate intervention, consider who cannot use the technology and how they can participate through alternative channels. Responsible innovation requires verification, privacy and meaningful human oversight. Your technical skill becomes more valuable when it is accompanied by an understanding of these limitations."
          ],
          "keyIdea": "Responsible digital climate work includes verification, inclusion and privacy.",
          "check": {
            "question": "What is a sound use of AI in a climate project?",
            "options": [
              "Publish AI-generated facts without checking them.",
              "Collect personal data because more data is always better.",
              "Use AI to support drafting or analysis, verify claims, protect data and retain human judgement."
            ],
            "answer": 2,
            "explanation": "Technology is useful when verification and responsibility remain with people."
          },
          "minutes": 12
        }
      ],
      "framingQuestion": "How can you evaluate solutions beyond their promise?"
    },
    {
      "id": "04",
      "learningObjective": "Map decision-makers and financing routes; practise reciprocal cross-regional learning and evidence-based advocacy.",
      "title": "Governance, finance & public influence",
      "summary": "Connect local evidence to institutions, budgets, policy decisions and responsible public communication.",
      "liveFocus": "Finding the decision, finance and influence points that matter",
      "assignment": {
        "title": "Policy and finance influence brief",
        "prompt": "Choose one climate-related decision or financing barrier. Map the responsible institution and influencers, use two credible sources, identify affected groups, and prepare one specific recommendation plus a short public-facing explanation.",
        "practical": "Create a decision map and one-page policy brief with two traceable sources, a specific recommendation and an Africa–Asia learning question.",
        "reviewGuide": [
          "Clarity and relevance of the problem",
          "Traceable evidence and honest limitations",
          "Feasibility, inclusion and safeguards",
          "Personal contribution and actionable next steps"
        ]
      },
      "lessons": [
        {
          "id": "04.1",
          "title": "Multi-level climate governance",
          "body": [
            "Knowing what should change is not the same as knowing who can change it. As you move into governance, you will learn to connect your climate evidence to the institutions responsible for decisions. Climate outcomes emerge through the interaction of national policies, local authorities, public services, businesses and community organisations.",
            "Consider a market repeatedly affected by flooding. Drain maintenance, land-use planning, emergency warnings and infrastructure investment may fall under different institutions. Sending the same request to every authority does not establish responsibility. You need to identify the specific decision, legal or operational mandate and implementation process in your own context.",
            "At national level, nationally determined contributions communicate countries' climate commitments under the Paris Agreement, while national adaptation planning helps organise priorities and responses. These frameworks provide important direction, but a national commitment does not necessarily identify the local office responsible for a particular service.",
            "A useful governance analysis traces the path from commitment to implementation. You may discover that a problem involves coordination, financing or enforcement rather than the absence of policy. Identifying the actual decision point enables you to make a recommendation that someone has the authority to act upon."
          ],
          "keyIdea": "Effective advocacy targets the level of government or institution that can actually act.",
          "check": {
            "question": "What should you identify before making a policy ask?",
            "options": [
              "The specific decision, responsible institution and people who influence implementation.",
              "The most senior politician.",
              "Every climate organisation in the country."
            ],
            "answer": 0,
            "explanation": "A targeted ask depends on understanding where authority and implementation actually sit."
          },
          "minutes": 12
        },
        {
          "id": "04.2",
          "title": "Climate finance from community need to investment",
          "body": [
            "Climate finance brings together the environmental case for action and the practical question of how resources are mobilised. You will encounter public budgets, grants, development finance, private investment and partnerships. These mechanisms serve different purposes and create different obligations.",
            "A community project may need initial funding for equipment but a recurring operating budget for maintenance. Borrowed finance creates repayment obligations and may not suit an intervention without a reliable revenue stream. A grant may be suitable for a pilot but provide no guarantee of long-term support.",
            "To make an informed financing decision, examine the project's costs, benefits, risks and institutional ownership. A budget should reflect realistic quantities, unit costs and ongoing expenses. It should also clarify who bears financial risk and how benefits reach the intended population.",
            "As your career develops, you may be asked to write funding proposals or evaluate investments. The essential discipline is to start from a justified climate need, establish a feasible response and then identify a financing mechanism that fits. Funding opportunities should not determine the problem you claim to solve."
          ],
          "keyIdea": "Finance is a means to deliver a justified climate action, not the starting purpose.",
          "check": {
            "question": "What comes first in a strong finance case?",
            "options": [
              "The name of a donor.",
              "A defined climate problem, affected people, feasible response, safeguards and credible costs.",
              "A promise of national scale."
            ],
            "answer": 1,
            "explanation": "Funding choices should follow a well-defined problem and responsible delivery plan."
          },
          "minutes": 12
        },
        {
          "id": "04.3",
          "title": "Evidence-based policy advocacy",
          "body": [
            "Evidence gains public value when it informs decisions. As a climate advocate, you need to translate your analysis into a recommendation that is specific enough to implement and evaluate. A general call for more climate action may express urgency without identifying what should happen next.",
            "Suppose you have documented recurrent flooding around a market. A credible policy brief would identify the responsible institution, summarise the evidence, explain whose livelihoods are affected and recommend a specific action within a realistic planning or budget window. Your recommendation should remain proportionate to what the evidence establishes.",
            "Cross-regional learning can strengthen this process. If peers in an African coastal community have confronted a similar problem, you can compare principles such as inclusive warning access or participatory drainage planning. Differences in institutions, geography and rights mean that an intervention cannot simply be transferred unchanged.",
            "Your advocacy becomes more effective when you combine technical reasoning with respectful engagement. Identify where decisions are made, invite affected people to challenge your assumptions and create a mechanism for evaluating implementation. This turns an expression of concern into an accountable public proposal."
          ],
          "keyIdea": "Timing and specificity make advocacy more actionable.",
          "check": {
            "question": "Which advocacy plan is strongest?",
            "options": [
              "Post repeatedly until someone responds.",
              "Send the same message to every institution.",
              "Match a specific recommendation and evidence to the responsible decision-maker and relevant policy window."
            ],
            "answer": 2,
            "explanation": "Effective advocacy connects evidence, decision authority and timing."
          },
          "minutes": 12
        },
        {
          "id": "04.4",
          "title": "Communicating across languages and audiences",
          "body": [
            "A climate message can be scientifically accurate and still fail its audience. As you work across Asia's diverse languages and cultures, you must consider what people understand, trust and are able to do. Communication is not simply translating a technical statement into another language.",
            "Imagine distributing a flood warning to communities with different levels of literacy and connectivity. The message needs to make the location, timing, practical action and source clear. A spoken announcement, visual guide or community network may reach people whom a written digital message does not.",
            "Professional communication preserves uncertainty without overwhelming the audience. Explain what is known, what remains uncertain and why a particular action is recommended. Review translations with competent speakers and test whether the intended meaning survives in local use.",
            "This discipline also applies to public storytelling. Obtain permission before sharing identifiable experiences, recognise the context of community accounts and avoid using dramatic imagery to imply unsupported claims. Your credibility depends as much on the integrity of your communication as on its reach."
          ],
          "keyIdea": "Accessible communication adapts meaning without sacrificing accuracy.",
          "check": {
            "question": "What is a strong multilingual communication practice?",
            "options": [
              "Use clear source text, review translations with competent speakers and test meaning with the intended audience.",
              "Translate automatically and publish immediately.",
              "Avoid local languages because climate terms are technical."
            ],
            "answer": 0,
            "explanation": "Review and audience testing help preserve meaning and reduce confusion."
          },
          "minutes": 12
        }
      ],
      "framingQuestion": "Where does your evidence meet the authority to act?"
    },
    {
      "id": "05",
      "title": "Cross-regional leadership & professional pathways",
      "summary": "Lead with cultural humility, build credible professional evidence and turn regional learning into accountable next steps.",
      "liveFocus": "Leading locally while learning across borders",
      "assignment": {
        "title": "90-day climate leadership pathway",
        "prompt": "Create a 90-day plan naming one climate issue you will continue working on, one local relationship, one regional or cross-border learning connection, one professional output, one skill to strengthen and three accountability checkpoints.",
        "practical": "Prepare a 30/60/90-day plan and one portfolio entry with relationships, skills, checkpoints, evidence and fallback options.",
        "reviewGuide": [
          "Clarity and relevance of the problem",
          "Traceable evidence and honest limitations",
          "Feasibility, inclusion and safeguards",
          "Personal contribution and actionable next steps"
        ]
      },
      "lessons": [
        {
          "id": "05.1",
          "title": "Lead with cultural humility",
          "body": [
            "As you approach the end of this programme, consider what it means to lead across borders. You have encountered climate problems that share broad characteristics but differ in their social, economic and institutional conditions. Cross-regional learning becomes valuable when you recognise those differences rather than flatten them.",
            "A coastal community in Asia and one in Africa may both prioritise accessible flood warnings. The underlying principle can travel between contexts, but language, communication infrastructure, local authority and settlement patterns influence its implementation. Understanding why an intervention works is more useful than copying its visible form.",
            "Cultural humility involves recognising the limits of your own knowledge and inviting other people to interpret their circumstances. It does not require abandoning your expertise. It requires using that expertise in dialogue with local knowledge and remaining open to evidence that challenges your assumptions.",
            "When you participate in professional exchanges, distinguish transferable mechanisms from context-dependent arrangements. A well-founded collaboration respects the knowledge of each partner, acknowledges contributions and develops questions that neither could answer as effectively alone."
          ],
          "keyIdea": "Cross-regional leadership requires curiosity without flattening differences.",
          "check": {
            "question": "What is the best way to use a case study from another country?",
            "options": [
              "Copy it because it worked there.",
              "Identify the principle, then test whether local conditions, institutions and community priorities support adaptation.",
              "Reject all ideas from elsewhere."
            ],
            "answer": 1,
            "explanation": "Transfer learning works when principles are separated from context-specific assumptions."
          },
          "minutes": 12
        },
        {
          "id": "05.2",
          "title": "Build networks with purpose",
          "body": [
            "Your professional network is not defined by the number of people who recognise your name. It is defined by the quality of relationships through which you exchange knowledge, develop skills and contribute to meaningful work. You can begin building those relationships long before you hold a formal leadership position.",
            "Think about the climate problem you have investigated during this programme. A researcher might help you interpret evidence, a community organiser might clarify practical constraints and a public-sector practitioner might explain implementation. Each relationship serves a different learning purpose, and you may also offer useful observations or research in return.",
            "A thoughtful professional approach makes your request specific and proportionate. Explain why someone's experience is relevant, what you hope to learn and how much time you are requesting. Respect their boundaries, credit their contributions and follow through on any commitment you make.",
            "Reciprocity is particularly important in cross-regional networks. Instead of assuming that mentorship is a one-way transfer of expertise, consider how peers can challenge each other's assumptions and share methods. The most durable networks are built through consistent, respectful contribution."
          ],
          "keyIdea": "Networking is stronger when it is purposeful and reciprocal.",
          "check": {
            "question": "Which outreach message is strongest?",
            "options": [
              "Please mentor me.",
              "Can you add me to your network?",
              "I valued your work on urban heat. I am developing a local heat-risk brief and would appreciate 15 minutes to ask two specific questions; I can share the resulting summary."
            ],
            "answer": 2,
            "explanation": "Specific, respectful requests make professional relationships easier to begin."
          },
          "minutes": 12
        },
        {
          "id": "05.3",
          "title": "Create a credible climate portfolio",
          "body": [
            "The assignments you have developed across this programme are more than course requirements. They are opportunities to demonstrate how you reason, communicate and approach complex climate problems. Your professional portfolio should make that competence visible through evidence rather than broad claims.",
            "A strong portfolio entry explains the problem, your role, your method, the resulting artifact and the feedback or limitations that informed your next step. If you designed an adaptation proposal but have not implemented it, describe it as a proposal. If you contributed to a team project, explain your own contribution and acknowledge collaborators.",
            "You should also distinguish outputs from outcomes. A completed policy brief demonstrates a professional capability; it does not establish that policy changed. Evidence of implementation or impact must be supported separately. This distinction protects your credibility when applying for opportunities, partnerships or further study.",
            "Before sharing your work, consider consent, confidentiality and attribution. Remove unnecessary identifying details and do not publish private feedback without permission. A carefully documented portfolio communicates not only your skills but also the professional judgement with which you exercise them."
          ],
          "keyIdea": "Credibility comes from evidence and accurate attribution.",
          "check": {
            "question": "Which portfolio entry is strongest?",
            "options": [
              "Designed a reviewed gender-responsive heat adaptation plan using three interviews and local evidence; implementation not yet started.",
              "Led transformative climate impact.",
              "Climate expert across Asia."
            ],
            "answer": 0,
            "explanation": "Specific scope and honest status make professional evidence more trustworthy."
          },
          "minutes": 12
        },
        {
          "id": "05.4",
          "title": "Turn five weeks into a longer pathway",
          "body": [
            "Your final module invites you to move from learning to sustained professional practice. Over the past five modules you have examined climate risk, unequal vulnerability, innovation, governance and leadership. These capabilities become more valuable when you apply them to a specific problem over time.",
            "A ninety-day pathway offers a practical horizon. In the first thirty days, you can refine a problem and identify evidence gaps. In the next thirty, you can develop or test a feasible response with appropriate partners and permissions. In the final thirty, you can review results, document limitations and decide whether to continue, adapt or stop.",
            "Your plan should connect one issue to a skill you want to strengthen, a local relationship, a cross-regional learning connection and a concrete professional output. Review points make it possible to adjust when resources, time or circumstances change. Ambition without a workable sequence is difficult to sustain.",
            "You do not need to wait for a title or a perfect funding opportunity to practise climate leadership. The habits you have developed—careful evidence, inclusive reasoning, collaboration and accountability—can guide the work you undertake next. Your progress will be demonstrated by what you learn, contribute and can responsibly substantiate."
          ],
          "keyIdea": "Sustainable leadership plans connect action, learning, relationships and review.",
          "check": {
            "question": "Which next step is most accountable?",
            "options": [
              "Become internationally recognised.",
              "Complete one local climate evidence output, seek feedback from two practitioners, take one action with a partner and review progress every 30 days.",
              "Join every available climate group."
            ],
            "answer": 1,
            "explanation": "Concrete actions and checkpoints create a pathway you can actually follow."
          },
          "minutes": 12
        }
      ],
      "learningObjective": "Practise cross-regional leadership, build a credible portfolio and plan an accountable 90-day pathway.",
      "framingQuestion": "How will you turn climate knowledge into a sustained professional contribution?"
    }
  ]
}
});

export function getCanopy2027Curriculum(cohortKey){
 return CANOPY_2027_CURRICULA[String(cohortKey||'')]||null;
}

export function getCanopy2027Module(cohortKey,moduleId){
 return getCanopy2027Curriculum(cohortKey)?.modules.find(m=>m.id===moduleId)||null;
}
