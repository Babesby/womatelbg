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
            "Welcome. Before we touch a single definition, I want you to picture three places.",
            "The first is a hillside village in the Himalayas. Houses cling to a slope, and the only road is a thin ribbon cut into the mountain. The second is a crowded city in South Asia, with narrow lanes, tightly packed buildings and drains that were designed decades ago for a much smaller population. The third is a river delta in Southeast Asia, flat as a table, where farms, fishing villages and rice paddies all sit barely above the water.",
            "Now imagine the same thing happens in all three places on the same day: **heavy rain.**",
            "Would the outcome be the same? Of course not. And that is exactly what this lesson is about.",
            "### 1. Why one statistic never tells the whole story",
            "Asia is enormous and wildly varied. It holds megacities, tiny island communities, mountain villages, river deltas, deserts and vast farming regions. When someone says \"Asia faces rising climate risk,\" that sentence is true, but it is also almost useless on its own. It's like saying \"food is nutritious.\" Which food? For whom? Eaten how?",
            "So here is your first rule as a climate thinker: **never use one regional number as if it describes everyone.** A statistic about \"Asia\" can hide the fact that a fisher on a low island and an office worker in a high-rise face completely different futures. Start with the *place*, then the *livelihoods*, then the *local systems* people depend on. Only after that do you zoom out and compare.",
            "### 2. Weather versus climate",
            "You've probably heard these two words used as if they mean the same thing. They don't, and mixing them up is one of the most common mistakes in climate discussions.",
            "**Weather** is what happens on a given day or week. It rained heavily this morning. It was 38°C yesterday. A storm hit last night.",
            "**Climate** is the long-term pattern of weather in a place, usually measured over decades. It answers questions like: How often does heavy rain happen here? Are the monsoon seasons shifting? Are hot days becoming more frequent than they were thirty years ago?",
            "A helpful way to remember it: **weather is your mood, climate is your personality.** Someone can be in a bad mood one day without being a grumpy person. In the same way, one flood does not prove a climate trend, and one cool summer does not disprove climate change. To make claims about climate, you need a long record, not a single event.",
            "### 3. The three building blocks of risk",
            "Here is the framework you'll use throughout this course. Risk is not just \"something bad might happen.\" It is made of three separate ingredients.",
            "**01. Hazard** is the potentially damaging event itself: a flood, a heatwave, a cyclone, a drought, a landslide. The hazard is the *thing that could cause harm.*",
            "**02. Exposure** is who and what is in the path of that hazard. People, homes, schools, farmland, roads, power stations. If a flood happens in an empty field, the hazard is real but the exposure is low.",
            "**03. Vulnerability** is how easily those exposed people or assets can be harmed. Two families may live on the same flooded street, yet one has a second floor, savings and insurance, while the other has a single room, no savings and a job that disappears if they can't travel. Same hazard, similar exposure, very different harm.",
            "There is a fourth idea that sits alongside these: **adaptive capacity.** This is the set of resources, skills and support that help people prepare for hazards and recover afterward. Think early warning systems, community networks, access to credit, good governance, knowledge passed between generations.",
            "#### Why keep them separate?",
            "It is tempting to blend everything into one tidy \"risk score.\" Don't. A score can hide the *reason* behind the risk, and the reason is what tells you what to do. If a community is at risk because of poor drainage, the response may involve infrastructure. If it's because people have no savings to recover, the response looks very different. A single number can't tell you which problem you're solving.",
            "### 4. Back to our three places",
            "Let's return to the opening picture with these tools in hand.",
            "In the **Himalayan hillside**, heavy rain soaks the soil and can trigger a landslide. The hazard works through slope instability.",
            "In the **crowded city**, the same rain overwhelms drains and floods streets. The hazard works through drainage failure.",
            "In the **river delta**, the rain arrives just as the river is already high, so water has nowhere to go. The hazard works through timing and overlapping water sources.",
            "One broad hazard, three completely different mechanisms, and therefore three different responses. A slope-stabilising solution is no help in the delta, and a drainage upgrade alone won't necessarily stop a landslide. This is why understanding the local picture comes before recommending anything.",
            "### 5. Your practice task",
            "Now it's your turn. Choose **one neighbourhood or one livelihood.** It could be a market trader in your city, rice farmers in a nearby district, or the street where you grew up. Then write three things:",
            "1. **A weather observation.** Something specific you can describe, such as \"Last July, the road outside the market flooded for two days.\"\n2. **A longer-term climate question.** For example, \"Are heavy rain events here becoming more frequent over the past thirty years?\"\n3. **One source that could help investigate it.** This might be a national meteorological service, a university study, local government records or interviews with long-time residents.",
            "Then add the most important step: **name one claim you cannot yet make.** Maybe you can't yet say the flooding is getting worse, because you only have one year of observations. Knowing what you *don't* know yet is the mark of a careful thinker, not a weak one."
          ],
          "keyIdea": "Recognise diversity before you draw comparisons. Climate risk in Asia is not one story. It's thousands of local stories, and your job is to learn to read each one properly before you start comparing them.",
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
          "minutes": 15,
          "richBody": true
        },
        {
          "id": "01.2",
          "title": "Heat, water and food systems",
          "body": [
            "Welcome back. Last lesson, you learned to separate hazard, exposure and vulnerability. This lesson we apply those tools to something trickier: what happens when risks don't stay in their lane.",
            "### 1. A hot week in Jacobabad",
            "Picture Jacobabad, in Sindh, Pakistan, a place known for extreme heat. In this illustrative scenario, it's the third week of a May heatwave. Daytime temperatures hover around 48°C, and the nights barely cool down. The characters and sequence below are fictional, designed to help you examine connected risks.",
            "At 6 a.m., a construction worker named Arif starts his shift. By noon he's dizzy. He's drinking water, but he's sweating heavily, and his contractor won't allow long breaks because the project is behind schedule.",
            "Across town, electricity demand climbs. Every household with a fan or cooler runs it all day. Pakistan has experienced scheduled electricity outages, known as load-shedding, and in extreme heat the strain can make supply less reliable.",
            "At the main bazaar, a vegetable seller named Mrs. Devi has no refrigeration. Her tomatoes and greens were fresh at dawn. By late afternoon they're soft and spoiling. She sells what she can at a discount and throws the rest away.",
            "Then, on day four, the water supply is interrupted. The pumps need electricity, and the electricity is failing.",
            "Notice what happened. We started with **one hazard**, and within days it touched health, work, power, food and water. Nobody planned for those to collide. They simply share the same underlying systems. That is the whole lesson in miniature.",
            "### 2. Heat is not just \"feeling hot\"",
            "It's easy to think of heat as discomfort. It is actually a hazard that reaches into daily life through several channels.",
            "**Health.** Heat exhaustion and heatstroke are the obvious risks, but heat also worsens existing conditions such as heart and kidney disease. Older adults, young children, pregnant women and people with chronic illness may be especially vulnerable.",
            "**Labour.** Outdoor workers, such as construction crews, farmers, street vendors and delivery riders, can experience high exposure. When it's too hot to work safely, they may lose income by stopping or risk their health by continuing. That is a painful choice, and savings can give people more options.",
            "**Schools.** Poorly ventilated classrooms make learning hard, and students may stay home altogether.",
            "**Transport.** Heat strains vehicles, can damage road and rail surfaces, and makes waiting at a bus stop genuinely risky.",
            "**Energy demand.** Cooling needs spike, putting pressure on the grid exactly when people depend on it most.",
            "Each of these connects to a *service or system*, not just a personal experience. Hold onto that distinction, because it's what lets us trace cascades.",
            "### 3. Water insecurity has more faces than \"not enough water\"",
            "A common mistake is assuming water risk means drought. In reality, it shows up in four different ways:",
            "**Scarcity.** There isn't enough water, perhaps because rainfall has dropped or groundwater is drawn down faster than it refills.",
            "**Flooding.** Too much water at once, damaging homes and crops and overwhelming sanitation. Sindh knows this well: the Indus basin has seen devastating floods, a reminder that the same province can face heat, drought and flood in different seasons.",
            "**Contamination.** Water is present but unsafe, as when floodwater mixes with sewage.",
            "**Unreliable access.** Water exists in the system but doesn't reliably reach people. It might run for only a few hours a day, or stop when pumps lose power.",
            "This matters because each needs a different solution. A reservoir alone does nothing for contaminated pipes, and a water-saving campaign won't help a household whose tap is dry because of a power cut.",
            "Now connect it to heat. In extreme heat people need *more* water for drinking, cooling, washing and keeping food safe. Heat doesn't just coincide with water stress. It raises demand while supply is under pressure.",
            "### 4. Food systems: the long chain behind your dinner",
            "A \"food system\" is everything between a seed and a meal: farming, fisheries, storage, transport, markets and the price a household finally pays.",
            "- **On the farm,** heat can cut yields, stress livestock and dry out soil. Warmer water also holds less oxygen, affecting fisheries.\n- **In storage and transport,** heat speeds spoilage. Grain stored in hot, humid conditions can grow mould, and vegetables and fish can spoil quickly without suitable cooling.\n- **At the market,** sellers like Mrs. Devi absorb the losses when produce goes bad.\n- **At home,** reduced supply and higher spoilage can push prices up. Poorer households often spend a bigger share of income on food, so they feel it most.",
            "That's why climate and food can't be separated. A heatwave in a farming district can raise vegetable prices in a city hundreds of kilometres away.",
            "### 5. Cascades: how one hazard becomes many problems",
            "A **cascading effect** is when one event triggers a second, which triggers a third. Let's build the chain for Jacobabad.",
            "**Hazard:** prolonged extreme heatwave",
            "**↓ Affected service:** electricity demand surges and the grid becomes unreliable",
            "**↓ Secondary effect:** water pumps lose power and supply is interrupted",
            "**↓ Household or livelihood consequence:** families lack safe water on the hottest days, while Mrs. Devi loses her stock",
            "#### Direct versus indirect impacts",
            "A **direct impact** comes straight from the hazard. Arif's heat-related illness is direct: the heat acted on his body.",
            "An **indirect impact** travels through other systems first. The water cut is indirect: heat didn't stop the taps, it worked through the electricity system.",
            "Separating them matters because indirect impacts are the ones most often missed, and they're often where you can break the chain.",
            "#### Where does the chain rely on assumptions?",
            "Every chain has weak links. Ours assumed:",
            "- The water pumps depend on grid electricity, when some may have generators or solar.\n- The bazaar has no cold storage, when some traders may have it.\n- Households have no stored water, when many keep tanks or containers.",
            "Turn each into a research question. Ask the local water utility about pump power sources, talk to bazaar traders about cold storage, and check household surveys for water storage. For temperature records, start with the Pakistan Meteorological Department. A chain you can't test is a story, not a finding.",
            "### 6. Comparing two responses",
            "Suppose the local authorities can pursue one of two responses.",
            "**Option A: Adjusted work schedules.** Outdoor work shifts to early morning and evening, with a long midday break.",
            "**Option B: Improved water access.** Public drinking points are installed, with backup power for pumps.",
            "Ask three questions of each.",
            "**Which risk does it address?** Option A targets heat exposure for workers. Option B targets water interruption and, indirectly, hydration and hygiene.",
            "**Who can access it?** Schedules help formal workers whose employers cooperate, but a daily-wage labourer paid by the hour may lose income. Public water points help everyone nearby, but only if they are close, working and open to all, including women, who may face restrictions on moving through public spaces.",
            "**Does it transfer a burden elsewhere?** Evening work may shift the burden onto families, childcare and safety after dark. Backup power for pumps may raise fuel costs, depending on the source of power.",
            "Neither option is universally \"right.\" The skill is asking these questions *before* choosing.",
            "### 7. Your practice task",
            "Build a chain for Jacobabad or another place you know.",
            "1. Start with a **hazard**.\n2. Move through **one affected service** (power, water, transport, storage).\n3. End at a **household or livelihood consequence**.\n4. Label each step **direct** or **indirect**.\n5. Write **one assumption** the chain depends on, and how you'd check it.",
            "### 8. Warm-up for the Truth / Myth challenge",
            "For each statement, check three things:",
            "- Does it treat one risk as isolated? That's a red flag.\n- Does it use absolutes like \"always\" or \"never\"?\n- Does it confuse direct and indirect effects?",
            "Quick practice:",
            "1. *\"A heatwave in Jacobabad would only affect people's health.\"* **Myth.** It reaches work, power, water and food too.\n2. *\"Water insecurity always means there isn't enough water.\"* **Myth.** It can also mean flooding, contamination or unreliable access.\n3. *\"A water cut caused by a power failure during a heatwave is an indirect impact.\"* **Truth.** The heat acted through the electricity system.",
            "When you're ready, start the challenge below."
          ],
          "keyIdea": "Climate risks interact through the systems people depend on every day. Study the connections between heat, water and food, because that's where surprises, and solutions, tend to hide.",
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
          "minutes": 20,
          "richBody": true
        },
        {
          "id": "01.3",
          "title": "Urban, rural and coastal exposure",
          "body": [
            "Last lesson, you followed one heatwave as it spread through power, water and food. This time we zoom out and ask a different question: does *where* you live change the kind of risk you face?",
            "It does, but not in the simple way you might expect. By the end, you'll see why \"which place is most at risk?\" is usually the wrong question.",
            "### 1. Three places, one rainy season",
            "Start with three illustrative snapshots.",
            "In **Karachi**, a densely built city, the pre-monsoon heat settles between concrete buildings that hold warmth long after sunset. Some families live in cramped homes with little shade and no air conditioning. When heavy rain arrives, overwhelmed drains can turn streets into rivers.",
            "In **inland Punjab**, a farming family waits for rain that is late again. Their wheat and cotton depend on canal water, and when the canals run low, nobody can say when the next delivery will come.",
            "In the **Indus delta**, near the Sindh coast, a fishing family watches the shoreline change. Their well water has turned slightly salty, the soil is harder to farm, and storm surges are a worry every cyclone season.",
            "Three settings, three very different problems. Let's pull them apart.",
            "### 2. Dense cities: risk packed close together",
            "Cities concentrate people, buildings and infrastructure in a small space. That concentration creates its own risks.",
            "**Heat.** Cities are often hotter than the countryside around them, a pattern called the **urban heat island effect**. Concrete and asphalt absorb heat by day and release it at night, and without trees or open space there is little cooling relief.",
            "**Flooding.** Paved surfaces stop much of the rain soaking into the ground, so water runs off fast. If drains are old, blocked or too small, streets flood quickly.",
            "**Infrastructure pressure.** Power, water, transport and healthcare all serve huge populations. When one fails, many people feel it at once.",
            "But cities also have potential strengths. Hospitals may be closer, warnings may spread faster, jobs may be more varied, and emergency services may be easier to reach. Keep that in mind, because it complicates any simple ranking.",
            "### 3. Rural communities: risk tied to land and livelihoods",
            "In rural areas, people's income and food often come directly from the environment around them.",
            "**Crops.** Late rains, heat stress or pests can wipe out a season's income in one go.",
            "**Water.** Farmers depend on rainfall, rivers, canals or groundwater. If irrigation is unreliable, planning becomes guesswork.",
            "**Ecosystems.** Forests, wetlands, grazing land and soil health support livelihoods, and they can degrade under pressure.",
            "**Markets.** Even a good harvest can lose value if roads flood, storage is poor or prices collapse.",
            "Rural life brings strengths too: strong community ties, shared knowledge of the land, and sometimes more food and water self-reliance. But services like clinics, schools and early warning can be far away.",
            "### 4. Coastal settlements: where land meets a changing sea",
            "Coastal communities live at the edge of several overlapping hazards.",
            "**Sea-level rise.** Higher seas can bring more frequent flooding, especially at high tide.",
            "**Erosion.** Waves and storms strip away land, sometimes taking homes, roads and farmland with them.",
            "**Salinity.** Salt water can push into rivers, soil and groundwater. This can be a slow, quiet hazard: it can ruin drinking water and make crops fail without any dramatic event.",
            "**Storms.** Cyclones and surges bring sudden, severe damage.",
            "Notice how gradual salinity changes differ from a storm. One may develop over years, the other in hours. A good analyst looks for both the slow pressures and the sudden shocks.",
            "### 5. Why ranking by hazard alone fails",
            "Here is the trap. It's tempting to say, \"The coast faces the worst hazards, so coastal people are the most vulnerable.\" But hazard is only one of the three building blocks you learned in Lesson 1.",
            "Think about two families facing the same flood.",
            "One lives in a concrete, raised house. They have savings, a phone that receives warnings, and a hospital twenty minutes away. The other lives in a low, mud-walled home, has no savings, hears about the flood only when water arrives, and is far from any clinic.",
            "Same hazard, very different outcomes. What separates them is not the weather. It is the factors below.",
            "- **Housing.** Is it secure, well built and legally theirs?\n- **Income.** Is it stable, or does one bad week erase it?\n- **Services.** Are health care, clean water, power and transport reliable?\n- **Ecosystems.** Do mangroves, wetlands or forests act as natural buffers?\n- **Warnings.** Do people hear about danger in time, and in a form they can act on?\n- **Ability to adapt.** Do people have the money, skills, networks and support to change what they do?",
            "This last point is **adaptive capacity**, and it can differ enormously *within* a single city, village or coastline. A wealthy neighbourhood and an informal settlement in the same city may have almost nothing in common when it comes to risk.",
            "So do not assume any category is automatically more vulnerable. Urban does not mean safe, rural does not mean resilient, and coastal does not mean doomed. Examine the specifics.",
            "### 6. Why interventions don't copy and paste",
            "This has a practical consequence. A solution that works in one setting can fail in another.",
            "- Planting trees and building shaded public spaces helps a hot city, but does little for salty drinking water in a delta.\n- Better canal scheduling helps inland farmers, but does nothing for a coastal village facing surges.\n- Raised shelters help in a cyclone zone, but they don't fix a city's blocked drains.",
            "The lesson is simple. Start by understanding the local problem, then choose the response. Don't pick a famous solution and go looking for somewhere to apply it.",
            "### 7. Your practice task",
            "Build a **three-column comparison** for two places. Choose any two, for example a city neighbourhood and a farming village, or Karachi and the Indus delta.",
            "| Place | Hazard | Exposure | Vulnerability |\n| --- | --- | --- | --- |\n| Place 1 | | | |\n| Place 2 | | | |",
            "Then add two more things for each place:",
            "1. **One existing coping mechanism.** What do people already do to manage the risk? Examples include storing water, shifting planting dates, using mosques or schools as shelters, or relying on neighbours for support.\n2. **One practical question for further investigation.** Something you could actually research, such as \"How many households in this neighbourhood have access to a working flood warning?\"",
            "Keep each cell specific. \"Flooding\" is a weak entry. \"Street flooding during heavy monsoon rain, where drains are blocked with waste\" is a stronger one if the drainage condition has been verified."
          ],
          "keyIdea": "Exposure is shaped by where people live and the systems they rely on. Hazard tells you what might happen. Exposure and vulnerability tell you who will be hurt, and why.",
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
          "minutes": 18,
          "richBody": true
        },
        {
          "id": "01.4",
          "title": "Evidence from local to regional",
          "body": [
            "So far you've learned to describe risk. Now comes the harder skill: knowing whether you're allowed to say something. Anyone can claim \"flooding here is getting worse.\" A good analyst asks, *what would I need to show before anyone should believe that?*",
            "### 1. A claim that sounds right",
            "Imagine a friend tells you: \"Karachi's rainfall is getting heavier every year. I read that Asia is seeing more extreme rain.\"",
            "It sounds reasonable, and it might even be true. But look at what happened. A **regional** pattern (Asia) was used to support a **local** claim (Karachi), and \"heavier every year\" was never defined. Heavier than when? Measured where? By whose records?",
            "Most bad climate arguments aren't lies. They are good evidence pointed at the wrong target.",
            "### 2. Different sources answer different questions",
            "No single source can do everything. Think of them as tools in a toolbox.",
            "**The IPCC Asia chapter.** This is a synthesis of research across the whole continent. It's excellent for understanding regional patterns and, importantly, how *uncertain* each finding is. It will not tell you what happened on your street.",
            "**A national meteorological service.** In Pakistan that's the Pakistan Meteorological Department; in India, the India Meteorological Department. These hold historical observations from weather stations, which is what you need for questions like \"how has rainfall at this station changed over forty years?\"",
            "**Government data.** Census figures, household surveys, health records and agricultural statistics tell you who lives where and what they depend on. That's your exposure and vulnerability evidence.",
            "**Peer-reviewed studies.** Research that other experts have checked before publication. Useful for explaining *why* something happens and for studies of a specific city or river basin.",
            "**A municipal flood map.** This can show which neighbourhoods have flooded or are likely to. It answers a question the IPCC never could: *which streets?*",
            "**Local observation.** Interviews, photographs, community records. They capture lived experience and often notice things data hasn't recorded yet.",
            "Each answers a different question. The skill is matching the source to the claim.",
            "### 3. Check before you borrow a statistic",
            "Before you use any number, run it through two quick checks.",
            "**Geography.** Does the statistic cover the place you're talking about? A figure for \"South Asia\" is not a figure for Jacobabad. Evidence from another country can be a useful comparison, since it may suggest what to look for, but it is not proof of your local condition.",
            "**Time period.** When was it measured? A flood record from 1990 to 2000 cannot directly establish what happened in the last five years. And a trend over three years is generally too short to establish a long-term climate trend; you'll remember from Lesson 1 that climate is usually assessed over decades.",
            "Also check **the definition**. \"Extreme rainfall\" might mean the heaviest single day, the wettest week, or anything above a threshold. Two studies can use the same words and measure different things.",
            "### 4. What makes a claim credible",
            "A credible claim carries five labels. If one is missing, the claim is weaker than it sounds.",
            "1. **Geographic boundary.** Exactly where? A district, a city, a river basin?\n2. **Observation period.** Which years or months?\n3. **Definition of the measure.** What counted as \"heavy rain\" or \"flood\"?\n4. **Source.** Who produced it, and can someone else find it?\n5. **Limitations.** What can't this evidence tell us?",
            "Compare two illustrative versions, not actual station findings:",
            "*Weak:* \"Floods are getting worse in the city.\"",
            "*Stronger:* \"At the Karachi station, the number of days above a stated rainfall threshold changed between 1990 and 2020, according to national meteorological records. The record covers one station, so it can't describe flooding in every neighbourhood.\"",
            "The second is less dramatic, but with the threshold, actual data and source supplied, you can check it, defend it and build on it.",
            "### 5. Two traps to avoid",
            "**Mistaking an interview for a statistic.** Suppose a shopkeeper tells you the street floods more than it did ten years ago. That's valuable. It documents real experience and may point you toward something worth investigating. But one interview shows what *one person* experienced. It doesn't tell you how common the experience is across the whole population.",
            "**Mistaking a projection for a forecast.** A climate projection says, \"*if* emissions follow this pathway, *then* we'd expect this range of outcomes.\" It's conditional on assumptions. It isn't a promise about next year's weather. Treating it as an exact prediction is like treating a travel time estimate as a guarantee that you won't hit traffic.",
            "A useful habit: when you read a climate statement, ask whether it describes what **was observed**, what **is being modelled**, or what **someone experienced**. They are different kinds of knowledge.",
            "### 6. Your practice task",
            "Build an **evidence log**: a simple table with one row per piece of evidence.",
            "| Claim | Source | Date | Location | Limitation |\n| --- | --- | --- | --- | --- |\n| | | | | |",
            "For example, one row might read: *Claim:* the road outside the market is exposed to flooding during heavy monsoon rain. *Source:* a municipal flood map. *Date:* the year it was published. *Location:* the specific neighbourhood. *Limitation:* it shows modelled risk, not whether flooding is increasing.",
            "Then write **one sentence** that separates what you observed from what your evidence supports. For example: \"I observed two days of flooding last July, but my evidence so far only supports that flooding occurred, not that it is becoming more frequent.\"",
            "That sentence is the heart of the exercise. It shows you know the difference between seeing something and proving something."
          ],
          "keyIdea": "Evidence should match the location and claim you are making. A source can be excellent and still be wrong for your question.",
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
          "minutes": 15,
          "richBody": true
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
            "Up to now, you've been learning to read risk: hazard, exposure, vulnerability, evidence. This week asks a sharper question. When a system fails, or when someone fixes it, **who ends up doing the extra work?**",
            "Hold that question. It's the whole module in one line.",
            "### 1. A water point that works on paper",
            "Picture a village where women and girls have walked forty minutes each way to fetch water. A new community water point is built at the edge of the settlement. Travel time drops to ten minutes. The project report calls it a success, and by most counts it is.",
            "Now look closer. The tap runs only from 9 a.m. to 1 p.m. That's exactly when Amina, who looks after her elderly mother-in-law and two small children, is feeding, bathing and caring for them. She can't leave. So she sends her 12-year-old daughter, who now misses school in the mornings. Meanwhile, her neighbour Rukhsana, who sells vegetables at the roadside, loses her best selling hours standing in the queue.",
            "The household benefit is real on paper. The cost landed on a child and a working woman, and nobody wrote it down.",
            "(Amina and Rukhsana are fictional, but the scenario illustrates how unequal care responsibilities and access constraints can affect adaptation.)",
            "### 2. Climate stress creates extra work",
            "Climate pressure doesn't just cause damage. It creates **work**, and that work is rarely shared evenly.",
            "- **Water.** When wells dry up or supply becomes unreliable, someone walks further, queues longer or boils water.\n- **Care.** Heat and floods make people ill. Someone nurses the sick, looks after children kept home from school, and supports elderly relatives.\n- **Food.** When crops fail or prices rise, someone stretches the meals, finds credit and manages the shortage.\n- **Recovery.** After a flood or storm, someone cleans, rebuilds, replaces what was lost and deals with paperwork.",
            "Much of this is **unpaid care work**: cooking, cleaning, fetching, nursing, childcare. It keeps households alive, yet it is often undercounted in budgets and statistics. Because it is unpaid, it is easy to forget when a project counts costs and benefits.",
            "Paid work changes too. Outdoor work becomes more dangerous in extreme heat, floods can destroy a market stall or a workshop, and poor air quality affects anyone working outside or in poorly ventilated spaces. Informal workers, such as street vendors, domestic workers, farm labourers and home-based producers, often have no sick pay or protection when conditions turn bad.",
            "### 3. The question to ask of every adaptation",
            "Whenever someone proposes a solution, ask: **does it reduce the burden, or just shift it?**",
            "A solar pump that fills a tank near the home can reduce the burden. A scheme that requires women to attend daily training sessions might shift it, adding a new obligation on top of existing ones. Both can be described as \"adaptation,\" but they can have very different effects on people's time.",
            "Three questions make this concrete:",
            "1. **Who benefits?**\n2. **Who bears a new burden?**\n3. **Who influences the decision?**",
            "The third is easy to miss. If the people carrying the burden weren't in the room when the plan was made, the plan will often miss what matters to them. That's not necessarily bad intent. It's a blind spot, and it's predictable.",
            "### 4. Intersectionality: no single \"woman's experience\"",
            "It would be a mistake to conclude \"women are vulnerable, so help women.\" Real people are more complicated, and that's where **intersectional analysis** comes in.",
            "Intersectionality means looking at how gender combines with other parts of a person's situation:",
            "- **Age.** A girl, a mother and a grandmother face different demands.\n- **Disability.** A woman with limited mobility may not be able to reach a distant water point at all.\n- **Employment.** A salaried teacher and a daily-wage labourer have very different flexibility.\n- **Income.** Savings buy options: a tank, a motorbike, a paid helper.\n- **Migration status.** A recent migrant may lack documents, local networks or the right to access services.\n- **Household responsibilities.** A single mother, a woman in a joint family and a woman whose husband works abroad may each carry different loads.",
            "Notice, too, that you should **not assume every woman lacks agency**. Many women lead community groups, run businesses, manage household finances and organise during disasters. Treating women only as victims is inaccurate, and it wastes real expertise. The aim is to see constraints and strengths together.",
            "Men's experiences matter in this analysis as well. Men may face heavy pressure as breadwinners, take dangerous work or migrate when farming fails. Gender-responsive doesn't mean women-only. It means noticing how roles and expectations shape who carries what.",
            "### 5. Listen, compare, safeguard",
            "The framework for this module has three steps.",
            "**01 Listen.** Ask the affected people before designing anything. Talk separately to different groups where appropriate, since a woman may speak differently in a mixed meeting than in a private conversation. Choose times and places that don't clash with their work or care duties.",
            "**02 Compare.** Look at the options side by side. For each, ask who gains time, safety or income, and who takes on new tasks or costs. Compare what life looks like before and after.",
            "**03 Safeguard.** Build in protections against harm. That might mean opening hours that fit caregivers' routines, lighting and safe routes to a water point, childcare at training sessions, or a way for people to raise complaints without fear.",
            "### 6. Your practice task",
            "Choose a real or imagined intervention, such as a water point, a cooling centre, early warning by mobile phone, or a new irrigation scheme. Compare it **before and after** using four indicators:",
            "| Indicator | Before | After | Who gains? | Who might bear a new cost? |\n| --- | --- | --- | --- | --- |\n| Time (hours spent on water, care, travel) | | | | |\n| Safety (risk on the way, at the site, at work) | | | | |\n| Income (paid hours kept or lost) | | | | |\n| Decision-making (who has a say in use and rules) | | | | |",
            "Keep entries specific. \"Women benefit\" is weak. \"Women with young children lose morning income because the tap opens at 9 a.m.\" is strong if supported by your observations, or clearly labelled as a hypothetical outcome.",
            "Before you attempt the Quick Decision challenge, remember the distinction between the qualities of a solution and its effects on people's lives. Technology may look impressive, but an adaptation must be judged by what actually changes for the people using it."
          ],
          "keyIdea": "Gender-responsive adaptation pays attention to both paid and unpaid work. If a project only counts what people are paid for, it will miss where much of the real effort goes.",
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
          "minutes": 16,
          "richBody": true
        },
        {
          "id": "02.2",
          "title": "Mobility, migration and safety",
          "body": [
            "Last lesson, you asked who carries the extra work when climate stress disrupts everyday life. Now imagine that staying where you live has become increasingly difficult. You could move. But where would you go, and what would happen to the people who depend on you?",
            "### 1. A decision at the kitchen table",
            "Picture a farming household in a low-lying district of coastal Bangladesh. In this fictional scenario, successive difficult growing seasons have reduced the family's income. Salty water makes some crops harder to grow, and the household has borrowed money to cover expenses.",
            "Nasima and her husband, Imran, are considering a familiar possibility. Imran's cousin works in a city and says there may be construction jobs available. Nasima has experience in tailoring and wonders whether moving together might create opportunities for both of them.",
            "But their elderly father needs care. Their daughter is doing well at school. Renting a room in the city will cost money before either adult earns anything. And they do not yet know whether work will be available.",
            "What is causing this family to consider moving? Climate pressure is part of the story, but so are debt, employment, education, family networks and care. Remove those other factors and you lose the explanation that makes the decision understandable.",
            "### 2. Mobility is not one thing",
            "You will encounter several terms in climate and development research. They describe different situations, not interchangeable labels.",
            "**Seasonal migration.** Someone moves temporarily for work, perhaps during a difficult agricultural season, and returns when conditions change. Earnings may help a household maintain its livelihood at home.",
            "**Displacement.** People are compelled to leave their homes, for example following severe flooding or a cyclone. They may move to a shelter, stay with relatives or travel elsewhere within their country.",
            "**Planned relocation.** A settlement or group moves through an organised process because continuing to live in its original location has become unsafe or unsustainable. Whether the process respects people's rights and preferences matters enormously.",
            "**Immobility.** People remain in place. Some choose to stay because of attachment to land, community, culture or livelihood. Others lack the resources, support or mobility needed to leave.",
            "Notice that movement itself tells you little about whether adaptation is succeeding. A voluntary move to secure employment may strengthen resilience. A forced move into unsafe housing may create new vulnerability.",
            "### 3. Follow the money, the care and the opportunity",
            "Return to Nasima's household. Suppose Imran takes a temporary job in the city while Nasima stays behind. His earnings may help repay debt and fund agricultural improvements. But who now manages the farm, accompanies their father to the clinic and supervises their daughter's schooling?",
            "From the first lesson, you know how to recognise a shift in unpaid work. A migration decision that improves household income may also increase someone's time burden. You cannot infer the distribution of benefits merely from the amount of money sent home.",
            "Now imagine Nasima moves as well. She may gain greater access to employment and professional networks, but she may also encounter insecure contracts, expensive childcare or transport barriers. Whether these risks materialise depends on her circumstances and the destination.",
            "The reverse can happen too. A woman who moves may become the principal earner, a man may take on more care work, or relatives may reorganise their responsibilities. Your analysis must allow for changing roles rather than assuming that gender fixes everyone in place.",
            "### 4. Risk travels with people",
            "In Module 01, you learned that risks can cascade across systems. Mobility illustrates another kind of connection: people can reduce their exposure in one place while acquiring new exposure elsewhere.",
            "- **Housing.** Leaving a flood-prone village does not guarantee affordable, safe accommodation in the destination.\n- **Work.** Finding employment may improve income but introduce occupational risks, exploitation or unpredictable pay.\n- **Services.** Access to schooling, healthcare and social protection may depend on residence, registration or documentation.\n- **Networks.** Relatives and community organisations can offer support, but migrants without such relationships may have fewer options.\n- **Safety.** Travel routes, workplaces, accommodation and public spaces can present different safety risks for different people.",
            "Imagine a city recruiting workers from a flood-affected district. The recruitment programme reports how many workers obtained jobs. What else should you ask? Whether wages cover living costs, whether working conditions are safe, whether families can access services and whether workers can leave employment without unfair penalties.",
            "A job count measures an output. It does not automatically establish improved resilience.",
            "### 5. When staying is not really a choice",
            "Suppose a flood warning recommends temporary evacuation. One household owns a vehicle, can stay with relatives and has enough money to replace lost earnings. Another includes a person who needs accessible transport, has no savings and cannot afford accommodation elsewhere.",
            "Both receive the same warning. Only one has a straightforward way to act on it.",
            "This is why an effective mobility policy considers people who remain as well as those who move. A person staying behind may have a strong preference to remain, or may be unable to leave safely. You need evidence before assigning either explanation.",
            "If a community considers long-term relocation, ask who has been consulted, how land and housing arrangements will be handled, whether livelihoods can continue and whether people have meaningful ways to raise concerns. Moving residents away from one hazard should not mean ignoring their rights, income or social relationships.",
            "### 6. Three choices, not three predictions",
            "Use the following comparison to think through the fictional household's choices. These are possible pathways, not forecasts about Nasima and Imran.",
            "| Pathway | Possible benefit | Possible new risk | Enabling condition |\n| --- | --- | --- | --- |\n| Remain in the village | Preserve land, schooling and community ties | Continued livelihood losses | Viable local adaptation and income support |\n| Seasonal migration | Diversify household income | Separation and additional care work | Safe employment and shared care arrangements |\n| Move together | Access new livelihoods and services | Housing costs and disrupted networks | Affordable housing, documentation and accessible services |",
            "You cannot select the strongest option until you know more about the family's priorities. That uncertainty is part of the analysis, not a problem to conceal.",
            "### 7. Your practice task",
            "Choose a hypothetical household facing recurring floods, declining agricultural income or another climate-related pressure. You may use the Bangladesh example, or construct a scenario from a place you know.",
            "1. Describe the climate pressure and at least two other factors influencing the household's decision.\n2. Compare remaining, temporary migration and longer-term relocation.\n3. Identify who would carry additional care responsibilities under each option.\n4. Name one safeguard for each pathway and one piece of evidence you would need before recommending it.",
            "Do not collect sensitive information from displaced people or make assumptions about someone's migration status. Use public evidence or voluntary, anonymised accounts where appropriate.",
            "### 8. Prepare for your mobility challenge",
            "As you approach the word search and knowledge check, consider the relationship between mobility, migration, safety, rights, care and risk. These terms belong together because decisions about movement are also decisions about resources, responsibilities and opportunity.",
            "Your aim is not to decide that people should always move or always stay. It is to understand what would make their options safer, more informed and more genuinely voluntary."
          ],
          "keyIdea": "Mobility can strengthen resilience or create new vulnerability. Judge the conditions under which people move, stay or return, not movement alone.",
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
          "minutes": 18,
          "richBody": true
        },
        {
          "id": "02.3",
          "title": "Health, heat and clean air",
          "body": [
            "You have now explored how climate pressure redistributes work and influences the decision to move or remain. This lesson turns to something even more personal: your health, and the systems that protect it.",
            "### 1. The same warning, three different lives",
            "Imagine a city in northern India issuing an extreme heat warning. In this fictional teaching scenario, the message advises residents to avoid strenuous outdoor activity during the hottest hours and seek cooler environments.",
            "Meera, a university graduate who delivers parcels, reads the alert on her phone. She is paid for completed deliveries. Staying home may protect her health, but it also means giving up income.",
            "Across the city, an older resident named Lakshmi lives alone in a poorly ventilated apartment. She has a fan, but the power supply is unreliable. Her neighbour's air-conditioned home is cooler, yet she cannot easily reach it because of mobility difficulties.",
            "At a construction site, Ravi's supervisor receives the same warning. The company can change shift arrangements, provide shade and rest breaks, or carry on as usual. Ravi's exposure depends partly on a decision made by someone else.",
            "Three people received or were affected by one warning. Each has a different ability to respond. That is the central problem you will investigate today.",
            "### 2. How heat becomes a health risk",
            "Your body produces heat as it works and needs to release that heat to maintain a safe internal temperature. Sweating and increased blood flow to the skin help with cooling. High temperatures, humidity, strenuous activity, prolonged exposure and limited opportunities for recovery can make cooling more difficult.",
            "**Exposure** describes the conditions a person encounters: time spent outside, direct sunlight, hot indoor rooms or physically demanding work.",
            "**Vulnerability** concerns susceptibility to harm. Age, existing health conditions, medication, hydration and other factors can influence a person's response to heat.",
            "**Adaptive capacity** includes the ability to take breaks, access water, find cooler environments and obtain appropriate healthcare. It also includes the institutional protections that make these actions possible.",
            "These factors do not operate independently. A healthy young worker may experience substantial risk during strenuous outdoor labour, while a less exposed person with an existing health condition may also be vulnerable.",
            "Do not treat heat illness as a test of personal toughness. Severe heat-related illness can be a medical emergency. Follow local public health and emergency guidance when someone shows serious symptoms; climate leadership is not a substitute for clinical expertise.",
            "### 3. Why the night matters",
            "When you assess heat, do not examine daytime temperatures alone. Warm nights can limit opportunities for the body to recover, particularly in poorly ventilated buildings or homes without affordable cooling.",
            "Return to the urban heat island effect from Week 1. Buildings, road surfaces and limited vegetation influence how heat is absorbed and released. The temperature recorded at a weather station may therefore differ from conditions inside a particular home, workplace or street.",
            "Suppose two neighbourhoods have similar outdoor temperatures. One has trees, shaded public areas and buildings that remain relatively cool. The other has crowded rooms, little shade and frequent power interruptions.",
            "A citywide temperature reading cannot reveal all these differences. To design a useful response, you need to connect meteorological information with housing conditions, working patterns and access to services.",
            "### 4. Heat and dirty air are related, but not identical",
            "You may have encountered photographs of Asian cities covered in haze. It is tempting to describe every environmental health problem as a direct consequence of climate change. That would weaken your analysis.",
            "**Particulate air pollution** refers to tiny airborne particles, including PM2.5, which can penetrate deep into the lungs. Sources can include transport, industry, cooking fuels, dust, fires and other activities. Exposure is influenced by emissions, weather and local conditions.",
            "Climate change can interact with air quality through factors such as wildfire risk, atmospheric conditions and cooling demand. Some pollutants and greenhouse gases also arise from the same sources. But a high reading of particulate pollution is not, by itself, proof of a climate-related cause.",
            "You need to distinguish the measurements. Temperature and humidity help you assess heat. Air-quality measurements help you assess pollutant concentrations. Health records can help examine outcomes, although they must be interpreted carefully and handled with appropriate privacy protections.",
            "The distinction matters for action. A heat alert, cleaner cooking technologies, traffic-emissions controls and occupational protections address different mechanisms. Some measures can deliver both climate and health benefits, but you must establish how.",
            "### 5. When health services are part of the risk",
            "Consider a district experiencing flooding. The water may contaminate drinking-water supplies, interrupt transport and damage infrastructure. Healthcare becomes harder to reach precisely when demand may increase.",
            "Changes in temperature and rainfall can also influence the distribution or seasonality of some disease vectors. That does not mean every disease outbreak can be attributed to climate change. Local sanitation, vector control, public health surveillance and many other conditions influence transmission.",
            "What would you investigate? Whether the hazard disrupted clinics, whether patients could reach care, whether water quality changed and what health authorities documented. In Week 1 you learned to distinguish an observed event from an explanation. Apply that discipline here.",
            "### 6. Design protection around real lives",
            "Imagine you have been asked to help a city develop a heat-health response. Consider these possible measures.",
            "| Measure | What it addresses | Who might be missed? |\n| --- | --- | --- |\n| Public heat alerts | Awareness and preparation | People without connectivity or accessible information |\n| Workplace rest and shade | Occupational exposure | Informal workers without enforceable protections |\n| Public cooling facilities | Access to cooler environments | People unable to travel or leave dependants |\n| Reliable drinking water | Hydration and basic services | Residents far from facilities or without safe access |",
            "No individual measure solves every problem. A warning that tells someone to rest achieves little if their livelihood depends on continuing to work. A cooling centre may be effective yet remain inaccessible to someone with a disability or extensive care duties.",
            "Combine the measures according to the population and context. Ask what employers, local government, health services and community organisations can each contribute. Identify responsibilities for implementation rather than placing the entire burden on individuals.",
            "### 7. Learn to measure access, not just provision",
            "Suppose a municipality installs five cooling facilities. The project team announces success because all five are open. But you discover that most open during working hours, some lack accessible entrances, and residents in the hottest neighbourhood cannot easily travel to them.",
            "Five facilities is a useful output indicator. It does not measure equitable use.",
            "A better evaluation would examine distance, opening hours, accessibility, user feedback and which populations actually receive protection. If you intend to measure changes in illness, you will need suitable health evidence and careful consideration of other influences.",
            "### 8. Your practice task",
            "Design a heat-health response for one hypothetical urban neighbourhood, agricultural community or campus.",
            "1. Identify three groups with different patterns of exposure or access.\n2. Explain one barrier that prevents each group from acting on a heat warning.\n3. Propose two complementary protective measures and identify who would deliver them.\n4. Choose one measurable indicator of access and one evidence gap.",
            "Use current advice from the relevant health authorities for any public safety message you develop. Your role is to connect the evidence, services and social conditions that determine whether protection reaches people."
          ],
          "keyIdea": "Health resilience depends on whether people can actually use protective measures. Design for different patterns of exposure, access and capacity.",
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
          "minutes": 18,
          "richBody": true
        },
        {
          "id": "02.4",
          "title": "Finance-ready adaptation thinking",
          "body": [
            "Throughout this module, you have examined how people experience climate pressure differently. You have followed the extra work created by a water project, the decisions a household makes about migration, and the barriers that prevent people from protecting their health.",
            "Now imagine that someone asks you a question that will become familiar in your professional life: **How would you pay for the solution?**",
            "### 1. Two proposals on the same desk",
            "Imagine a market in a South Asian city where vendors and customers experience prolonged afternoon heat. The market association has approached the local authority for support.",
            "One proposal reads: \"We will transform women's resilience through an innovative and sustainable climate-smart intervention.\"",
            "The second identifies the exposed vendors, describes the hottest working conditions, explains the limited shade and water access, proposes two possible responses and provides preliminary costs and a maintenance plan.",
            "Which proposal gives you enough information to make a responsible funding decision?",
            "The first may express a worthy ambition. The second begins to explain what the money would achieve and how. That is the difference between promising an outcome and developing a finance-ready adaptation case.",
            "### 2. Start with the problem, not the grant",
            "When you encounter a funding call, you may feel pressure to fit your idea into its language. Resist the temptation to choose an intervention first and manufacture a climate justification afterward.",
            "A credible adaptation proposal begins by establishing the risk and the people affected. What evidence shows that the problem exists? What aspects of exposure or vulnerability could a project realistically change? What are people already doing to cope?",
            "Return to Module 01 and your evidence log. A market survey might show that vendors lack shade during particular hours. A meteorological record might establish patterns of heat exposure. Consultations could reveal that caregivers or informal workers cannot use existing facilities at the times they are most needed.",
            "Each source strengthens a different part of the case. Together, they help you describe a problem that a potential partner can understand and investigate.",
            "### 3. Compare alternatives before spending money",
            "Suppose the market association is considering two responses.",
            "**Option A: Shaded resting areas.** Install durable shade structures near the most exposed trading areas, with accessible seating and a maintenance agreement.",
            "**Option B: Drinking-water facilities.** Establish reliable water points, with appropriate water-quality checks, access arrangements and provision for maintenance.",
            "These options address related but distinct mechanisms. Shade reduces direct solar exposure. Water points improve access to drinking water. Neither should be presented as a complete solution to heat-related health risks.",
            "Use the framework from Lesson 02.1: listen, compare, safeguard. Consult the people who use the market, including vendors working different shifts, people with disabilities and those with care responsibilities. Examine whose working hours, income and responsibilities could change.",
            "| Criterion | Option A: Shade | Option B: Water |\n| --- | --- | --- |\n| Main risk addressed | Solar heat exposure | Unreliable drinking-water access |\n| Access question | Are locations and seats accessible? | Is safe water available when needed? |\n| Maintenance need | Inspection, repairs, cleaning | Water supply, quality checks, cleaning |\n| Possible burden | Loss of trading space | Queuing and additional operating work |\n| Evidence needed | Exposure and usage observations | Water reliability and access records |",
            "You might recommend combining the options, changing their locations or selecting another response. Your responsibility is to justify that decision, not defend the first idea at all costs.",
            "### 4. Follow the money beyond installation",
            "A common weakness in adaptation proposals is the assumption that a project is finished when equipment has been purchased. Imagine installing a water point without specifying who pays for cleaning, repairs or water-quality checks. The facility may work at launch and become unreliable months later.",
            "You need to distinguish **capital costs**, such as equipment and installation, from **recurring costs**, such as maintenance, utilities and monitoring.",
            "The following is an illustrative budget in fictional local currency units. It is not a quotation or a funding commitment.",
            "| Budget item | Quantity | Unit cost | Total |\n| --- | --- | --- | --- |\n| Shade structures | 2 | 12,000 | 24,000 |\n| Installation and site preparation | 1 | 5,000 | 5,000 |\n| Accessible seating | 6 | 500 | 3,000 |\n| First-year maintenance | 12 months | 500 | 6,000 |\n| Monitoring and consultation | 1 | 2,000 | 2,000 |\n| Total | | | 40,000 |",
            "Notice that maintenance is part of the proposal, not an afterthought. A real budget would require local quotations, permission to use the site, applicable taxes and a documented treatment of uncertainty or contingencies.",
            "The funding route matters too. A grant might pay for initial equipment, while a municipal budget or market association could support recurring costs. If the association proposes collecting fees, investigate whether those fees would exclude people with the lowest incomes.",
            "### 5. Explain how change is supposed to happen",
            "Funders often ask for a theory of change or a results framework. These terms sound complicated, but the underlying question is simple: why should the proposed activities produce the intended benefit?",
            "**Inputs.** Money, materials, staff time, permission and technical expertise.",
            "**Activities.** Consult users, select locations, install structures and establish operating arrangements.",
            "**Outputs.** Two completed shade structures, accessible seating and an agreed maintenance schedule.",
            "**Outcomes.** Increased access to shaded rest during working hours, with evidence of who uses the facilities and whether access improves.",
            "**Longer-term impact.** Reduced heat-related harm may be a desired contribution. Establishing such a change requires appropriate health evidence and a method that accounts for other influences.",
            "Do not jump directly from installing two structures to claiming that illness has declined. The results chain contains assumptions, including that people can reach the structures, that they are used and that the design offers meaningful protection.",
            "Identify these assumptions before seeking funding so you can test them during implementation.",
            "### 6. Safeguards are part of the design",
            "An adaptation proposal should explain how it avoids creating new harm. Consider what would happen if the shade structures displaced small traders, if water access required a fee that some vendors could not afford, or if cleaning responsibilities fell on unpaid workers.",
            "Safeguards might include agreement on fair use of space, accessible routes and facilities, transparent operating rules, compensated maintenance work where appropriate and a confidential way to report problems.",
            "Participation is not simply recording how many people attended a meeting. You should be able to describe whose views changed the design and how the project responded to concerns. Do not collect more personal information than necessary or publish identifiable accounts without appropriate consent.",
            "### 7. What makes a proposal credible?",
            "Before submitting a proposal, read it from the perspective of someone responsible for allocating limited resources. Can they trace the problem from evidence to intervention? Do the costs make sense? Is there a responsible owner? Are the proposed indicators realistic? Have you considered the groups who might bear additional burdens?",
            "A small, carefully justified proposal can be more persuasive than a sweeping promise to transform an entire region. Professional credibility comes from being able to explain what your project can achieve, what remains uncertain and how you will learn from the results.",
            "### 8. Your final practice task",
            "Bring the four lessons of this module together. Choose one climate-related problem affecting a community or livelihood you understand.",
            "1. Describe the hazard, exposure and vulnerability using the framework from Module 01.\n2. Explain how paid work, unpaid care, mobility or access to health services shape the problem.\n3. Compare two plausible adaptation options, including their costs, beneficiaries and possible unintended burdens.\n4. Select an option or combination, explain the choice and identify safeguards and a maintenance owner.\n5. Draw a short results chain from resources to an observable outcome. Name one assumption that you would test.",
            "This exercise prepares you for your gender-responsive resilience plan. Your goal is not to produce a glamorous funding pitch. It is to demonstrate that you understand the people, the risk and the practical conditions under which an intervention could improve their lives."
          ],
          "keyIdea": "Finance readiness begins with a credible adaptation case, not a grant template. Connect evidence, people, costs, safeguards and measurable outcomes.",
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
          "minutes": 20,
          "richBody": true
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
            "Welcome to a new module. This one begins with a quiet challenge to something you probably believe.",
            "When you hear the phrase \"climate innovation,\" what comes to mind? Solar panels? Drones? An app with a glowing dashboard? Most of us picture gadgets. This lesson asks you to set that picture aside, at least for now.",
            "### 1. Two answers to the same problem",
            "Imagine a farming district in South Asia. Farmers at the far end of an irrigation canal keep losing crops, because the water runs out before it reaches them. Two proposals land on the table.",
            "**Proposal A** is a network of soil-moisture sensors and a mobile app. Farmers would get data on exactly how dry their fields are.",
            "**Proposal B** is a revised water-sharing agreement, plus repairs to a broken gate on the canal. Upstream and downstream farmers would take turns, on a published schedule.",
            "Which one sounds more innovative? Probably A. Which one fixes the problem? Hold on, let's ask what the problem actually is.",
            "The farmers at the end of the canal *already know* their fields are dry. Sensors would tell them, with great precision, something they can see with their own eyes. The real constraint in this scenario is that water is being used unevenly and a gate leaks. Data doesn't mend a gate, and an app doesn't persuade an upstream neighbour to share.",
            "So Proposal B, which looks dull, may be the stronger innovation. That's the lesson in miniature: **the question is not which option looks most advanced, but which mechanism produces a credible improvement under local conditions.**",
            "### 2. Widening the definition",
            "Innovation doesn't have to be a device. It can be any new or improved way of solving a problem that works better than what came before. Consider three kinds you might not have labelled \"innovation\":",
            "**A financing arrangement.** A smallholder farmer can't afford a solar pump upfront. A pay-as-you-go scheme lets her pay in small instalments out of the income the pump helps her earn. The pump isn't new. The financing is. Whether it actually improves her situation depends on the terms, her income and sustainable water use.",
            "**A public service.** A flood warning delivered by loudspeaker and voice message in local languages reaches people the smartphone app never did. The advance is in who it reaches.",
            "**A coordination method.** A village committee agrees on who draws groundwater on which days. No equipment changes, yet the agreement may help conserve the aquifer if total withdrawals remain within sustainable limits.",
            "Each of these can be innovative because it solves a problem more effectively than the existing approach. Notice that none requires anything sophisticated.",
            "### 3. Judging innovation: five tests",
            "Here is a practical checklist. When someone presents a climate solution to you, run it through these five questions.",
            "**1. Evidence.** What problem is it solving, and how do we know? Is the problem diagnosed, or assumed?",
            "**2. Feasibility.** Can it actually be built, installed or run in this place, with these roads, this power supply and this budget?",
            "**3. Accessibility.** Who can use it? A tool that excludes the poorest households, people without phones, or people who can't read the interface may not reach those most at risk.",
            "**4. Maintenance.** Who fixes it when it breaks? Are spare parts available nearby? Does someone local have the skills?",
            "**5. Ownership.** Who controls it, pays for it and decides how it's used? If the community sees it as someone else's project, it may be abandoned the moment outside support ends.",
            "Maintenance deserves a special warning. The world is full of well-meant projects that quietly died: a solar pump with a broken part nobody could replace, a weather station with no one trained to read it, a water filter whose cartridges cost more than families could afford. A promising prototype can fail for reasons that have nothing to do with the idea itself.",
            "### 4. The role of the small pilot",
            "If you're unsure whether something will work, don't commit everything. Run a **modest pilot**: a small, time-limited trial.",
            "A good pilot isn't just a mini version of the full project. It exists to test your *assumptions*. For example:",
            "- **Behaviour.** Will people actually use it, and when?\n- **Reliability.** Does it keep working in heat, dust, floods or power cuts?\n- **Costs.** What does it truly cost to run, including repairs and training?",
            "A pilot that tests these things and discovers a problem has succeeded in generating useful evidence, because it found the problem before a larger investment. A pilot designed only to prove the idea was good, and hides its weaknesses, wastes everyone's time.",
            "Decide in advance what evidence would make you continue, modify or stop. Establish permission, safeguards and a realistic baseline before testing an intervention that could affect people's livelihoods.",
            "### 5. Compare before you choose",
            "Here is a habit that separates strong analysis from weak analysis: **compare alternatives before you pick a favourite.** It's tempting to fall in love with the first idea. Resist that.",
            "The module's framework gives you a sequence:",
            "**01 Evidence.** Start by understanding the problem and what the data and local people say about it.",
            "**02 Options.** List several feasible approaches, including low-tech and non-technical ones. Compare them against the evidence, local conditions and trade-offs.",
            "**03 Delivery.** Only then ask how the chosen option will actually be delivered, maintained and owned.",
            "Notice the order. Technology often shows up at the *start* of a conversation (\"we have this great tool, where can we use it?\"). Good practice runs the other way: problem first, then options, then choice.",
            "Go back to the canal. With this sequence you would first gather evidence on where and when water runs short, then compare sensors, repairs, a new sharing rule and perhaps a combination, and finally pick based on cost, feasibility and who can run it. You might well end up using sensors, but because they answered a specific gap, not because they looked impressive.",
            "### 6. Your practice task",
            "Choose a real or imagined climate problem, such as unreliable irrigation, urban heat, coastal flooding or unsafe drinking water. Then:",
            "1. **State the problem** in one specific sentence, with a place.\n2. **List three different options**, and make sure at least one is *not* a new technology (for example, a rule change, a financing scheme or a repair).\n3. **Score each option** on the five tests: evidence, feasibility, accessibility, maintenance and ownership. A simple strong, medium or weak will do.\n4. **Name one assumption** you'd test in a pilot, and how you'd test it.",
            "Here is a comparison template. Record the reasoning behind each judgement rather than treating the ratings as measured facts.",
            "| Option | Evidence | Feasibility | Accessibility | Maintenance | Ownership |\n| --- | --- | --- | --- | --- | --- |\n| Option A | | | | | |\n| Option B | | | | | |\n| Option C | | | | | |",
            "When you finish, identify one weakness that could change your preferred option. The point of comparison is to discover something, not to justify a decision you have already made."
          ],
          "keyIdea": "Innovation should be judged by usefulness and fit, not novelty alone. In climate work, innovation is a relationship between a problem, a mechanism that could solve it, and the people and institutions able to make it work. If any of those three is missing, the idea isn't ready yet.",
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
          "minutes": 16,
          "richBody": true
        },
        {
          "id": "03.2",
          "title": "Green mobility in Asian cities and towns",
          "body": [
            "Think about the journey you made most recently. Perhaps you walked to a lecture, caught a bus to work or travelled by motorcycle to buy groceries. How much of that journey did you actually choose?",
            "You may have chosen a particular vehicle. But did you choose where the road was built, whether it had a pavement, how often the bus arrived or how much the fare cost? Your choices were already shaped by a transport system.",
            "That distinction is the starting point for this lesson.",
            "### 1. The journey that an electric car cannot fix",
            "Imagine a young graduate named Linh living on the outskirts of a Vietnamese city. In this fictional example, her new job is twelve kilometres from home. She cannot afford a private car. The nearest bus stop is across a busy road without a convenient pedestrian crossing, and the last bus leaves before her evening shift ends.",
            "A municipal proposal promises to encourage electric-car purchases. Linh agrees that cleaner vehicles matter, but the policy does not resolve the difficulty she faces every day.",
            "Her problem is not simply the fuel used by vehicles. It is the relationship between housing, employment, transport services, affordability and safe access.",
            "Now imagine that the city improves the bus route, provides a safe crossing and extends service into the evening. Linh gains a practical alternative to a more expensive journey. If enough travellers can shift from higher-emission trips, the change may also reduce transport emissions.",
            "Neither example establishes which policy is universally best. It shows why you need to distinguish the problem a transport policy addresses from the benefits it claims.",
            "### 2. Mobility is more than movement",
            "A transport system helps people reach opportunities. Mobility is the ability to move; accessibility is the ability to reach the places, services and activities that matter.",
            "Suppose two students travel to the same university. One lives five minutes from a reliable bus stop. The other must walk along an unsafe road, change vehicles twice and pay several fares. Both can technically reach campus, but their accessibility differs.",
            "When you assess transport, investigate the entire journey:",
            "- **Time.** How long does a trip take, including walking, waiting and transfers?\n- **Cost.** How much of a person's available income does the fare consume?\n- **Safety.** Can people use crossings, stations and vehicles without unreasonable risk?\n- **Reliability.** Can travellers predict when they will reach their destination?\n- **Physical access.** Can someone using a wheelchair, travelling with a child or carrying goods use the service?",
            "Remember the unpaid-care analysis from Module 02. A caregiver may need to make several short trips rather than one long commute. A network designed exclusively around journeys between residential areas and business districts can overlook those travel patterns.",
            "### 3. Avoid, shift, improve",
            "A useful way to organise transport climate strategies is to ask three different questions.",
            "**Avoid.** Can unnecessary or excessively long journeys be reduced without restricting access to essential opportunities? Mixed-use neighbourhoods, nearby services and suitable remote arrangements may help. Avoiding a journey should not mean excluding someone from education or work.",
            "**Shift.** Can travellers move towards more efficient modes where safe, affordable alternatives exist? Walking, cycling, public transport and shared trips may reduce emissions per person compared with higher-emission alternatives, depending on occupancy, energy use and local conditions.",
            "**Improve.** Can the vehicles and operations that remain become cleaner and more efficient? Electric drivetrains, better vehicle efficiency, operational improvements and cleaner energy can all contribute.",
            "The three approaches reinforce one another. An efficient electric bus is more useful when people can reach its stops. A safe cycle route is more useful when it connects actual destinations. A compact neighbourhood still needs access for people who cannot walk or cycle.",
            "### 4. Where do the emissions go?",
            "When you hear that an electric vehicle produces no tailpipe emissions, the statement refers to what happens at the vehicle during operation. It does not describe the entire environmental footprint.",
            "To make a fair comparison, examine the **life cycle**: manufacturing, energy supply, operation, maintenance and end-of-life treatment. Electricity generation influences operational emissions, while vehicle size, battery production and use patterns influence the broader assessment.",
            "This distinction does not mean that electric vehicles have no climate benefits. It means that you should compare them using consistent boundaries and relevant local data rather than assuming that one measurement settles the question.",
            "Consider a hypothetical example involving two buses. One operates with many passengers on a well-used route. The other runs almost empty for most of the day. Even if both use the same fuel, their emissions per passenger-kilometre can be very different.",
            "You need to know vehicle emissions, distance and occupancy to estimate that indicator. Likewise, compare a private car trip with public transport using equivalent journey boundaries. Do not compare the total emissions of a bus carrying dozens of passengers with the total emissions of a car carrying one person and stop there.",
            "### 5. Three proposals for one corridor",
            "Imagine you are advising a medium-sized Asian city. A busy road connects residential neighbourhoods, a university and a public hospital. Travellers complain about congestion, unpredictable bus services and dangerous crossings.",
            "Three options are proposed.",
            "| Option | Main contribution | Important limitation | Evidence to collect |\n| --- | --- | --- | --- |\n| Electric-car incentives | Cleaner private-vehicle operation | May not improve access for people without cars | Vehicle use, electricity mix, affordability |\n| Reliable bus service and priority lanes | Potentially more efficient shared journeys | Requires demand, safe access and operational funding | Ridership, delays, fares, road conditions |\n| Safe walking and cycling connections | Shorter low-emission journeys and better access to stops | Not suitable for every trip or traveller | Trip distances, accessibility, safety and weather exposure |",
            "Look at the table through the five tests from Lesson 03.1. Which option addresses the diagnosed constraint? Who can use it? Can the city maintain it? Who owns the relevant infrastructure?",
            "You may recommend combining two or three options, but combining them does not remove the need to justify costs and trade-offs.",
            "### 6. A green route is also a resilient route",
            "Return to the heat and flooding discussions in Module 01. If a bus stop has no shade, travelling during extreme heat may become difficult. If a pedestrian crossing floods regularly, passengers may be unable to reach a reliable bus service.",
            "Transport mitigation and adaptation can therefore meet in the same design. Shade, drainage, safe crossings and reliable services may help people continue using efficient transport under changing conditions.",
            "But each feature has its own practical requirements. Shade structures need maintenance. Drainage must not divert flooding onto neighbouring properties. Infrastructure should be designed around the needs of different users, not only people who can travel easily in ideal conditions.",
            "As a climate practitioner, you should ask not only whether a solution reduces emissions, but whether it remains usable when environmental conditions become more difficult.",
            "### 7. Your practice task",
            "Choose one journey you know well: from home to university, a market, a workplace or a clinic.",
            "1. Draw the journey as a sequence of stages, including walking, waiting and any transfers.\n2. Identify one barrier that prevents people from using a lower-emission or more accessible mode.\n3. Compare two responses using evidence, feasibility, accessibility, maintenance and ownership.\n4. Explain who might benefit and who could still be excluded.\n5. Choose one indicator, such as journey reliability, affordable access, ridership or emissions per passenger-kilometre, and describe what data you need to measure it.",
            "Do not collect identifying travel histories without permission. You can use a fictional journey, your own experience or published transport information.",
            "The purpose is to move from thinking about the vehicle to thinking about the system that makes a journey possible."
          ],
          "keyIdea": "Low-carbon mobility must work as a transport system, not just a vehicle choice. Evaluate emissions alongside accessibility, affordability, safety and reliable journeys.",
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
          "minutes": 18,
          "richBody": true
        },
        {
          "id": "03.3",
          "title": "Food, agriculture and nature-based solutions",
          "body": [
            "When you sit down to eat, how much do you know about the journey your food has taken?",
            "The rice on your plate may have depended on a farmer, an irrigation canal, a mill, a storage facility, a transport service and a market. Along the way, it may have crossed landscapes that store carbon, regulate water or support fisheries.",
            "This lesson connects two ideas often taught separately: climate-resilient food systems and nature-based solutions. You will discover why neither begins with choosing a favourite technology or planting a favourite tree.",
            "### 1. A decision in the delta",
            "Picture a fictional farming community in Vietnam's Mekong Delta. During a difficult dry season, some farmers report that the water available for irrigation has become too salty for their usual rice varieties. Fishers nearby are concerned about changing conditions in channels that support their livelihoods.",
            "Three ideas emerge. Some farmers want to test crop varieties that tolerate higher salinity. Another group wants to improve irrigation management. A conservation organisation proposes restoring a degraded coastal habitat.",
            "All three could have a role, but they address different processes. A crop variety may alter a farm's sensitivity to salinity. Water management may change exposure. Coastal habitat restoration may contribute to ecosystem functioning and protection under suitable conditions.",
            "Before recommending anything, you need to understand where salinity occurs, how water moves, who depends on the land and channels, and what evidence supports each proposed response.",
            "### 2. Climate-smart agriculture is a set of objectives",
            "You may encounter the phrase **climate-smart agriculture** in funding calls, university courses and development programmes. Do not treat it as a label automatically earned by new equipment or an environmentally friendly appearance.",
            "The approach considers three broad objectives: improving agricultural productivity and incomes sustainably, strengthening adaptation and resilience, and reducing or removing greenhouse gas emissions where feasible.",
            "These objectives can support one another. Improving soil management may help retain water while supporting productive land use. Reducing unnecessary fertiliser losses may improve efficiency and reduce some emissions. However, the relationships depend on the practice, climate, soil and production system.",
            "They can also conflict. Irrigation may improve drought resilience while increasing energy use or pressure on water resources. A high-yielding variety may require additional inputs that some farmers cannot afford.",
            "The question is not whether an intervention carries a climate-smart label. The question is which objectives it advances, under what conditions and at what cost.",
            "### 3. Follow the food system beyond the farm",
            "In Module 01, you learned how heat can disrupt a food supply chain. Now think about where an innovation could change that chain.",
            "- **Production.** Crop choice, soil health, irrigation and pest management influence yields and climate sensitivity.\n- **Storage.** Appropriate drying, ventilation and cooling can reduce losses, depending on the product and local conditions.\n- **Transport.** Reliable roads and suitable handling can help food reach markets without unnecessary damage.\n- **Markets.** Pricing, access to buyers, credit and information influence whether farmers and traders benefit.\n- **Consumption.** Food affordability and availability determine whether improved production supports household nutrition.",
            "Imagine a district where farmers produce enough vegetables, but many spoil because buyers cannot reach the village during floods. A new seed variety might increase production while leaving the market-access problem untouched.",
            "You have seen this pattern before, in the irrigation example from Lesson 03.1. Find the constraint before choosing a solution.",
            "### 4. Nature is not an installation",
            "A nature-based solution uses the protection, restoration or sustainable management of ecosystems to address societal challenges while supporting biodiversity and human wellbeing.",
            "Think about a mangrove forest. Under suitable conditions, mangroves can contribute to shoreline protection, habitat for fish and other species, and carbon storage. But these benefits depend on ecological functioning. You cannot establish them merely by counting seedlings planted.",
            "Imagine two restoration teams. One plants thousands of seedlings in a site with unsuitable water movement and little prospect of long-term survival. The other investigates tidal flows, sediment, existing vegetation and community land use before deciding whether assisted regeneration, hydrological restoration or planting is appropriate.",
            "The first project may produce a dramatic photograph. The second may produce fewer photographs initially but a more defensible restoration plan.",
            "Some sites should not be planted at all. Existing mudflats, seagrass beds or other habitats can have their own ecological value. Choosing the right intervention requires evidence about the ecosystem, not an assumption that more trees always mean better outcomes.",
            "### 5. The people who use the landscape",
            "Suppose a conservation proposal restricts access to an area where local residents have historically collected food or earned income. The project may be intended to protect a valuable ecosystem, but the livelihood consequences still need to be understood.",
            "Return to your gender-responsive analysis from Module 02. Who uses the resource? Who controls decisions about it? Who loses access if rules change? Who participates in designing alternatives?",
            "A community member may bring knowledge about fishing seasons, water movements or changes observed over many years. Technical research and local knowledge can complement each other when their respective strengths and limitations are respected.",
            "A responsible nature-based project considers land tenure, customary rights, biodiversity, long-term stewardship and ways to address disagreements. Participation cannot be reduced to asking people to plant seedlings after someone else has made every important decision.",
            "### 6. Compare two levels of adaptation",
            "Consider how the fictional delta community might assess a farm-level intervention alongside ecosystem restoration.",
            "| Criterion | Test a salt-tolerant crop variety | Restore degraded coastal habitat |\n| --- | --- | --- |\n| Main mechanism | Reduce crop sensitivity to suitable salinity conditions | Support ecosystem functioning and potential protective benefits |\n| Evidence needed | Local soil, water and crop-performance evidence | Hydrology, habitat, biodiversity and land-use evidence |\n| Time horizon | May be assessed over growing seasons | Ecological recovery may require longer monitoring |\n| Ownership | Farmers, suppliers and extension partners | Rights holders, community organisations and relevant authorities |\n| Possible trade-off | Seed costs, market acceptance or input requirements | Changes in resource access or inappropriate habitat conversion |",
            "Neither option should be credited with benefits it has not yet demonstrated. They may complement one another, but only when they address relevant risks without introducing unacceptable harm.",
            "### 7. Measure functioning, not activity",
            "Imagine receiving a project report that announces five hundred farmers trained and ten thousand seedlings planted. These numbers describe activities or outputs. They do not establish increased resilience, sustained incomes or restored ecosystems.",
            "For an agricultural trial, you might examine crop performance, input costs, water use and farmers' ability to continue the practice. For restoration, you might monitor survival, natural regeneration, habitat conditions and changes in access or livelihoods.",
            "The indicators must match the intended outcome. If you claim improved coastal protection, seedling counts are not enough. If you claim improved food security, production data alone may not explain affordability or household access.",
            "Plan the monitoring before implementation, so you know what evidence will inform the next decision.",
            "### 8. Your practice task",
            "Choose a food-system or coastal challenge relevant to an Asian community you know or can investigate through public sources.",
            "1. Describe the constraint and identify the people or livelihoods affected.\n2. Compare one agricultural or food-system response with one ecosystem-based or other locally relevant response.\n3. Assess likely benefits, costs, ecological suitability, access and maintenance.\n4. Identify a possible unintended consequence and an appropriate safeguard.\n5. Propose two indicators that demonstrate functioning or access rather than simply recording activities.",
            "Label any fictional examples and untested assumptions. Use the dedicated Resources page to deepen your understanding of climate-smart agriculture and regional climate solutions.",
            "A successful project is not necessarily the one with the largest visible intervention. It is the one whose mechanism, evidence and stewardship support the intended outcome."
          ],
          "keyIdea": "Nature-based solutions need ecological evidence and social safeguards. Measure functioning, sustained livelihoods and stewardship, not just activities completed.",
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
          "minutes": 19,
          "richBody": true
        },
        {
          "id": "03.4",
          "title": "Digital and AI tools with judgement",
          "body": [
            "Imagine that someone sends you a map showing which neighbourhoods in a city are most affected by flooding. The map looks professional. The colours are convincing. A short AI-generated report explains that the western districts are relatively safe because almost no flood reports appear there.",
            "Would you accept that conclusion?",
            "Before you answer, imagine that those districts have poor internet connectivity and few residents use the reporting application. Suddenly the absence of reports has a very different meaning.",
            "This final lesson in Module 03 is about the judgement you need when digital tools make climate information easier to produce, but not necessarily easier to trust.",
            "### 1. The map that misses a neighbourhood",
            "Consider a fictional city in the Philippines. After heavy rain, a volunteer group invites residents to report flooded streets through an online form. The reports appear on a public map.",
            "A neighbourhood with a university, reliable internet and active social-media users submits many reports. A lower-income settlement submits very few.",
            "A project volunteer concludes that the settlement faces less flooding.",
            "But what has actually been measured? The map records submitted reports, not necessarily every flood event. The number of reports depends on actual flooding, population, connectivity, awareness of the form, willingness to participate and many other factors.",
            "In statistics, you will encounter the problem of **selection bias**: the people or observations included in a dataset may differ systematically from those excluded. In this case, access to reporting affects which experiences become visible.",
            "You learned in Lesson 01.4 that a source must match the claim. Apply that principle here. A map of reports is evidence of reported events, not automatically a complete map of flood exposure.",
            "### 2. What different digital tools actually tell you",
            "Digital climate work includes much more than artificial intelligence. Each tool has a purpose and a boundary.",
            "**Satellite imagery.** Observations from space can support the analysis of land cover, vegetation, water extent and other environmental conditions. Resolution, cloud cover, timing and interpretation affect what can be detected.",
            "**Sensors.** Instruments may measure temperature, soil moisture, water levels or other variables at particular locations. Calibration, placement, power supply and maintenance influence reliability.",
            "**Geographic information systems.** GIS helps you combine and analyse information linked to locations, such as terrain, infrastructure or population distribution. The quality of a map depends on the underlying layers, their dates and geographic accuracy.",
            "**Community reporting.** Residents contribute observations about local conditions. These can reveal experiences missing from formal data, but participation and verification shape their representativeness.",
            "**AI-assisted analysis.** AI may help summarise documents, classify information, generate drafts or explore patterns. Outputs can contain mistakes and must be checked against appropriate evidence.",
            "Notice that a more sophisticated tool does not remove the need for a clear question. A satellite image may not reveal the effect of flooding on household income. An interview may not establish the geographic extent of an event. You select tools according to the information you need.",
            "### 3. Read an AI answer as a claim, not a source",
            "Suppose you ask an AI assistant to explain the causes of flooding in a particular Asian city. It responds with a fluent paragraph, several statistics and the names of research papers.",
            "The quality of the writing may tempt you to assume the facts have been verified. Resist that temptation.",
            "A generative AI system can produce plausible-sounding information that is inaccurate, outdated or unsupported. A reference may have the wrong title, year or authors, or may not exist. A correct statistic for one country may be attached to another.",
            "Before using an AI-assisted result, separate it into claims you can check.",
            "1. Find the original source for an important statistic or research finding.\n2. Confirm that the document actually supports the stated claim.\n3. Check the location, observation period, definitions and limitations.\n4. Record which claims remain unverified or require specialist input.",
            "If you cannot verify a reference, do not cite it as evidence. You can retain it as a research question or replace it with a source you have actually examined.",
            "AI can help you work through complex information, but it does not transfer responsibility for your conclusions away from you.",
            "### 4. The people missing from your dataset",
            "Return to the flood-reporting example. If the reporting application is the only means of contributing information, whose experiences might be overlooked?",
            "People without smartphones. Residents using a different language. Older adults unfamiliar with the interface. People with disabilities. Households that cannot afford mobile data. Workers who do not have time to submit a report.",
            "This is not simply a technical problem. It is an issue of access and representation, similar to the adaptation challenges you investigated in Module 02.",
            "A stronger approach might combine digital reports with public flood maps, appropriate field observations and alternative reporting methods. Where feasible, provide a low-bandwidth or offline option and consult people who do not use the application.",
            "Do not assume that adding more reports automatically eliminates bias. Investigate who still cannot participate and whether the combined evidence is adequate for the decision being made.",
            "### 5. Collect less, protect more",
            "Imagine redesigning the reporting application. One team member proposes requiring a full name, phone number, exact home address and photograph for every flood report.",
            "Ask why each item is necessary. To identify a flooded road, you may need an approximate location, observation time and description. You may not need the resident's identity.",
            "Data minimisation means collecting only information reasonably necessary for the stated purpose. It reduces the information that must be secured and the potential harm if records are misused or exposed.",
            "Precise household locations, identifiable images and personal accounts can create privacy or safety risks. Consider consent, access controls, retention and whether a public map should show aggregated rather than individual records.",
            "Do not upload private community records or personal data into external AI systems without appropriate authorisation and protections. Removing a name alone may not prevent identification when other details remain.",
            "The fact that information would be useful does not establish permission to collect or publish it.",
            "### 6. Design a human review step",
            "A responsible digital project makes review part of its workflow, rather than expecting someone to correct mistakes after publication.",
            "| Stage | Question to ask | Example safeguard |\n| --- | --- | --- |\n| Collection | Is the evidence representative enough for the purpose? | Document participation and alternative data sources |\n| Processing | Could the tool misclassify or distort the information? | Check a sample against original observations |\n| Interpretation | Does the conclusion exceed the evidence? | Separate observed findings from inference |\n| Publication | Could sharing expose someone to harm? | Remove unnecessary identifiers and review access |\n| Correction | Who responds when an error is discovered? | Assign responsibility for review and updates |",
            "Suppose an automated classification marks a road as safe because there are no recent reports. A human reviewer should recognise that missing reports do not establish safety and consult appropriate official information before issuing any guidance.",
            "For consequential decisions, verification and accountable human judgement are essential. A tool should not be the sole authority simply because its output looks confident.",
            "### 7. Your practice task",
            "Choose a hypothetical digital climate project: a flood map, a campus heat-monitoring tool, a farming advisory system or an AI-assisted climate brief.",
            "1. State the decision the tool is intended to support.\n2. Identify two information sources and explain what each can and cannot establish.\n3. Name one likely bias or gap in coverage.\n4. Explain how people without access to the tool could participate.\n5. Propose a privacy safeguard, a human verification step and a way to correct errors.",
            "Use public or fictional information for your exercise. Do not use real identifiable household records to demonstrate your idea.",
            "### 8. Bringing Module 03 together",
            "You began this module by comparing sensors with a water-sharing agreement. You then explored mobility systems, agriculture, ecosystem restoration and digital tools.",
            "The common thread is not technology. It is the relationship between a diagnosed problem, an appropriate mechanism and the people who can deliver and sustain the solution.",
            "For your Responsible Solution Comparison assignment, select two approaches and apply the same standards to both. Examine evidence, readiness, cost, accessibility, environmental trade-offs, local skills, maintenance and ownership. Propose an indicator that would tell you whether a pilot is worth continuing.",
            "You do not need to choose the most impressive option. You need to explain why your recommendation makes sense, which assumptions still require testing and how the people affected will be protected. That is responsible innovation."
          ],
          "keyIdea": "Responsible digital climate work includes verification, inclusion and privacy. Technology can support your judgement, but it cannot replace your responsibility for the evidence and decisions.",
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
          "minutes": 20,
          "richBody": true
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
