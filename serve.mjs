import http from 'node:http';
import {createReadStream,existsSync,statSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve,extname,sep} from 'node:path';
import {spawn} from 'node:child_process';
const root=fileURLToPath(new URL('./dist/',import.meta.url));
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.woff2':'font/woff2','.woff':'font/woff','.json':'application/json'};
if(!existsSync(resolve(root,'index.html'))){console.error('A pasta dist esta ausente. Extraia o ZIP inteiro ou execute npm run build.');process.exit(1)}
const server=http.createServer((req,res)=>{
 if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);return res.end()}
 try{
   const pathname=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);
   const target=resolve(root,'.'+(pathname==='/'?'/index.html':pathname));
   if(!target.startsWith(resolve(root)+sep)||!existsSync(target)||!statSync(target).isFile()){res.writeHead(404);return res.end('Arquivo inexistente')}
   const stat=statSync(target);res.writeHead(200,{'Content-Type':types[extname(target)]||'application/octet-stream','Content-Length':stat.size,'Cache-Control':'no-cache'});
   if(req.method==='HEAD')return res.end();
   createReadStream(target).pipe(res);
 }catch{res.writeHead(400);res.end('Requisicao invalida')}
});
const preferred=Number(process.env.PORT)||4173;
server.on('error',e=>{if(e.code==='EADDRINUSE'&&preferred!==0){server.listen(0,'127.0.0.1')}else{console.error(e.message);process.exit(1)}});
server.listen(preferred,'127.0.0.1',()=>{});
server.on('listening',()=>{const url='http://127.0.0.1:'+server.address().port;console.log('BURGER STUDIO: '+url+'\nMantenha esta janela aberta. Ctrl+C encerra o site.');if(process.argv.includes('--open')){const args=process.platform==='win32'?['cmd',['/c','start','',url]]:process.platform==='darwin'?['open',[url]]:['xdg-open',[url]];const child=spawn(args[0],args[1],{stdio:'ignore',detached:true});child.on('error',()=>{});child.unref()}});
