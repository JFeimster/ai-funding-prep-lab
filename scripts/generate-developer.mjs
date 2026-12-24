import {mkdir,writeFile} from 'node:fs/promises';
import {developerPage,developerRoutes,portableDemo} from './developer-pages.mjs';
import {contractFiles} from './developer-contracts.mjs';
const root=new URL('../',import.meta.url);
const files={...Object.fromEntries(developerRoutes.map(r=>[r+'/index.html',developerPage(r)])),'developer-kit/examples/index.html':portableDemo(),...Object.fromEntries(Object.entries(contractFiles()).map(([p,s])=>['developer-kit/'+p,s]))};
for(const [p,s] of Object.entries(files)){const url=new URL(p,root);await mkdir(new URL('./',url),{recursive:true});await writeFile(url,s);}
console.log('Generated developer pages, portable demo, 13 schemas, registry and synthetic examples.');
