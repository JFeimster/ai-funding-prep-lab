import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {workspaceRoutes,workspacePage} from './workspace-pages.mjs';
import {demoPackage,packageJSON,parsePackage,reportSections} from '../assets/js/preparation-state.js';
const root=new URL('../dist/',import.meta.url);
for(const r of workspaceRoutes)assert.equal(await readFile(new URL(r+'/index.html',root),'utf8'),workspacePage(r),'Workspace route mismatch');
assert.equal(reportSections(parsePackage(packageJSON(demoPackage()))).filter(s=>s.complete).length,6);
console.log('v1.5 workspace verified: two pages, six preparation models and round-trip package contract.');
