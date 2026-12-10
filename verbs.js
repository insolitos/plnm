/* Português a Fundo — conjugador (norma europeia, AO90) */
(function(root){
const P = ['eu','tu','ele / ela / você','nós','vós','eles / elas / vocês'];
const E = {
 pres:{ar:['o','as','a','amos','ais','am'],er:['o','es','e','emos','eis','em'],ir:['o','es','e','imos','is','em']},
 perf:{ar:['ei','aste','ou','ámos','astes','aram'],er:['i','este','eu','emos','estes','eram'],ir:['i','iste','iu','imos','istes','iram']},
 imp:{ar:['ava','avas','ava','ávamos','áveis','avam'],er:['ia','ias','ia','íamos','íeis','iam'],ir:['ia','ias','ia','íamos','íeis','iam']},
 fut:['ei','ás','á','emos','eis','ão'], cond:['ia','ias','ia','íamos','íeis','iam'],
 pcj:{ar:['e','es','e','emos','eis','em'],er:['a','as','a','amos','ais','am'],ir:['a','as','a','amos','ais','am']}
};
/* irregulares: só o que não se deduz das regras */
const IR = {
 ser:{g:'to be',pres:['sou','és','é','somos','sois','são'],perf:['fui','foste','foi','fomos','fostes','foram'],imp:['era','eras','era','éramos','éreis','eram'],pcj:['seja','sejas','seja','sejamos','sejais','sejam'],impT:['sê'],strong:1},
 estar:{g:'to be (temporary)',pres:['estou','estás','está','estamos','estais','estão'],perf:['estive','estiveste','esteve','estivemos','estivestes','estiveram'],pcj:['esteja','estejas','esteja','estejamos','estejais','estejam'],strong:1},
 ter:{g:'to have',pres:['tenho','tens','tem','temos','tendes','têm'],perf:['tive','tiveste','teve','tivemos','tivestes','tiveram'],imp:['tinha','tinhas','tinha','tínhamos','tínheis','tinham'],strong:1},
 haver:{g:'there to be / to have (aux.)',pres:['hei','hás','há','havemos','haveis','hão'],perf:['houve','houveste','houve','houvemos','houvestes','houveram'],pcj:['haja','hajas','haja','hajamos','hajais','hajam'],noImp:1,strong:1},
 ir:{g:'to go',pres:['vou','vais','vai','vamos','ides','vão'],perf:['fui','foste','foi','fomos','fostes','foram'],pcj:['vá','vás','vá','vamos','vades','vão'],strong:1},
 vir:{g:'to come',pres:['venho','vens','vem','vimos','vindes','vêm'],perf:['vim','vieste','veio','viemos','viestes','vieram'],imp:['vinha','vinhas','vinha','vínhamos','vínheis','vinham'],part:'vindo',strong:1},
 fazer:{g:'to do / make',pres:['faço','fazes','faz','fazemos','fazeis','fazem'],perf:['fiz','fizeste','fez','fizemos','fizestes','fizeram'],fs:'far',part:'feito',strong:1},
 dizer:{g:'to say',pres:['digo','dizes','diz','dizemos','dizeis','dizem'],perf:['disse','disseste','disse','dissemos','dissestes','disseram'],fs:'dir',part:'dito',strong:1},
 trazer:{g:'to bring',pres:['trago','trazes','traz','trazemos','trazeis','trazem'],perf:['trouxe','trouxeste','trouxe','trouxemos','trouxestes','trouxeram'],fs:'trar',strong:1},
 poder:{g:'can / to be able',pres:['posso','podes','pode','podemos','podeis','podem'],perf:['pude','pudeste','pôde','pudemos','pudestes','puderam'],noImp:1,strong:1},
 querer:{g:'to want',pres:['quero','queres','quer','queremos','quereis','querem'],perf:['quis','quiseste','quis','quisemos','quisestes','quiseram'],pcj:['queira','queiras','queira','queiramos','queirais','queiram'],noImp:1,strong:1},
 saber:{g:'to know',pres:['sei','sabes','sabe','sabemos','sabeis','sabem'],perf:['soube','soubeste','soube','soubemos','soubestes','souberam'],pcj:['saiba','saibas','saiba','saibamos','saibais','saibam'],strong:1},
 dar:{g:'to give',pres:['dou','dás','dá','damos','dais','dão'],perf:['dei','deste','deu','demos','destes','deram'],pcj:['dê','dês','dê','demos','deis','deem'],strong:1},
 pôr:{g:'to put',cls:'er',pres:['ponho','pões','põe','pomos','pondes','põem'],perf:['pus','puseste','pôs','pusemos','pusestes','puseram'],imp:['punha','punhas','punha','púnhamos','púnheis','punham'],fs:'por',part:'posto',ger:'pondo',strong:1},
 ver:{g:'to see',pres:['vejo','vês','vê','vemos','vedes','veem'],perf:['vi','viste','viu','vimos','vistes','viram'],part:'visto'},
 ler:{g:'to read',pres:['leio','lês','lê','lemos','ledes','leem']},
 sair:{g:'to go out / leave',pres:['saio','sais','sai','saímos','saís','saem'],perf:['saí','saíste','saiu','saímos','saístes','saíram'],imp:['saía','saías','saía','saíamos','saíeis','saíam'],fcj:['sair','saíres','sair','sairmos','sairdes','saírem'],part:'saído'},
 pedir:{g:'to ask for',pres:['peço','pedes','pede','pedimos','pedis','pedem']},
 ouvir:{g:'to hear',pres:['ouço','ouves','ouve','ouvimos','ouvis','ouvem']},
 dormir:{g:'to sleep',pres:['durmo','dormes','dorme','dormimos','dormis','dormem']},
 perder:{g:'to lose',pres:['perco','perdes','perde','perdemos','perdeis','perdem']},
 seguir:{g:'to follow',pres:['sigo','segues','segue','seguimos','seguis','seguem']},
 sentir:{g:'to feel',pres:['sinto','sentes','sente','sentimos','sentis','sentem']},
 preferir:{g:'to prefer',pres:['prefiro','preferes','prefere','preferimos','preferis','preferem']},
 subir:{g:'to go up',pres:['subo','sobes','sobe','subimos','subis','sobem']}
};
const REG = {falar:'to speak',estudar:'to study',morar:'to live (reside)',trabalhar:'to work',gostar:'to like',ajudar:'to help',comprar:'to buy',jogar:'to play (a game)',ficar:'to stay / be located',chegar:'to arrive',começar:'to begin',almoçar:'to have lunch',tocar:'to touch / play (instrument)',comer:'to eat',beber:'to drink',viver:'to live',aprender:'to learn',escrever:'to write',correr:'to run',vender:'to sell',conhecer:'to know (be acquainted)',proteger:'to protect',partir:'to leave / break',abrir:'to open',decidir:'to decide',assistir:'to watch / attend',dirigir:'to direct / drive',discutir:'to discuss'};
const PART = {escrever:'escrito',abrir:'aberto'};

function cls(v){const d=IR[v];if(d&&d.cls)return d.cls;return v.slice(-2);}
function ortho(v,stem,end){
 const c=end.charAt(0), front=/[eéêií]/.test(c), back=/[aoáóôu]/.test(c);
 if(front&&/car$/.test(v)&&stem.endsWith('c'))return stem.slice(0,-1)+'qu';
 if(front&&/gar$/.test(v)&&stem.endsWith('g'))return stem.slice(0,-1)+'gu';
 if(front&&/çar$/.test(v)&&stem.endsWith('ç'))return stem.slice(0,-1)+'c';
 if(back&&/c(er|ir)$/.test(v)&&stem.endsWith('c'))return stem.slice(0,-1)+'ç';
 if(back&&/g(er|ir)$/.test(v)&&stem.endsWith('g'))return stem.slice(0,-1)+'j';
 return stem;
}
const mk=(v,stem,ends)=>ends.map(e=>ortho(v,stem,e)+e);
function accentLast(b,open){
 const m={a:'á',e:open?'é':'ê',i:'í',o:'ô',u:'ú'};
 for(let i=b.length-1;i>=0;i--){const ch=b[i];if('áéíóúâêô'.includes(ch))return b;if(m[ch])return b.slice(0,i)+m[ch]+b.slice(i+1);}
 return b;
}
function conj(v){
 v=(v||'').trim().toLowerCase();
 const d=IR[v]||{}, k=cls(v);
 if(!IR[v]&&!REG[v])return null;
 const stem=v==='pôr'?'p':v.slice(0,-2);
 const pres=d.pres||mk(v,stem,E.pres[k]);
 const perf=d.perf||mk(v,stem,E.perf[k]);
 const imp=d.imp||mk(v,stem,E.imp[k]);
 const fs=d.fs||(v==='pôr'?'por':v);
 const fut=E.fut.map(e=>fs+e), cond=E.cond.map(e=>fs+e);
 let pcj=d.pcj;
 if(!pcj){const r=pres[0].replace(/o$/,'');pcj=E.pcj[k].map(e=>ortho(v,r,e)+e);}
 const base=perf[5].replace(/ram$/,'');
 const ab=accentLast(base,!!d.strong);
 const icj=['sse','sses','sse','ssemos','sseis','ssem'].map((e,i)=>(i===3||i===4?ab:base)+e);
 const fcj=d.fcj||['r','res','r','rmos','rdes','rem'].map(e=>base+e);
 let ip;
 if(v==='pôr')ip=['pôr','pores','pôr','pormos','pordes','porem'];
 else if(v==='sair')ip=['sair','saíres','sair','sairmos','sairdes','saírem'];
 else ip=['','es','','mos','des','em'].map(e=>v+e);
 const ger=d.ger||(stem+({ar:'ando',er:'endo',ir:'indo'})[k]);
 const part=d.part||PART[v]||(stem+(k==='ar'?'ado':'ido'));
 const tu=d.noImp?'—':(d.impT?d.impT[0]:pres[2]);
 const impA=d.noImp?['—','—','—','—']:[tu,pcj[2],pcj[3],pcj[5]];
 const impN=d.noImp?['—','—','—','—']:['não '+pcj[1],'não '+pcj[2],'não '+pcj[3],'não '+pcj[5]];
 return {v,g:d.g||REG[v]||'',irr:!!IR[v],ger,part,
  T:[['Presente do indicativo',pres],['Pretérito perfeito simples',perf],['Pretérito imperfeito',imp],['Futuro simples',fut],['Condicional',cond],['Presente do conjuntivo',pcj],['Pretérito imperfeito do conjuntivo',icj],['Futuro do conjuntivo',fcj],['Infinitivo pessoal',ip]],
  imp:{p:['tu','você','nós','vocês'],a:impA,n:impN}};
}
const LIST=Object.keys(REG).concat(Object.keys(IR)).sort((a,b)=>a.localeCompare(b,'pt'));
const api={P,conj,LIST,IR,REG};
if(typeof module!=='undefined')module.exports=api;else root.CONJ=api;
})(this);
