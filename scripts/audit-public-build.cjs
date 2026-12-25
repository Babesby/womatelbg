// Zero-network, build-time public artifact safety check.
// No runtime dependencies, API calls, visitor challenges or telemetry.
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'../dist');
if(!fs.existsSync(root))throw new Error('Public build directory missing');
const prohibited=/\.(?:map|sql|sqlite|db|pem|key|p12|pfx|bak|env)$/i;
const prohibitedNames=new Set(['.env','.env.local','service-account.json','credentials.json']);
let files=0;
function walk(dir){
 for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
  const abs=path.join(dir,entry.name);
  if(entry.isSymbolicLink())throw new Error('Public build contains a symbolic link: '+path.relative(root,abs));
  if(entry.isDirectory()){walk(abs);continue;}
  if(!entry.isFile())continue;
  files++;
  const rel=path.relative(root,abs);
  if(prohibited.test(entry.name)||prohibitedNames.has(entry.name.toLowerCase()))throw new Error('Sensitive artifact in public build: '+rel);
 }
}
walk(root);
console.log('[WOMATE] Public artifact hygiene passed ('+files+' files; no sensitive extensions/source maps).');
