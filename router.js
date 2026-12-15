// Route generation only. Never retry a database write.
async function generate(names,text,fact,report,sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms)),onChunk=()=>{}){
 const temporary=[408,429,500,502,503,504]
 const reasons={400:'Invalid Arguments',401:'Invalid API key',403:'Access denied',404:'Model not found',408:'Timeout',429:'Rate limit',500:'Server error',502:'Gateway error',503:'Unavailable',504:'Timeout'}
 for(const name of names){
  if(name!==names[0])report('Fallback Model: '+name)
  for(let i=1;i<=4;i++){
   const prefix=name+' · Attempt: '+i+'/4'
   report(prefix)
   let r,a
   try{
    r=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text,fact,model:name,stream:true}),signal:AbortSignal.timeout(19000)})
    if(r.ok&&r.headers.get('content-type')?.includes('text/event-stream')){
     try{a=await readStream(r,name,onChunk)}
     catch{report('Stream interrupted · incomplete reply discarded');break}
    }else a=await r.json().catch(()=>({}))
   }catch(e){
    report('Stop: '+(e.name==='TimeoutError'?'Client timeout':'Network error'))
    return null
   }
   if(r.ok){
    const refs=typeof a.answer==='string'?a.answer.match(/\[P[^\]]+\]/g)||[]:[]
    if(typeof a.answer==='string'&&a.answer.trim()&&(!fact.includes('[P')||refs.length)&&refs.every(x=>fact.includes(x))){
     report('Status: 200 · Model Used: '+name);return a
    }
    report('Status: Invalid response or citation');break
   }
   report('Status: '+r.status+' · '+(a.error==='APP_LIMIT'?'Demo rate limit':reasons[r.status]||'Request failed'))
   if(a.error==='APP_LIMIT'||!temporary.includes(r.status)){report('Stop: Fix the error');return null}
   if(i===4||a.wait>4||a.error==='TIMEOUT')break
   const delay=Math.max(0.3*2**(i-1),a.wait||0)
   report('Retry After: '+delay.toFixed(2)+' sec')
   await sleep(delay*1000)
  }
 }
 report('Stop: No more models')
 return null
}

async function readStream(response,name,paint){
 const reader=response.body.getReader(),decode=new TextDecoder()
 let buffer='',answer='',finish='',usage={}
 const gem=name==='Gemini'
 function line(s){
  if(!s.startsWith('data:'))return
  const raw=s.slice(5).trim()
  if(!raw||raw==='[DONE]')return
  const event=JSON.parse(raw)
  if(event.error)throw Error('provider')
  const choice=gem?event.candidates?.[0]:event.choices?.[0]
  usage=event.usageMetadata||event.usage||usage
  finish=choice?.finishReason||choice?.finish_reason||finish
  const delta=gem?choice?.content?.parts?.filter(p=>!p.thought).map(p=>p.text||'').join(''):choice?.delta?.content
  if(delta){answer+=delta;paint(answer)}
 }
 try{
  while(true){
   const {done,value}=await reader.read()
   buffer+=decode.decode(value,{stream:!done})
   const lines=buffer.split('\n')
   buffer=lines.pop()
   lines.forEach(line)
   if(done){line(buffer);break}
  }
 }finally{await reader.cancel().catch(()=>{})}
 if(finish.toLowerCase()!=='stop')throw Error('incomplete')
 return {name,answer,modelId:response.headers.get('X-Model-Id')||name,
 input:usage.promptTokenCount??usage.prompt_tokens??'—',
 output:gem?(usage.candidatesTokenCount==null?'—':usage.candidatesTokenCount+(usage.thoughtsTokenCount||0)):usage.completion_tokens??'—'}
}
