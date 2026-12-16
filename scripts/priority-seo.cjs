// Route-specific metadata on the original Vite entry document. No private routes are changed.
const fs=require('node:fs');
const path=require('node:path');
const dist=path.resolve(__dirname,'../dist');
const origin='https://www.womate.org';
const pages={
  "/": [
    "WOMATE | Women Leading Climate Action",
    "Rooted in Africa and expanding across Asia, WOMATE advances women's climate leadership through technology, mentorship, research and community.",
    "WOMATE"
  ],
  "/she-leads": [
    "She Leads Climate Mentorship Programme – Africa | WOMATE",
    "Explore She Leads Africa, the African edition of WOMATE's She Leads Climate Mentorship Programme for emerging women climate leaders.",
    "She Leads"
  ],
  "/she-leads/asia": [
    "She Leads Climate Mentorship Programme – Asia | WOMATE",
    "Explore She Leads Asia, the Asian edition of WOMATE's She Leads Climate Mentorship Programme for emerging women climate leaders.",
    "She Leads Asia"
  ],
  "/circle": [
    "The WOMATE Circle | Climate Community for Women",
    "Connect with a professional climate community for women, access learning and opportunities, and build long-term leadership networks.",
    "The Circle"
  ],
  "/leadership": [
    "About WOMATE | Our Organisation & Leadership",
    "Meet WOMATE, an Africa-rooted organisation advancing women's climate leadership through technology, research, programmes and community.",
    "About WOMATE"
  ],
  "/donate": [
    "Donate | Support Women in Climate | WOMATE",
    "Support WOMATE's women-led climate programmes, research, technology, training and community action.",
    "Donate"
  ],
  "/talent-discovery": [
    "Talent Discovery | Women Climate Leaders | WOMATE",
    "Discover WOMATE-approved climate talent, public professional profiles and verified programme achievements in climate action and sustainability.",
    "Talent Discovery"
  ],
  "/publications": [
    "Publications | Climate Research & Stories | WOMATE",
    "Read original climate research, articles, policy perspectives and women-led climate action stories from WOMATE.",
    "Publications"
  ],
  "/voices-impact": [
    "Voices & Impact | She Leads Stories | WOMATE",
    "Explore first-hand participant reflections, programme evaluations and experiences from WOMATE She Leads Africa.",
    "Voices & Impact"
  ]
};
const template=fs.readFileSync(path.join(dist,'index.html'),'utf8');
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const priorityLinks=Object.entries(pages).filter(([route])=>route!=='/').map(([route,data])=>'<li><a href="'+route+'">'+esc(data[2])+'</a></li>').join('');
const directory=path.join(dist,'seo-entry');
fs.mkdirSync(directory,{recursive:true});
for(const [route,[title,description,label]] of Object.entries(pages)){
 if(route==='/voices-impact')continue;
 const canonical=origin+route;
 const schema=route==='/'?[{'@context':'https://schema.org','@type':'WebSite','@id':origin+'/#website',name:'WOMATE',alternateName:'Women in Climate',url:origin+'/',publisher:{'@id':origin+'/#organization'}},{'@context':'https://schema.org','@type':'Organization','@id':origin+'/#organization',name:'WOMATE',alternateName:'Women in Climate',url:origin+'/',description,areaServed:['Africa','Asia'],logo:origin+'/assets/img/favicon.png'}]:[];
 const tag=(key,name,value)=>'<meta data-rh="true" '+key+'="'+name+'" content="'+esc(value)+'">';
 const heroPoster=route==='/she-leads'?'/assets/hero/she-leads-africa-poster.webp':route==='/she-leads/asia'?'/assets/asia/she-leads-asia-poster.webp':null;
 const head=(heroPoster?'<link rel="preload" as="image" href="'+heroPoster+'" fetchpriority="high">':'')+'<link data-rh="true" rel="canonical" href="'+canonical+'">'+tag('name','description',description)+tag('property','og:type','website')+tag('property','og:site_name','WOMATE')+tag('property','og:title',title)+tag('property','og:description',description)+tag('property','og:url',canonical)+tag('property','og:image',origin+'/og-womate.png')+tag('name','twitter:card','summary_large_image')+tag('name','twitter:title',title)+tag('name','twitter:description',description)+tag('name','twitter:image',origin+'/og-womate.png')+schema.map(s=>'<script data-rh="true" type="application/ld+json">'+JSON.stringify(s).replace(/</g,'\\u003c')+'</script>').join('');
 const fallback='<noscript><main><h1>'+esc(label)+'</h1><p>'+esc(description)+'</p><nav aria-label="Explore WOMATE"><a href="/">WOMATE Home</a><ul>'+priorityLinks+'</ul></nav></main></noscript>';
 let html=template.replace(/<title>[\s\S]*?<\/title>/i,'<title>'+esc(title)+'</title>').replace(/<meta[^>]*(?:name=["'](?:description|twitter:[^"']+)["']|property=["']og:[^"']+["'])[^>]*>\s*/gi,'').replace(/<link[^>]*rel=["']canonical["'][^>]*>\s*/gi,'').replace('</head>',head+'\n</head>');
 if(!html.includes('<div id="root"></div>'))throw Error('Missing SPA root');
 html=html.replace('<div id="root"></div>','<div id="root"></div>'+fallback);
 const output=route==='/'?path.join(dist,'index.html'):path.join(directory,route.slice(1).replaceAll('/','-')+'.html');
 fs.writeFileSync(output,html);
 if(!html.includes('href="'+canonical+'"')||!html.includes('href="/talent-discovery"'))throw Error('Invalid SEO shell '+route);
}
console.log('[WOMATE priority SEO] Generated '+(Object.keys(pages).length-1)+' public entry documents.');
