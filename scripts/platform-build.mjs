import assert from 'node:assert/strict';
import {readFile,writeFile,access} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {platformData,platformFiles} from './platform-pages.mjs';
const out=new URL('../dist/',import.meta.url),data=await platformData(),hash=b=>createHash('sha256').update(b).digest('hex');
for(const [p,s] of Object.entries(platformFiles(data)))assert.equal(await readFile(new URL(p,out),'utf8'),s,'Generated platform file differs: '+p);
for(const item of data.index.items){const route=new URL(item.href,'https://ai-funding-prep-lab.vercel.app').pathname;await access(new URL(route.slice(1)+(route.endsWith('/')?'index.html':''),out));}
const manifest={version:'1.10.0',files:[]};for(const item of data.index.downloads){const bytes=await readFile(new URL(item.href.slice(1),out));manifest.files.push({path:item.href,bytes:bytes.length,sha256:hash(bytes)});}
for(const dir of ['preparation','developer','ai-capabilities','scenarios']){const p='/downloads/'+dir+'/manifest.json',bytes=await readFile(new URL(p.slice(1),out));manifest.files.push({path:p,bytes:bytes.length,sha256:hash(bytes)});}
assert.equal(new Set(manifest.files.map(f=>f.path)).size,manifest.files.length);await writeFile(new URL('downloads/integrity.json',out),JSON.stringify(manifest,null,2)+'\n');console.log(`v1.9 platform verified: 7 pages, ${data.index.items.length} discovery entries, ${manifest.files.length} integrity records.`);
