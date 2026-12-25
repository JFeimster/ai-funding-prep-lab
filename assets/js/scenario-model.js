// Shared scenario model. All computations delegate to the existing v1.6 SDK.
import {calculate,validatePackage,toolIds,saveStep,reportText,packageJSON} from './developer-sdk.js';
export const scenarioIds=Object.freeze(['trucking-logistics','construction-contractor','ecommerce-dtc','restaurant','independent-contractor','professional-services','b2b-saas','business-acquisition','retail-business','manufacturing','healthcare-practice','startup']);
export const scenarioNotice='Synthetic educational illustration, not actual customer experience, lender terms, financing approval or a borrowing recommendation. Monthly balances do not model intramonth shortages. Verify source records, repayment timing and actual provider requirements.';
const nonempty=s=>typeof s==='string'&&s.trim().length>0;
export function validateScenarios(registry){
 if(!registry||registry.version!=='1.8.0'||registry.provenance!=='synthetic'||!Array.isArray(registry.scenarios)||registry.scenarios.length!==scenarioIds.length)throw Error('Invalid scenario inventory');
 return registry.scenarios.map((r,i)=>{
  if(!r||r.id!==scenarioIds[i]||!['industry','title','context','records','guide'].every(k=>nonempty(r[k]))||!Array.isArray(r.assumptions)||r.assumptions.length<2||!r.assumptions.every(nonempty))throw Error('Incomplete scenario '+i);
  const p=validatePackage(r.package);if(p.provenance!=='synthetic'||toolIds.some(k=>p.steps[k]===null))throw Error('Scenario must be a complete synthetic package');
  for(const k of toolIds)calculate(k,p.steps[k]);return {...r,package:p};
 });
}
export function scenarioPackage(record,cash){const p=validatePackage(record.package);if(p.provenance!=='synthetic')throw Error('Expected synthetic inputs');return cash===undefined?p:saveStep(p,'cash-gap',cash);}
export function comparison(record,cash){const p=scenarioPackage(record,cash);return calculate('cash-gap',p.steps['cash-gap']);}
const cell=v=>'"'+String(v).replaceAll('"','""')+'"';
export function scenarioCSV(record,cash){const p=scenarioPackage(record,cash),{baseline,scenario}=calculate('cash-gap',p.steps['cash-gap']),v=p.steps['cash-gap'];return [['provenance','scenario_id','month','opening_baseline','receipts_baseline','payments_baseline','closing_baseline','opening_downside','receipts_downside','payments_downside','closing_downside','reserve_target','receipt_change_pct','cost_change_pct'],...baseline.rows.map((b,i)=>{const s=scenario.rows[i];return ['synthetic',record.id,b.month,b.opening,b.inflow,b.outflow,b.balance,s.opening,s.inflow,s.outflow,s.balance,v.reserve,v.receipts,v.costs];})].map(row=>row.map(cell).join(',')).join('\n')+'\n';}
export function scenarioText(record,markdown=false,cash){const p=scenarioPackage(record,cash);return [markdown?'# '+record.industry+': '+record.title:record.industry+': '+record.title,'SYNTHETIC — '+scenarioNotice,record.context,...record.assumptions, 'Source records to verify: '+record.records,'Preparation discussion: '+record.guide,reportText(p,markdown)].join('\n\n').trimEnd()+'\n';}
export function scenarioFiles(record,cash){const p=scenarioPackage(record,cash);return { [record.id+'.json']:packageJSON(p),[record.id+'.csv']:scenarioCSV(record,cash),[record.id+'.md']:scenarioText(record,true,cash),[record.id+'.txt']:scenarioText(record,false,cash),[record.id+'.yaml']:Object.entries(p).map(([k,v])=>k+': '+JSON.stringify(v)).join('\n')+'\n'};}
