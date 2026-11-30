import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {readFileSync,readdirSync,statSync,mkdirSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {zipSync} from 'fflate';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'), payload={};
// ZIP stores a local wall-clock timestamp without a time zone. Keep those fields
// constant on every build machine instead of converting a fixed UTC instant.
const archiveTime=new Date(2026,0,1,0,0,0);
function add(source,dest=source){
  const full=path.join(root,source);
  if(statSync(full).isDirectory())for(const name of readdirSync(full).sort())add(path.join(source,name),path.join(dest,name));
  else payload['emulsion/'+dest.split(path.sep).join('/')]=[new Uint8Array(readFileSync(full)),{mtime:archiveTime}];
}
for(const entry of ['.codex-plugin','.claude-plugin','skills','examples','assets','README.md','LICENSE','THIRD_PARTY_NOTICES.md','third_party','docs/recipe-format.md','docs/raw-decoder-build.md','docs/getting-started.md','docs/automation.md','docs/development.md','docs/film-and-scanners.md','docs/images','docs/demos','CONTRIBUTING.md','scripts/emulsion.mjs'])add(entry);
for(const entry of ['Emulsion.html','package.json','package-lock.json','bin','lib','src/film.js','src/recipe.js'])add(entry,path.join('runtime',entry));
const zip=zipSync(payload,{level:6});
if(zip.length>100*1024*1024)throw new Error('Plugin exceeds the 100 MiB archive limit.');
mkdirSync(path.join(root,'dist'),{recursive:true});
const archive=path.join(root,'dist/emulsion-plugin.zip');writeFileSync(archive,zip);
const sha=createHash('sha256').update(zip).digest('hex');
writeFileSync(archive+'.sha256',sha+'  emulsion-plugin.zip\n');
process.stdout.write(JSON.stringify({archive,bytes:zip.length,sha256:sha})+'\n');
