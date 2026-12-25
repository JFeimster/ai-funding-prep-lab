// Copy only public runtime assets; do not publish tests or project documentation.
import {mkdir,rm,cp,copyFile} from 'node:fs/promises';
const root=new URL('../',import.meta.url),out=new URL('dist/',root);
await rm(out,{recursive:true,force:true});await mkdir(out,{recursive:true});
for(const file of ['index.html','404.html','robots.txt','sitemap.xml','llms.txt'])await copyFile(new URL(file,root),new URL(file,out));
for(const dir of ['assets','cash-gap','document-checklist','workflow-builder','tool-roi','data-safety','financing-explorer','embeds','publisher','resources','templates','prompts','playbooks','workspace','reports','developers','integrations','developer-kit','skills','agents','automations','ai-kit','scenarios','industries','case-studies','explore','start','compare','downloads','roadmap','changelog','about','professional','brokers','client-preparation','handoff'])await cp(new URL(dir+'/',root),new URL(dir+'/',out),{recursive:true});
console.log('Static deployment ready in dist/ (existing tools, resource library, 404, assets).');

await import('./publisher-build.mjs');

await import('./validate-v13.mjs');
await import('./resource-build.mjs');
await import('./workspace-build.mjs');
await import('./developer-build.mjs');
await import('./ai-capability-build.mjs');
await import('./scenario-build.mjs');
await import('./professional-build.mjs');
await import('./platform-build.mjs');
