// Minimal, dependency-free legacy MCP stdio reference adapter; no network or persistence.
import {readFile} from 'node:fs/promises';
import {calculate,toolIds} from '../../assets/js/developer-sdk.js';
const root=new URL('../',import.meta.url);
const tools=await Promise.all(toolIds.map(async id=>JSON.parse(await readFile(new URL('tools/'+id+'.json',root),'utf8'))));
const names=new Map(toolIds.map((id,i)=>[tools[i].name,id]));
const versions=['2025-11-25','2025-06-18'];
let phase='new';
const own=(o,k)=>Object.hasOwn(o,k);
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const send=x=>process.stdout.write(JSON.stringify(x)+'\n');
const ok=(id,result)=>send({jsonrpc:'2.0',id,result});
const error=(id,code,message)=>send({jsonrpc:'2.0',id,error:{code,message}});
function dispatch(m){
 if(!obj(m)||m.jsonrpc!=='2.0'||typeof m.method!=='string'||(own(m,'id')&&!(typeof m.id==='string'||Number.isInteger(m.id))))return error(null,-32600,'Invalid request');
 const request=own(m,'id'),id=request?m.id:null;
 if(!request){if(m.method==='notifications/initialized'&&phase==='initializing')phase='ready';return;}
 const p=m.params??{};if(!obj(p))return error(id,-32602,'Invalid params');
 if(m.method==='initialize'){
   if(phase!=='new'||typeof p.protocolVersion!=='string'||!obj(p.capabilities)||!obj(p.clientInfo)||typeof p.clientInfo.name!=='string'||typeof p.clientInfo.version!=='string')return error(id,-32602,'Invalid initialization');
   phase='initializing';return ok(id,{protocolVersion:versions.includes(p.protocolVersion)?p.protocolVersion:versions[0],capabilities:{tools:{listChanged:false}},serverInfo:{name:'funding-prep-local',version:'1.7.0'},instructions:'Use synthetic or explicitly authorized minimized summaries. No approval decisions. The host may retain tool arguments.'});
 }
 if(m.method==='ping')return ok(id,{});
 if(phase!=='ready')return error(id,-32000,'Initialize and send notifications/initialized first');
 if(m.method==='tools/list'){if(own(p,'cursor'))return error(id,-32602,'No pagination cursor is available');return ok(id,{tools});}
 if(m.method==='tools/call'){
   if(typeof p.name!=='string'||!names.has(p.name))return error(id,-32602,'Unknown tool');
   try{const result=calculate(names.get(p.name),p.arguments??{});const structuredContent={result};return ok(id,{content:[{type:'text',text:JSON.stringify(structuredContent)}],structuredContent});}
   catch{return ok(id,{isError:true,content:[{type:'text',text:'Input rejected. Check the selected tool schema and runtime constraints; do not invent missing inputs.'}]});}
 }
 return error(id,-32601,'Method not found');
}
const max=65536;let line=Buffer.alloc(0),discard=false;
function message(bytes){if(!bytes.length)return;let m;try{m=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));}catch{return error(null,-32700,'Parse error');}try{dispatch(m);}catch{return error(null,-32603,'Internal error');}}
for await(const chunk of process.stdin){let start=0;for(let i=0;i<chunk.length;i++){if(chunk[i]!==10)continue;consume(chunk.subarray(start,i),true);start=i+1;}if(start<chunk.length)consume(chunk.subarray(start),false);}
function consume(part,end){if(!discard){if(line.length+part.length>max){discard=true;line=Buffer.alloc(0);error(null,-32600,'Request exceeds 64 KiB');}else line=Buffer.concat([line,part]);}if(end){if(!discard)message(line);line=Buffer.alloc(0);discard=false;}}
