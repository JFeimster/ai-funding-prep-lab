// Browser/Node ES modules. No network, storage, credentials or hosted execution.
import {cashPlan,toolROI,checklist,workflows,safety,structures} from './engine.js';
import {steps,modes,timings,validateStep,validatePackage,parsePackage,emptyPackage,demoPackage,saveStep,clearStep,packageJSON,reportSections,reportText,completedCount,MAX_PACKAGE_BYTES,schemaVersion} from './preparation-state.js';
import {channels,shareURL,iframeHTML} from './distribution.js';
export const sdkVersion='1.6.0';
export const toolIds=Object.freeze(steps.map(s=>s[0]));
export {validateStep,validatePackage,parsePackage,emptyPackage,demoPackage,saveStep,clearStep,packageJSON,reportSections,reportText,completedCount,MAX_PACKAGE_BYTES,schemaVersion};
export function calculate(tool,input){
  const v=validateStep(tool,input);
  switch(tool){
    case 'cash-gap':return {baseline:cashPlan({...v,receipts:0,costs:0}),scenario:cashPlan(v)};
    case 'document-checklist':return checklist(v.purpose,v.age,v.states);
    case 'workflow-builder':{const w=workflows[v.workflow];return {name:w.name,tools:[...w.tools],steps:[...w.steps],prompt:w.prompt,environment:modes[v.mode]};}
    case 'tool-roi':{const result=toolROI(v);if(Object.values(result).some(x=>typeof x==='number'&&!Number.isFinite(x)))throw Error('ROI result exceeds the finite numeric range; use practical input magnitudes.');return result;}
    case 'data-safety':return safety(v.states);
    case 'financing-explorer':return {timing:timings[v.timing],structures:structures[v.purpose].map(([name,question])=>({name,question}))};
    default:throw Error('Unknown preparation tool.');
  }
}
export const cashGap=input=>calculate('cash-gap',input);
export const documents=input=>calculate('document-checklist',input);
export const workflow=input=>calculate('workflow-builder',input);
export const roi=input=>calculate('tool-roi',input);
export const dataSafety=input=>calculate('data-safety',input);
export const financing=input=>calculate('financing-explorer',input);
// Only existing public routes and channels. Never send financial inputs as campaign labels.
export function embedSnippet(tool,channel='blog',height=1100,params=new URLSearchParams()){
  const step=steps.find(s=>s[0]===tool);
  if(!step||!Object.hasOwn(channels,channel)||!(params instanceof URLSearchParams)||typeof height!=='number'||!Number.isFinite(height))throw Error('Invalid embed options.');
  const url=shareURL(tool,channel,true,params);
  return {url,html:iframeHTML(url,step[1],height,channel)};
}
