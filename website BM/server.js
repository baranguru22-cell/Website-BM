const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const root = __dirname;
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.ttf':'font/ttf'};
const publicFiles = new Set(['index.html','styles.css','config.js','app.js']);
function respond(res,code,body,type='application/json; charset=utf-8'){
  res.writeHead(code,{'Content-Type':type}); res.end(body);
}
http.createServer(async (req,res)=>{
  try {
    const url = new URL(req.url,'http://localhost');
    if(req.method==='POST' && url.pathname==='/api/enquiries'){
      let raw='';
      for await(const chunk of req){
        raw+=chunk;
        if(raw.length>12000){respond(res,413,JSON.stringify({error:'Enquiry is too large.'}));return;}
      }
      let input;
      try {input=JSON.parse(raw);} catch {respond(res,400,JSON.stringify({error:'Invalid enquiry.'}));return;}
      const fields=['name','email','phone','program','message'];
      const enquiry=Object.fromEntries(fields.map(k=>[k,typeof input?.[k]==='string'?input[k].trim():'']));
      if(fields.some(k=>!enquiry[k]) || enquiry.name.length>100 || enquiry.email.length>254 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email) || enquiry.phone.length<7 ||
        enquiry.phone.length>25 || enquiry.program.length>100 || enquiry.message.length>2000){
        respond(res,400,JSON.stringify({error:'Please check your details.'}));return;
      }
      await fs.mkdir(path.join(root,'data'),{recursive:true});
      await fs.appendFile(path.join(root,'data','enquiries.jsonl'),JSON.stringify({...enquiry,receivedAt:new Date().toISOString()})+'\n');
      respond(res,201,JSON.stringify({ok:true})); return;
    }
    const file=url.pathname==='/'?'index.html':url.pathname.slice(1);
    if(req.method!=='GET' && req.method!=='HEAD'){respond(res,405,'Method not allowed','text/plain');return;}
    if(!publicFiles.has(file) && !/^(assets\/[a-zA-Z0-9_-]+\.(jpg|png|webp|svg)|fonts\/[a-zA-Z0-9-]+\.ttf)$/.test(file)){
      respond(res,404,'Not found','text/plain');return;
    }
    const content=await fs.readFile(path.join(root,file));
    respond(res,200,req.method==='HEAD'?'':content,types[path.extname(file)]||'application/octet-stream');
  } catch(error){
    respond(res,error.code==='ENOENT'?404:500,JSON.stringify({error:'Unable to complete the request.'}));
  }
}).listen(process.env.PORT||3000,()=>console.log('FitZone is running on port '+(process.env.PORT||3000)));
