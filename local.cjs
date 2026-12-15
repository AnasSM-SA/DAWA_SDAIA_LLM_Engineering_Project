const api=require('./api/chat.js'),fs=require('node:fs')
require('node:http').createServer(async(req,res)=>{
if(req.url==='/api/chat'){
req.dawaLocal=true;let s='';for await(const part of req){s+=part;if(s.length>5000)return res.end()}
try{req.body=JSON.parse(s||'{}')}catch{return res.end()}
res.status=n=>{res.statusCode=n;return res};res.json=x=>{res.setHeader('Content-Type','application/json');res.end(JSON.stringify(x))};return api(req,res)}
const file=req.url==='/'?'index.html':req.url.slice(1)
const types={js:'text/javascript',html:'text/html',css:'text/css',svg:'image/svg+xml',woff2:'font/woff2'}
if(!/^(index[.]html|app[.]js|locale[.]js|router[.]js|theme[.]css|bowl[.]svg|needle[.]svg|[a-zA-Z0-9]+[.]woff2)$/.test(file)||!fs.existsSync(__dirname+'/'+file)){res.statusCode=404;return res.end()}
res.setHeader('Content-Type',types[file.split('.').pop()])
res.end(fs.readFileSync(__dirname+'/'+file))
}).listen(3000,'127.0.0.1',()=>console.log('http://127.0.0.1:3000'))
