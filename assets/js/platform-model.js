// Pure discovery and comparison helpers; calculations remain owned by the SDK.
import {calculate} from './developer-sdk.js';
export const platformRoutes=['explore','start','compare','downloads','roadmap','changelog','about'];
export function matchDiscovery(item,query='',kind=''){
 const words=String(query).toLowerCase().trim().split(/\s+/).filter(Boolean);
 return (!kind||item.kind===kind)&&words.every(w=>[item.title,item.summary,item.kind,item.topic].join(' ').toLowerCase().includes(w));
}
export function compareCash(input,receipts=input.receipts,costs=input.costs){return calculate('cash-gap',{...input,receipts,costs});}
export const pathways=[
 {id:'cash',title:'Understand my cash shortfall',summary:'Reconcile collections and payments before estimating how much cash is missing.',links:[['/cash-gap/','Model the cash gap'],['/resources/?topic=cash-gap','Use a cash flow worksheet'],['/compare/','Explore downside examples'],['/workspace/','Save a preparation package']]},
 {id:'documents',title:'Prepare for a funding conversation',summary:'Collect source records, define purpose and research structures. No approval prediction.',links:[['/document-checklist/','Inventory documents'],['/financing-explorer/','Explore financing structures'],['/workspace/','Complete preparation'],['/reports/','Export a report']]},
 {id:'ai',title:'Use AI in my funding workflow',summary:'Choose a task and verification method before sharing information or buying software.',links:[['/data-safety/','Review data controls'],['/workflow-builder/','Build a workflow'],['/tool-roi/','Evaluate subscription economics'],['/skills/','Get portable skills']]},
 {id:'broker',title:'Help clients prepare',summary:'Use synthetic examples first and keep borrower information in authorized systems.',links:[['/professional/','Open professional toolkit'],['/client-preparation/','Prepare client requests'],['/handoff/','Build a portable handoff'],['/scenarios/','Practice with fictional businesses'],['/templates/','Share blank templates'],['/embeds/','Generate a tracked tool embed'],['/publisher/','Open Campaign Studio']]},
 {id:'developer',title:'Build an integration',summary:'Reuse the local calculation SDK and machine-readable contracts rather than recreating financial logic.',links:[['/developers/','Read SDK contracts'],['/integrations/','Run local examples'],['/automations/','Review workflow recipes'],['/downloads/','Download implementation kits']]}
];
