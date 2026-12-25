import {mkdir,writeFile} from 'node:fs/promises';
import {capabilityData,capabilityFiles} from './ai-capability-files.mjs';
import {aiRoutes,capabilityPage} from './ai-capability-pages.mjs';
const {items}=await capabilityData(),root=new URL('../',import.meta.url);
for(const [p,s] of Object.entries({...Object.fromEntries(Object.entries(capabilityFiles(items)).map(([p,s])=>['ai-kit/'+p,s])),...Object.fromEntries(aiRoutes.map(r=>[r+'/index.html',capabilityPage(r,items)]))})){const u=new URL(p,root);await mkdir(new URL('./',u),{recursive:true});await writeFile(u,s);}
console.log('Generated six capability packages and three library pages.');
