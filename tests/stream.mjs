import worker from '../cf.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import vm from 'node:vm'
const gen=vm.runInThisContext(fs.readFileSync('router.js','utf8')+';generate')
const env={OPENAI_MODEL:'gpt-6-luna',GEMINI_MODEL:'gemini-3.5-flash-lite',OPENAI_API_KEY:'mock',GEMINI_API_KEY:'mock'}
let cut=false
global.fetch=async(url,opts)=>{
 if(url==='/api/chat')return worker.fetch(new Request('https://test/api/chat',opts),env)
 const gem=url.includes('googleapis')
 assert(gem?url.includes('alt=sse'):JSON.parse(opts.body).stream)
 const packet=(text,end)=>gem?{candidates:[{content:{parts:[{text}]},finishReason:end?'STOP':undefined}],usageMetadata:{promptTokenCount:10,candidatesTokenCount:5}}:{choices:[{delta:{content:text},finish_reason:end?'stop':null}],usage:end?{prompt_tokens:10,completion_tokens:5}:null}
 const bytes=new TextEncoder().encode([packet('مر',false),packet('حبا [P01.1]',gem||!cut)].map(x=>'data: '+JSON.stringify(x)+'\r\n\r\n').join(''))
 return new Response(new ReadableStream({start(c){for(let x of bytes)c.enqueue(Uint8Array.of(x));c.close()}}),{headers:{'Content-Type':'text/event-stream'}})
}
for(const names of [['OpenAI'],['Gemini'],['OpenAI','Gemini']]){
 cut=names.length===2
 let chunks=[],trace=[]
 const a=await gen(names,'مرحبا','[P01.1]',v=>trace.push(v),undefined,v=>chunks.push(v))
 assert.equal(a.name,names.at(-1));assert.equal(a.input,10);assert.equal(a.output,5);assert.equal(chunks[0],'مر');assert.equal(a.answer,'مرحبا [P01.1]');if(cut)assert(trace.some(x=>x.includes('interrupted')))
 console.log(names,'PASS')
}
