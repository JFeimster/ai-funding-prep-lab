import {mkdir,writeFile} from 'node:fs/promises';import {workspaceRoutes,workspacePage} from './workspace-pages.mjs';
for(const r of workspaceRoutes){const dest=new URL('../'+r+'/',import.meta.url);await mkdir(dest,{recursive:true});await writeFile(new URL('index.html',dest),workspacePage(r));}console.log('Generated two workspace pages.');
