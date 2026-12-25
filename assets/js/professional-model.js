// Professional orchestration only: calculations and preparation inputs remain owned by the SDK.
import {calculate,validatePackage,emptyPackage,saveStep,packageJSON,reportText,completedCount} from './developer-sdk.js';
import {purposes,money} from './engine.js';
export const professionalRoutes=['professional','brokers','client-preparation','handoff'];
export const professionalPages=[
 {route:'professional',title:'Professional Funding Preparation Toolkit',summary:'A local toolkit for brokers, consultants and advisors: prepare, review and hand off a client conversation.'},
 {route:'brokers',title:'Broker Workflow Playbooks',summary:'Five guided workflows with clear review gates and reusable client communication templates.'},
 {route:'client-preparation',title:'Client Preparation & Document Requests',summary:'Build a purpose-specific document request, capital-use worksheet and financing conversation brief.'},
 {route:'handoff',title:'Portable Client Handoff Builder',summary:'Import an existing preparation package locally and generate a private, reviewable handoff report.'}
];
export const brokerFlows=[
 {id:'intake',title:'Initial intake and scope',goal:'Establish purpose, timing, records and permission before requesting sensitive information.',steps:['Confirm the business objective and business stage.','Record the desired timing and estimated uses, not an assumed approval amount.','Confirm authority to act and the approved secure document channel.','Use the purpose-specific document checklist to identify gaps.','Agree on the next review and who owns it.'],gate:'Do not request identifiers or submit an application without appropriate authorization.',links:[['/client-preparation/','Build request'],['/data-safety/','Data controls']]},
 {id:'cash-review',title:'Cash flow and capacity review',goal:'Understand timing pressure using reconciled cash assumptions.',steps:['Reconcile opening cash and expected collections to source records.','Include existing debt obligations and essential operating payments.','Model baseline and downside using the cash-gap engine.','Review intramonth timing, reserve shortfalls and repayment considerations.','Record uncertainties and assign verification.'],gate:'Reserve gaps are not recommended borrowing amounts.',links:[['/cash-gap/','Cash gap'],['/compare/','Compare synthetic scenarios']]},
 {id:'records',title:'Document readiness',goal:'Collect only relevant records in approved systems.',steps:['Confirm actual provider requirements separately.','Mark records available, missing or needing review.','Request only missing or unreviewed materials through an approved channel.','Reconcile dates, totals and source provenance.','Record unresolved discrepancies before a handoff.'],gate:'Availability is not verification; never upload documents to this toolkit.',links:[['/client-preparation/','Document request'],['/document-checklist/','Checklist engine']]},
 {id:'research',title:'Financing conversation',goal:'Prepare questions about suitable structures without making a lending decision.',steps:['Define capital purpose and timing.','Review the relevant research categories.','Ask each provider about cost, payment schedule, collateral, guarantees and restrictions.','Confirm terms and actual eligibility directly.','Summarize open questions and client decisions.'],gate:'Research categories are not offers, recommendations or approval predictions.',links:[['/financing-explorer/','Research structures'],['/skills/?topic=financing-explorer','Portable research skill']]},
 {id:'handoff',title:'Client handoff and next action',goal:'Provide a reviewable summary with clearly identified unknowns.',steps:['Import the existing preparation package or practice with a synthetic scenario.','Check source provenance and completed sections.','Confirm document availability and unresolved questions.','Export a locally generated report and review it before sharing.','Use approved communication channels and obtain separate submission authorization.'],gate:'Do not treat a completed checklist as a credit decision or authorization to share.',links:[['/handoff/','Build handoff'],['/reports/','Preparation reports']]}
];
const one=(v,allowed,label)=>{if(!allowed.includes(v))throw Error('Invalid '+label);return v;};
const amount=(n,label)=>{if(typeof n!=='number'||!Number.isFinite(n)||n<0||n>1e12)throw Error('Invalid '+label);return n;};
const plain=(s,max,label)=>{if(typeof s!=='string'||s.length>max||/[\u0000-\u001f\u007f]/.test(s))throw Error('Invalid '+label);return s.trim();};
export function purposeWorksheet({purpose,age,timing,uses,available}){
 one(purpose,Object.keys(purposes),'purpose');one(age,['operating','startup'],'business stage');one(timing,['soon','planned','unknown'],'timing');
 if(!Array.isArray(uses)||uses.length>12)throw Error('Use at most 12 cost lines');
 const lines=uses.map(v=>({label:plain(v.label,120,'cost label'),amount:amount(v.amount,'estimated cost')}));
 if(lines.some(v=>!v.label))throw Error('Enter a label for each cost line');
 const total=lines.reduce((sum,v)=>sum+v.amount,0);amount(total,'total estimate');amount(available,'available contribution');
 return {purpose,age,timing,uses:lines,available,total,uncovered:Math.max(0,total-available)};
}
export function documentRequest(input){const rows=calculate('document-checklist',input);return {rows,open:rows.filter(r=>r.status!=='ready'),ready:rows.filter(r=>r.status==='ready').length};}
export function preparationPackage(input,states,pkg=emptyPackage()){
 const w=purposeWorksheet(input),p=validatePackage(pkg);
 // Changing a funding purpose or stage invalidates previous document status selections.
 return saveStep(saveStep(p,'document-checklist',{purpose:w.purpose,age:w.age,states}),'financing-explorer',{purpose:w.purpose,timing:w.timing});
}
const boundary='Educational preparation only. Not a financing offer, underwriting decision, approval prediction, borrowing recommendation or compliance certification. Confirm actual requirements and reconcile source records. Do not include private identifiers. Review before sharing through an approved secure channel.';
const sourceLabel=p=>p.provenance==='synthetic'?'SYNTHETIC EXAMPLE — NOT REAL BUSINESS FIGURES':'User-entered or imported inputs — not independently verified';
export function professionalOutput(kind,pkg,worksheet=null){
 const p=validatePackage(pkg),doc=p.steps['document-checklist'],fin=p.steps['financing-explorer'],w=worksheet===null?null:purposeWorksheet(worksheet);
 if(w&&(!doc||!fin||w.purpose!==doc.purpose||w.age!==doc.age||w.purpose!==fin.purpose||w.timing!==fin.timing))throw Error('Worksheet and preparation package disagree');
 const docs=doc?documentRequest(doc):null,research=fin?calculate('financing-explorer',fin):null;
 const header=[sourceLabel(p),boundary];
 const worksheetLines=w?['Capital-use worksheet (user estimates, not a loan request)',...w.uses.map(v=>v.label+': '+money(v.amount)),...(w.uses.length?[]:['No cost lines supplied; this worksheet is incomplete.']),'Estimated uses: '+money(w.total),'Available contribution: '+money(w.available),'Uncovered estimated uses: '+money(w.uncovered),'This arithmetic is not a borrowing recommendation; reconcile with cash flow and verified funding terms.']:['Capital-use worksheet not provided.'];
 const docLines=docs?['Document preparation: '+docs.ready+' of '+docs.rows.length+' marked available (not verified).',...docs.open.map(r=>'['+r.status+'] '+r.name+' — '+r.detail),...(docs.open.length?[]:['No open items marked; confirm actual requirements and verify all source records.'])]:['Document preparation not completed; no checklist result calculated.'];
 const researchLines=research?['Timing: '+research.timing,...research.structures.map(r=>r.name+': '+r.question),'Confirm total cost, payment frequency, collateral, guarantees, prepayment restrictions and actual eligibility.']:['Financing research not completed.'];
 const next=['Next action: agree on an owner and review date; reconcile unresolved records and confirm authorization before sharing or submission.'];
 let lines;switch(kind){case 'request':lines=['DOCUMENT REQUEST PACKAGE',...header,'Please confirm current provider requirements. Share only through the approved secure channel; do not send records to this tool.',...docLines,...next];break;case 'worksheet':lines=['CAPITAL PURPOSE WORKSHEET',...header,...worksheetLines,...next];break;case 'brief':lines=['FINANCING CONVERSATION BRIEF',...header,...worksheetLines,...researchLines,...docLines,...next];break;case 'handoff':lines=['CLIENT PREPARATION HANDOFF',...header,completedCount(p)+' of 6 preparation sections saved; not an eligibility score.',...worksheetLines,...docLines,...researchLines,reportText(p,false).trim(),...next];break;default:throw Error('Unknown export kind');}
 return lines.join('\n\n')+'\n';
}
export function handoffFiles(pkg,worksheet=null){const p=validatePackage(pkg);return {'preparation-package.json':packageJSON(p),...Object.fromEntries(['request','worksheet','brief','handoff'].flatMap(k=>{const t=professionalOutput(k,p,worksheet);return [[k+'.txt',t],[k+'.md','# '+t]];}))};}
