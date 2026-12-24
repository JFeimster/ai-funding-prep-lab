// In-memory preparation packages. All calculations use the existing educational engine.
import {cashPlan, toolROI, checklist, purposes, workflows, safeguards, safety, structures, money, finite} from './engine.js';
export const schemaVersion=1;
export const steps=[
 ['cash-gap','Cash flow and reserve','Model baseline and downside cash balances.'],
 ['document-checklist','Document preparation','Identify missing and unreviewed records.'],
 ['workflow-builder','AI workflow','Select a task, environment and verification process.'],
 ['tool-roi','Software economics','Model measured time value and subscription costs.'],
 ['data-safety','Data safety','Review authorization, access and source verification.'],
 ['financing-explorer','Financing research','Prepare questions, not approval predictions.']
];
export const modes={existing:'Use existing software first',new:'Evaluate a new tool',broker:'Broker / team processing'};
export const timings={soon:'Near-term need',planned:'Planned / flexible',unknown:'Not yet determined'};
export const MAX_PACKAGE_BYTES=65536;
const keys=steps.map(s=>s[0]);
const boundary='Educational preparation only. Not a credit decision, approval prediction, financing recommendation or compliance certification. Verify source records, assumptions and actual provider requirements. Keep reports private.';
function record(x,expected,label){if(x===null||typeof x!=='object'||Array.isArray(x)||Object.getPrototypeOf(x)!==Object.prototype||Object.keys(x).length!==expected.length||expected.some(k=>!Object.hasOwn(x,k)))throw Error('Invalid '+label+' fields.');return x;}
function one(v,options,label){if(typeof v!=='string'||!options.includes(v))throw Error('Invalid '+label+'.');return v;}
function count(n,label,min,max){finite(n,label,min,max);if(!Number.isInteger(n))throw Error(label+' must be an integer.');return n;}
function statuses(x,allowed,values,label){if(!x||typeof x!=='object'||Array.isArray(x)||Object.getPrototypeOf(x)!==Object.prototype)throw Error('Invalid '+label+'.');const out={};for(const [k,v] of Object.entries(x)){one(k,allowed,label+' key');out[k]=one(v,values,label+' status');}return out;}
export function validateStep(key,value){
 switch(key){
 case 'cash-gap':{const v=record(value,['opening','reserve','months','receipts','costs'],'cash flow');if(!Array.isArray(v.months)||v.months.length<1||v.months.length>12)throw Error('Use 1–12 months.');for(const m of v.months)record(m,['inflow','outflow'],'month');cashPlan(v);cashPlan({...v,receipts:0,costs:0});return {...v,months:v.months.map(m=>({...m}))};}
 case 'document-checklist':{const v=record(value,['purpose','age','states'],'documents');one(v.purpose,Object.keys(purposes),'purpose');one(v.age,['startup','operating'],'stage');const allowed=checklist(v.purpose,v.age).map(d=>d.id);return {...v,states:statuses(v.states,allowed,['ready','missing','review'],'document')};}
 case 'workflow-builder':{const v=record(value,['workflow','mode'],'workflow');one(v.workflow,Object.keys(workflows),'workflow');one(v.mode,Object.keys(modes),'environment');return {...v};}
 case 'tool-roi':{const v=record(value,['cost','hours','rate','setup','months'],'ROI');count(v.months,'Horizon',1,60);toolROI(v);return {...v};}
 case 'data-safety':{const v=record(value,['states'],'data safety');return {states:statuses(v.states,safeguards.map(s=>s[0]),['unknown','no','yes'],'control')};}
 case 'financing-explorer':{const v=record(value,['purpose','timing'],'financing');one(v.purpose,Object.keys(purposes),'purpose');one(v.timing,Object.keys(timings),'timing');return {...v};}
 default:throw Error('Unknown preparation step.');
 }
}
export function emptyPackage(){return {schemaVersion,provenance:'user',steps:Object.fromEntries(keys.map(k=>[k,null]))};}
export function validatePackage(value){const v=record(value,['schemaVersion','provenance','steps'],'package');if(v.schemaVersion!==schemaVersion)throw Error('Unsupported preparation package version.');one(v.provenance,['user','synthetic'],'provenance');record(v.steps,keys,'step inventory');return {schemaVersion,provenance:v.provenance,steps:Object.fromEntries(keys.map(k=>[k,v.steps[k]===null?null:validateStep(k,v.steps[k])]))};}
export function parsePackage(text){if(typeof text!=='string'||new TextEncoder().encode(text).length>MAX_PACKAGE_BYTES)throw Error('Preparation package exceeds 64 KiB.');let v;try{v=JSON.parse(text);}catch{throw Error('Invalid JSON package.');}return validatePackage(v);}
export function saveStep(pkg,key,value){const v=validatePackage(pkg);v.steps[key]=validateStep(key,value);return v;}
export function clearStep(pkg,key){one(key,keys,'step');const v=validatePackage(pkg);v.steps[key]=null;return v;}
export function packageJSON(pkg){return JSON.stringify(validatePackage(pkg),null,2)+'\n';}
export function completedCount(pkg){return Object.values(validatePackage(pkg).steps).filter(v=>v!==null).length;}
const percent=n=>n===null?'Not applicable':n.toFixed(1)+'%';
const number=n=>n===null?'Not applicable':n.toFixed(1);
export function stepReport(key,input){const v=validateStep(key,input);switch(key){
 case 'cash-gap':{const b=cashPlan({...v,receipts:0,costs:0}),s=cashPlan(v);return [`Opening cash: ${money(v.opening)}`,`Reserve target: ${money(v.reserve)}`,`Opening reserve gap: ${money(b.openingGap)}`,`Baseline low: ${money(b.lowest)} (month ${b.month})`,`Baseline reserve gap: ${money(b.gap)}`,`Downside assumptions: receipts ${v.receipts}%, costs ${v.costs}%`,`Scenario low: ${money(s.lowest)} (month ${s.month})`,`Scenario reserve gap: ${money(s.gap)}`,...b.rows.map((r,i)=>`Month ${r.month}: opening ${money(r.opening)}; receipts ${money(r.inflow)}; payments ${money(r.outflow)}; baseline closing ${money(r.balance)}; scenario closing ${money(s.rows[i].balance)}`),'Reserve gaps are month-end estimates, not recommended borrowing amounts. Review intramonth timing and repayment obligations.'];}
 case 'document-checklist':{const ds=checklist(v.purpose,v.age,v.states);return [`Purpose: ${purposes[v.purpose]}`,`Stage: ${v.age}`,`Marked available: ${ds.filter(x=>x.status==='ready').length}/${ds.length}`,...ds.map(x=>`[${x.status}] ${x.name}: ${x.detail}`),'Confirm actual lender requirements and reconcile source records.'];}
 case 'workflow-builder':{const w=workflows[v.workflow];return [`Task: ${w.name}`,`Environment: ${modes[v.mode]}`,...w.tools.map(x=>'Tool to investigate: '+x),...w.steps.map((x,i)=>`${i+1}. ${x}`),`Prompt template: ${w.prompt}`,...[{existing:'Check existing software before buying.',new:'Verify pricing, privacy, retention and measurable need.',broker:'Use approved borrower-data handling and human review.'}[v.mode]],'Verify material calculations and current provider information.'];}
 case 'tool-roi':{const r=toolROI(v);return [`Monthly cost: ${money(v.cost)}`,`Measured monthly hours saved: ${v.hours}`,`Hourly time value: ${money(v.rate)}`,`Setup cost: ${money(v.setup)}`,`Horizon: ${v.months} months`,`Monthly modeled net: ${money(r.net)}`,`Total modeled cost: ${money(r.totalCost)}`,`Total modeled benefit: ${money(r.totalBenefit)}`,`Net modeled value: ${money(r.totalNet)}`,`Break-even hours/month: ${number(r.breakEvenHours)}`,`Setup payback: ${r.payback===null?'No positive monthly net':number(r.payback)+' months'}`,`Modeled ROI: ${percent(r.roi)}`,'Time value is not guaranteed cash savings or income.'];}
 case 'data-safety':{const r=safety(v.states);return [`Confirmed controls: ${r.confirmed}/${r.results.length}`,`Unresolved controls: ${r.unresolved}`,...r.results.map(x=>`[${x.status}] ${x.name}: ${x.detail}`),'A checklist does not authorize sharing or certify compliance.'];}
 case 'financing-explorer':return [`Purpose: ${purposes[v.purpose]}`,`Timing: ${timings[v.timing]}`,...structures[v.purpose].map(([name,q])=>`${name}: ${q}`),'Ask about total cost, repayment frequency, collateral, guarantees, prepayment and actual eligibility. These are research categories, not offers.'];
 }}
export function reportSections(pkg){const p=validatePackage(pkg);return steps.map(([key,title])=>({key,title,complete:p.steps[key]!==null,lines:p.steps[key]===null?['Not completed. No result calculated.']:stepReport(key,p.steps[key])}));}
export function reportText(pkg,markdown=false){const ss=reportSections(pkg);return [markdown?'# Funding preparation report':'FUNDING PREPARATION REPORT',...(pkg.provenance==='synthetic'?['SYNTHETIC DEMONSTRATION — NOT REAL BUSINESS FIGURES']:[]),`${ss.filter(s=>s.complete).length} of ${ss.length} sections completed. Completion measures preparation only, not eligibility.`,boundary,...ss.map(s=>(markdown?'## ':'')+s.title+'\n\n'+s.lines.map(x=>markdown?'- '+x:x).join('\n'))].join('\n\n')+'\n';}
export function demoPackage(){const p=emptyPackage();return validatePackage({...p,provenance:'synthetic',steps:{'cash-gap':{opening:30000,reserve:20000,months:[{inflow:65000,outflow:80000},{inflow:70000,outflow:88000},{inflow:105000,outflow:75000}],receipts:-10,costs:5},'document-checklist':{purpose:'working',age:'operating',states:{objective:'ready',bank:'review',pl:'missing'}},'workflow-builder':{workflow:'forecast',mode:'existing'},'tool-roi':{cost:49,hours:5,rate:35,setup:150,months:12},'data-safety':{states:{authorization:'yes',policy:'unknown',minimize:'yes'}},'financing-explorer':{purpose:'working',timing:'planned'}}});}
