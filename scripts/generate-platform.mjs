import {mkdir,writeFile} from 'node:fs/promises';
import {platformData,platformFiles} from './platform-pages.mjs';
const root=new URL('../',import.meta.url),files=platformFiles(await platformData());
for(const [p,s] of Object.entries(files)){const u=new URL(p,root);await mkdir(new URL('.',u),{recursive:true});await writeFile(u,s);}
console.log('Generated seven platform pages and the derived discovery index.');
