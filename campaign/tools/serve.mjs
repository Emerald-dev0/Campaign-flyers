import http from 'http';
import fs from 'fs';
import path from 'path';
const root = '/home/user/Campaign-flyers';
const types = {'.html':'text/html','.css':'text/css','.js':'text/javascript','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.woff2':'font/woff2','.svg':'image/svg+xml','.json':'application/json'};
http.createServer((req,res)=>{
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/') p = '/campaign/01-declaration-intent/index.html';
  const f = path.join(root, p);
  fs.readFile(f, (err, data)=>{
    if (err) { res.writeHead(404); res.end('nf'); return; }
    res.writeHead(200, {'Content-Type': types[path.extname(f)] || 'application/octet-stream', 'Cache-Control':'no-store'});
    res.end(data);
  });
}).listen(4321, '0.0.0.0', ()=>console.log('serving on 4321'));
