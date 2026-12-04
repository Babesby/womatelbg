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
            "Asia includes megacities, small islands, mountain communities, river deltas, drylands and agricultural regions. Climate risk differs across and within countries.",
            "Avoid using one regional statistic as though it describes everyone. Start with place, livelihoods and local systems.",
            "Learning objective: distinguish climate patterns from individual weather events and identify the local conditions that shape risk.",
            "Consider a hypothetical comparison between a Himalayan hillside settlement, a densely built South Asian city and a Southeast Asian river delta. Heavy rainfall may trigger slope instability in one place, overwhelm drainage in another and coincide with high river levels in a third. The same broad hazard does not imply the same response.",
            "Define hazard as the potentially damaging event, exposure as the people and assets in its path, and vulnerability as their susceptibility to harm. Adaptive capacity describes resources and abilities that help people prepare and recover. A risk portrait should describe each separately rather than combine them into an unexplained risk score.",
            "Practice: choose one neighbourhood or livelihood. Write a weather observation, a longer-term climate question and one source that could help investigate it. Identify which claim you cannot yet make."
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
          }
        },
        {
          "id": "01.2",
          "title": "Heat, water and food systems",
          "body": [
            "Extreme heat can affect health, labour, schools, transport and energy demand. Water insecurity may involve scarcity, flooding, contamination or unreliable access. Food systems connect climate to farming, fisheries, storage, markets and household costs.",
            "Look for connections rather than treating each risk as isolated. A heat event can affect power supply, water demand and food safety at the same time.",
            "Learning objective: trace cascading effects of heat and water stress through health, livelihoods and food systems.",
            "Illustrative scenario: during a prolonged hot period, outdoor workers need more rest and water, electricity demand rises, and a market without reliable refrigeration may lose perishable food. If water access is interrupted, protective measures that assume abundant clean water become less useful.",
            "Draw a chain from the initial hazard through an affected service to a household or livelihood consequence. Distinguish direct impacts from indirect ones and note where the chain depends on assumptions.",
            "Compare two possible responses, such as adjusted work schedules and improved water access. Ask which risk each addresses, who can access it, and whether it transfers a burden elsewhere."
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
          }
        },
        {
          "id": "01.3",
          "title": "Urban, rural and coastal exposure",
          "body": [
            "Dense cities can concentrate heat, flood exposure and infrastructure pressure. Rural communities may face crop, water, ecosystem and market risks. Coastal settlements can face sea-level rise, erosion, salinity and storms.",
            "Do not assume one category is automatically more vulnerable. Examine housing, income, services, ecosystems and ability to adapt.",
            "Learning objective: compare exposure and adaptive capacity in urban, rural and coastal settings.",
            "In an illustrative coastal delta, salinity can affect drinking water and crops while flooding disrupts travel. Inland farming communities may instead face uncertain rainfall and irrigation constraints. Dense urban settlements can experience heat exposure where shade, ventilation and affordable cooling are limited.",
            "Do not rank these settings using hazard alone. Consider who lives and works there, access to warnings, savings, secure housing, health services, transport and environmental buffers. An intervention suited to one setting may not fit another.",
            "Practice: construct a three-column comparison of hazard, exposure and vulnerability for two places. Add an existing coping mechanism and a practical question for further investigation."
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
          }
        },
        {
          "id": "01.4",
          "title": "Evidence from local to regional",
          "body": [
            "Combine local observations with credible national meteorological agencies, government data, peer-reviewed studies and reputable regional or international sources.",
            "Check the geography and time period before using a statistic. Evidence from another country may offer a comparison, but it is not proof of your local condition.",
            "Learning objective: evaluate whether evidence is appropriate for a local climate claim.",
            "The IPCC Asia chapter is useful for understanding regional patterns and uncertainty. A national meteorological service may provide historical observations, while a municipal flood map can help investigate neighbourhood exposure. Each source answers a different question.",
            "A credible claim records the geographic boundary, observation period, definition of the measure, source and limitations. A single interview documents experience, not population prevalence; a climate projection is conditional on assumptions, not an exact prediction of next year's weather.",
            "Practice: prepare an evidence log with claim, source, date, location and limitation. Write one sentence separating what you observed from what your evidence supports."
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
          }
        }
      ]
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
            "Climate stress can increase time spent collecting water, caring for family members, managing food shortages or recovering from disasters. Paid work can also become more dangerous under heat, flood or poor air quality.",
            "Ask who absorbs extra work when systems fail and whether an adaptation reduces or shifts that burden.",
            "Learning objective: identify how an adaptation changes paid work, unpaid care and control over resources.",
            "Illustrative scenario: a new community water point reduces travel distance but operates only during hours when caregivers are occupied. A household benefit on paper may coexist with lost income or added responsibilities for particular family members.",
            "Use an intersectional analysis: ask how gender interacts with age, disability, employment, income, migration status and household responsibilities. Do not assume every woman experiences the same constraints or lacks agency.",
            "Practice: compare a proposed intervention before and after implementation using time, safety, income and decision-making indicators. Ask who gains and who might bear a new cost."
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
          }
        },
        {
          "id": "02.2",
          "title": "Mobility, migration and safety",
          "body": [
            "Climate risks can affect how people move for work, education, safety or survival. Migration may be temporary, seasonal, planned or forced by interacting pressures.",
            "Avoid describing migrants as a single vulnerable group. Examine legal status, income, networks, gender, safety and access to services.",
            "Learning objective: distinguish mobility as an adaptation option from involuntary displacement and assess associated safeguards.",
            "Imagine a household in a flood-prone agricultural area whose members consider seasonal work in another district. Their decision may involve crop losses, wages, family networks, debt, education and access to housing. Climate stress is one possible influence rather than a complete explanation.",
            "Assess access to documents, safe accommodation, health services, employment protections and social support. People unable to move may also face significant risk. Avoid treating relocation as a universal solution.",
            "Practice: compare staying, temporary mobility and relocation for a hypothetical household. Identify uncertainties and what support would be necessary for a genuinely informed choice."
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
          }
        },
        {
          "id": "02.3",
          "title": "Health, heat and clean air",
          "body": [
            "Heat, air pollution, vector-borne disease and disaster disruption can affect health differently across age, occupation, housing and access to care.",
            "Health adaptation can include early warning, shaded work practices, cooling access, cleaner transport, public information and stronger services.",
            "Learning objective: design health protection for people with different exposure and access to services.",
            "Consider a hypothetical heat alert in a city where outdoor vendors, delivery workers, older residents and people with chronic conditions have different needs. A warning delivered only through smartphones or advice to purchase private cooling may miss people who need support most.",
            "Distinguish climate-related heat from other environmental health hazards such as particulate air pollution. They can interact but require evidence and measures appropriate to each hazard.",
            "Practice: propose a layered response combining accessible warning messages, practical workplace protections and referral information from local health authorities. Identify who would maintain each measure and how access would be assessed."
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
          }
        },
        {
          "id": "02.4",
          "title": "Finance-ready adaptation thinking",
          "body": [
            "A fundable adaptation idea needs a defined risk, affected population, plausible action, evidence, delivery plan, safeguards, budget logic and way to monitor results.",
            "Funding language should not replace community logic. Start with the problem and people, then show how resources would support a responsible response.",
            "Learning objective: develop a defensible adaptation concept with realistic costs and safeguards.",
            "Suppose a local association proposes shaded waiting areas and drinking-water access for an exposed market. Describe the exposure and affected groups, obtain site permission, estimate installation and maintenance costs, and identify who would manage the facilities.",
            "A simple logic chain connects resources to activities, outputs and outcomes. Installing shade is an output; improved access to shade is a plausible immediate outcome. Health improvement requires appropriate evidence and cannot simply be assumed.",
            "Practice: compare two adaptation options using cost, accessibility, maintenance, risk reduction and unintended impacts. Explain your preferred option and a limitation of the comparison."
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
          }
        }
      ]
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
            "A climate innovation can be a service, financing model, community practice, policy process, business model or technology.",
            "The test is whether it improves a climate-related outcome in a way people can use, maintain and govern responsibly.",
            "Learning objective: evaluate innovation against local needs, feasibility and accountability.",
            "An illustrative agricultural district could respond to uncertain irrigation through a shared scheduling agreement, repaired canals, low-cost monitoring or a new digital service. Innovation may be institutional or social rather than technological.",
            "Compare the options using effectiveness, cost, local skills, accessibility, maintenance, ownership and unintended effects. A pilot should test a clearly stated uncertainty before a larger investment.",
            "Practice: identify a locally relevant solution and its non-technical alternative. Explain why one might be more suitable and which evidence would change your decision."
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
          }
        },
        {
          "id": "03.2",
          "title": "Green mobility in Asian cities and towns",
          "body": [
            "Mobility solutions can include public transport, safe walking and cycling, electrification, shared mobility, logistics efficiency and land-use changes.",
            "Evaluate infrastructure, electricity mix, affordability, safety, disability access, maintenance and who benefits.",
            "Learning objective: distinguish transport-system emissions from accessibility and evaluate both together.",
            "Imagine a town considering cleaner buses, improved pedestrian access and electric private vehicles. The options may affect emissions, journey cost, congestion, safety and access differently. Electrification's lifecycle impacts also depend on power supply and vehicle production.",
            "Evaluate who can afford the service, whether routes reach workplaces and schools, and whether stops are accessible and safe. Compare alternatives using the same boundaries rather than tailpipe emissions alone.",
            "Practice: sketch a short journey and identify a barrier to lower-carbon travel. Propose one feasible change, one responsible institution and a measurable indicator."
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
          }
        },
        {
          "id": "03.3",
          "title": "Food, agriculture and nature-based solutions",
          "body": [
            "Climate-resilient agriculture, fisheries, mangrove restoration, urban greening and watershed protection can support adaptation and mitigation when ecological and community conditions fit.",
            "Nature-based does not automatically mean harmless. Check land rights, biodiversity, maintenance, livelihoods and long-term stewardship.",
            "Learning objective: assess climate-smart food systems and nature-based solutions without overlooking ecology and rights.",
            "Illustrative delta scenario: farmers consider changes in crop varieties, drainage and water-sharing while nearby communities explore coastal habitat restoration. A solution that benefits one livelihood could alter water availability or access for another.",
            "Climate-smart agriculture considers productivity, adaptation and mitigation where feasible; these objectives can involve trade-offs. Ecosystem restoration should examine hydrology, native species, land tenure, livelihood access and ongoing stewardship rather than count seedlings alone.",
            "Practice: compare a farm-level adaptation and an ecosystem-based intervention. Identify expected benefits, possible harms, responsible actors and evidence of success beyond installation."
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
          }
        },
        {
          "id": "03.4",
          "title": "Digital and AI tools with judgement",
          "body": [
            "Digital mapping, messaging, sensing and AI can support climate work, but tools can reproduce poor data, exclude low-connectivity users or create privacy risks.",
            "Use technology to support judgement, not replace it. Verify outputs and keep a non-digital path where possible.",
            "Learning objective: use digital tools responsibly and recognise limits in data coverage and automated interpretation.",
            "A community flood map may combine satellite imagery, public records and voluntary local observations. Areas with fewer reports may reflect limited connectivity rather than lower risk. AI-generated explanations can also invent sources or misinterpret the geography.",
            "Collect only information needed for the stated purpose. Avoid publishing identifiable household locations or sensitive photographs without appropriate permission. Confirm claims against original sources and provide an offline or low-bandwidth alternative.",
            "Practice: design a verification checklist for a climate map or AI-assisted message. Include source provenance, date, geographic coverage, uncertainty, privacy and a human review step."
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
          }
        }
      ]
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
            "Climate decisions may sit across city, provincial, state, national and regional institutions. Responsibilities can overlap, especially for water, land, energy, transport and disaster risk.",
            "Trace the decision you care about rather than assuming the national ministry controls every outcome.",
            "Learning objective: connect a community concern to the institution and decision process that can address it.",
            "Consider a hypothetical flood-prone market. Drainage maintenance may sit with a municipal authority, land-use approval with a planning body and flood warnings with a disaster agency. Exact mandates differ across jurisdictions and must be verified locally.",
            "Distinguish national climate commitments from implementation authority. An NDC describes a country's contribution under the Paris Agreement; national adaptation planning helps organise adaptation priorities. Neither automatically identifies the office responsible for a specific local service.",
            "Practice: map one decision, its formal decision-maker, affected people, implementation partners and an entry point for engagement. Mark unverified responsibilities as questions."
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
          }
        },
        {
          "id": "04.2",
          "title": "Climate finance from community need to investment",
          "body": [
            "Climate finance can come from public budgets, development finance, grants, philanthropy, businesses and blended mechanisms. Different sources expect different evidence and risk management.",
            "A community need should not be distorted simply to fit a funding call. Build a credible case first, then identify financing that fits.",
            "Learning objective: distinguish financing mechanisms and evaluate whether funding fits the proposed action.",
            "A hypothetical local resilience project might need a grant for initial equipment, a public operating budget for recurring maintenance or a partnership for training. Borrowed finance introduces repayment obligations and may be unsuitable where benefits do not generate revenue.",
            "Build a transparent budget with quantities, unit costs, recurring expenses, permissions and a responsible owner. Explain who benefits, who pays and how maintenance continues after initial funding ends.",
            "Practice: prepare a small illustrative budget and compare two possible funding routes. State which assumptions need confirmation and avoid presenting an unapproved funding opportunity as guaranteed."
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
          }
        },
        {
          "id": "04.3",
          "title": "Evidence-based policy advocacy",
          "body": [
            "Policy influence can include consultation responses, briefs, public hearings, coalitions, community evidence and direct engagement.",
            "Use respectful, verifiable claims and understand the policy window: budget cycles, planning periods, elections, consultations or implementation reviews.",
            "Learning objective: prepare a focused recommendation and exchange lessons across regions without copying context-dependent solutions.",
            "Imagine peers in an Asian coastal district and an African coastal community comparing flooding and livelihood disruption. Both can discuss warning access, drainage and community participation, but local land rights, government mandates and hazard patterns may differ.",
            "Use a reciprocal exchange: share one locally grounded observation, invite the other participant's interpretation, identify a transferable principle and describe one adaptation needed before using it elsewhere. Do not claim that a proposed partnership or field activity has already occurred.",
            "Practice: write a brief naming the responsible institution, evidence, proposed action, implementation window and one cross-regional learning question. Explain how community feedback could change the recommendation."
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
          }
        },
        {
          "id": "04.4",
          "title": "Communicating across languages and audiences",
          "body": [
            "Asia’s linguistic diversity means climate communication may need translation, local terminology and different formats for different audiences.",
            "Translation is not only replacing words. Test whether examples, metaphors, technical terms and calls to action make sense in context.",
            "Learning objective: communicate an evidence-based public request across languages, literacy levels and community contexts.",
            "A flood-warning message may need a plain-language version, a local-language recording and a visual format. Test whether the audience understands the location, action, timing and source; avoid assuming that translation alone ensures accessibility.",
            "For an Africa–Asia learning exchange, invite peers to explain the local meaning of technical terms and compare what their audiences need. Obtain permission before sharing identifiable stories or images, and do not equate participation with endorsement.",
            "Practice: write a concise public message with one verified claim, one practical action and its source. Ask a competent speaker or intended reader to review meaning where possible; document unresolved uncertainties."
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
          }
        }
      ]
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
            "Regional programmes create opportunities to learn across countries, but comparison can become shallow when one context is treated as the model for another.",
            "Ask before assuming. Name what is transferable, what depends on institutions or culture, and what you still need to understand.",
            "Learning objective: evaluate whether a climate solution can transfer across regions.",
            "Consider a hypothetical Asian delta and African coastal community comparing flood warnings. The principle of accessible warning may transfer, while language, infrastructure and institutions require local adaptation.",
            "Use a transfer checklist: problem, mechanism, enabling conditions, affected people, risks and evidence. Invite local partners to challenge assumptions.",
            "Practice: select a case from another region and explain what you would retain, adapt or reject, with reasons and a question for partners."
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
          }
        },
        {
          "id": "05.2",
          "title": "Build networks with purpose",
          "body": [
            "A useful professional network is not the largest contact list. It includes people who can exchange knowledge, challenge your thinking, open collaboration and support accountability.",
            "Approach relationships with reciprocity: be clear about what you are asking and what you can contribute.",
            "Learning objective: develop purposeful, reciprocal professional connections.",
            "Map three relationships: a technical practitioner, a person connected to the community and someone who understands implementation or policy. Identify what each can teach and what you can offer.",
            "A respectful request states the topic, specific question and reasonable time commitment. Respect refusals and obtain permission before sharing contact details.",
            "Practice: draft one outreach message, set a follow-up date and name a learning question. A draft is not evidence of an existing partnership."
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
          }
        },
        {
          "id": "05.3",
          "title": "Create a credible climate portfolio",
          "body": [
            "Your portfolio should show evidence of thinking and action: reviewed briefs, project designs, communication work, research, presentations or documented community contributions.",
            "State what you personally did, what was collaborative and what result was actually observed.",
            "Learning objective: create an evidence-based professional portfolio.",
            "Organise each entry around context, personal role, method, artifact, feedback and limitations. Distinguish a proposal from implementation and verified outcomes.",
            "Credit collaborators and sources, protect interview data and obtain permission before publishing photographs or private feedback. Use redacted or reviewer-only documents where appropriate.",
            "Practice: prepare one portfolio entry showing personal contribution, evidence and one improvement prompted by feedback."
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
          }
        },
        {
          "id": "05.4",
          "title": "Turn five weeks into a longer pathway",
          "body": [
            "Programmes end; leadership practice should continue. Decide what you will deepen, who will hold you accountable and what evidence you want to create next.",
            "A 90-day plan should be ambitious enough to matter and small enough to execute alongside work, study and care responsibilities.",
            "Learning objective: prepare a realistic 90-day leadership plan.",
            "Days 1–30: refine a problem and seek feedback. Days 31–60: prepare or test a bounded action with permission. Days 61–90: review evidence and decide whether to adapt, continue or stop.",
            "Identify one skill, a local relationship, a cross-regional learning connection and a tangible output. Include a fallback if resources or availability change.",
            "Practice: create a 30/60/90-day table with actions, evidence, resources and review dates. Define success through verifiable progress."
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
          }
        }
      ],
      "learningObjective": "Practise cross-regional leadership, build a credible portfolio and plan an accountable 90-day pathway."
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
