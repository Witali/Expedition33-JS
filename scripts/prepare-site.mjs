import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';

const root=fileURLToPath(new URL('../',import.meta.url));
const source=await fs.readFile(path.join(root,'detailed/index.html'));
const zip=await fs.readFile(path.join(root,'downloads/expedition33-full.zip'));
const manifest=JSON.parse(await fs.readFile(path.join(root,'downloads/build.json'),'utf8'));
const hash=data=>createHash('sha256').update(data).digest('hex');
if(hash(source)!==manifest.sourceSha256)throw Error('Download ZIP is stale. Rebuild full with --download.');
if(hash(zip)!==manifest.sha256||zip.length!==manifest.zipBytes)throw Error('Download ZIP does not match its build record.');
const site=path.join(root,'_site');
await fs.mkdir(path.join(site,'compact'),{recursive:true});
await fs.mkdir(path.join(site,'downloads'),{recursive:true});
await fs.writeFile(path.join(site,'index.html'),source);
await fs.copyFile(path.join(root,'compact/index.html'),path.join(site,'compact/index.html'));
await fs.writeFile(path.join(site,'downloads/expedition33-full.zip'),zip);
console.log('Prepared game and historical compact snapshot. Download ZIP: '+zip.length+' bytes; target '+manifest.limit+'.');
