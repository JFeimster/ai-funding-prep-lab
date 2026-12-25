import {emptyPackage,parsePackage,MAX_PACKAGE_BYTES,packageJSON,completedCount} from './developer-sdk.js';
import {validateScenarios} from './scenario-model.js';
import {documentRequest,preparationPackage,purposeWorksheet,professionalOutput,handoffFiles} from './professional-model.js';
import {zipFiles} from './zip-store.js';
import {purposes} from './engine.js';
const $=id=>document.getElementById(id);
const form=$('professional-form');
if(form){
 let pkg=emptyPackage(),worksheet=null,states={},dirty=false,loaded=false;
 const fields=['purpose','age','timing'],val=id=>$(id).value;
 const status=(s,error=false)=>{$('professional-status').textContent=s;$('professional-status').classList.toggle('error',error);};
 const el=(tag,text)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;return e;};
 function readAmount(input){if(!input.value.trim()||!input.validity.valid)throw Error('Enter valid nonnegative amounts.');return Number(input.value);}
 function readWorksheet(){return purposeWorksheet({purpose:val('purpose'),age:val('age'),timing:val('timing'),available:readAmount($('contribution')),uses:[...$('use-lines').children].map(row=>({label:row.querySelector('input[type=text]').value,amount:readAmount(row.querySelector('input[type=number]'))})).filter(r=>r.label.trim()||r.amount!==0)});}
 function addLine(label='',amount=0){if($('use-lines').children.length>=12)return status('Maximum 12 cost lines.',true);const row=el('div');row.className='pro-cost-row';const l=el('input');l.type='text';l.maxLength=120;l.placeholder='e.g. Inventory';l.setAttribute('aria-label','Capital use');l.value=label;const n=el('input');n.type='number';n.min='0';n.max='1000000000000';n.step='0.01';n.value=amount;n.setAttribute('aria-label','Estimated cost USD');const b=el('button','Remove');b.type='button';b.className='secondary';b.addEventListener('click',()=>{row.remove();mark();});row.append(l,n,b);$('use-lines').append(row);}
 function mark(){dirty=true;$('professional-output').textContent='Unsaved edits. Generate the report to refresh exports.';for(const b of document.querySelectorAll('[data-pro-export]'))b.disabled=true;}
 function renderDocs(){const rows=documentRequest({purpose:val('purpose'),age:val('age'),states}).rows;$('professional-docs').replaceChildren(...rows.map(r=>{const d=el('div');d.className='checkrow';const left=el('div');left.append(el('strong',r.name),el('p',r.detail));const s=el('select');s.dataset.doc=r.id;s.setAttribute('aria-label','Status for '+r.name);for(const [v,t] of [['review','Review'],['missing','Missing'],['ready','Available']]){const o=el('option',t);o.value=v;s.append(o);}s.value=r.status;d.append(left,s);return d;}));}
 function readStates(){return Object.fromEntries([...$('professional-docs').querySelectorAll('select')].map(s=>[s.dataset.doc,s.value]));}
 function preview(){const k=val('output-kind');$('professional-output').textContent=professionalOutput(k,pkg,worksheet);for(const b of document.querySelectorAll('[data-pro-export]'))b.disabled=false;dirty=false;status(completedCount(pkg)+' of 6 sections saved locally. Review before sharing.');}
 function load(p){if((dirty||completedCount(pkg))&&!confirm('Replace the current local preparation package and unsaved worksheet?'))return;pkg=p;worksheet=null;loaded=true;const d=p.steps['document-checklist'],f=p.steps['financing-explorer'];$('purpose').value=d?.purpose??f?.purpose??'working';$('age').value=d?.age??'operating';$('timing').value=f?.timing??'unknown';states=d?.states??{};$('contribution').value=0;$('use-lines').replaceChildren();renderDocs();$('professional-provenance').textContent=p.provenance==='synthetic'?'Synthetic example loaded. Never submit fictional figures as real.':'Imported preparation inputs. Confirm provenance and source records.';preview();}
 const registry=validateScenarios(JSON.parse($('professional-scenarios').content.textContent));
 $('load-professional-scenario').addEventListener('click',()=>{try{const r=registry.find(r=>r.id===val('professional-scenario'));if(!r)throw Error('Choose a synthetic scenario.');load(r.package);}catch(e){status(e.message,true);}});
 $('professional-import').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{if(f.size>MAX_PACKAGE_BYTES)throw Error('Package exceeds 64 KiB.');load(parsePackage(await f.text()));}catch(e){status(e.message+' Current package unchanged.',true);}});
 for(const id of ['purpose','age'])$(id).addEventListener('change',()=>{states={};renderDocs();mark();});
 $('add-use').addEventListener('click',()=>{addLine();mark();});form.addEventListener('input',e=>{if(e.target.id!=='output-kind')mark();});
 $('output-kind').addEventListener('change',()=>{if(!dirty&&loaded)preview();});
 form.addEventListener('submit',e=>{e.preventDefault();try{const w=readWorksheet();pkg=preparationPackage(w,readStates(),pkg);worksheet=w;loaded=true;preview();}catch(err){status(err.message,true);}});
 $('clear-professional').addEventListener('click',()=>{if(!confirm('Clear this local session?'))return;pkg=emptyPackage();worksheet=null;states={};loaded=false;form.reset();$('use-lines').replaceChildren();addLine();renderDocs();mark();$('professional-provenance').textContent='Blank local session.';status('Session cleared.');});
 const download=(blob,name)=>{const a=el('a');const url=URL.createObjectURL(blob);a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);};
 for(const b of document.querySelectorAll('[data-pro-export]'))b.addEventListener('click',()=>{try{if(dirty||!loaded)throw Error('Generate a current report first.');const kind=b.dataset.proExport;if(kind==='zip')download(zipFiles(handoffFiles(pkg,worksheet)),'client-handoff.zip');else if(kind==='json')download(new Blob([packageJSON(pkg)],{type:'application/json'}),'preparation-package.json');else{const t=professionalOutput(val('output-kind'),pkg,worksheet);download(new Blob([kind==='md'?'# '+t:t],{type:'text/plain;charset=utf-8'}),val('output-kind')+'.'+kind);}status('Local export requested. Keep reports private.');}catch(e){status(e.message,true);}});
 addLine();renderDocs();window.addEventListener('beforeunload',e=>{if(dirty||completedCount(pkg)){e.preventDefault();e.returnValue='';}});
}
