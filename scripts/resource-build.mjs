import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {resourceFiles,resourcePage,validateRegistry,routes,kinds} from './resource-library.mjs';
import {zipFiles,inspectZip} from '../assets/js/zip-store.js';
const root=new URL('../',import.meta.url),out=new URL('dist/',root),dest=new URL('downloads/preparation/',out);
const registry=JSON.parse(await readFile(new URL('assets/js/resource-library.json',root),'utf8')),catalog=JSON.parse(await readFile(new URL('assets/js/catalog.json',root),'utf8'));
const resources=validateRegistry(registry,catalog);await mkdir(dest,{recursive:true});
const all={},collections={templates:{},prompts:{},playbooks:{}};
for(const r of resources){const files=resourceFiles(r);Object.assign(all,files);Object.assign(collections[kinds[r.kind].toLowerCase()],files);}
const hash=b=>createHash('sha256').update(b).digest('hex');
const manifest={version:registry.version,resources:resources.length,files:[]};
for(const [name,content] of Object.entries(all)){await writeFile(new URL(name,dest),content);manifest.files.push({name,bytes:Buffer.byteLength(content),sha256:hash(content)});}
for(const [kind,files] of Object.entries({...collections,'all-resources':all})){const bytes=new Uint8Array(await zipFiles(files).arrayBuffer());assert.deepEqual(inspectZip(bytes),Object.keys(files));await writeFile(new URL(kind+'.zip',dest),bytes);manifest.files.push({name:kind+'.zip',bytes:bytes.length,sha256:hash(bytes)});}
await writeFile(new URL('manifest.json',dest),JSON.stringify(manifest,null,2)+'\n');
for(const route of routes){const html=resourcePage(route,registry,catalog);assert.equal(await readFile(new URL(route+'/index.html',out),'utf8'),html,'Generated page mismatch: '+route);}
for(const f of manifest.files){const bytes=await readFile(new URL(f.name,dest));assert.equal(hash(bytes),f.sha256);assert.equal(bytes.length,f.bytes);}
console.log(`v1.4 resource library verified: ${resources.length} resources, ${Object.keys(all).length} files, 4 CRC-validated ZIPs, 4 pages.`);
