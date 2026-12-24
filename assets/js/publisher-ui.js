import {campaignMaterial,filterAssets,formats,recommendedFormat,assetPath} from './campaign-studio.js';
import {zipFiles} from './zip-store.js';
import {maxEmbedHeight} from './distribution.js';
const $=id=>document.getElementById(id);const status=$('status');let registry=[],current=null,exporting=false;const selected=new Set();
const fields=['tool','audience','channel','campaign','partner-label','partner-id','format','layout','height','action'];
const values=()=>({channel:$('channel').value,audience:$('audience').value,campaign:$('campaign').value,partnerLabel:$('partner-label').value,partnerId:$('partner-id').value,format:$('format').value,layout:$('layout').value,height:$('height').value,action:$('action').value});
const tell=(text,error=false)=>{status.textContent=text;status.dataset.error=error?'1':'0';};
function update(){
  try{const height=$('height'),max=maxEmbedHeight($('channel').value);height.max=String(max);if(Number(height.value)>max)height.value=String(max);$('widget-height-note').textContent=max===1200?'Wix Blog and Groups: responsive width up to 940 px, height 400–1200 px. Project defaults; preview actual placement.':'Other channels: responsive width, height 400–3000 px. Existing frame policy applies.';const t=registry.find(t=>t.slug===$('tool').value);if(!t)throw Error('Resource unavailable');current=campaignMaterial(t,values());for(const k of ['copy','link','card','widget'])$(k).value=current[k];$('subject').textContent=current.subject;$('preview').src=current.asset;$('preview').alt=t.title+' conceptual artwork';$('open-tool').href=current.link;$('download-preview').href=current.asset;$('placement').textContent=current.placement;$('format-note').textContent='Recommended for '+$('channel').selectedOptions[0].textContent+': '+formats[recommendedFormat(values().channel)];$('widget-note').textContent=t.embed?'Iframe widget: only for existing permitted frame domains. Linked-image HTML works on other sites.':'This resource is a kit, not an interactive tool; use the linked-image card.';$('open-tool').removeAttribute('aria-disabled');for(const b of document.querySelectorAll('[data-copy],#export-selected'))b.disabled=b.id==='export-selected'&&exporting;if(!exporting)tell('Campaign ready.');}catch(e){current=null;for(const k of ['copy','link','card','widget'])$(k).value='';for(const b of document.querySelectorAll('[data-copy],#export-selected'))b.disabled=true;$('open-tool').removeAttribute('href');$('download-preview').removeAttribute('href');$('open-tool').setAttribute('aria-disabled','true');tell(e.message,true);}
}
function filter(){const visible=new Set(filterAssets(registry,$('search').value,$('kind').value).map(t=>t.slug));for(const el of document.querySelectorAll('[data-asset]'))el.hidden=!visible.has(el.dataset.asset);$('gallery-count').textContent=`${visible.size} of ${registry.length} resources · ${selected.size} selected`;}
function selectResource(slug){$('tool').value=slug;update();$('studio').scrollIntoView({behavior:'smooth',block:'start'});$('tool').focus({preventScroll:true});}
function download(blob,filename){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);}
async function exportSelected(){
  if(!current||exporting)return;exporting=true;const snapshot=current,button=$('export-selected');button.disabled=true;
  try{const o=snapshot.options,active=registry.find(t=>t.slug===$('tool').value),items=selected.size?registry.filter(t=>selected.has(t.slug)):[active],files=Object.create(null);const modes=$('all-formats').checked?Object.keys(formats):[o.format];
    files['README.txt']='AI Funding Prep Lab campaign kit\nConceptual promotional graphics, not product screenshots. No guaranteed funding or returns. Campaign labels and PCC IDs do not confirm commission credit. Verify Tally capture with the intake owner. Use linked cards on external sites; iframe embeds are restricted.\n';
    files['campaign.json']=JSON.stringify({version:'1.3.0',options:snapshot.options,resources:items.map(x=>x.slug)},null,2);
    let n=0;for(const t of items){const m=campaignMaterial(t,o);files[t.slug+'/caption.txt']=m.copy;files[t.slug+'/linked-image.html']=m.card;files[t.slug+'/widget.html']=m.widget;files[t.slug+'/placement.txt']=m.placement+'\n'+m.link;for(const format of modes){const path=assetPath(t,format);const r=await fetch(path);if(!r.ok)throw Error('Asset unavailable: '+path);files[path.slice(1)]=new Uint8Array(await r.arrayBuffer());}tell(`Preparing ${++n} of ${items.length} resources...`);}
    download(zipFiles(files),'funding-prep-'+snapshot.options.campaign+'.zip');tell(`ZIP prepared: ${items.length} resource(s), ${Object.keys(files).length} entries.`);
  }catch(e){tell('Export failed: '+e.message,true);}finally{exporting=false;button.disabled=!current;}
}
async function init(){
  try{const r=await fetch('/assets/js/publisher-registry.json');if(!r.ok)throw Error('Registry unavailable');registry=await r.json();if(!Array.isArray(registry)||registry.length!==10)throw Error('Unexpected resource inventory');
    for(const id of fields)$(id).addEventListener(id==='campaign'||id.startsWith('partner-')||id==='height'?'input':'change',()=>{if(id==='channel')$('format').value=recommendedFormat($('channel').value);update();});
    for(const b of document.querySelectorAll('[data-copy]'))b.addEventListener('click',async()=>{const f=$(b.dataset.copy);if(!current)return;try{await navigator.clipboard.writeText(f.value);tell('Copied.');}catch{f.focus();f.select();tell('Clipboard unavailable. Select and copy manually.');}});
    for(const b of document.querySelectorAll('[data-use]'))b.addEventListener('click',()=>selectResource(b.dataset.use));
    for(const c of document.querySelectorAll('[data-select]'))c.addEventListener('change',()=>{if(c.checked)selected.add(c.dataset.select);else selected.delete(c.dataset.select);filter();});
    $('search').addEventListener('input',filter);$('kind').addEventListener('change',filter);$('clear-selection').addEventListener('click',()=>{selected.clear();for(const c of document.querySelectorAll('[data-select]'))c.checked=false;filter();});$('export-selected').addEventListener('click',exportSelected);
    $('format').value=recommendedFormat($('channel').value);update();filter();
  }catch(e){tell('Campaign Studio unavailable: '+e.message+'. Static asset links and full ZIP downloads remain available.',true);}
}
init();
