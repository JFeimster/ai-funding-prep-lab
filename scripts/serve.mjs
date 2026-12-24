// Development-only static server. Binds to localhost; no dependency installs.
import {createServer} from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));const port=Number(process.env.PORT||8080);
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.png':'image/png','.svg':'image/svg+xml','.xml':'application/xml','.txt':'text/plain; charset=utf-8'};
const config=JSON.parse(await readFile(resolve(root,'vercel.json'),'utf8'));
createServer(async(req,res)=>{for(const h of config.headers[0].headers)res.setHeader(h.key,h.value);try{if(!['GET','HEAD'].includes(req.method)){res.writeHead(405).end();return;}const url=new URL(req.url,'http://localhost');let file=resolve(root,'.'+decodeURIComponent(url.pathname));if(file!==root.slice(0,-1)&&!file.startsWith(root)){res.writeHead(403).end();return;}const s=await stat(file);if(s.isDirectory())file=resolve(file,'index.html');const ext=extname(file);if(!types[ext]||file.includes(sep+'.git'+sep)){res.writeHead(404).end();return;}const b=await readFile(file);res.writeHead(200,{'Content-Type':types[ext]});res.end(req.method==='HEAD'?undefined:b);}catch{res.writeHead(404,{'Content-Type':types['.html']});res.end(req.method==='HEAD'?undefined:await readFile(resolve(root,'404.html')));}}).listen(port,'127.0.0.1',()=>console.log(`Preview: http://127.0.0.1:${port}/`));
