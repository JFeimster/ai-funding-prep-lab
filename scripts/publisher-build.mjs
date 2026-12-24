import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {campaignMaterial} from '../assets/js/campaign-studio.js';
import {zipFiles} from '../assets/js/zip-store.js';
const root=new URL('../',import.meta.url),r=JSON.parse(await readFile(new URL('assets/js/publisher-registry.json',root),'utf8'));
const dest=new URL('dist/assets/distribution/',root);await mkdir(dest,{recursive:true});
const graphics=Object.create(null);for(const t of r)for(const p of [t.master,...Object.values(t.derivatives)])graphics[p.slice(1)]=await readFile(new URL(p.slice(1),root));
for(const kind of ['publisher','partner']){
  const files={'README.txt':'AI Funding Prep Lab v1.3. Conceptual artwork, not product screenshots. No funding or return guarantees. Use linked cards on external domains; iframe policy is unchanged. Partner identifiers are unverified until reconciled by the existing intake/partner owner. Verify Tally UTM and partner_id capture.','registry.json':JSON.stringify(r,null,2),...graphics};
  for(const t of r)for(const c of kind==='partner'?['partner','newsletter','website']:['blog','group','newsletter','linkedin','youtube','website']){
    const m=campaignMaterial(t,{channel:c,audience:kind==='partner'?'broker':'publisher'});files[t.slug+'/'+c+'.txt']=m.copy;files[t.slug+'/'+c+'.html']=m.card+'\n'+m.widget;files[t.slug+'/'+c+'-placement.txt']=m.placement+'\n'+m.link;
  }
  const blob=zipFiles(files);await writeFile(new URL(kind+'.zip',dest),new Uint8Array(await blob.arrayBuffer()));console.log(`${kind}: ${Object.keys(files).length} entries`);
}
