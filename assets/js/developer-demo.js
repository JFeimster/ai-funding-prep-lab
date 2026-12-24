import {calculate,toolIds,demoPackage,emptyPackage,saveStep,reportText,packageJSON,parsePackage,embedSnippet} from './developer-sdk.js';
const $=id=>document.getElementById(id),sample=demoPackage();
function show(value){$('demo-output').textContent=typeof value==='string'?value:JSON.stringify(value,null,2);}
function load(){const id=$('demo-tool').value;if(!toolIds.includes(id))return;$('demo-input').value=JSON.stringify(sample.steps[id],null,2);$('demo-status').textContent='Synthetic example loaded.';show(calculate(id,sample.steps[id]));}
$('demo-tool').addEventListener('change',load);
$('demo-load').addEventListener('click',load);
$('demo-run').addEventListener('click',()=>{try{const text=$('demo-input').value;if(new TextEncoder().encode(text).length>65536)throw Error('Use at most 64 KiB of JSON.');const input=JSON.parse(text),id=$('demo-tool').value;show(calculate(id,input));$('demo-status').textContent='Calculated locally.';}catch(e){show('');$('demo-status').textContent=e.message;}});
$('demo-report').addEventListener('click',()=>{try{const text=$('demo-input').value;if(new TextEncoder().encode(text).length>65536)throw Error('Use at most 64 KiB of JSON.');const pkg=saveStep(emptyPackage(),$('demo-tool').value,JSON.parse(text));show(reportText(parsePackage(packageJSON(pkg)),true));$('demo-status').textContent='Single-step report generated; other sections explicitly incomplete.';}catch(e){show('');$('demo-status').textContent=e.message;}});
$('demo-package').addEventListener('click',()=>{show(packageJSON(sample));$('demo-status').textContent='Synthetic package, schemaVersion 1.';});
$('demo-embed').addEventListener('click',()=>{try{const h=$('demo-height');if(!h.validity.valid||!h.value)throw Error('Enter a height between 400 and 3000 pixels.');show(embedSnippet($('demo-tool').value,$('demo-channel').value,Number(h.value)));$('demo-status').textContent='Markup generated; iframe not loaded. Wix project defaults apply.';}catch(e){show('');$('demo-status').textContent=e.message;}});
$('demo-copy').addEventListener('click',async()=>{const s=$('demo-output').textContent;if(!s)return;try{await navigator.clipboard.writeText(s);$('demo-status').textContent='Copied.';}catch{const box=$('demo-fallback');box.hidden=false;box.value=s;box.focus();box.select();$('demo-status').textContent='Clipboard unavailable. Copy the selected text manually.';}});
load();
