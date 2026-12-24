import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {resourcePage,routes,validateRegistry} from './resource-library.mjs';
const root=new URL('../',import.meta.url),read=async p=>JSON.parse(await readFile(new URL(p,root),'utf8'));
const registry=await read('assets/js/resource-library.json'),catalog=await read('assets/js/catalog.json');validateRegistry(registry,catalog);
for(const route of routes){const dir=new URL(route+'/',root);await mkdir(dir,{recursive:true});await writeFile(new URL('index.html',dir),resourcePage(route,registry,catalog));}
console.log('Generated four canonical resource collection pages.');
