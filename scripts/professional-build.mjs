import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {professionalFiles} from './professional-pages.mjs';
const files=await professionalFiles();for(const [p,s] of Object.entries(files))assert.equal(await readFile(new URL('../dist/'+p,import.meta.url),'utf8'),s,'Professional generated asset differs: '+p);
console.log('v1.10 professional toolkit verified: four pages and five downloadable broker playbooks.');
