// Preview deployments are private validation builds, not SEO publishing jobs.
const {spawnSync}=require('node:child_process');

if(process.env.VERCEL_ENV==='preview'){
 console.log('[WOMATE] Preview build: skipping live-data SEO generation and IndexNow.');
}else{
 for(const script of [
  'scripts/prerender-publications.cjs',
  'scripts/validate-seo-output.cjs',
  'scripts/notify-indexnow.cjs'
 ]){
  const result=spawnSync(process.execPath,[script],{stdio:'inherit',env:process.env});
  if(result.error)throw result.error;
  if(result.status!==0)process.exit(result.status??1);
 }
}
