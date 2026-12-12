import http from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";
const root = process.cwd();
const types = {".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8"};
const server = http.createServer(async (req,res)=>{
  const path = req.url === "/" ? "/index.html" : decodeURIComponent((req.url||"/").split("?")[0]);
  if (path.includes("..")) { res.writeHead(400); return res.end("Bad path"); }
  try { const body = await readFile(join(root,path)); res.writeHead(200,{"content-type":types[extname(path)]||"application/octet-stream","cache-control":"no-store"}); res.end(body); }
  catch { res.writeHead(404); res.end("Not found"); }
});
const port = Number(process.env.PORT)||3000;
server.listen(port,"0.0.0.0",()=>console.log("OLLIE listening on "+port));
