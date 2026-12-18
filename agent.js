'use strict';
const BASE='https://omid-project-discovery.omid-am88.workers.dev';
const $=id=>document.getElementById(id);
const t=JSON.parse($('agent-locales').textContent);
const lang=document.documentElement.lang;
let history=[],contextId,busy=false;
function show(role,content){
  const article=document.createElement('article');article.className='message';article.dataset.role=role;
  const author=document.createElement('span');author.className='author';author.textContent=role==='user'?t.you:'Omid AI';
  const p=document.createElement('p');p.textContent=content;article.append(author,p);$('messages').append(article);$('messages').scrollTop=$('messages').scrollHeight;
}
function status(message,ok=false){$('chat-status').textContent=message;$('chat-status').dataset.ok=String(ok);}
async function rpc(path,method,params,headers={}){
  const res=await fetch(BASE+path,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json, text/event-stream',...headers},body:JSON.stringify({jsonrpc:'2.0',id:crypto.randomUUID(),method,params}),signal:AbortSignal.timeout(45000)});
  const data=await res.json();if(!res.ok||data.error||!data.result)throw Error('RPC unavailable');return data.result;
}
async function send(message){
  if(busy||!message.trim())return;
  busy=true;$('send').disabled=$('reset').disabled=true;
  const previous=history.slice(-6);show('user',message);$('prompt').value='';$('starters').hidden=true;status(t.thinking);
  try{
    const result=await rpc('/a2a','SendMessage',{message:{messageId:crypto.randomUUID(),role:'ROLE_USER',parts:[{text:message}],...(contextId?{contextId}:{})},metadata:{lang,history:previous}},{'A2A-Version':'1.0'});
    const response=result.message?.parts?.map(p=>p.text).filter(Boolean).join('\n');if(!response)throw Error();
    contextId=result.message.contextId;show('assistant',response);history.push({role:'user',content:message},{role:'assistant',content:response.slice(0,2200)});status(t.status,true);
  }catch{show('assistant',t.fail);$('prompt').value=message;status(t.error);}
  finally{busy=false;$('send').disabled=$('reset').disabled=false;$('prompt').focus();}
}
$('composer').addEventListener('submit',e=>{e.preventDefault();send($('prompt').value.trim());});
document.querySelectorAll('.starter').forEach(b=>b.addEventListener('click',()=>send(b.textContent)));
$('reset').addEventListener('click',()=>{if(busy)return;history=[];contextId=undefined;$('messages').replaceChildren();show('assistant',t.welcome);$('starters').hidden=false;$('prompt').value='';status(t.status);});
document.querySelectorAll('.copy').forEach(b=>b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(b.dataset.url);b.textContent=t.copied;setTimeout(()=>b.textContent=t.copy,1800);}catch{const range=document.createRange();range.selectNodeContents(b.previousElementSibling);const selection=getSelection();selection.removeAllRanges();selection.addRange(range);}}));
$('check').addEventListener('click',async()=>{
  const b=$('check'),out=$('connection');b.disabled=true;out.textContent=t.checking;out.dataset.ok='false';
  try{
    const res=await fetch(BASE+'/.well-known/agent-card.json',{signal:AbortSignal.timeout(15000)});const card=await res.json();if(!res.ok||card.name!=='Omid AI'||!card.supportedInterfaces.some(x=>x.url===BASE+'/a2a'))throw Error();
    const init=await rpc('/mcp','initialize',{protocolVersion:'2025-11-25',capabilities:{},clientInfo:{name:'Omid AI portfolio',version:'1.0'}});
    const headers={'MCP-Protocol-Version':init.protocolVersion};
    const tools=await rpc('/mcp','tools/list',{},headers);
    if(!tools.tools.some(x=>x.name==='ask_omid_ai'))throw Error();
    const profile=await rpc('/mcp','tools/call',{name:'get_profile',arguments:{}},headers);
    if(JSON.parse(profile.content[0].text).name!=='Omid Amirihosseini')throw Error();
    out.textContent=t.ok;out.dataset.ok='true';
  }catch{out.textContent=t.error;}finally{b.disabled=false;}
});
