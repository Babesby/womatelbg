// Local and preview builds validate UI without publishing live-data SEO.
const {spawnSync}=require('node:child_process');

const vercelEnv=process.env.VERCEL_ENV;
const production=vercelEnv==='production'||(!vercelEnv&&process.env.NODE_ENV==='production');
const explicitSeo=process.env.WOMATE_SEO_BUILD==='true';
// Never allow an environment flag to bypass production SEO validation.
const fullSeo=production||explicitSeo;
function run(script,env=process.env){
 const result=spawnSync(process.execPath,[script],{stdio:'inherit',env});
 if(result.error)throw result.error;
 if(result.status!==0)process.exit(result.status??1);
}

if(fullSeo){
 // Fresh public consent/approval data and current Vite asset references are required
 // for every immutable production artifact. Never reuse stale public profile HTML.
 const seoEnv={...process.env,NODE_ENV:'production'};
 run('scripts/prerender-publications.cjs',seoEnv);
 run('scripts/validate-seo-output.cjs',seoEnv);
 // Submit IndexNow deliberately after publishing, not on every UI deployment.
 // Retain an explicit opt-in for existing deployment configurations.
 if(process.env.INDEXNOW_ENABLED==='true'&&production){
  run('scripts/notify-indexnow.cjs',seoEnv);
 }else{
  console.log('[WOMATE] SEO validated; IndexNow notification is a separate opt-in task.');
 }
}else{
 console.log('[WOMATE] Local/preview UI build: skipping live-data SEO generation and IndexNow.');
}

// Generate current public route metadata in all build modes.
run('scripts/priority-seo.cjs');
