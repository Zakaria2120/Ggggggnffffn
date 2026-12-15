const http=require("node:http"),fs=require("node:fs"),path=require("node:path");
const PORT=process.env.PORT||3000,DB=path.join(__dirname,"data.json");
function read(){try{return JSON.parse(fs.readFileSync(DB,"utf8"))}catch{return {suggestions:[],feedback:[]}}}
function write(x){fs.writeFileSync(DB,JSON.stringify(x,null,2))}
const server=http.createServer((req,res)=>{
 res.setHeader("Access-Control-Allow-Origin","*");res.setHeader("Access-Control-Allow-Methods","GET,POST,OPTIONS");res.setHeader("Access-Control-Allow-Headers","Content-Type");
 if(req.method==="OPTIONS"){res.writeHead(204);return res.end()}
 const send=(code,obj)=>{res.writeHead(code,{"Content-Type":"application/json; charset=utf-8"});res.end(JSON.stringify(obj))};
 if(req.url==="/api/health"&&req.method==="GET")return send(200,{ok:true,service:"GENIUS AI API"});
 if(req.url==="/api/suggestions"&&req.method==="GET")return send(200,read().suggestions);
 if(req.url==="/api/suggestions"&&req.method==="POST"){
  let body="";req.on("data",c=>{body+=c;if(body.length>5000)req.destroy()});req.on("end",()=>{try{const x=JSON.parse(body);if(typeof x.name!=="string"||!x.name.trim()||x.name.length>60)return send(400,{error:"Invalid name"});const db=read();const item={id:Date.now().toString(36),name:x.name.trim(),category:String(x.category||"other").slice(0,30),language:String(x.language||"en").slice(0,5),createdAt:new Date().toISOString(),status:"pending"};db.suggestions.push(item);write(db);send(201,{ok:true,item})}catch{return send(400,{error:"Invalid JSON"})}});
  return;
 }
 if(req.url==="/api/feedback"&&req.method==="POST"){
  let body="";req.on("data",c=>body+=c);req.on("end",()=>{try{const x=JSON.parse(body),db=read();db.feedback.push({answer:String(x.answer||"").slice(0,20),character:String(x.character||"").slice(0,80),createdAt:new Date().toISOString()});write(db);send(201,{ok:true})}catch{send(400,{error:"Invalid JSON"})}});return;
 }
 send(404,{error:"Not found"});
});
server.listen(PORT,()=>console.log(`GENIUS AI API listening on ${PORT}`));
