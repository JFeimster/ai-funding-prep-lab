// Derive enum values and purpose-dependent document IDs from the canonical engine.
import {purposes,workflows,safeguards,docs,checklist} from '../assets/js/engine.js';
import {modes,timings,steps,MAX_PACKAGE_BYTES,demoPackage} from '../assets/js/preparation-state.js';
import {sdkVersion,calculate} from '../assets/js/developer-sdk.js';
const draft='https://json-schema.org/draft/2020-12/schema';
const obj=(properties,required=Object.keys(properties))=>({type:'object',properties,required,additionalProperties:false});
const en=values=>({type:'string',enum:values});
const num=(minimum,maximum,type='number')=>({type,minimum,maximum});
const n={type:'number'},str={type:'string'},nullable={type:['number','null']};
const arr=(items,minItems,maxItems)=>({type:'array',items,...(minItems!==undefined?{minItems}:{}),...(maxItems!==undefined?{maxItems}:{})});
const purpose=en(Object.keys(purposes)),age=en(['startup','operating']);
const docStatus=en(['ready','missing','review']),controlStatus=en(['unknown','no','yes']);
const docIds=docs.map(d=>d[0]),controlIds=safeguards.map(d=>d[0]);
const states=(ids,status)=>obj(Object.fromEntries(ids.map(k=>[k,status])),[]);
const documentInput=obj({purpose,age,states:states(docIds,docStatus)});
documentInput.allOf=Object.keys(purposes).flatMap(p=>['startup','operating'].map(a=>({if:{properties:{purpose:{const:p},age:{const:a}},required:['purpose','age']},then:{properties:{states:states(checklist(p,a).map(d=>d.id),docStatus)}}})));
const cashRow=obj({month:num(1,12,'integer'),opening:n,inflow:n,outflow:n,balance:n});
const cashPlan=obj({rows:arr(cashRow,1,12),lowest:n,month:num(1,12,'integer'),gap:{type:'number',minimum:0},reserve:num(0,1e12),ending:n,openingGap:{type:'number',minimum:0}});
export const inputs={
  'cash-gap':obj({opening:num(-1e12,1e12),reserve:num(0,1e12),months:arr(obj({inflow:num(0,1e12),outflow:num(0,1e12)}),1,12),receipts:num(-100,100),costs:num(-100,100)}),
  'document-checklist':documentInput,
  'workflow-builder':obj({workflow:en(Object.keys(workflows)),mode:en(Object.keys(modes))}),
  'tool-roi':obj({cost:num(0,1e12),hours:num(0,744),rate:num(0,1e12),setup:num(0,1e12),months:num(1,60,'integer')}),
  'data-safety':obj({states:states(controlIds,controlStatus)}),
  'financing-explorer':obj({purpose,timing:en(Object.keys(timings))})
};
export const outputs={
  'cash-gap':obj({baseline:cashPlan,scenario:cashPlan}),
  'document-checklist':arr(obj({id:en(docIds),name:str,detail:str,status:docStatus}),3,docIds.length),
  'workflow-builder':obj({name:str,tools:arr(str,1),steps:arr(str,1),prompt:str,environment:en(Object.values(modes))}),
  'tool-roi':obj({benefit:n,net:n,totalCost:n,totalBenefit:n,totalNet:n,breakEvenHours:nullable,payback:nullable,roi:nullable}),
  'data-safety':obj({results:arr(obj({id:en(controlIds),name:str,detail:str,status:en(['confirmed','unresolved','unknown'])}),controlIds.length,controlIds.length),confirmed:num(0,controlIds.length,'integer'),unresolved:num(0,controlIds.length,'integer')}),
  'financing-explorer':obj({timing:en(Object.values(timings)),structures:arr(obj({name:str,question:str}),1)})
};
// These describe JSON shapes, bounds and known enums, not semantic arithmetic equality.
export const packageSchema={$schema:draft,title:'Preparation package (v1.5 contract, schemaVersion 1)',description:'Use parsePackage for runtime validation and the UTF-8 64 KiB size limit. Null steps are incomplete.',...obj({schemaVersion:{const:1},provenance:en(['user','synthetic']),steps:obj(Object.fromEntries(steps.map(([id])=>[id,{anyOf:[{type:'null'},inputs[id]]}])))} )};
export function contractFiles(){
  const files={};const demo=demoPackage();
  for(const [id] of steps){files['schemas/'+id+'.input.schema.json']={$schema:draft,title:id+' input',...inputs[id]};files['schemas/'+id+'.output.schema.json']={$schema:draft,title:id+' output',...outputs[id]};}
  files['schemas/preparation-package.schema.json']=packageSchema;
  const examples=Object.fromEntries(steps.map(([id])=>[id,{input:demo.steps[id],output:calculate(id,demo.steps[id])}]));
  files['examples/synthetic.json']={notice:'Synthetic figures, not actual business data.',package:demo,tools:examples};
  files['capabilities.json']={version:sdkVersion,execution:'local-es-module',hostedApi:false,networkRequiredForCalculation:false,packageSchemaVersion:1,maxPackageBytes:MAX_PACKAGE_BYTES,sdk:'../assets/js/developer-sdk.js',packageSchema:'schemas/preparation-package.schema.json',tools:steps.map(([id,title,description])=>({id,title,description,operation:'calculate',inputSchema:'schemas/'+id+'.input.schema.json',outputSchema:'schemas/'+id+'.output.schema.json',publicRoute:'/'+id+'/',resourceRoute:'/resources/?topic='+id}))};
  return Object.fromEntries(Object.entries(files).map(([p,v])=>[p,JSON.stringify(v,null,2)+'\n']));
}
