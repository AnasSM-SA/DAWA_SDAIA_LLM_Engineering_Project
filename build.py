import json,base64,pathlib
P=pathlib.Path
assets = ['index.html', 'app.js', 'locale.js', 'router.js', 'theme.css', 'bowl.svg', 'needle.svg']
data = {name: base64.b64encode(P(name).read_bytes()).decode() for name in assets}
api=P('./api/chat.js').read_text().replace('const env=process.env','').replace('module.exports=async(req,res)=>','async function chat(req,res,env)')
P('cf.mjs').write_text(api+'\nconst assets='+json.dumps(data)+"""
export default {async fetch(request,env){
const path=new URL(request.url).pathname
if(path==='/api/chat'){
 if(request.method==='POST'&&request.headers.get('origin')&&request.headers.get('origin')!==new URL(request.url).origin)return new Response(null,{status:403})
 let body={}
 if(request.method==='POST'){if(!request.headers.get('content-type')?.startsWith('application/json')||Number(request.headers.get('content-length'))>5000)return new Response(null,{status:400});try{body=await request.json();if(!body)throw Error()}catch{return new Response(null,{status:400})}}
 let response,status=200,headers={}
 const res={stream(body){response=new Response(body,{status,headers})},setHeader(k,v){headers[k]=v},status(n){status=n;return res},end(){response=new Response(null,{status,headers})},json(v){response=Response.json(v,{status,headers})}}
 await chat({body,method:request.method,headers:{'x-real-ip':request.headers.get('cf-connecting-ip')}},res,env)
 return response
}
const name=path==='/'?'index.html':path.slice(1)
if(!Object.hasOwn(assets,name))return new Response('Not found',{status:404})
const type={js:'text/javascript; charset=utf-8',css:'text/css',html:'text/html; charset=utf-8',svg:'image/svg+xml',woff2:'font/woff2'}[name.split('.').pop()]
return new Response(Uint8Array.from(atob(assets[name]),c=>c.charCodeAt(0)),{headers:{'Content-Type':type,'Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'}})
}}
""")
