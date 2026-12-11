{
const {LV,L,V,R,D,P}=window.PAF, C=window.CONJ;
const $=s=>document.querySelector(s), app=$('#app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const KEY='paf.v1';
const freshState=()=>({lvl:'A1',done:{},box:{},streak:{last:'',n:0},dict:{},missions:{},errors:[],portfolio:{}});
function cleanState(o){
 const base=freshState();if(!o||typeof o!=='object'||Array.isArray(o))return base;
 const lvl=LV.some(x=>x.id===o.lvl)?o.lvl:'A1';
 const rawDone=o.done&&typeof o.done==='object'&&!Array.isArray(o.done)?o.done:{};
 const done={};for(const [k,v] of Object.entries(rawDone)){const n=Number(v);if(Number.isFinite(n))done[k]=Math.max(0,Math.min(100,Math.round(n)))}
 const box=o.box&&typeof o.box==='object'&&!Array.isArray(o.box)?o.box:{};
 const cleanBox={};for(const [k,v] of Object.entries(box)){const n=Number(v);if(Number.isFinite(n))cleanBox[k]=Math.max(0,Math.min(5,Math.round(n)))}
 const st=o.streak&&typeof o.streak==='object'?o.streak:{};
 const streak={last:/^\d{4}-\d{2}-\d{2}$/.test(st.last||'')?st.last:'',n:Number.isFinite(+st.n)?Math.max(0,Math.floor(+st.n)):0};
 const dict=o.dict&&typeof o.dict==='object'&&!Array.isArray(o.dict)?o.dict:{};
 const rawMissions=o.missions&&typeof o.missions==='object'&&!Array.isArray(o.missions)?o.missions:{};
 const missions={};for(const [k,v] of Object.entries(rawMissions))if(v===true)missions[k]=true;
 const errors=Array.isArray(o.errors)?o.errors.filter(e=>e&&typeof e==='object'&&typeof e.question==='string'&&typeof e.answer==='string').slice(-80).map(e=>({key:String(e.key||''),kind:String(e.kind||''),item:String(e.item||''),question:e.question.slice(0,500),answer:e.answer.slice(0,500),count:Number.isFinite(+e.count)?Math.max(1,Math.floor(+e.count)):1,last:String(e.last||''),done:e.done===true})):[];
 const rawPortfolio=o.portfolio&&typeof o.portfolio==='object'&&!Array.isArray(o.portfolio)?o.portfolio:{};
 const portfolio={};for(const [k,v] of Object.entries(rawPortfolio))if(v===true)portfolio[k]=true;
 return {lvl,done,box:cleanBox,streak,dict,missions,errors,portfolio};
}
let S=freshState();
try{S=cleanState(JSON.parse(localStorage.getItem(KEY)||'null'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
function tick(){const t=today();if(S.streak.last===t)return;const y=new Date();y.setDate(y.getDate()-1);const ys=y.getFullYear()+'-'+String(y.getMonth()+1).padStart(2,'0')+'-'+String(y.getDate()).padStart(2,'0');S.streak.n=S.streak.last===ys?S.streak.n+1:1;S.streak.last=t;save()}

/* ---------- voz (síntese de fala) ---------- */
let VOICE=null, VNOTE='', RENDER_READY=false, RATE=1;
const SYNTH=window.speechSynthesis||null;
let speechRequest=null, activeUtterance=null, speechWait=null, speechDelay=null, speechWatchdog=null;
function speechStatus(text,busy=false,error=false){
 const box=$('#speech-tools'),status=$('#speech-status'),stop=$('#speech-stop');
 if(box)box.hidden=!text;
 if(status){status.textContent=text;status.className=error?'warn small':'small muted'}
 if(stop)stop.hidden=!busy;
}
function updateVoiceNotes(){
 app.querySelectorAll('[data-voice-note]').forEach(el=>{el.textContent=VNOTE;el.hidden=!VNOTE});
}
function pickVoice(){
 if(!SYNTH||typeof window.SpeechSynthesisUtterance!=='function'){
  VNOTE='A leitura em voz alta não está disponível neste navegador. Experimenta abrir a app no Chrome, Edge ou Safari.';updateVoiceNotes();return [];
 }
 let voices=[];
 try{voices=SYNTH.getVoices()||[]}catch(e){
  VNOTE='Não foi possível carregar as vozes. Tenta novamente ou reabre a página.';updateVoiceNotes();return voices;
 }
 const pt=v=>String(v.lang||'').replace(/_/g,'-').toLowerCase();
 VOICE=voices.find(v=>pt(v)==='pt-pt'&&v.localService)||
  voices.find(v=>pt(v)==='pt-pt')||
  voices.find(v=>pt(v).startsWith('pt')&&v.localService)||
  voices.find(v=>pt(v).startsWith('pt'))||null;
 VNOTE=VOICE?(pt(VOICE)==='pt-pt'?'':'Este dispositivo está a usar outra voz portuguesa. Para ouvir português europeu, instala uma voz de Português (Portugal) nas definições do sistema.') :
  voices.length?'Não foi encontrada uma voz portuguesa. Instala uma voz de Português (Portugal) nas definições do sistema.':'';
 updateVoiceNotes();return voices;
}
function speechChunks(text){
 const parts=String(text).replace(/\s+/g,' ').trim().match(/[^.!?…]+(?:[.!?…]+|$)/g)||[];
 const chunks=[];
 for(let part of parts){part=part.trim();while(part.length>160){let at=part.lastIndexOf(' ',160);if(at<1)at=160;chunks.push(part.slice(0,at));part=part.slice(at).trim()}if(part)chunks.push(part)}
 return chunks;
}
function stopSpeech(showMessage=false){
 const busy=!!(speechRequest||activeUtterance||SYNTH?.speaking||SYNTH?.pending||SYNTH?.paused);
 speechRequest=null;activeUtterance=null;
 clearTimeout(speechWait);clearTimeout(speechDelay);clearTimeout(speechWatchdog);
 speechWait=speechDelay=speechWatchdog=null;
 if(SYNTH&&busy){try{SYNTH.cancel();if(SYNTH.paused)SYNTH.resume()}catch(e){}}
 if(showMessage)speechStatus('Leitura parada.');
 return busy;
}
function speechFailure(request,reason){
 if(speechRequest!==request)return;
 stopSpeech();
 const messages={
  'not-allowed':'O navegador bloqueou a leitura. Clica novamente em «Ouvir»; se necessário, confirma que o som deste separador está ativado.',
  'audio-busy':'O áudio está ocupado. Fecha outra leitura em curso e tenta novamente.',
  'audio-hardware':'Não foi possível usar a saída de som. Confirma o volume e os auscultadores e tenta novamente.',
  'network':'A voz necessita de ligação à Internet. Tenta novamente ou instala uma voz de Português (Portugal) no dispositivo.',
  'voice-unavailable':'A voz deixou de estar disponível. Reabre a página ou instala uma voz de Português (Portugal).',
  'language-unavailable':'Não existe uma voz portuguesa disponível. Instala uma voz de Português (Portugal) no dispositivo.',
  'timeout':'A leitura não arrancou. Tenta novamente; se continuar sem som, fecha e reabre este separador.'
 };
 speechStatus(messages[reason]||'Não foi possível ler em voz alta. Tenta novamente ou reabre a página.',false,true);
}
function readSpeechChunk(request){
 if(speechRequest!==request)return;
 clearTimeout(speechWatchdog);
 if(request.index>=request.chunks.length){speechRequest=null;activeUtterance=null;speechStatus('Leitura concluída.');return}
 try{
  // Mantém a referência até ao fim: alguns navegadores interrompem objetos recolhidos.
  const utterance=new window.SpeechSynthesisUtterance(request.chunks[request.index]);
  activeUtterance=utterance;
  utterance.lang=VOICE?.lang||'pt-PT';if(VOICE)utterance.voice=VOICE;
  utterance.rate=request.rate;utterance.volume=1;utterance.pitch=1;
  utterance.onstart=()=>{
   if(speechRequest!==request||activeUtterance!==utterance)return;
   clearTimeout(speechWatchdog);speechStatus('A ler em voz alta…',true);
  };
  utterance.onend=()=>{
   if(speechRequest!==request||activeUtterance!==utterance)return;
   clearTimeout(speechWatchdog);activeUtterance=null;request.index++;
   speechDelay=setTimeout(()=>readSpeechChunk(request),40);
  };
  utterance.onerror=e=>{
   if(speechRequest!==request||activeUtterance!==utterance)return;
   speechFailure(request,e.error);
  };
  if(SYNTH.paused)SYNTH.resume();
  speechWatchdog=setTimeout(()=>speechFailure(request,'timeout'),8000);
  SYNTH.speak(utterance);
  if(SYNTH.paused)SYNTH.resume();
 }catch(e){speechFailure(request,'exception')}
}
function startSpeech(request){
 if(speechRequest!==request)return;
 clearTimeout(speechWait);speechWait=null;
 pickVoice();readSpeechChunk(request);
}
function speak(text,rate){
 const chunks=speechChunks(text);if(!chunks.length)return;
 const wasBusy=stopSpeech();
 const voices=pickVoice();
 if(!SYNTH||typeof window.SpeechSynthesisUtterance!=='function'){speechStatus(VNOTE,false,true);return}
 const request={chunks,index:0,rate:Math.max(.5,Math.min(1.5,Number(rate)||RATE))};speechRequest=request;
 speechStatus('A preparar a leitura…',true);
 // As vozes podem chegar depois do primeiro clique. Aguarda-as antes de usar a predefinida.
 if(!voices.length)speechWait=setTimeout(()=>startSpeech(request),800);
 else if(wasBusy)speechDelay=setTimeout(()=>startSpeech(request),80);
 else startSpeech(request);
}
pickVoice();
if(SYNTH){
 const voicesChanged=()=>{
  pickVoice();
  // Atualiza apenas as notas de voz: não apaga respostas nem redesenha exercícios.
  if(speechWait&&speechRequest){const request=speechRequest;clearTimeout(speechWait);speechWait=null;speechDelay=setTimeout(()=>startSpeech(request),80)}
 };
 if(typeof SYNTH.addEventListener==='function')SYNTH.addEventListener('voiceschanged',voicesChanged);
 else SYNTH.onvoiceschanged=voicesChanged;
}
const SPEAKABLE='.say li, td.say, span.say, p.say, i.say, b.say';
function wireSpeakableElements(){
 app.querySelectorAll(SPEAKABLE).forEach(el=>{
  if(el.closest('button,a'))return;
  el.setAttribute('tabindex','0');el.setAttribute('role','button');
  el.setAttribute('aria-label','Ouvir: '+el.textContent.trim());
 });
}
document.addEventListener('click',e=>{
 if(e.target.closest('#speech-stop')){stopSpeech(true);return}
 const el=e.target.closest(SPEAKABLE);
 if(el&&!e.target.closest('button,a'))speak(el.textContent);
});
document.addEventListener('keydown',e=>{
 if(e.key!=='Enter'&&e.key!==' ')return;
 const el=e.target.closest(SPEAKABLE);
 if(!el||e.target.closest('button,a'))return;
 e.preventDefault();speak(el.textContent);
});
const voiceNote=()=>`<p class="warn small" data-voice-note ${VNOTE?'':'hidden'}>${esc(VNOTE)}</p>`;

/* ---------- correção ---------- */
const norm=s=>s.toLowerCase().replace(/\s+/g,' ').replace(/[.!?;,«»"]+$/,'').trim();
const bare=s=>norm(s).normalize('NFD').replace(/[̀-ͯ]/g,'');
function check(input,acc){
 const n=norm(input);if(!n)return {r:'empty'};
 if(acc.some(a=>norm(a)===n))return {r:'ok'};
 if(acc.some(a=>bare(a)===bare(n)))return {r:'accent'};
 return {r:'no'};
}
const KEYS=['á','à','â','ã','ç','é','ê','í','ó','ô','õ','ú'];
const keysHTML=()=>`<div class="keys" aria-label="Teclado de acentos">${KEYS.map(k=>`<button type="button" data-k="${k}">${k}</button>`).join('')}</div>`;
let lastInput=null;
document.addEventListener('focusin',e=>{if(e.target.matches('input.t'))lastInput=e.target});
document.addEventListener('mousedown',e=>{if(e.target.matches('[data-k]'))e.preventDefault()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b||!lastInput)return;const i=lastInput,s=i.selectionStart??i.value.length,en=i.selectionEnd??s;i.value=i.value.slice(0,s)+b.dataset.k+i.value.slice(en);i.focus();i.setSelectionRange(s+1,s+1)});

/* ---------- vistas ---------- */
const lvlChips=(cur,attr)=>`<div class="lvls" role="group" aria-label="Nível">${LV.map(l=>`<button class="chip" ${attr}="${l.id}" aria-pressed="${l.id===cur}">${esc(l.label||l.id)}</button>`).join('')}</div>`;
const lessonsOf=lv=>L.filter(l=>l.lv===lv);
const levelText=id=>LV.find(l=>l.id===id)?.label||id;
const MISSIONS=[
 {id:'cumprimentar',lv:'N0',title:'Cumprimentar de manhã',icon:'👋',scene:'Chegas à sala e a professora cumprimenta-te.',heard:'Bom dia!',question:'O que podes responder?',options:['Bom dia!','Até amanhã!','Não percebo.'],answer:0,model:'Bom dia, professora.',tip:'De manhã, podes responder «Bom dia!».'},
 {id:'pedir-repeticao',lv:'N0',title:'Pedir para repetir',icon:'👂',scene:'A professora dá uma instrução, mas não a ouviste bem.',heard:'Abre o livro na página cinco.',question:'O que podes pedir?',options:['Pode repetir, por favor?','Já acabei.','Até logo!'],answer:0,model:'Pode repetir, por favor?',tip:'Pedir para repetir ajuda-te a compreender. Também podes acompanhar o pedido com um gesto.'},
 {id:'pedir-material',lv:'A1',title:'Pedir uma caneta',icon:'✏️',scene:'Queres escrever, mas não tens caneta.',heard:'O teu colega está ao teu lado.',question:'O que lhe podes dizer?',options:['Emprestas-me uma caneta, por favor?','Onde fica a biblioteca?','Tenho treze anos.'],answer:0,model:'Emprestas-me uma caneta, por favor?',tip:'«Por favor» torna o pedido mais cordial.'},
 {id:'encontrar-biblioteca',lv:'A1',title:'Encontrar a biblioteca',icon:'📚',scene:'Estás no corredor e queres encontrar a biblioteca.',heard:'Onde fica a biblioteca?',question:'Qual é a resposta adequada?',options:['Fica ao lado da cantina.','Chamo-me Lina.','Não tenho um lápis.'],answer:0,model:'A biblioteca fica ao lado da cantina.',tip:'Usa «Onde fica…?» para perguntar por um lugar.'},
 {id:'apresentar-se',lv:'A1',title:'Conhecer um colega',icon:'🤝',scene:'Um colega novo pergunta como te chamas.',heard:'Como te chamas?',question:'O que podes responder?',options:['Chamo-me…','Pode repetir?','Bom apetite!'],answer:0,model:'Chamo-me…',tip:'Podes completar a frase com o teu nome.'}
];
let MRESULT=null;


const CAN_DO={
 N0:['Reconheço saudações simples quando são ditas com clareza.','Consigo dizer o meu nome com palavras ou uma frase curta.','Reconheço algumas palavras familiares da sala de aula.','Consigo pedir ajuda ou pedir que repitam, usando palavras, gestos ou imagens.'],
 A1:['Consigo apresentar-me e dar informações pessoais simples.','Compreendo instruções curtas e familiares, sobretudo com apoio visual ou repetição.','Consigo fazer pedidos e perguntas simples em situações do dia a dia.','Consigo compreender um texto curto sobre um tema familiar.'],
 A2:['Consigo descrever a minha rotina e falar de acontecimentos passados.','Consigo pedir e compreender informações simples sobre lugares e transportes.','Compreendo mensagens curtas sobre temas do quotidiano.','Consigo escrever uma mensagem ou um texto breve sobre um assunto familiar.'],
 B1:['Consigo contar experiências e explicar brevemente as minhas opiniões.','Compreendo as ideias principais de textos claros sobre temas familiares.','Consigo participar numa conversa sobre assuntos do dia a dia.','Consigo escrever um texto ligado e organizado sobre um tema conhecido.'],
 B2:['Consigo defender uma opinião com razões e exemplos.','Compreendo as ideias principais de textos mais complexos sobre temas concretos ou abstratos.','Consigo interagir com espontaneidade em muitas situações.','Consigo escrever textos claros e pormenorizados, organizando argumentos.'],
 C1:['Consigo compreender textos longos e reconhecer sentidos implícitos.','Consigo adaptar o registo ao contexto e ao interlocutor.','Consigo resumir e relacionar informação de fontes diferentes.','Consigo expor ideias complexas com organização e precisão.']
};
function portfolioDone(lv){return CAN_DO[lv].filter((_,i)=>S.portfolio[lv+'-'+i]).length}
function vPortfolio(){
 const lv=S.lvl,items=CAN_DO[lv],done=portfolioDone(lv);
 return `<div class="lesson"><h1>Já consigo…</h1><p class="muted">Uma autoavaliação para reconhecer o que já és capaz de fazer. Marca cada frase quando te parecer verdadeira. Não é uma nota e podes voltar a alterá-la.</p>
 <p><b>Nível atual: ${esc(levelText(lv))}</b></p>
 <div class="stats"><div class="stat"><b id="port-count">${done}/${items.length}</b><span class="small">objetivos assinalados</span></div></div>
 <div class="bar" aria-hidden="true"><i id="port-bar" style="width:${Math.round(done/items.length*100)}%"></i></div>
 ${items.map((text,i)=>{const key=lv+'-'+i;return `<label class="q" style="display:flex;align-items:flex-start;gap:12px;cursor:pointer"><input type="checkbox" data-portfolio="${key}" ${S.portfolio[key]?'checked':''} style="width:22px;height:22px;flex:none;margin-top:3px"><span>${esc(text)}</span></label>`}).join('')}
 <p class="note small">O progresso fica guardado neste dispositivo. Esta lista ajuda-te a refletir sobre a aprendizagem; não substitui o diagnóstico nem a avaliação da escola.</p>
 <div class="row"><a class="btn g" href="#missoes" style="display:inline-flex;align-items:center;text-decoration:none">Praticar nas missões</a></div></div>`;
}
function vRever(){
 const pending=S.errors.map((e,i)=>({e,i})).filter(x=>!x.e.done);
 if(!pending.length)return `<h1>Rever os meus erros</h1><p class="note">Não há itens pendentes. Continua a praticar; se errares uma resposta, ela aparecerá aqui para reveres.</p><p><a class="btn g" href="#missoes">Voltar às missões</a></p>`;
 return `<h1>Rever os meus erros</h1><p class="muted">Volta a pensar na resposta antes de a consultares. Estes registos ficam apenas neste dispositivo.</p><p class="small muted">${pending.length} itens por rever</p>
 <div class="grid">${pending.map(({e,i})=>`<details class="q"><summary><span class="tag">${esc(e.kind)} · ${e.count} tentativa${e.count===1?'':'s'}</span><br><b>${esc(e.question)}</b></summary><p class="note"><b>Resposta de referência:</b> ${esc(e.answer)}</p><button class="btn g" data-errdone="${i}">Já revi este item</button></details>`).join('')}</div>`;
}
function vMissoes(){
 const completed=MISSIONS.filter(m=>S.missions[m.id]).length;
 return `<h1>Missões de comunicação</h1><p class="muted">Pratica situações reais da escola. Ouve a frase, escolhe uma resposta e repete o modelo em voz alta, se quiseres.</p>
 <p class="note small">As imagens são pistas visuais; também podes ouvir cada frase. O progresso fica guardado neste dispositivo.</p>
 <div class="stats"><div class="stat"><b>${completed}/${MISSIONS.length}</b><span class="small">missões concluídas</span></div></div>
 <div class="grid">${MISSIONS.map(m=>`<button class="card" data-mission="${m.id}"><span class="tag">${esc(levelText(m.lv))} · ${S.missions[m.id]?'Concluída':'Por fazer'}</span><b><span aria-hidden="true">${m.icon}</span> ${esc(m.title)}</b><span class="small muted">${esc(m.scene)}</span></button>`).join('')}</div>`;
}
function vMissao(id){
 const m=MISSIONS.find(x=>x.id===id);if(!m)return vMissoes();
 const result=MRESULT&&MRESULT.id===id?MRESULT:null;
 return `<div class="lesson"><button class="back" data-go="missoes">← Todas as missões</button><p class="small muted">${esc(levelText(m.lv))} · Missão de comunicação</p><h1>${m.icon} ${esc(m.title)}</h1>
 <div class="q"><p class="small muted">Situação</p><p><b>${esc(m.scene)}</b></p>
 <div class="row"><button class="btn g" id="missionHear">Ouvir a frase</button></div>
 <p class="say" style="font-size:20px;margin-top:12px">${esc(m.heard)}</p>
 <h2 style="margin-top:20px">${esc(m.question)}</h2>
 <div class="opts">${m.options.map((o,i)=>`<button class="opt ${result&&result.choice===i?(result.correct?'ok':'no'):''}" data-manswer="${i}">${esc(o)}</button>`).join('')}</div>
 ${result?result.correct?`<p class="fb ok">Muito bem! ${esc(m.tip)}</p><p class="note"><b>Repete, se quiseres:</b> <span class="say">${esc(m.model)}</span></p><div class="row"><button class="btn g" id="missionModel">Ouvir o modelo</button><button class="btn" id="missionComplete">Já pratiquei</button></div>`:`<p class="fb no">Ainda não. Tenta outra resposta. ${esc(m.tip)}</p>`:''}
 </div></div>`;
}


function vInicio(){
 const lv=LV.find(l=>l.id===S.lvl), ls=lessonsOf(S.lvl), done=ls.filter(l=>S.done[l.id]>=70).length;
 const next=ls.find(l=>!(S.done[l.id]>=70))||ls[0];
 const allW=V.flatMap(d=>d.w.map(w=>w[0])), mastered=allW.filter(w=>(S.box[w]||0)>=4).length;
 const total=L.filter(l=>S.done[l.id]>=70).length;
 return `<section class="hero"><div>
 <h1>Aprende português a fundo, ao teu ritmo.</h1>
 <p class="muted">Lições, missões de comunicação, verbos, vocabulário, ditados e leituras para aprender do Nível Zero ao nível Avançado, segundo a norma europeia.</p>
 <p><b>O meu nível:</b></p>${lvlChips(S.lvl,'data-lv')}
 <p class="small muted">${esc(lv.n)} — ${esc(lv.d)} Não sabes o teu nível? <a href="#teste">Faz o teste de nível.</a></p>
 <div class="stats"><div class="stat"><b>${done}/${ls.length}</b><span class="small">lições ${esc(levelText(S.lvl))} concluídas</span></div><div class="stat"><b>${mastered}</b><span class="small">palavras dominadas</span></div><div class="stat"><b>${S.streak.n||0}</b><span class="small">dias seguidos</span></div></div>
 <div class="row"><button class="btn" data-open="${next.id}">Continuar: ${esc(next.t)}</button><a class="btn g" href="#verbos" style="display:inline-flex;align-items:center;text-decoration:none">Treinar verbos</a><a class="btn g" href="#portfolio" style="display:inline-flex;align-items:center;text-decoration:none">Já consigo…</a>${S.errors.filter(x=>!x.done).length?`<a class="btn g" href="#rever" style="display:inline-flex;align-items:center;text-decoration:none">Rever ${S.errors.filter(x=>!x.done).length} itens</a>`:''}</div>
 </div>
 <div class="tilebox">${tileSVG()}<div class="cap"><span class="small muted">Frase do dia · ${esc(levelText(S.lvl))} — toca para ouvir</span><b id="day-phrase" class="say" role="button" tabindex="0">${esc(dayPhrase())}</b><span class="small muted">${window.PAF_DAILY?.banks[S.lvl]?.length||D[S.lvl].length} frases neste nível · uma por dia</span><span class="small muted">${total} lições concluídas em todos os níveis</span></div></div>
 </section>
 <h2 style="margin-top:36px">Lições de ${esc(levelText(S.lvl))}</h2>${lessonCards(ls)}`;
}
function dayPhrase(){
 if(window.PAF_DAILY)return window.PAF_DAILY.get(S.lvl);
 const bank=D[S.lvl]||D.A1,d=new Date(),day=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000;
 return bank[((day%bank.length)+bank.length)%bank.length];
}
function refreshDailyPhrase(){
 const el=$('#day-phrase');if(!el)return;
 const phrase=dayPhrase();if(el.textContent!==phrase){el.textContent=phrase;el.setAttribute('aria-label','Ouvir: '+phrase)}
}
let dailyPhraseTimer;
function scheduleDailyPhrase(){
 clearTimeout(dailyPhraseTimer);
 const now=new Date(),next=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1);
 dailyPhraseTimer=setTimeout(()=>{refreshDailyPhrase();scheduleDailyPhrase()},next.getTime()-now.getTime()+100);
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){refreshDailyPhrase();scheduleDailyPhrase()}});
addEventListener('focus',()=>{refreshDailyPhrase();scheduleDailyPhrase()});
function tileSVG(){
 const t=`<g><rect width="100" height="100" fill="none" stroke="#fff" stroke-opacity=".35"/><path d="M0 0Q50 25 100 0M0 100Q50 75 100 100M0 0Q25 50 0 100M100 0Q75 50 100 100" fill="none" stroke="#fff" stroke-width="3" stroke-opacity=".85"/><circle cx="50" cy="50" r="17" fill="none" stroke="#fff" stroke-width="3"/><path d="M50 33L55 45 67 50 55 55 50 67 45 55 33 50 45 45Z" fill="#fff" fill-opacity=".9"/><circle cx="0" cy="0" r="9" fill="#fff" fill-opacity=".9"/><circle cx="100" cy="0" r="9" fill="#fff" fill-opacity=".9"/><circle cx="0" cy="100" r="9" fill="#fff" fill-opacity=".9"/><circle cx="100" cy="100" r="9" fill="#fff" fill-opacity=".9"/></g>`;
 return `<svg aria-hidden="true" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice"><defs><pattern id="az" width="100" height="100" patternUnits="userSpaceOnUse">${t}</pattern><linearGradient id="sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient></defs><rect width="400" height="400" fill="#1d3fa0"/><rect width="400" height="400" fill="url(#az)"/><rect width="400" height="400" fill="url(#sh)"/></svg>`;
}
function lessonCards(ls){return `<div class="grid">${ls.map(l=>{const s=S.done[l.id]||0;return `<button class="card" data-open="${l.id}"><span class="tag">${esc(levelText(l.lv))} · ${esc(l.tag)}</span><b>${esc(l.t)}</b><span class="small muted">${l.ex.length} exercícios${s?` · melhor resultado ${s}%`:''}</span><span class="bar"><i style="width:${s}%"></i></span></button>`}).join('')}</div>`}

let LF=null;
function vLicoes(){const lv=LF||S.lvl;return `<h1>Lições</h1><p class="muted">Escolhe o nível. Toca nas frases sublinhadas para as ouvires.</p>${lvlChips(lv,'data-lf')}<p class="small muted">${esc(LV.find(l=>l.id===lv).d)}</p>${lessonCards(lessonsOf(lv))}`}

function vLesson(id){
 const l=L.find(x=>x.id===id);if(!l)return vLicoes();
 return `<div class="lesson"><button class="back" data-go="licoes">← Todas as lições</button><p class="small muted">${esc(levelText(l.lv))} · ${esc(l.tag)}</p><h1>${esc(l.t)}</h1>${voiceNote()}${l.b}
 <h2 style="margin-top:28px">Pratica</h2>${keysHTML()}<div id="exs">${l.ex.map((x,i)=>exHTML(x,i)).join('')}</div>
 <div class="row"><button class="btn" id="fin" data-id="${l.id}">Ver resultado</button><span id="res" class="muted"></span></div></div>`;
}
function exHTML(x,i){
 if(x.k==='mc')return `<div class="q" data-i="${i}"><b>${i+1}.</b> ${esc(x.q)}<div class="opts">${x.o.map((o,j)=>`<button class="opt" data-q="${i}" data-o="${j}">${esc(o)}</button>`).join('')}</div><div class="fb"></div></div>`;
 return `<div class="q" data-i="${i}"><b>${i+1}.</b> ${esc(x.q)}<form class="row" data-g="${i}" style="margin-top:8px"><input class="t" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Resposta"><button class="btn g">Verificar</button></form><div class="fb"></div></div>`;
}
let ANS={};
function recordError(kind,item,question,answer){
 const key=[kind,item,question].join('|'),old=S.errors.find(x=>x.key===key);
 if(old){old.count=(old.count||1)+1;old.last=today();old.done=false}
 else S.errors.push({key,kind,item,question:String(question).slice(0,500),answer:String(answer).slice(0,500),count:1,last:today(),done:false});
 S.errors=S.errors.slice(-80);save();
}
function resolveError(kind,item,question){
 const key=[kind,item,question].join('|'),old=S.errors.find(x=>x.key===key);
 if(old&&!old.done){old.done=true;save()}
}
function questionError(i){
 if(VIEW==='licao'){const l=L.find(x=>x.id===ARG),x=l?.ex[i];if(x)return {kind:'Lição',item:l.id,question:x.q,answer:x.k==='mc'?x.o[x.a]:x.a.join(' / ')}}
 if(VIEW==='leitura'){const r=R.find(x=>x.id===ARG),x=r?.q[i];if(x)return {kind:'Leitura',item:r.id,question:x.q,answer:x.o[x.a]}}
 return null;
}
function markQ(i,ok,msg){
 const q=document.querySelector(`.q[data-i="${i}"]`),fb=q.querySelector('.fb');fb.className='fb '+(ok?'ok':'no');fb.textContent=msg;
 if(ANS[i]===undefined){ANS[i]=ok;if(!ok){const x=questionError(i);if(x)recordError(x.kind,x.item,x.question,x.answer)}}
 else if(ok&&!ANS[i]){const x=questionError(i);if(x)resolveError(x.kind,x.item,x.question)}
}

/* verbos */
let VB='ser', DR=null;
function vVerbos(){
 const c=C.conj(VB);
 return `<h1>Verbos</h1><p class="muted">Conjugador com ${C.LIST.length} verbos frequentes (regulares e irregulares), segundo a norma europeia. Toca numa forma para a ouvir. O treino inclui nove tempos e formas do imperativo afirmativo e negativo quando existem.</p>
 <form class="row" id="vf"><input class="t" id="vin" list="vlist" value="${esc(VB)}" aria-label="Verbo" autocomplete="off"><datalist id="vlist">${C.LIST.map(v=>`<option value="${esc(v)}">`).join('')}</datalist><button class="btn">Conjugar</button><button class="btn g" type="button" id="drill">Treinar conjugação</button></form>
 <details open style="margin:14px 0"><summary><b>Verbos disponíveis (${C.LIST.length})</b></summary>
 <p class="small muted">Seleciona um verbo para ver a conjugação.</p>
 <div class="lvls" role="group" aria-label="Verbos disponíveis">${C.LIST.map(v=>`<button class="chip" type="button" data-verb="${esc(v)}" aria-label="Conjugar o verbo ${esc(v)}">${esc(v)}</button>`).join('')}</div>
 </details>
 <div id="drillbox"></div>
 ${c?`<h2 style="margin-top:20px">${esc(c.v)} <span class="small muted" style="font-family:inherit">${esc(c.g)}${c.irr?' · irregular':' · regular'}</span></h2>
 <p class="small">Gerúndio: <b class="say">${esc(c.ger)}</b> · Particípio: <b class="say">${esc(c.part)}</b></p>
 <div class="tenses">${c.T.map(([t,f])=>`<div class="tense"><h3>${esc(t)}</h3><table class="ctab">${f.map((x,i)=>`<tr><td>${esc(C.P[i])}</td><td class="say">${esc(x)}</td></tr>`).join('')}</table></div>`).join('')}
 <div class="tense"><h3>Imperativo</h3><table class="ctab"><tr><th></th><th>afirmativo</th><th>negativo</th></tr>${c.imp.p.map((p,i)=>`<tr><td>${p}</td><td class="say">${esc(c.imp.a[i])}</td><td class="say">${esc(c.imp.n[i])}</td></tr>`).join('')}</table></div></div>
 <p class="small muted">A forma «vós» é hoje pouco usada no português europeu corrente; aparece para referência. Em compostos usa-se o particípio: <i>tenho ${esc(c.part)}, tinha ${esc(c.part)}</i>.</p>`
 :`<p class="warn">Este verbo ainda não está incluído. Escolhe um dos verbos disponíveis na lista acima.</p>`}`;
}
const TENSES=[0,1,2,3,4,5,6,7,8], PERSONS=[0,1,2,3,5];
function drillQuestions(c){
 const qs=[];
 for(const ti of TENSES)for(const pi of PERSONS)qs.push({t:c.T[ti][0],p:C.P[pi],a:c.T[ti][1][pi]});
 for(const mode of ['a','n'])for(let i=0;i<c.imp.p.length;i++){
  const answer=c.imp[mode][i];if(answer&&answer!=='—')qs.push({t:'Imperativo '+(mode==='a'?'afirmativo':'negativo'),p:c.imp.p[i],a:answer});
 }
 return qs;
}
function newDrill(){
 const v=C.LIST[Math.floor(Math.random()*C.LIST.length)],c=C.conj(v),qs=drillQuestions(c),q=qs[Math.floor(Math.random()*qs.length)];
 DR={v,t:q.t,p:q.p,a:q.a,n:(DR?DR.n:0),ok:(DR?DR.ok:0)};drawDrill()
}
function drawDrill(){const b=$('#drillbox');if(!b||!DR)return;b.innerHTML=`<div class="q"><p class="small muted">Treino · ${DR.ok}/${DR.n} certas</p><p><b>${esc(DR.v)}</b> — ${esc(DR.t)} — <b>${esc(DR.p)}</b></p>${keysHTML()}<form class="row" id="df"><input class="t" id="din" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Forma verbal"><button class="btn">Verificar</button><button class="btn g" type="button" id="dnext">Outro</button></form><div class="fb" id="dfb"></div></div>`;$('#din').focus()}

/* vocabulário (Leitner, 5 caixas) */
let DK=null, CARD=null, SHOW=false, DIR='pt';
function vPalavras(){
 if(DK)return vDeck();
 return `<h1>Vocabulário</h1><p class="muted">Cartões com repetição espaçada: as palavras que sabes aparecem menos vezes; as que falhas voltam mais cedo.</p>
 <div class="grid">${V.map(d=>{const m=d.w.filter(w=>(S.box[w[0]]||0)>=4).length;return `<button class="card" data-deck="${d.id}"><span class="tag">${esc(levelText(d.lv))} · ${d.w.length} palavras</span><b>${esc(d.t)}</b><span class="small muted">${m} dominadas</span><span class="bar"><i style="width:${Math.round(m/d.w.length*100)}%"></i></span></button>`}).join('')}</div>`;
}
function pickCard(d){const w=d.w.slice().sort((a,b)=>(S.box[a[0]]||0)-(S.box[b[0]]||0)||Math.random()-.5);const low=w.filter(x=>(S.box[x[0]]||0)===(S.box[w[0][0]]||0));return low[Math.floor(Math.random()*low.length)]}
function vDeck(){
 const d=V.find(x=>x.id===DK);if(!CARD)CARD=pickCard(d);
 const cnt=[0,1,2,3,4,5].map(b=>d.w.filter(w=>(S.box[w[0]]||0)===b).length);
 const front=DIR==='pt'?CARD[0]:CARD[1], back=DIR==='pt'?CARD[1]:CARD[0];
 return `<button class="back" data-go="palavras">← Todos os temas</button><h1>${esc(d.t)}</h1>${voiceNote()}
 <div class="row"><button class="chip" data-dir="pt" aria-pressed="${DIR==='pt'}">Português → inglês</button><button class="chip" data-dir="en" aria-pressed="${DIR==='en'}">Inglês → português</button></div>
 <div class="flash"><b>${esc(front)}</b>${SHOW?`<span style="font-size:22px">${esc(back)}</span>`:'<span class="small" style="opacity:.8">Pensa na resposta e vira o cartão.</span>'}</div>
 <div class="row">${SHOW?`<button class="btn g" data-know="0">Ainda não sei</button><button class="btn" data-know="1">Sabia!</button>`:`<button class="btn" id="flip">Virar cartão</button>`}<button class="btn g" id="hear">Ouvir em português</button></div>
 <p class="small muted" style="margin-top:16px">Caixas de repetição (0 = nova; 4–5 = dominada)</p><div class="boxes">${cnt.map(c=>`<div><i style="height:${Math.round(c/d.w.length*100)}%"></i></div>`).join('')}</div><div class="row small muted" style="justify-content:space-between">${cnt.map((c,i)=>`<span>${i}: ${c}</span>`).join('')}</div>
 <p class="small muted">As traduções em inglês são indicativas; o sentido completo depende do contexto.</p>`;
}

/* ditado */
let DL=null, DS=null;
function vOuvir(){
 const lv=DL||S.lvl;if(!DS||DS.lv!==lv)DS={lv,i:0};const list=D[lv],s=list[DS.i%list.length];
 return `<h1>Ditado</h1><p class="muted">Ouve a frase e escreve-a. A correção mostra palavra a palavra o que falta ou está diferente.</p>${voiceNote()}${lvlChips(lv,'data-dl')}
 <div class="q"><p class="small muted">Frase ${DS.i%list.length+1} de ${list.length}</p><div class="row"><button class="btn" id="play">Ouvir</button><button class="btn g" id="slow">Ouvir devagar</button></div>${keysHTML()}
 <form id="ditf"><input class="t" id="dit" style="width:100%" autocomplete="off" autocapitalize="sentences" spellcheck="false" aria-label="Escreve o que ouviste"><div class="row" style="margin-top:8px"><button class="btn">Corrigir</button><button class="btn g" type="button" id="dnx">Próxima frase</button></div></form><div class="fb" id="dres"></div></div>`;
}
function diffWords(a,b){
 const A=a.split(/\s+/).filter(Boolean),B=b.split(/\s+/).filter(Boolean);
 const k=w=>w.toLowerCase().replace(/[.,!?;:«»]/g,'');
 const m=A.length,n=B.length,T=Array.from({length:m+1},()=>Array(n+1).fill(0));
 for(let i=m-1;i>=0;i--)for(let j=n-1;j>=0;j--)T[i][j]=k(A[i])===k(B[j])?T[i+1][j+1]+1:Math.max(T[i+1][j],T[i][j+1]);
 let i=0,j=0,out=[],hit=0;
 while(i<m&&j<n){if(k(A[i])===k(B[j])){out.push(`<span>${esc(A[i])}</span>`);hit++;i++;j++}else if(T[i+1][j]>=T[i][j+1]){out.push(`<span class="r" title="em falta">${esc(A[i])}</span>`);i++}else{out.push(`<span class="w" title="a mais ou diferente"><s>${esc(B[j])}</s></span>`);j++}}
 while(i<m)out.push(`<span class="r">${esc(A[i++])}</span>`);while(j<n)out.push(`<span class="w"><s>${esc(B[j++])}</s></span>`);
 return {h:out.join(' '),pct:Math.round(hit/Math.max(m,n,1)*100)};
}

/* leitura */
function vLer(id){
 if(id){const r=R.find(x=>x.id===id);return `<div class="lesson"><button class="back" data-go="ler">← Todas as leituras</button><p class="small muted">${esc(levelText(r.lv))}</p><h1>${esc(r.t)}</h1>${voiceNote()}<div class="row"><button class="btn g" data-read="${r.id}">Ouvir o texto</button></div><p style="font-size:19px;line-height:1.7">${esc(r.x)}</p><h2>Compreensão</h2><div id="exs">${r.q.map((x,i)=>exHTML({k:'mc',q:x.q,o:x.o},i)).join('')}</div></div>`}
 return `<h1>Leitura</h1><p class="muted">Textos originais, um por nível, com perguntas de compreensão.</p><div class="grid">${R.map(r=>`<button class="card" data-rd="${r.id}"><span class="tag">${esc(levelText(r.lv))}</span><b>${esc(r.t)}</b><span class="small muted">${r.q.length} perguntas</span></button>`).join('')}</div>`;
}

/* teste de nível */
let PT=null;
function vTeste(){
 if(!PT)return `<h1>Teste de nível</h1><p class="muted">Quinze perguntas, das mais fáceis às mais difíceis. O teste dá uma sugestão de estudo para A1–C1; não avalia o Nível Zero nem substitui o diagnóstico feito pela escola.</p><p class="note small">Este teste é apenas orientativo. O posicionamento oficial em PLNM é feito pela escola, com o teste de diagnóstico.</p><button class="btn" id="pstart">Começar</button>`;
 if(PT.i<P.length){const x=P[PT.i];return `<h1>Teste de nível</h1><p class="muted">Pergunta ${PT.i+1} de ${P.length}</p><div class="q"><b>${esc(x.q)}</b><div class="opts">${x.o.map((o,j)=>`<button class="opt" data-pt="${j}">${esc(o)}</button>`).join('')}</div></div>`}
 const by={};P.forEach((x,i)=>{by[x.lv]=(by[x.lv]||0)+(PT.a[i]===x.a?1:0)});
 let sug='A1';for(const l of LV.filter(x=>x.id!=='N0')){if((by[l.id]||0)>=2)sug=LV[Math.min(LV.indexOf(l)+1,LV.length-1)].id;else{sug=l.id;break}}
 return `<h1>Resultado</h1><p>Sugestão: começar pelo nível <b style="font-size:28px">${sug}</b>.</p><table class="ctab" style="max-width:420px">${LV.filter(l=>l.id!=='N0').map(l=>`<tr><td>${l.id}</td><td>${by[l.id]||0} de 3 certas</td></tr>`).join('')}</table><p class="small muted">Critério: passa-se um nível com pelo menos 2 respostas certas em 3; a sugestão é o primeiro nível ainda não dominado.</p><div class="row"><button class="btn" data-setlv="${sug}">Estudar o nível ${sug}</button><button class="btn g" id="pagain">Repetir o teste</button></div>`;
}

/* professores */
function vProf(){
 const code=btoa(unescape(encodeURIComponent(JSON.stringify(S))));
 const completed=L.filter(l=>(S.done[l.id]||0)>=70).length;
 const mastered=V.flatMap(d=>d.w).filter(w=>(S.box[w[0]]||0)>=4).length;
 const missionsDone=MISSIONS.filter(m=>S.missions[m.id]).length;
 const portfolioTotal=Object.values(CAN_DO).flat().length;
 const portfolioCompleted=Object.keys(CAN_DO).reduce((n,lv)=>n+portfolioDone(lv),0);
 const report=[];
 for(const l of L){const score=S.done[l.id]||0;report.push(`<tr><td>Lição</td><td>${esc(levelText(l.lv))}</td><td>${esc(l.t)}</td><td>${score?`${score}%`:'—'}</td><td>${score>=70?'Concluída':score?'Em curso':'Por iniciar'}</td></tr>`)}
 for(const m of MISSIONS)report.push(`<tr><td>Missão</td><td>${esc(levelText(m.lv))}</td><td>${esc(m.title)}</td><td>—</td><td>${S.missions[m.id]?'Concluída':'Por fazer'}</td></tr>`);
 for(const lv of Object.keys(CAN_DO))CAN_DO[lv].forEach((text,i)=>report.push(`<tr><td>Autoavaliação</td><td>${esc(levelText(lv))}</td><td>${esc(text)}</td><td>—</td><td>${S.portfolio[lv+'-'+i]?'Assinalado':'Por assinalar'}</td></tr>`));
 return `<div class="lesson"><h1>Para professores e famílias</h1>
 <p><b>Português a Fundo</b> é uma aplicação gratuita de estudo autónomo de Português Língua Não Materna (PLNM), pensada para alunos do ensino básico e secundário em Portugal. Segue a <b>norma europeia</b> do português e o <b>Acordo Ortográfico de 1990</b>.</p>
 <h2>Progresso neste dispositivo</h2>
 <p class="small muted">Este resumo refere-se apenas ao progresso guardado neste navegador. Não envia dados para nenhum servidor.</p>
 <div class="stats"><div class="stat"><b>${completed}/${L.length}</b><span class="small">lições concluídas</span></div><div class="stat"><b>${missionsDone}/${MISSIONS.length}</b><span class="small">missões concluídas</span></div><div class="stat"><b>${portfolioCompleted}/${portfolioTotal}</b><span class="small">objetivos «Já consigo»</span></div><div class="stat"><b>${mastered}</b><span class="small">palavras nas caixas 4–5</span></div><div class="stat"><b>${S.streak.n||0}</b><span class="small">dias seguidos</span></div></div>
 <div class="row"><button class="btn g" id="pexport">Descarregar relatório CSV</button></div>
 <details style="margin:14px 0"><summary>Ver progresso por atividade</summary><div class="scroll"><table class="ctab"><thead><tr><th>Tipo</th><th>Nível</th><th>Atividade ou objetivo</th><th>Resultado</th><th>Estado</th></tr></thead><tbody>${report.join('')}</tbody></table></div></details>
 <h2>Organização por níveis</h2>
 <p>Os conteúdos seguem os níveis de proficiência do Quadro Europeu Comum de Referência para as Línguas, tal como estão organizados no PLNM: <b>Nível Zero</b> e <b>Iniciação (A1, A2)</b>, <b>Intermédio (B1, B2)</b> e <b>Avançado (C1)</b>. Para A1, A2 e B1, os temas acompanham as Aprendizagens Essenciais de PLNM; B2 e C1 aprofundam estruturas que os alunos encontram no currículo de Português.</p>
 <h2>O que a app faz</h2><ul>
 <li><b>${L.length} lições</b> com explicação, exemplos audíveis e ${L.reduce((a,l)=>a+l.ex.length,0)} exercícios com correção e explicação.</li>
 <li><b>Conjugador</b> de ${C.LIST.length} verbos em 9 tempos + imperativo, gerúndio e particípio, com treino aleatório.</li>
 <li><b>${V.reduce((a,d)=>a+d.w.length,0)} palavras</b> em ${V.length} temas, com repetição espaçada (sistema de Leitner).</li>
 <li><b>Missões de comunicação</b> com situações da escola, áudio, pistas visuais e repetição de modelos.</li>
 <li><b>Frase do dia</b> com 365 frases por nível, do Nível Zero ao C1: 2190 no total. A frase acompanha o nível escolhido e muda diariamente, sem se repetir durante 365 dias consecutivos. Depois, o ciclo recomeça. Funciona também offline.</li>
 <li><b>Revisão dos erros</b> e portefólio «Já consigo…», com dados guardados localmente e exportáveis no relatório CSV.</li>
 <li><b>Ditados</b> com voz e correção palavra a palavra; <b>leituras</b> originais com perguntas; <b>teste de nível</b> orientativo.</li></ul>
 <p class="note">Boas práticas aplicadas: prática de recuperação (responder antes de ver a solução), feedback imediato com explicação, repetição espaçada, input oral e escrito, foco na forma dentro de frases com sentido, e valorização das línguas de origem (glossário e falsos amigos).</p>
 <h2>Voz</h2><p>A pronúncia usa a voz do próprio dispositivo. Para ouvir português europeu, instale a voz «Português (Portugal)» nas definições do sistema (Windows, macOS, iPadOS, Android, ChromeOS).</p>
 <h2>Privacidade</h2><p>Não há contas nem recolha de dados. O progresso fica guardado apenas no navegador deste dispositivo.</p>
 <h3>Copiar ou transferir o progresso</h3><p class="small muted">Copia este código para outro dispositivo e cola-o lá, na mesma caixa.</p>
 <textarea id="pcode" aria-label="Código de progresso">${code}</textarea>
 <div class="row"><button class="btn g" id="pcopy">Copiar código</button><button class="btn g" id="pload">Carregar código colado</button><button class="btn g" id="preset">Apagar progresso</button><span id="pmsg" class="small"></span></div>
 <h2>Referências</h2><ul class="small">
 <li>Portaria n.º 29/2025 — organização do PLNM no ensino básico (níveis Iniciação, Intermédio e Avançado; Nível Zero).</li>
 <li>Portaria n.º 86/2025/1, de 6 de março — PLNM no ensino secundário.</li>
 <li>Direção-Geral da Educação — Aprendizagens Essenciais de PLNM (A1, A2, B1), 2018; Perguntas frequentes sobre PLNM (2025).</li>
 <li>Conselho da Europa — Quadro Europeu Comum de Referência para as Línguas (2001) e Volume Complementar (2020).</li>
 <li>Resolução do Conselho de Ministros n.º 8/2011 — aplicação do AO90 no sistema educativo a partir de 2011-2012.</li></ul>
 <p class="small muted">Uma criação <a href="https://www.jfborges.com" rel="noopener">TIC, Educação e WEB</a>. Encontrou um erro? Comunique-o para que possa ser corrigido.</p></div>`;
}

/* ---------- router ---------- */
let VIEW='inicio', ARG=null;
function render(){
 ANS={};
 const h=(location.hash||'#inicio').slice(1);
 const m=h.match(/^(licao|leitura|missao)-(.+)$/);
 if(m){VIEW=m[1];ARG=m[2]}else{VIEW=['inicio','licoes','missoes','rever','portfolio','verbos','palavras','ouvir','ler','teste','professor'].includes(h)?h:'inicio';ARG=null}
 const nav=VIEW==='licao'?'licoes':VIEW==='leitura'?'ler':VIEW==='missao'?'missoes':VIEW;
 document.querySelectorAll('#nav a').forEach(a=>a.toggleAttribute('aria-current',a.getAttribute('href')==='#'+nav));
 app.innerHTML=({inicio:vInicio,licoes:vLicoes,missoes:vMissoes,rever:vRever,portfolio:vPortfolio,missao:()=>vMissao(ARG),licao:()=>vLesson(ARG),verbos:vVerbos,palavras:vPalavras,ouvir:vOuvir,ler:()=>vLer(),leitura:()=>vLer(ARG),teste:vTeste,professor:vProf})[VIEW]();
 wireSpeakableElements();
 if(VIEW==='verbos'&&DR)drawDrill();
}
const go=h=>{if(location.hash==='#'+h)render();else location.hash=h};
addEventListener('hashchange',()=>{render();scrollTo(0,0)});

app.addEventListener('click',e=>{
 const t=e.target.closest('button');if(!t)return;
 const d=t.dataset;
 if(d.lv){S.lvl=d.lv;save();render();return}
 if(d.lf){LF=d.lf;render();return}
 if(d.open){go('licao-'+d.open);return}
 if(d.mission){MRESULT=null;go('missao-'+d.mission);return}
 if(d.manswer!==undefined){
  const m=MISSIONS.find(x=>x.id===ARG);if(!m)return;
  const choice=+d.manswer,correct=choice===m.answer;MRESULT={id:m.id,choice,correct};
  if(correct)resolveError('Missão',m.id,m.question);else recordError('Missão',m.id,m.question,m.options[m.answer]);
  render();return
 }
 if(d.errdone!==undefined){const x=S.errors[+d.errdone];if(x){x.done=true;save();render()}return}
 if(d.verb){VB=d.verb;render();return}
 if(d.go){if(d.go==='palavras'){DK=null;CARD=null}if(d.go==='missoes')MRESULT=null;go(d.go);return}
 if(t.id==='missionHear'){const m=MISSIONS.find(x=>x.id===ARG);if(m)speak(m.heard);return}
 if(t.id==='missionModel'){const m=MISSIONS.find(x=>x.id===ARG);if(m)speak(m.model);return}
 if(t.id==='missionComplete'){const m=MISSIONS.find(x=>x.id===ARG);if(m&&MRESULT&&MRESULT.correct){S.missions[m.id]=true;save();tick();MRESULT=null;go('missoes')}return}
 if(d.setlv){S.lvl=d.setlv;save();PT=null;go('inicio');return}
 if(d.q!==undefined){const ex=(VIEW==='licao'?L.find(l=>l.id===ARG).ex:R.find(r=>r.id===ARG).q)[+d.q];const ok=+d.o===ex.a;t.classList.add(ok?'ok':'no');markQ(+d.q,ok,ok?('Certo! '+(ex.e||'')).trim():'Ainda não. Tenta outra opção.');tick();return}
 if(t.id==='fin'){const l=L.find(x=>x.id===d.id),n=l.ex.length,ok=Object.values(ANS).filter(Boolean).length,pct=Math.round(ok/n*100);const ans=Object.keys(ANS).length;$('#res').textContent=ans<n?`Respondeste a ${ans} de ${n}. Responde a todas para teres o resultado.`:`Acertaste à primeira ${ok} de ${n} (${pct}%). ${pct>=70?'Lição concluída!':'Revê a explicação e tenta de novo para chegares aos 70%.'}`;if(ans>=n){S.done[l.id]=Math.max(S.done[l.id]||0,pct);save()}return}
 if(t.id==='drill'){newDrill();return}
 if(t.id==='dnext'){newDrill();return}
 if(d.deck){DK=d.deck;CARD=null;SHOW=false;render();return}
 if(d.dir){DIR=d.dir;SHOW=false;render();return}
 if(t.id==='flip'){SHOW=true;render();return}
 if(t.id==='hear'){speak(CARD[0]);return}
 if(d.know!==undefined){const w=CARD[0],b=S.box[w]||0;S.box[w]=d.know==='1'?Math.min(5,b+1):Math.max(0,b-2);save();tick();CARD=pickCard(V.find(x=>x.id===DK));SHOW=false;render();return}
 if(d.dl){DL=d.dl;render();return}
 if(t.id==='play'||t.id==='slow'){speak(D[DS.lv][DS.i%D[DS.lv].length],t.id==='slow'?.7:1);return}
 if(t.id==='dnx'){DS.i++;render();return}
 if(d.rd){go('leitura-'+d.rd);return}
 if(d.read){speak(R.find(r=>r.id===d.read).x,.95);return}
 if(t.id==='pstart'||t.id==='pagain'){PT={i:0,a:[]};render();return}
 if(d.pt!==undefined){PT.a.push(+d.pt);PT.i++;render();return}
 if(t.id==='pexport'){
  const quote=v=>'"'+String(v??'').replaceAll('"','""')+'"';
  const rows=[['Tipo','Nível','Elemento','Resultado','Estado']];
  for(const l of L){const score=S.done[l.id]||0;rows.push(['Lição',levelText(l.lv),l.t,score?score+'%':'',score>=70?'Concluída':score?'Em curso':'Por iniciar'])}
  for(const d of V)for(const w of d.w){const box=S.box[w[0]]||0;rows.push(['Vocabulário',levelText(d.lv),w[0],box+'/5',box>=4?'Dominada':'Em revisão'])}
  for(const m of MISSIONS)rows.push(['Missão',levelText(m.lv),m.title,S.missions[m.id]?'Concluída':'',S.missions[m.id]?'Concluída':'Por fazer']);
  for(const lv of Object.keys(CAN_DO))CAN_DO[lv].forEach((item,i)=>rows.push(['Autoavaliação',levelText(lv),item,S.portfolio[lv+'-'+i]?'Assinalado':'',S.portfolio[lv+'-'+i]?'Assinalado':'Por assinalar']));
  for(const e of S.errors.filter(x=>!x.done))rows.push(['Erro a rever','',e.question,e.count+' tentativa(s)','Pendente']);
  const csv=String.fromCharCode(65279)+rows.map(row=>row.map(quote).join(';')).join(String.fromCharCode(13,10));
  const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'})),a=document.createElement('a');
  a.href=url;a.download='progresso_portugues_a_fundo_'+today()+'.csv';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);return
 }
 if(t.id==='pcopy'){const v=$('#pcode').value;navigator.clipboard?.writeText(v).then(()=>$('#pmsg').textContent='Copiado.',()=>{$('#pcode').select();$('#pmsg').textContent='Seleciona e copia manualmente.'});return}
 if(t.id==='pload'){try{const o=JSON.parse(decodeURIComponent(escape(atob($('#pcode').value.trim()))));if(!o||typeof o!=='object'||Array.isArray(o)||!o.done||typeof o.done!=='object'||Array.isArray(o.done))throw 0;S=cleanState(o);save();$('#pmsg').textContent='Progresso carregado.';render()}catch(err){$('#pmsg').textContent='Código inválido.'}return}
 if(t.id==='preset'){if(t.dataset.c){S=freshState();save();render()}else{t.dataset.c=1;t.textContent='Confirmar: apagar tudo'}return}
});
app.addEventListener('change',e=>{
 const input=e.target.closest('input[data-portfolio]');if(!input)return;
 S.portfolio[input.dataset.portfolio]=input.checked;save();
 const items=CAN_DO[S.lvl],done=portfolioDone(S.lvl),count=$('#port-count'),bar=$('#port-bar');
 if(count)count.textContent=done+'/'+items.length;
 if(bar)bar.style.width=Math.round(done/items.length*100)+'%';
});
app.addEventListener('submit',e=>{
 e.preventDefault();const f=e.target;
 if(f.dataset.g!==undefined){const i=+f.dataset.g,ex=L.find(l=>l.id===ARG).ex[i],v=f.querySelector('input').value,r=check(v,ex.a);
  if(r.r==='empty')return;
  if(r.r==='ok')markQ(i,true,'Certo! '+(ex.e||''));
  else if(r.r==='accent')markQ(i,false,'Quase! Atenção aos acentos: '+ex.a[0]+'. '+(ex.e||''));
  else{markQ(i,false,'Ainda não. Tenta de novo.');if(f.dataset.tries){f.closest('.q').querySelector('.fb').textContent='Resposta: '+ex.a.join(' / ')+'. '+(ex.e||'')}f.dataset.tries=1}
  tick();return}
 if(f.id==='vf'){VB=$('#vin').value.trim().toLowerCase();if(VB==='por')VB='pôr';render();return}
 if(f.id==='df'){const v=$('#din').value,r=check(v,[DR.a]),fb=$('#dfb');if(r.r==='empty')return;DR.n++;if(r.r==='ok'){DR.ok++;fb.className='fb ok';fb.textContent='Certo: '+DR.a;resolveError('Verbo',DR.v+'|'+DR.t+'|'+DR.p,DR.t+' — '+DR.p)}else{fb.className='fb no';fb.textContent=(r.r==='accent'?'Quase — atenção ao acento: ':'Forma correta: ')+DR.a;recordError('Verbo',DR.v+'|'+DR.t+'|'+DR.p,DR.t+' — '+DR.p,DR.a)}tick();const p=fb.parentNode.querySelector('.small');p.textContent=`Treino · ${DR.ok}/${DR.n} certas`;speak(DR.a);return}
 if(f.id==='ditf'){const s=D[DS.lv][DS.i%D[DS.lv].length],r=diffWords(s,$('#dit').value);if(r.pct<100)recordError('Ditado',DS.lv+'-'+DS.i,'Escreve o que ouves: '+s,s);else resolveError('Ditado',DS.lv+'-'+DS.i,'Escreve o que ouves: '+s);$('#dres').innerHTML=`<p class="diff">${r.h}</p><p>${r.pct}% das palavras certas. Original: <b>${esc(s)}</b></p><p class="small muted">Verde: palavra em falta. Riscado: palavra a mais ou diferente. Revê também maiúsculas e pontuação.</p>`;tick();return}
});
render();RENDER_READY=true;scheduleDailyPhrase();
if('serviceWorker' in navigator&&location.protocol==='https:'&&!/claude/.test(location.hostname)){try{navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}}
}

