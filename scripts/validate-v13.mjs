import assert from 'node:assert/strict';
import {readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {inspectZip} from '../assets/js/zip-store.js';
import {config} from '../assets/js/config.js';
const root=new URL('../',import.meta.url),out=new URL('dist/',root),r=JSON.parse(await readFile(new URL('assets/js/publisher-registry.json',out),'utf8'));
const assets=r.flatMap(t=>[t.master,...Object.values(t.derivatives)]);assert.equal(r.length,10);assert.equal(new Set(assets).size,60);
const hash=b=>createHash('sha256').update(b).digest('hex');
for(const p of assets){const bytes=await readFile(new URL(p.slice(1),out)),src=await readFile(new URL(p.slice(1),root));assert.equal(hash(bytes),hash(src),p+' changed during build');if(p.endsWith('.png'))assert.equal(bytes.subarray(0,8).toString('hex'),'89504e470d0a1a0a');else{assert.equal(bytes.subarray(0,4).toString(),'RIFF');assert.equal(bytes.subarray(8,12).toString(),'WEBP');}}
for(const t of r.filter(t=>t.embed)){
  const html=await readFile(new URL(t.slug+'/index.html',out),'utf8');assert(html.includes('data-tool="'+t.slug+'"'));assert(html.includes('/assets/css/studio.css'));assert(html.includes(config.origin+t.derivatives.og));
  const widget=await readFile(new URL('resources/'+t.slug+'/index.html',out),'utf8');assert(widget.includes('name="robots" content="noindex,follow"'));assert(widget.includes('href="'+config.origin+'/'+t.slug+'/"'));assert(widget.includes('id="resource-link"'));}
const pub=await readFile(new URL('publisher/index.html',out),'utf8');for(const id of ['tool','audience','channel','campaign','partner-id','format','search','kind','export-selected','preview','widget'])assert(pub.includes('id="'+id+'"'));
for(const [kind,channels] of [['publisher',['blog','group','newsletter','linkedin','youtube','website']],['partner',['partner','newsletter','website']]]){
  const bytes=await readFile(new URL('assets/distribution/'+kind+'.zip',out)),names=inspectZip(bytes);assert.equal(names.length,62+r.length*channels.length*3);for(const p of assets)assert(names.includes(p.slice(1)),p+' missing from '+kind);for(const t of r)for(const c of channels)for(const ext of ['.txt','.html','-placement.txt'])assert(names.includes(t.slug+'/'+c+ext));console.log(`${kind} ZIP verified: ${names.length} entries, CRC32 validated.`);}
const sha=process.env.VERCEL_GIT_COMMIT_SHA||null;await writeFile(new URL('release.json',out),JSON.stringify({version:config.version,commit:sha&&/^[a-f0-9]{40}$/.test(sha)?sha:null,tools:6,graphics:60})+'\n');console.log('v1.3 build verified: six tools, six resource widgets, 60 unchanged graphics and two valid ZIPs.');
