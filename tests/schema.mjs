import w from '../cf.mjs'
import assert from 'node:assert/strict'
const env={OPENAI_API_KEY:'mock',GEMINI_API_KEY:'mock',OPENAI_MODEL:'gpt-6-luna',GEMINI_MODEL:'gemini-3.5-flash-lite'}
for(const model of ['OpenAI','Gemini'])for(const phase of ['route','ticket'])for(const bad of [false,true]){
 const args=phase==='ticket'?{order_id:'1002',complaint_type:'delay',refund_requested:true}:{product:'Panadol',quantity:2}
 if(bad)args.extra=true
 global.fetch=async(url,opt)=>{
 const b=JSON.parse(opt.body),gem=model==='Gemini'
 if(phase==='route')assert(b.tools.length)
 else assert(gem?b.generationConfig.responseJsonSchema:b.response_format.json_schema.strict)
 const part=phase==='route'?{functionCall:{name:'get_stock',args}}:{text:JSON.stringify(args)}
 const message=phase==='route'?{tool_calls:[{function:{name:'get_stock',arguments:JSON.stringify(args)}}]}:{content:JSON.stringify(args)}
 return Response.json(gem?{candidates:[{content:{parts:[part]}}]}:{choices:[{message}]})
 }
 const r=await w.fetch(new Request('https://test/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:'طلب ١٠٠٢',fact:'',phase,model})}),env)
 assert.equal(r.status,bad?422:200)
 console.log(model,phase,r.status)
}
