(function(global){
'use strict';
const FIELDS=['goal','workflow','capabilities','data','success','constraints','next_steps'];
const COPY={
 en:{
  labels:['Business goal','Users & workflow','Capabilities & scope','Data & integrations','Success criteria','Constraints','Next steps'],
  first:'Hi — I’m Omid’s project discovery assistant. Rather than starting with a technology, let’s identify the business problem. What are you trying to achieve, and what is difficult about the way it works today?',
  vague:'Could you give one concrete example of the problem or outcome you want? If you’re not sure yet, you can skip this question.',
  acknowledged:'Understood. ',unknown:'Not specified yet.',skip:'Not sure / skip',skipped:'No problem — I’ll leave that open. ',
  goal:'What business problem are you solving, and what would a successful outcome look like?',
  workflow:'Who will use this solution, and how do they handle the task today? Describe one typical workflow.',
  capabilities:'What should the first version actually do? Which capabilities are essential, and which can wait?',
  data:'What systems, data sources or integrations does the solution need? Is that information already available?',
  success:'How will you know the project is successful? For example, quality, time saved, adoption, cost or reliability.',
  constraints:'Are there deadlines, budget expectations, deployment constraints, privacy requirements or other risks we should plan around?',
  next_steps:'What is the most useful next step: requirements review, a prototype, technical consultation, or an implementation plan?',
  workflowSupport:'Who needs help from this assistant? Walk me through one common support or knowledge-search question and how it is answered today.',
  workflowAutomation:'Which recurring task are you doing manually today? Who triggers it, and what decisions or actions must happen?',
  workflowForecast:'What decision should the analysis or prediction support, and who uses it? Describe your current reporting process.',
  workflowVision:'What images, videos or documents are involved? Who checks them today and what should the system recognize or extract?',
  capabilitySupport:'Should the solution answer questions, retrieve evidence, escalate to a person, or take actions? What must the first version do?',
  capabilityAutomation:'Which actions can be automated safely, and which require a human to review or approve them?',
  capabilityForecast:'What output do you need: forecasts, alerts, recommendations, dashboards or something else? Which features are mandatory?',
  capabilityVision:'What exactly should the system detect, classify or extract? What are the difficult or ambiguous examples?',
  dataSupport:'Where does the relevant knowledge live today (documents, CRM, website, helpdesk, databases)? Is access controlled or sensitive?',
  dataAutomation:'Which existing tools, APIs and data sources must connect? Should the system read information, update records, or both?',
  dataForecast:'What historical data is available, in what format, and how regularly is it updated? Do you already track a baseline?',
  dataVision:'Do you have representative images or videos and labeled examples? Are there restrictions on storing or processing them?',
  ready:'We have enough information for a first project brief. Review it, correct anything I captured inaccurately, then send it privately to Omid.',
  promptPlaceholder:'Describe your business problem or answer the question…',
  guided:'Guided interview',ai:'AI discovery · Cloudflare',loading:'Checking AI availability…',fallback:'The live AI service is unavailable. You can still complete this guided interview and review your brief. Your previous messages remain here.',
  waiting:'Considering your answer…',empty:'Please describe your opportunity first.',done:'Review your brief below. You can edit it before sending.',continue:'Continue the interview',progress:n=>n+' of 7 topics addressed',reviewHeading:'Review your project brief',
  transcript:'Client’s original statements (verify the draft against these)',draftNote:'AI-generated draft. Verify each claim against your original statements before sending.',briefTitle:'Project discovery brief',mode:'Interview method',send:'Send approved brief',reset:'Start over',resetConfirm:'Start a new interview? Your unsent answers will be cleared.',network:'The request could not be completed.',limit:'You’ve reached the interview length limit. Review your brief now to share what we have.',max:'Please keep your answer within 2,000 characters.'
 },
 tr:{
  labels:['İş hedefi','Kullanıcılar ve iş akışı','Yetkinlikler ve kapsam','Veri ve entegrasyonlar','Başarı ölçütleri','Kısıtlar','Sonraki adımlar'],
  first:'Merhaba — ben Omid’in proje keşif asistanıyım. Teknolojiden önce iş problemini anlayalım. Neyi başarmak istiyorsunuz ve bugünkü işleyişte sizi zorlayan şey nedir?',
  vague:'Probleme veya hedeflediğiniz sonuca ilişkin somut bir örnek verebilir misiniz? Henüz emin değilseniz bu soruyu atlayabilirsiniz.',
  acknowledged:'Anladım. ',unknown:'Henüz belirtilmedi.',skip:'Emin değilim / atla',skipped:'Sorun değil — bu konuyu açık bırakacağım. ',
  goal:'Hangi iş problemini çözmek istiyorsunuz ve başarılı sonuç nasıl görünmeli?',
  workflow:'Bu çözümü kim kullanacak ve bugün bu iş nasıl yapılıyor? Tipik bir iş akışını anlatabilir misiniz?',
  capabilities:'İlk sürüm tam olarak ne yapmalı? Hangi özellikler zorunlu, hangileri sonraya bırakılabilir?',
  data:'Çözüm hangi sistemlere, veri kaynaklarına veya entegrasyonlara ihtiyaç duyuyor? Bu bilgiler mevcut mu?',
  success:'Projenin başarılı olduğunu nasıl anlayacaksınız? Örneğin kalite, zaman tasarrufu, kullanım, maliyet veya güvenilirlik.',
  constraints:'Planlamamız gereken son tarihler, bütçe beklentileri, dağıtım kısıtları, gizlilik gereksinimleri veya riskler var mı?',
  next_steps:'Sizin için en yararlı sonraki adım nedir: gereksinimlerin değerlendirilmesi, prototip, teknik danışmanlık veya uygulama planı?',
  workflowSupport:'Bu asistandan kim yardım alacak? Sık sorulan bir destek veya bilgi arama sorusunu ve bugün nasıl yanıtlandığını anlatın.',
  workflowAutomation:'Bugün manuel olarak yaptığınız tekrarlayan görev hangisi? Kim başlatıyor ve hangi kararlar veya işlemler gerekiyor?',
  workflowForecast:'Analiz veya tahmin hangi kararı destekleyecek ve kim kullanacak? Mevcut raporlama sürecinizi anlatın.',
  workflowVision:'Hangi görüntüler, videolar veya belgeler söz konusu? Bugün bunları kim inceliyor ve sistem neyi tanımalı veya çıkarmalı?',
  capabilitySupport:'Çözüm soruları yanıtlamalı mı, kaynakları bulmalı mı, bir kişiye aktarmalı mı veya işlem yapmalı mı? İlk sürümde neler şart?',
  capabilityAutomation:'Hangi işlemler güvenle otomatikleştirilebilir, hangilerinde insan incelemesi veya onayı gerekir?',
  capabilityForecast:'Hangi çıktıya ihtiyacınız var: tahminler, uyarılar, öneriler, gösterge panoları veya başka bir şey? Hangi özellikler zorunlu?',
  capabilityVision:'Sistem tam olarak neyi tespit etmeli, sınıflandırmalı veya çıkarmalı? Zorlayıcı ya da belirsiz örnekler hangileri?',
  dataSupport:'İlgili bilgiler bugün nerede (belgeler, CRM, web sitesi, destek sistemi, veritabanı)? Erişim sınırlı veya hassas mı?',
  dataAutomation:'Hangi mevcut araçlar, API’ler ve veri kaynakları bağlanmalı? Sistem bilgi okumalı mı, kayıtları güncellemeli mi, yoksa ikisini de mi yapmalı?',
  dataForecast:'Geçmiş veriler ne formatta ve ne sıklıkta güncelleniyor? Şu anda karşılaştırma için bir baz ölçümünüz var mı?',
  dataVision:'Temsili görüntüler, videolar ve etiketli örnekler var mı? Bunları saklama veya işleme konusunda kısıtlamalar bulunuyor mu?',
  ready:'İlk proje özeti için yeterli bilgiye sahibiz. Özeti inceleyin, yanlış anladığım noktaları düzeltin ve Omid’e özel olarak gönderin.',
  promptPlaceholder:'İş probleminizi anlatın veya soruyu cevaplayın…',
  guided:'Yönlendirmeli görüşme',ai:'YZ keşfi · Cloudflare',loading:'YZ bağlantısı kontrol ediliyor…',fallback:'Canlı YZ hizmeti şu anda kullanılamıyor. Yönlendirmeli görüşmeye devam edip özetinizi inceleyebilirsiniz. Önceki mesajlarınız burada kalır.',
  waiting:'Yanıtınız değerlendiriliyor…',empty:'Lütfen önce fırsatınızı anlatın.',done:'Özetinizi aşağıda inceleyin. Göndermeden önce düzenleyebilirsiniz.',continue:'Görüşmeye devam et',progress:n=>n+' / 7 konu ele alındı',reviewHeading:'Proje özetinizi inceleyin',
  transcript:'Müşterinin kendi ifadeleri (taslağı bunlarla karşılaştırın)',draftNote:'YZ tarafından hazırlanan taslak. Göndermeden önce her bilgiyi kendi ifadelerinizle karşılaştırın.',briefTitle:'Proje keşif özeti',mode:'Görüşme yöntemi',send:'Onaylanan özeti gönder',reset:'Baştan başla',resetConfirm:'Yeni görüşme başlatılsın mı? Gönderilmemiş cevaplarınız silinecek.',network:'İstek tamamlanamadı.',limit:'Görüşme uzunluğu sınırına ulaştınız. Elimizdeki bilgileri paylaşmak için özeti inceleyin.',max:'Lütfen yanıtınızı 2.000 karakterin altında tutun.'
 }
};
function classify(text){
 if(/\b(rag|chatbot|support|helpdesk|knowledge base|customer service|faq)\b|müşteri desteği|soru cevap|bilgi tabanı|sohbet bot/i.test(text))return 'Support';
 if(/\b(automat\w*|agent\w*|workflow|manual|integration|crm)\b|otomasyon|iş akışı|manuel|ajan/i.test(text))return 'Automation';
 if(/\b(forecast\w*|predict\w*|analytics|report\w*|sales trend)\b|tahmin|analiz|rapor/i.test(text))return 'Forecast';
 if(/\b(image\w*|video|vision|ocr|document extract\w*|segmentation)\b|görüntü|video|belge çıkar|segmentasyon/i.test(text))return 'Vision';
 return '';
}
function makeState(lang){return {lang:lang==='tr'?'tr':'en',answers:{},skipped:[],attempts:{},category:'',current:'goal',transcript:[],mode:'guided'};}
function nextField(s){return FIELDS.find(k=>!(k in s.answers)&&!s.skipped.includes(k))||null;}
function question(s,key){
 const c=COPY[s.lang];
 if(key==='workflow'||key==='capabilities'||key==='data'){
  let prefix=key==='capabilities'?'capability':key;return c[prefix+s.category]||c[key];
 }
 return c[key]||c.ready;
}
function step(s,input,skip=false){
 const c=COPY[s.lang],key=s.current||nextField(s);
 if(!key)return {reply:c.ready,ready:true};
 let val=String(input||'').trim();
 if(!skip&&/^(?:skip|not sure|don'?t know|no idea|unknown|bilmiyorum|emin değilim|atla|henüz bilmiyorum)[.!\s]*$/i.test(val))skip=true;
 if(!skip&&!val)return {reply:c.empty,ready:false};
 if(!skip&&val.length<12&&!s.attempts[key]&&key==='goal'){
  s.attempts[key]=1;return {reply:c.vague,ready:false};
 }
 if(skip)s.skipped.push(key);else{s.answers[key]=val;if(key==='goal')s.category=classify(val);}
 s.current=nextField(s);
 return {reply:(skip?c.skipped:c.acknowledged)+(s.current?question(s,s.current):c.ready),ready:!s.current};
}
function briefText(s){
 const c=COPY[s.lang];let lines=[c.briefTitle,c.mode+': '+(s.mode==='ai'?c.ai:s.usedAI?c.ai+' / '+c.guided:c.guided),''];
 if(s.usedAI)lines.push(c.draftNote,'');
 FIELDS.forEach((k,i)=>{lines.push(c.labels[i]+':',s.answers[k]||c.unknown,'');});
 // Preserve original answers whenever inference was used or a fallback left unmatched details.
 // The client can edit or remove these before consenting to send the brief.
 if(s.usedAI||s.unmapped?.length){
  const original=s.transcript.filter(m=>m.role==='user'&&m.content!==c.skip).map(m=>m.content);
  if(original.length)lines.push(c.transcript+':',...original.map(x=>'- '+x),'');
 }
 return lines.join('\n').trim();
}
// Export pure state functions for local automated verification without the DOM.
const engine={FIELDS,COPY,classify,makeState,step,nextField,question,briefText};
if(typeof module!=='undefined'&&module.exports){module.exports=engine;return;}
const d=global.document;if(!d||!d.getElementById('discovery-chat'))return;
const lang=d.documentElement.lang==='tr'?'tr':'en',c=COPY[lang];
const api=d.querySelector('meta[name="discovery-api"]')?.content.trim()||'';
const el=id=>d.getElementById(id);
let state=makeState(lang),busy=false,reviewing=false,aiAvailable=false,loaded=false,turns=0;
const list=el('conversation'),input=el('client-reply'),send=el('send-reply'),skip=el('skip-question'),review=el('review-button'),reviewPanel=el('review-panel'),status=el('connection-status'),progress=el('discovery-progress'),progressLabel=el('progress-label'),fieldList=el('topic-list'),composer=el('composer'),brief=el('message-brief'),consent=el('review-consent'),submitBrief=el('submit-brief'),modeValue=el('mode-value');
function setStatus(txt,kind){status.textContent=txt;status.dataset.kind=kind;}
function add(role,text,log=true){
 const item=d.createElement('article');item.className='message '+(role==='user'?'message-user':'message-assistant');
 const author=d.createElement('span');author.className='message-author';author.textContent=role==='user'?(lang==='tr'?'Siz':'You'):(lang==='tr'?'Proje asistanı':'Project assistant');
 const p=d.createElement('p');p.textContent=text;item.append(author,p);list.append(item);
 if(log)state.transcript.push({role,content:text});
 list.scrollTop=list.scrollHeight;
}
function render(){
 let addressed=FIELDS.filter(k=>state.answers[k]||state.skipped.includes(k)).length;
 progress.value=addressed;progressLabel.textContent=c.progress(addressed);
 fieldList.querySelectorAll('[data-field]').forEach((item,i)=>{let k=FIELDS[i];item.dataset.state=state.answers[k]?'complete':state.skipped.includes(k)?'skipped':k===state.current?'active':'pending';});
 input.disabled=busy||reviewing;send.disabled=busy||reviewing;skip.disabled=busy||reviewing;review.disabled=busy||!state.transcript.some(m=>m.role==='user');
 el('loading').hidden=!busy;composer.setAttribute('aria-busy',String(busy));
}
function useGuided(){
 if(state.mode==='ai'){
  const raw=state.transcript.filter(m=>m.role==='user').map(m=>m.content);
  if(raw.length){state.unmapped=raw.slice(0,12).map(x=>x.slice(0,500));if(!Object.keys(state.answers).length){state.answers.goal=raw[0];state.category=classify(raw[0]);}}
  state.current=nextField(state);
 }
 state.mode='guided';aiAvailable=false;setStatus(c.guided,'guided');
}
async function getAI(action){
 const history=state.transcript.filter(m=>['user','assistant'].includes(m.role)).slice(-24).map(m=>({role:m.role,content:m.content.slice(0,2000)}));
 // Bounded payload, preserving the full goal and newest messages where possible.
 const body={lang,action,messages:history};
 const res=await fetch(api,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(22000),credentials:'omit'});
 if(!res.ok)throw new Error('AI service unavailable');
 const result=await res.json();
 if(typeof result.reply!=='string'||!result.brief||typeof result.ready!=='boolean')throw new Error('Invalid AI response');
 state.usedAI=true;FIELDS.forEach(k=>{if(typeof result.brief[k]==='string'&&result.brief[k].trim())state.answers[k]=result.brief[k].trim().slice(0,1100);});
 state.current=nextField(state);
 add('assistant',result.reply);
 if(result.ready||action==='summarize')showReview();
}
function showReview(){
 if(!state.transcript.some(m=>m.role==='user')){add('assistant',c.empty,false);return;}
 reviewing=true;reviewPanel.hidden=false;brief.value=briefText(state);
 modeValue.value=state.mode==='ai'?'cloudflare-workers-ai':state.usedAI?'hybrid-ai-guided':'guided-interview';
 consent.checked=false;submitBrief.disabled=true;reviewPanel.scrollIntoView({behavior:'smooth',block:'start'});render();
}
async function process(value,isSkip){
 if(busy||reviewing)return;
 let text=String(value||'').trim();if(!text&&!isSkip)return;
 if(text.length>2000){add('assistant',c.max,false);return;}
 if(turns>=12){add('assistant',c.limit,false);showReview();return;}
 turns++;if(!text)text=c.skip;
 add('user',text);input.value='';busy=true;render();
 try{
  if(aiAvailable&&state.mode==='ai'){try{await getAI('continue');}catch{useGuided();add('assistant',c.fallback,false);if(state.current)add('assistant',question(state,state.current));else showReview();}}
  else{const result=step(state,text,isSkip);add('assistant',result.reply);if(result.ready)showReview();}
 }finally{busy=false;render();if(!reviewing)input.focus();}
}
composer.addEventListener('submit',ev=>{ev.preventDefault();process(input.value,false);});
input.addEventListener('keydown',ev=>{if(ev.key==='Enter'&&!ev.shiftKey&&!ev.isComposing){ev.preventDefault();composer.requestSubmit();}});
skip.addEventListener('click',()=>process('',true));
review.addEventListener('click',async()=>{if(busy)return;busy=true;render();try{if(aiAvailable&&state.mode==='ai'){try{await getAI('summarize');}catch{useGuided();add('assistant',c.fallback,false);showReview();}}else showReview();}finally{busy=false;render();}});
el('continue-interview').addEventListener('click',()=>{reviewing=false;reviewPanel.hidden=true;render();input.focus();el('discovery-chat').scrollIntoView({behavior:'smooth',block:'start'});});
consent.addEventListener('change',()=>{submitBrief.disabled=!consent.checked;});
el('reset-interview').addEventListener('click',()=>{if(state.transcript.some(m=>m.role==='user')&&!global.confirm(c.resetConfirm))return;state=makeState(lang);state.mode=aiAvailable?'ai':'guided';turns=0;reviewing=false;reviewPanel.hidden=true;list.replaceChildren();add('assistant',c.first);setStatus(aiAvailable?c.ai:c.guided,aiAvailable?'ai':'guided');render();});
el('brief-form').addEventListener('submit',ev=>{if(!consent.checked||!brief.value.trim()){ev.preventDefault();return;}});
if(new URLSearchParams(location.search).get('sent')==='1'){el('sent-confirmation').hidden=false;history.replaceState(null,'',location.pathname);}
list.replaceChildren();add('assistant',c.first);setStatus(api?c.loading:c.guided,'guided');render();
if(api){(async()=>{try{const r=await fetch(api,{method:'GET',signal:AbortSignal.timeout(7000),credentials:'omit'});const data=await r.json();if(!r.ok||!data.available)throw new Error('AI not configured');if(turns===0){aiAvailable=true;state.mode='ai';setStatus(c.ai,'ai');}}catch{setStatus(c.guided,'guided');}finally{loaded=true;render();}})();}
})(typeof window==='undefined'?globalThis:window);
