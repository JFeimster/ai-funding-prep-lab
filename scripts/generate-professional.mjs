import {mkdir,writeFile} from 'node:fs/promises';
import {professionalFiles} from './professional-pages.mjs';
for(const [p,s] of Object.entries(await professionalFiles())){const u=new URL('../'+p,import.meta.url);await mkdir(new URL('.',u),{recursive:true});await writeFile(u,s);}
console.log('Generated professional toolkit pages and broker playbooks.');
