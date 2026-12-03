import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
const root = new URL('./dist/', import.meta.url).pathname;
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8'};
createServer(async (req,res)=>{try{const path=decodeURIComponent((req.url||'/').split('?')[0]);const file=path==='/'?'index.html':path.replace(/^\//,'');const data=await readFile(join(root,file));res.writeHead(200,{'Content-Type':types[extname(file)]||'application/octet-stream'});res.end(data)}catch{res.writeHead(404);res.end('Not found')}}).listen(4173,'0.0.0.0',()=>console.log('Preview: http://localhost:4173'));
