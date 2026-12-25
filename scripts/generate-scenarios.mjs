import {mkdir,writeFile} from 'node:fs/promises';
import {scenarioData,scenarioPages} from './scenario-pages.mjs';
const root=new URL('../',import.meta.url),pages=scenarioPages(await scenarioData());for(const [p,s] of Object.entries(pages)){const url=new URL(p,root);await mkdir(new URL('.',url),{recursive:true});await writeFile(url,s);}console.log(`Generated ${Object.keys(pages).length} canonical scenario pages.`);
