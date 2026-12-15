const $=s=>document.querySelector(s),canvas=$('canvas'),ctx=canvas.getContext('2d')
function sky(){canvas.width=innerWidth;canvas.height=innerHeight;for(let i=0;i<innerWidth*innerHeight/1100;i++){ctx.fillStyle='rgba(243,215,199,'+Math.random()*.58+')';ctx.fillRect(Math.random()*innerWidth,Math.random()*innerHeight,Math.random()*1.7,1.2)}}sky();onresize=sky
const initial={items:[['Panadol Extra','بنادول اكسترا',18,20],['Panadol','بنادول',12,45],['Biomeal 3','بيوميل 3',85,0],['Gloves','قفازات',25,100]],orders:{1001:'تم التوصيل',1002:'متأخر',1003:'قيد التجهيز',1004:'ملغي'},tickets:[]}
initial.items.push(...more)
let data=JSON.parse(sessionStorage.getItem('dawa')||'null')||structuredClone(initial)
for(const row of more)if(!data.items.some(x=>x[0]===row[0]))data.items.push([...row])
const save=()=>sessionStorage.setItem('dawa',JSON.stringify(data))
const policies=[
['P01.1','مدة التوصيل','التوصيل خلال 24 ساعة.','يوصل توصل شحن delivery متى'],
['P03.1','رسوم التوصيل','التوصيل مجاني للطلبات فوق 150 ريالًا.','كم سعر تكلفة الشحن مجاني free'],
['P04.1','حجز المنتجات','يمكن حجز المنتجات غير المتوفرة عبر خدمة العملاء.','احجز حجز reserve'],
['P05.2','مدة الاسترداد','يمكن طلب استرداد المبلغ خلال 7 أيام من إلغاء الطلب.','استرجاع ارجع فلوسي refund days متى'],
['P05.3','طريقة الاسترداد','ترجع المبالغ المستردة لنفس وسيلة الدفع الأصلية.','وين ترجع فلوسي بطاقه محفظه payment method']]
function norm(s){return s.toLowerCase().replace(/[٠-٩]/g,x=>'٠١٢٣٤٥٦٧٨٩'.indexOf(x)).replace(/[ً-ْـ]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/بانادول/g,'بنادول').replace(/[^a-z0-9ء-ي ]/g,' ').replace(/\s+/g,' ').trim()}
const words=s=>norm(s).split(' ').map(w=>w.replace(/^ال/,'')).filter(w=>w.length>1&&!['how','do','my','where','the','for','is','to','can','what','an','of','on','in','and','are','it'].includes(w)&&!['كم','هل','من','في','خلال','يمكن','متى','طلب','غير','علي','عبر','the','how'].includes(w))
function search(s){
const docs=policies.map(p=>words(p.slice(1).join(' '))),avg=docs.flat().length/docs.length
return docs.map((d,i)=>[i,words(s).reduce((sum,w)=>{let f=d.filter(x=>x===w).length,n=docs.filter(x=>x.includes(w)).length;return sum+Math.log(1+(docs.length-n+.5)/(n+.5))*f*2.5/(f+1.5*(.25+.75*d.length/avg))},0)]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,2).map(x=>policies[x[0]])}
function add(el,tag,t,cls){let a=document.createElement(tag);a.textContent=t;if(cls)a.className=cls;el.append(a);return a}
const panel=$('dialog'),content=$('#body'),nav=$('nav'),log=$('#log'),model=$('#model')
$('#menu').onclick=()=>nav.hidden=!nav.hidden
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))nav.hidden=true})
$('#closeBtn').onclick=()=>panel.close()
function show(title){$('h2').textContent=title;content.replaceChildren();if(!panel.open)panel.showModal()}
$('#db').onclick=function render(){
show(L('قاعدة البيانات','Database'));add(content,'small',L('التعديلات تلقائية وتخص هذا التبويب فقط. أعد الضبط قبل إنهاء العرض.','Edits are saved in this tab only. Reset before leaving.'))
const filter=add(content,'input','');filter.id='filter';filter.placeholder=L('ابحث في ٢٤ منتجًا…','Search 24 products…')
const rows=[]
filter.oninput=()=>{for(const [row,keys] of rows)row.hidden=!keys.includes(norm(filter.value))}
add(content,'h3',L('المنتج · السعر بالريال · الكمية','Product · Price (SAR) · Stock'))
for(let item of data.items){let a=add(content,'article','','row');rows.push([a,norm(item.slice(0,2).join(' '))]);add(a,'span',en?item[0]:item[1]+' · '+item[0]);for(let i of [2,3]){let j=add(a,'input','');j.type='number';j.min=0;j.max=99999;j.step=i===2?0.01:1;j.value=item[i];j.required=true;j.setAttribute('aria-label',item[0]+(i===2?L(' السعر',' price'):L(' المخزون',' stock')));j.oninput=()=>{if(j.validity.valid){item[i]=+j.value;save()}};j.onblur=()=>j.value=item[i]}}
add(content,'h3',L('الطلبات','Orders'))
for(let id in data.orders){let a=add(content,'article','#'+id,'row'),j=add(a,'select','');for(let v of Object.values(initial.orders))j.add(new Option(statusText(v),v));j.value=data.orders[id];j.onchange=()=>{data.orders[id]=j.value;save()}}
add(content,'h3',L('التذاكر · ','Tickets · ')+data.tickets.length);data.tickets.forEach(t=>add(content,'div',t))
add(content,'button',L('إعادة ضبط البيانات','Reset data'),'chip').onclick=()=>{draft=null;data=structuredClone(initial);save();render()}}
let pending='',last='',busy=false
$('#fresh').onclick=()=>{if(busy)return;log.replaceChildren();draft=null;last=pending='';$('#welcome').hidden=$('#chips').hidden=false;$('#q').value=''}
for(let [title,t] of en?[['Availability','Is Panadol in stock?'],['Track order','Track order 1002'],['Refund policy','Refund deadline']]:[['توفر منتج','هل بنادول متوفر؟'],['تتبع طلب','وين طلبي 1002؟'],['سياسة الاسترداد','كم مدة الاسترداد؟']])add($('#chips'),'button',title,'chip').onclick=()=>{$('#q').value=t;$('#ask').requestSubmit()}
const medical=s=>/كم مره|كم مرات|كم حبه (اخذ|اكل|اشرب)|كل كم ساعه|اتناول|كم اخذ|كيف اخذ|طريقه استعمال|dosage|how often|how many pills|جرع|اعراض|مفعول|استخدم|مناسب|للاطفال|dose|علاج/.test(s)
function lookup(text){
const s=norm(text),id=s.match(/\b\d{4}\b/)?.[0],item=data.items.find(p=>s.includes(norm(p[0]))||s.includes(norm(p[1])))||(/^(طيب )?(و?كم سعره|كم حبه|كم باقي|كم الكميه|متوفر)/.test(s)&&data.items.find(p=>p[0]===last))
if(medical(s))return [L('النطاق','Scope'),L('للاستشارة الدوائية تواصل مع صيدلي مختص.','Please consult a pharmacist for medication advice.')]
if(pending&&['تاكيد','نعم','اكد','yes','confirm'].includes(s)&&pending!=='?'){let ticket='T'+(data.tickets.length+1)+L(' · شكوى للطلب ',' · Ticket for order ')+pending;data.tickets.push(ticket);save();pending='';return ['create_ticket',L('تم حفظ تذكرة تجريبية: ','Demo ticket saved: ')+ticket]}
if(pending&&/^(الغاء|لا|no|cancel)$/.test(s)){pending='';return [L('التذاكر','Tickets'),L('تم الإلغاء.','Cancelled.')]}
if(/شكوي|اشتكي|تذكره|complaint|ticket/.test(s)||pending==='?'&&id){pending=data.orders[id]?id:'?';return [L('التذاكر','Tickets'),pending==='?'?L('أدخل رقم طلب تجريبي موجود.','Enter a valid demo order number.'):L('فتح شكوى للطلب ','Open a ticket for order ')+id+L('؟ اكتب «تأكيد» أو «إلغاء».','? Type confirm or cancel.')]}
pending=''
if(id)return ['get_order_status',data.orders[id]?L('الطلب ','Order ')+id+': '+statusText(data.orders[id]):L('رقم الطلب غير موجود.','Order not found.')]
if(item){last=item[0];return ['get_stock',item[0]+' — '+(item[3]?L('متوفر، الكمية: ','In stock: ')+item[3]:L('غير متوفر حاليًا','Out of stock'))+L('، السعر: ',' · Price: ')+item[2]+L(' ريال.',' SAR.')]}
let hits=search(s);return hits.length?['BM25',hits.map(p=>p[2]+' ['+p[0]+']').join('\n')]:[L('امتناع','No match'),L('ما عندي معلومة موثقة عن سؤالك. جرّب اسم المنتج أو رقم الطلب أو سياسة محددة.','No verified answer. Try a product, order number or policy.')]}
let available=[]
const ready=fetch('/api/chat',{signal:AbortSignal.timeout(6000)}).then(r=>r.json()).then(list=>{
 available=['OpenAI','Gemini'].filter(n=>list.includes(n))
 for(const o of model.options)o.disabled=!available.includes(o.value)
 if(available.length)model.value=available[0]
 refreshModel()
}).catch(()=>{available=['OpenAI','Gemini']})
$('#ask').onsubmit=async e=>{
e.preventDefault();let q=$('#q'),text=q.value.trim();if(!text||busy)return
busy=true;model.disabled=$('.send').disabled=true;$('#welcome').hidden=$('#chips').hidden=true;q.value=''
add(log,'p',text,'user');let p=add(log,'p','…'),start=performance.now();log.scrollTop=log.scrollHeight
actions=[];const planningTrace=[];await ready
let [source,fact]=await route(text,line=>planningTrace.push(line)).catch(()=>queue(text,'Validation error')),info=L('محلي · لا توجد رسوم API','Local · No API fees'),answer=fact
let trace=planningTrace,label='',usage=null,first=null
await ready
if(available.length&&['BM25','get_stock','get_order_status'].includes(source)){
 const startIndex=available.indexOf(model.value)
 const a=await generate(available.slice(startIndex),text,fact,line=>{
   trace.push(line)
   if(line.startsWith('Status: 200'))return
   first=null;p.classList.remove('receiving');p.dir='auto';p.textContent=line.includes('Retry After')?L('إعادة المحاولة…','Retrying…'):L('جارٍ تجهيز الإجابة…','Preparing answer…');log.scrollTop=log.scrollHeight
 },undefined,partial=>{
   const near=log.scrollHeight-log.scrollTop-log.clientHeight<100
   if(first===null)first=performance.now()-start
   p.classList.add('receiving');p.dir='auto';p.textContent=partial
   if(near)log.scrollTop=log.scrollHeight
 })
 p.classList.remove('receiving')
 if(a){
   a.first=first
   usage=a;answer=a.answer;label=a.name
   info=a.name+L(' · إدخال: ',' · Input: ')+a.input+L(' · إخراج: ',' · Output: ')+a.output+L(' توكن · ',' tokens · ')+a.cost
 }else{
   label=L('بيانات مباشرة دون نموذج','Direct data, no model')
   info=L('تعذّر التوليد أو التحقق · عرض البيانات المباشرة','Generation or verification failed · Showing source data')
 }
}
p.dir='auto'
p.textContent=answer
showMetrics(source,fact,usage,trace,performance.now()-start)
busy=false;model.disabled=$('.send').disabled=false;log.scrollTop=log.scrollHeight;q.focus()}

const styles=en?['Capsule','Bowl & snake','Syringe']:['كبسولة','كأس وأفعى','إبرة']
const emblem=$('.moon')
function shape(i){
 emblem.dataset.shape=i
 emblem.replaceChildren()
 add(emblem,'i','')
 localStorage.setItem('symbol',i)
}
shape(Number(localStorage.getItem('symbol'))||0)
emblem.onclick=()=>{
 show(L('اختر شكل المساعد','Choose a symbol'))
 const list=add(content,'section','','symbols')
 styles.forEach((name,i)=>{
 let btn=add(list,'button',''),sample=document.createElement("span");sample.className="moon"
 sample.dataset.shape=i
 add(sample,'i','')
 btn.append(sample)
 add(btn,'div',name)
 btn.onclick=()=>{shape(i);panel.close()}
 })
}
policies.push(
['P01.2','التوصيل السريع','يصل الطلب السريع خلال ساعتين داخل الأحياء المشمولة.','مستعجل سريع express'],
['P01.3','تغيير العنوان','يمكن تعديل عنوان التوصيل من صفحة الطلب قبل تسليمه للمندوب.','اغير عنوان موقعي تعديل'],
['P01.4','تعذّر التسليم','عند تعذّر التسليم يتواصل المندوب لتحديد محاولة ثانية خلال يوم عمل.','فاتني مندوب اعاده'],
['P01.5','تتبّع الشحنة','أرسل رقم الطلب التجريبي المكوّن من أربعة أرقام لمعرفة حالته.','تتبع شحنتي وين طلبي'],
['P02.1','إلغاء الطلب','يمكن طلب الإلغاء قبل خروج الطلب للتوصيل. بعد ذلك تواصل مع الدعم.','الغي كنسل كنسلت cancel'],
['P02.2','تعديل الكمية','يمكن تعديل الكميات قبل بدء تجهيز الطلب فقط.','ازيد انقص عدد اعدل'],
['P02.3','الاستلام من الفرع','انتظر إشعار الجاهزية ثم أبرز رقم الطلب عند الاستلام من الفرع.','استلم بنفسي pickup'],
['P02.4','طلب ناقص','ارفع تذكرة برقم الطلب واسم المنتج الناقص خلال 24 ساعة من الاستلام.','ناقص نقص ناقصه missing'],
['P02.5','منتج خاطئ','إذا وصلك منتج مختلف، ارفع تذكرة خلال 24 ساعة واحتفظ بالعبوة للمراجعة.','غلط خطا مختلف wrong'],
['P03.2','وسائل الدفع','تقبل الصيدلية التجريبية مدى وفيزا وماستركارد.','بطاقات ادفع دفع visa'],
['P03.3','الدفع عند الاستلام','الدفع النقدي عند الاستلام غير متاح في المتجر التجريبي.','كاش نقدا cash'],
['P03.4','فاتورة الطلب','تتوفر الفاتورة الإلكترونية في تفاصيل الطلب بعد نجاح الدفع.','فاتورتي نسخه invoice'],
['P03.5','الخصم المكرر','إذا خُصم المبلغ مرتين ارفع تذكرة برقم الطلب فقط، دون بيانات البطاقة.','انخصم مرتين تكرر'],
['P04.2','مدة الحجز','يُحفظ المنتج المحجوز لمدة 24 ساعة من إشعار توفره.','حجزي صلاحيه حجز'],
['P04.3','إشعار التوفر','يمكن طلب إشعار عند عودة المنتج للمخزون. لا يضمن الإشعار حجز الكمية.','نبهوني تنبيه علمني توفر'],
['P04.4','موعد التوريد','إذا لم يُسجل موعد للتوريد، لا يمكن تأكيد تاريخ عودة المنتج.','يرجع يتوفر ينزل توريد'],
['P05.1','طلب الاسترداد','لتقديم طلب استرداد، افتح تذكرة تتضمن رقم الطلب وسبب الاسترداد.','كيف استرد اقدم'],
['P05.4','وصول المبلغ','بعد اعتماد الاسترداد، يستغرق ظهور المبلغ في الحساب من 3 إلى 5 أيام عمل.','متى تنزل الفلوس ترجع حساب'],
['P06.1','ساعات الدعم','خدمة العملاء متاحة يوميًا من ٨ صباحًا إلى ١٠ مساءً بتوقيت الرياض.','دوام اوقات متى دعم'],
['P06.2','متابعة الشكاوى','تظهر التذاكر التجريبية أسفل قائمة قاعدة البيانات في التبويب نفسه.','تذاكر شكاوي شكواي متابعه'])
$('#policy').onclick=()=>{
 show(L('السياسات التجريبية','Demo policies'))
 const input=add(content,'input','');input.id='filter';input.placeholder=L('ابحث في ٢٥ سياسة…','Search 25 policies…')
 const group=add(content,'select','');group.id='group';group.setAttribute('aria-label',L('التصنيف','Category'))
 ;(en?['All policies','Delivery','Orders','Payments & fees','Reservations','Refunds','Support']:['جميع السياسات','التوصيل',L('الطلبات','Orders'),'الدفع والرسوم','الحجز والتوفر','الاسترداد','الدعم']).forEach((v,i)=>group.add(new Option(v,i)))
 const list=add(content,'div','')
 function renderPolicies(){
 list.replaceChildren()
 for(const [id,title,t,aliases] of [...policies].sort()){
 if(+group.value&&+id.slice(1,3)!==+group.value)continue
 let all=norm([id,title,t,aliases].join(' '))
 if(!norm(input.value).split(' ').every(x=>all.includes(x)))continue
 let a=add(list,'article','');add(a,'em',title+' · '+id);add(a,'div',t)}
 if(!list.children.length)add(list,'p',L('لا توجد سياسة مطابقة.','No matching policy.'))
 }
 input.oninput=group.onchange=renderPolicies;renderPolicies();panel.scrollTop=0
}
policies.forEach((p,i)=>{
 const [title,desc]=english[i].split('|')
 if(en){p[3]+=' '+p[1]+' '+p[2];p[1]=title;p[2]=desc}
 else p[3]+=' '+english[i]
})
$('#lang').onclick=()=>{localStorage.setItem('lang',en?'ar':'en');location.reload()}
if(en){
 for(const [sel,t] of Object.entries({'#lang':'العربية','#policy':'Policies','#db':'Database','h1':'How can I help you today?'}))$(sel).textContent=t
 for(const [sel,t] of Object.entries({'#menu':'Menu','#fresh':'New chat','.moon':'Change symbol','#q':'Question','.send':'Send','#model':'Model'})){$(sel).title=t;$(sel).setAttribute('aria-label',t)}
 $('#q').placeholder='Ask about a product, order or policy…'
}
function refreshModel(){$('#pick strong').textContent=model.selectedOptions[0].textContent}
refreshModel()
$('#pick').onclick=()=>{
 if(busy)return
 show(L('اختر النموذج','Choose model'))
 const opts=Array.from(model.options)
 for(let name of ['OpenAI','Gemini'])if(!opts.some(o=>o.value===name))opts.push({value:name,textContent:name,disabled:true})
 const order=['OpenAI','Gemini']
 opts.sort((a,b)=>order.indexOf(a.value)-order.indexOf(b.value))
 add(content,'small',L('يبدأ بالاختيار ثم ينتقل للنموذج التالي المتاح عند التعطل.','Starts at your selection and falls back to later available models.'))
 for(let o of opts){
 const b=add(content,'button','','row provider')
 add(b,'strong',o.textContent)
 add(b,'small',o.disabled?L('غير متصل','Not connected'):o.value===model.value?'✓':L('اختيار','Select'))
 b.disabled=!!o.disabled
 b.onclick=()=>{model.value=o.value;refreshModel();panel.close()}
 }
}

function showMetrics(source,fact,u,trace,ms){
 const elapsed=ms>=1000?(ms/1000).toFixed(2)+' s':Math.round(ms)+' ms'
 const attempts=trace.filter(t=>t.includes('Attempt:')).length
 const title=({'gpt-6-luna':'GPT-6 Luna','gemini-3.5-flash-lite':'Gemini 3.5 Flash-Lite'})[u?.modelId]||u?.modelId||u?.name||L('رد مباشر دون نموذج','Direct reply · no model')
 const origin=({get_stock:L('مخزون الصيدلية','Inventory'),get_order_status:L('سجل الطلبات','Orders'),BM25:L('بحث السياسات','Policy search'),create_ticket:L('التذاكر','Tickets')})[source]||source
 const d=add(log,'details','','metrics'),head=add(d,'summary','')
 add(head,'span',title,'modelTag').dir='auto'
 add(head,'bdi',elapsed).dir='ltr'
 const counted=Number.isFinite(u?.input)&&Number.isFinite(u?.output)
 if(counted)add(head,'span',(u.input+u.output)+L(' توكن',' tokens'))
 add(head,'span',L('التفاصيل','Details'),'expand')
 const body=add(d,'div','','metricBody')
 function row(k,v){let line=add(body,'div','','metricLine');add(line,'span',k);add(line,'bdi',String(v)).dir='auto'}
 row(L('مصدر الإجابة','Source'),origin)
 row(L('زمن الاستجابة الكلي','Total response time'),elapsed)
 if(u){
 row(L('المزوّد','Provider'),u.name)
 if(u.first!=null)row(L('زمن أول نص (TTFT)','Time to first text'),u.first>=1000?(u.first/1000).toFixed(2)+' s':Math.round(u.first)+' ms')
 const rates={'gpt-6-luna':[.10,.50],'gemini-3.5-flash-lite':[.30,2.50]}[u.modelId]
 const money=n=>'$'+(n/1e6).toFixed(7)
 const table=add(body,'div','','usageTable')
 const values=[[L('الاستخدام','Usage'),L('التوكنز','Tokens'),L('التقدير بالدولار','Est. USD')],[L('الإدخال','Input'),u.input],[L('الإخراج','Output'),u.output],[L('الإجمالي','Total'),counted?u.input+u.output:'—']]
 if(rates&&counted){
 const x=u.input*rates[0],y=u.output*rates[1]
 ;[x,y,x+y].forEach((n,i)=>values[i+1].push(money(n)))
 }
 for(let r of values){add(table,'span',r[0]);add(table,'bdi',r[1]);add(table,'bdi',r[2]||'—')}
 add(body,'small',L('تقدير للرد الناجح بالسعر القياسي، قبل أي خصم أو حصة مجانية.','Successful response only, at standard rates before discounts or free tiers.'))
 }else if(!actions.length)add(body,'small',trace.length?L('تعذّر التوليد. عُرضت بيانات المصدر مباشرة.','Generation failed. Showing source data.'):L('لم يُرسل طلب إلى نموذج لغوي.','No model request was made.'))
 function fold(t,v,dir){const f=add(body,'details','','sub');add(f,'summary',t);add(f,'p',v).dir=dir}
 if(u)fold(L('عرض بيانات المصدر','View source data'),fact,'auto')
 if(actions.length){
 row(L('استدعاء الأداة','Function call'),actions[0].name)
 row(L('التحقق من المخطط','Schema validation'),L('اجتاز','Passed'))
 fold(L('البيانات المنظمة','Structured output'),JSON.stringify(actions,null,2),'ltr')
 add(body,'small',L('جدول التكلفة لتوليد الإجابة فقط، ولا يشمل التوجيه والاستخراج.','Costs cover reply generation only, not routing or extraction.'))
 }
 if(trace.length){row(L('محاولات توليد الرد','Generation attempts'),attempts);fold(L('سجل التنفيذ','Execution log'),trace.join('\n'),'ltr')}
}

let draft=null,actions=[]
function reviews(){return data.reviews??=[]}
function openReviews(){
 show(L('المراجعة البشرية','Human review'))
 add(content,'small',L('محاكاة داخل هذا التبويب فقط. لا تُرسل الحالات إلى موظف خارجي.','Demo for this tab only. No external staff receive these cases.'))
 if(!reviews().length)add(content,'p',L('لا توجد حالات بعد.','No cases yet.'))
 for(const t of [...reviews()].reverse()){
  const card=add(content,'article','')
  add(card,'em',t.id+' · '+(t.done?L('تمت المراجعة','Reviewed'):L('بانتظار المراجعة','Pending')))
  add(card,'div',t.reason);add(card,'p',t.text).dir='auto'
  if(t.fields)add(card,'p',JSON.stringify(t.fields,null,2)).dir='ltr'
  add(card,'button',t.done?L('إعادة فتح','Reopen'):L('تحديد كمراجَع','Mark reviewed'),'chip').onclick=()=>{t.done=!t.done;save();openReviews()}
 }
}
const reviewBtn=add(nav,'button',L('المراجعة البشرية','Human review'))
reviewBtn.onclick=openReviews
function queue(text,reason,fields){
 const id='R'+(reviews().length+1)
 reviews().push({id,text,reason,fields,done:false});save()
 return ['Human Review',L('أضفت الحالة إلى قائمة المراجعة التجريبية في هذا التبويب فقط. رقمها ','Added to the demo review queue in this tab only: ')+id]
}
async function plan(phase,text,report){
 for(const name of available.slice(available.indexOf(model.value))){
 for(let i=0;i<2;i++){
 try{
 const r=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({model:name,text,phase,fact:phase==='route'?last:''}),signal:AbortSignal.timeout(18500)})
 report(name+' · '+phase+' · '+r.status)
 if(r.ok){const a=await r.json();if(a.validated){actions.push(a);return a}break}
 if([400,401,403].includes(r.status))return null
 if(![408,429,500,502,503,504].includes(r.status))break
 if(!i)await new Promise(done=>setTimeout(done,300))
 }catch{report(name+' · '+phase+' · Network error');break}
 }
 }
 return null
}
async function route(text,report){
 const s=norm(text)
 if(draft){
 if(['لا','الغاء','cancel','no'].includes(s)){draft=null;return ['Ticket',L('تم الإلغاء.','Cancelled.')]}
 if(!draft.fields.order_id&&/^\d{4}$/.test(s)&&Object.hasOwn(data.orders,s))draft.fields.order_id=s
 else if(draft.fields.order_id&&['تاكيد','اكد','نعم','yes','confirm'].includes(s)){
 const t=draft;draft=null
 const id='T'+(data.tickets.length+1)
 data.tickets.push(id+' · '+t.fields.order_id+' · '+t.fields.complaint_type)
 const result=queue(t.text,id+' · '+L('شكوى مؤكدة','Confirmed ticket'),t.fields)
 result[1]=id+' — '+result[1];return result
 }else if(!/^\d{4}$/.test(s))draft=null
 if(draft)return previewTicket()
 }
 if(medical(s))return lookup(text)
 if(!available.length)return queue(text,L('لا يوجد نموذج متصل','No connected model'))
 const call=await plan('route',text,report)
 if(!call)return queue(text,L('فشل التوجيه أو التحقق','Routing or validation failed'))
 const args=call.args
 switch(call.name){
 case 'human_review':return queue(text,L('طلب مراجعة','Review requested'))
 case 'decline':return ['Scope',args.category==='medical'?L('للأسئلة الطبية تواصل مع صيدلي مختص.','Please ask a pharmacist.'):L('أساعد في خدمات الصيدلية فقط.','I only handle pharmacy services.')]
 case 'get_order_status':return args.order_id?lookup(args.order_id):['Order',L('ما رقم الطلب؟','What is the order number?')]
 case 'get_stock':{
 const row=data.items.find(x=>x.slice(0,2).some(n=>norm(n)===norm(args.product)))||data.items.find(x=>x.slice(0,2).some(n=>s.includes(norm(n))))
 if(!row)return ['Inventory',L('ما اسم المنتج بالضبط؟','What is the exact product name?')]
 last=row[0]
 let result=lookup(last)
 if(args.quantity>1)result[1]+=' '+L('إجمالي سعر العبوات: ','Package total: ')+args.quantity+' × '+row[2]+' = '+(args.quantity*row[2]).toFixed(2)+' SAR'
 return result
 }
 case 'search_policies':{
 const hits=search(s+' '+args.query)
 if(!hits.length)return queue(text,L('لا توجد سياسة مطابقة','No matching policy'))
 return ['BM25',hits.map(p=>p[2]+' ['+p[0]+']').join('\n')]
 }
 case 'prepare_ticket':{
 const t=await plan('ticket',text,report)
 if(!t)return queue(text,L('تعذر التحقق من بيانات الشكوى','Ticket validation failed'))
 if(t.args.order_id&&!Object.hasOwn(data.orders,t.args.order_id))return queue(text,L('طلب غير معروف','Unknown order'))
 draft={text,fields:t.args};return previewTicket()
 }
 default:return queue(text,L('طلب غير واضح','Unclear request'))
 }
}
function previewTicket(){
 const f=draft.fields
 if(!f.order_id)return ['Ticket',L('أرسل رقم طلب تجريبي من ٤ أرقام، أو اكتب إلغاء.','Send a four-digit demo order ID or cancel.')]
 const types={delay:'تأخير',missing_item:'منتج ناقص',wrong_item:'منتج خاطئ',payment:'دفع',other:'أخرى'}
 return ['Ticket',L('الطلب '+f.order_id+' · الشكوى: '+types[f.complaint_type]+' · طلب استرداد: '+(f.refund_requested?'نعم':'لا')+'\nاكتب «تأكيد» لتسجيل الشكوى فقط، أو «إلغاء».','Order '+f.order_id+' · '+f.complaint_type+' · Refund requested: '+f.refund_requested+'\nType confirm to file the ticket only, or cancel.')]
}
