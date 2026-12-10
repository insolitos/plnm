/* Português a Fundo — conteúdos (norma europeia do português, AO90) */
window.PAF = (function(){
const LV = [
 {id:'N0', label:'Nível Zero', n:'Nível Zero', d:'Primeiros passos na comunicação oral e escrita em português. Este percurso apoia a aprendizagem; o posicionamento cabe à escola.'},
 {id:'A1', n:'Iniciação · A1', d:'Apresentar-se, falar do dia a dia e interagir em situações frequentes.'},
 {id:'A2', n:'Iniciação · A2', d:'Contar o que aconteceu, descrever o passado, dar instruções.'},
 {id:'B1', n:'Intermédio · B1', d:'Exprimir desejos e opiniões, relatar, usar o conjuntivo.'},
 {id:'B2', n:'Intermédio · B2', d:'Hipóteses, futuro do conjuntivo, infinitivo pessoal, textos de opinião.'},
 {id:'C1', n:'Avançado · C1', d:'Registos, variação, expressões idiomáticas, escrita argumentativa.'}
];

/* k:'mc' escolha múltipla (a = índice) | k:'gap' completar (a = respostas aceites) */
const L = [
/* ===================== NÍVEL ZERO ===================== */
{id:'n0-primeiras-palavras',lv:'N0',t:'Primeiras palavras',tag:'Comunicação',
b:`<p>Começa por reconhecer e usar palavras e expressões muito frequentes. Toca nas expressões sublinhadas para as ouvir. Escolhe uma resposta ou escreve a palavra em falta.</p>
<table><thead><tr><th>Português</th><th>Significado</th></tr></thead><tbody>
<tr><td class="say">Olá!</td><td>Hello!</td></tr><tr><td class="say">Bom dia!</td><td>Good morning!</td></tr>
<tr><td class="say">Por favor.</td><td>Please.</td></tr><tr><td class="say">Sim. / Não.</td><td>Yes. / No.</td></tr>
<tr><td class="say">Obrigado. / Obrigada.</td><td>Thank you.</td></tr></tbody></table>
<p class="note">O inglês aparece apenas como apoio inicial. Usa, sempre que possível, também uma língua que conheças bem.</p>`,
ex:[
{k:'mc',q:'Queres agradecer. O que podes dizer?',o:['Por favor.','Obrigado. / Obrigada.','Não.'],a:1,e:'«Obrigado» ou «obrigada» serve para agradecer.'},
{k:'mc',q:'O professor diz «Bom dia!». Que resposta combina?',o:['Bom dia!','Não percebo.','Até amanhã!'],a:0,e:'«Bom dia!» é uma saudação usada de manhã.'},
{k:'gap',q:'Completa: Por ___ .',a:['favor'],e:'A expressão completa é «por favor».'}
]},
{id:'n0-na-escola',lv:'N0',t:'Comunicar na escola',tag:'Interação',
b:`<p>Na escola, podes precisar de pedir ajuda. Aprende estas expressões curtas e ouve-as antes de as repetires.</p>
<ul class="say"><li>Não percebo.</li><li>Pode repetir, por favor?</li><li>Mais devagar, por favor.</li><li>Ajuda-me, por favor.</li><li>Posso ir à casa de banho?</li></ul>
<p class="note">No início, uma palavra, um gesto ou uma imagem também podem ajudar a comunicar. Não tens de dizer uma frase perfeita.</p>`,
ex:[
{k:'mc',q:'Não ouviste bem. O que podes pedir?',o:['Pode repetir, por favor?','Já acabei.','Bom dia!'],a:0,e:'Pedir para repetir ajuda-te a compreender.'},
{k:'mc',q:'Precisas de ir à casa de banho. Escolhe:',o:['Posso ir à casa de banho?','Tenho treze anos.','Até logo!'],a:0,e:'Esta frase serve para pedir autorização.'},
{k:'gap',q:'Não ___ . (não compreendo)',a:['percebo'],e:'«Não percebo» é uma expressão frequente em Portugal.'}
]},
{id:'n0-chamo-me',lv:'N0',t:'Dizer o nome',tag:'Apresentação',
b:`<p>Usa estas expressões para dizer o teu nome. Podes completar com o teu próprio nome.</p>
<p class="say">Olá. Chamo-me Lina.</p><p class="say">O meu nome é Lina.</p><p class="say">Eu sou a Lina.</p>
<p class="note">Os nomes e as frases são exemplos. Podes adaptar as palavras à tua vida e à tua língua.</p>`,
ex:[
{k:'mc',q:'Qual expressão apresenta o nome?',o:['Chamo-me Lina.','Até amanhã.','Por favor.'],a:0,e:'«Chamo-me…» é uma forma de dizer o nome.'},
{k:'gap',q:'Completa: O meu ___ é Lina.',a:['nome'],e:'«O meu nome é…» apresenta o nome.'},
{k:'mc',q:'Depois de «Olá», qual pode ser a próxima frase?',o:['Chamo-me…','Não.','Casa de banho.'],a:0,e:'Podes cumprimentar e depois dizer o teu nome.'}
]},
{id:'n0-letras',lv:'N0',t:'Letras e palavras conhecidas',tag:'Leitura e escrita',
b:`<p>Reconhece algumas letras e palavras importantes para a vida na escola. O alfabeto português tem 26 letras.</p>
<p><b>Vogais:</b> <span class="say">A E I O U</span></p><p><b>Palavras:</b> <span class="say">ESCOLA · LIVRO · MÃE · NOME</span></p>
<p class="note">Este exercício trabalha palavras e letras latinas. Se usas outro sistema de escrita ou ainda estás a aprender a ler e a escrever, precisas de apoio ajustado ao teu percurso.</p>`,
ex:[
{k:'mc',q:'Que letra começa a palavra «escola»?',o:['E','L','M'],a:0,e:'Escola começa pela letra E.'},
{k:'mc',q:'Qual destas palavras é igual a «LIVRO»?',o:['LIVRO','LIVRA','LIRVO'],a:0,e:'Compara as letras pela ordem: L-I-V-R-O.'},
{k:'gap',q:'Completa a palavra: N _ M E',a:['o'],e:'A palavra é NOME.'}
]},
/* ===================== A1 ===================== */
{id:'a1-escola', lv:'A1', t:'Frases para a sala de aula', tag:'Nível Zero',
b:`<p>Estas frases ajudam-te desde o primeiro dia. Ouve cada uma e repete em voz alta.</p>
<ul class="say">
<li>Não percebo.</li><li>Pode repetir, por favor?</li><li>Pode falar mais devagar, por favor?</li>
<li>Como se diz isto em português?</li><li>O que significa esta palavra?</li><li>Posso ir à casa de banho?</li>
<li>Posso beber água?</li><li>Tenho uma dúvida.</li><li>Onde é a sala doze?</li><li>Emprestas-me um lápis, por favor?</li>
<li>Já acabei.</li><li>Obrigado. / Obrigada.</li></ul>
<p class="note">«Obrigado» diz um rapaz ou um homem; «obrigada» diz uma rapariga ou uma mulher. A palavra concorda com quem agradece.</p>
<p class="note">Em Portugal, «perceber» é muito usado com o sentido de compreender: «Não percebo» = «Não compreendo».</p>`,
ex:[
{k:'mc',q:'Não compreendes o professor. O que dizes?',o:['Pode repetir, por favor?','Já acabei.','Posso beber água?'],a:0,e:'Pedir para repetir é a forma educada de mostrar que não percebeste.'},
{k:'mc',q:'A Sofia agradece. Ela diz:',o:['Obrigado.','Obrigada.','Obrigados.'],a:1,e:'«Obrigada» concorda com quem fala: a Sofia é uma rapariga.'},
{k:'gap',q:'Posso ir à casa de ___?',a:['banho'],e:'«Casa de banho» é a expressão usada em Portugal.'},
{k:'mc',q:'Queres saber o sentido de uma palavra:',o:['Onde é a sala?','O que significa esta palavra?','Tenho uma dúvida?'],a:1,e:'«O que significa…?» pergunta o sentido de uma palavra.'}
]},
{id:'a1-sons', lv:'A1', t:'O alfabeto e os sons', tag:'Pronúncia',
b:`<p>O alfabeto português tem <b>26 letras</b>. Com o Acordo Ortográfico de 1990, as letras <b>k, w</b> e <b>y</b> passaram a fazer parte do alfabeto (usam-se em nomes estrangeiros, símbolos e palavras derivadas: <i>km, watt, Kuwait</i>).</p>
<table><thead><tr><th>Grafia</th><th>Exemplo</th><th>Nota</th></tr></thead><tbody>
<tr><td>ch</td><td class="say">chave, chuva</td><td>som parecido com o «sh» inglês</td></tr>
<tr><td>lh</td><td class="say">filho, olho</td><td>som palatal, como o «gli» italiano</td></tr>
<tr><td>nh</td><td class="say">vinho, amanhã</td><td>como o «ñ» espanhol</td></tr>
<tr><td>rr / r inicial</td><td class="say">carro, rua</td><td>som forte</td></tr>
<tr><td>ç</td><td class="say">cabeça, almoço, açúcar</td><td>só antes de a, o, u; soa como «s»</td></tr>
<tr><td>ã, õe, ão, ãe</td><td class="say">mãe, pão, limões</td><td>vogais e ditongos nasais</td></tr>
</tbody></table>
<p class="note">No português europeu, as vogais átonas reduzem-se muito: em <i>telefone</i> o «e» final quase não se ouve. O «s» no fim da sílaba soa geralmente como «ch»: <i class="say">os livros</i>.</p>`,
ex:[
{k:'mc',q:'Quantas letras tem o alfabeto português, segundo o AO90?',o:['23','26','28'],a:1,e:'O Acordo Ortográfico de 1990 integrou k, w e y: são 26 letras.'},
{k:'mc',q:'Qual palavra tem o dígrafo «lh»?',o:['fino','filho','fio'],a:1,e:'Filho: f-i-lh-o.'},
{k:'mc',q:'O «ç» escreve-se antes de que vogais?',o:['e, i','a, o, u','todas'],a:1,e:'Antes de e e i usa-se só «c»: cedo, cinema.'},
{k:'gap',q:'Completa com ç ou c: almo_o',a:['ç'],e:'Almoço: antes de «o» o som /s/ escreve-se ç.'}
]},
{id:'a1-cumprimentos', lv:'A1', t:'Cumprimentar e apresentar-se', tag:'Comunicação',
b:`<table><thead><tr><th>Situação</th><th>Expressão</th></tr></thead><tbody>
<tr><td>De manhã</td><td class="say">Bom dia!</td></tr><tr><td>Depois do almoço</td><td class="say">Boa tarde!</td></tr>
<tr><td>À noite (chegar ou sair)</td><td class="say">Boa noite!</td></tr><tr><td>Despedir-se</td><td class="say">Adeus! Até amanhã! Até logo! Até já!</td></tr></tbody></table>
<p><b>Informal (tu)</b>: colegas, amigos, família — <span class="say">Como te chamas?</span> — <span class="say">Chamo-me Yuri.</span></p>
<p><b>Formal</b>: professores, adultos desconhecidos — <span class="say">Como se chama?</span> Em Portugal é comum usar <i>o senhor / a senhora / o professor</i> + verbo na 3.ª pessoa: <span class="say">A professora pode ajudar-me?</span></p>
<p>Para dizer a idade usa-se o verbo <b>ter</b>: <span class="say">Tenho treze anos.</span></p>
<p>Origem: <span class="say">Sou da Ucrânia. Sou do Brasil. Sou da Índia. Sou de Angola. Sou de Portugal.</span> Alguns países levam artigo (o Brasil, a Índia, a Ucrânia), outros não (Portugal, Angola, Cabo Verde).</p>`,
ex:[
{k:'mc',q:'São 21h. Encontras um vizinho. Dizes:',o:['Bom dia!','Boa tarde!','Boa noite!'],a:2,e:'À noite cumprimenta-se com «Boa noite».'},
{k:'gap',q:'Eu ___ doze anos. (ter)',a:['tenho'],e:'A idade diz-se com «ter»: tenho doze anos.'},
{k:'gap',q:'(formal) Como ___ chama?',a:['se'],e:'«Como se chama?» é a forma formal.'},
{k:'mc',q:'Escolhe a frase correta.',o:['Sou do Portugal.','Sou de Portugal.','Sou da Portugal.'],a:1,e:'«Portugal» não leva artigo.'},
{k:'gap',q:'Sou ___ Brasil.',a:['do'],e:'de + o (Brasil) = do.'}
]},
{id:'a1-artigos', lv:'A1', t:'Artigos, género e número', tag:'Gramática',
b:`<table><thead><tr><th></th><th>masc. sing.</th><th>fem. sing.</th><th>masc. pl.</th><th>fem. pl.</th></tr></thead><tbody>
<tr><td>definido</td><td>o</td><td>a</td><td>os</td><td>as</td></tr><tr><td>indefinido</td><td>um</td><td>uma</td><td>uns</td><td>umas</td></tr></tbody></table>
<p>Muitas palavras em <b>-o</b> são masculinas e em <b>-a</b> femininas, mas há exceções: <i>o dia, o mapa, o problema, o planeta, o sofá; a mão, a tribo</i>. São femininas as palavras em <b>-ção</b> (a lição), <b>-dade</b> (a cidade) e <b>-agem</b> (a viagem).</p>
<table><thead><tr><th>Terminação</th><th>Plural</th><th>Exemplo</th></tr></thead><tbody>
<tr><td>vogal</td><td>+s</td><td>livro → livros</td></tr><tr><td>-r, -z</td><td>+es</td><td>flor → flores; luz → luzes</td></tr>
<tr><td>-m</td><td>-ns</td><td>homem → homens; jardim → jardins</td></tr>
<tr><td>-ão</td><td>-ões / -ães / -ãos</td><td>lição → lições; pão → pães; mão → mãos</td></tr>
<tr><td>-al, -ol, -ul</td><td>-ais, -óis, -uis</td><td>animal → animais; lençol → lençóis; azul → azuis</td></tr>
<tr><td>-el</td><td>-éis</td><td>papel → papéis</td></tr></tbody></table>
<p class="note">Os plurais de -ão têm de ser memorizados. A forma mais frequente é -ões.</p>`,
ex:[
{k:'gap',q:'___ problema é difícil. (artigo definido)',a:['o'],e:'«Problema» é masculino: o problema.'},
{k:'gap',q:'Plural de «lição»:',a:['lições'],e:'lição → lições.'},
{k:'gap',q:'Plural de «pão»:',a:['pães'],e:'pão → pães.'},
{k:'gap',q:'Plural de «papel»:',a:['papéis'],e:'-el → -éis: papéis.'},
{k:'mc',q:'Qual é feminina?',o:['dia','viagem','mapa'],a:1,e:'As palavras em -agem são femininas: a viagem.'}
]},
{id:'a1-serestar', lv:'A1', t:'Ser, estar e ficar', tag:'Gramática',
b:`<table><thead><tr><th>Verbo</th><th>Usa-se para…</th><th>Exemplo</th></tr></thead><tbody>
<tr><td><b>ser</b></td><td>identidade, origem, profissão, características, horas, material</td><td class="say">Sou estudante. A mesa é de madeira. São dez horas.</td></tr>
<tr><td><b>estar</b></td><td>estados temporários, lugar de pessoas e objetos móveis, tempo atmosférico</td><td class="say">Estou cansado. O livro está na mesa. Está frio.</td></tr>
<tr><td><b>ficar</b></td><td>localização de coisas fixas; mudança de estado</td><td class="say">A escola fica perto da estação. Fiquei contente.</td></tr></tbody></table>
<p>Presente: <b>ser</b> — sou, és, é, somos, são · <b>estar</b> — estou, estás, está, estamos, estão.</p>`,
ex:[
{k:'gap',q:'Eu ___ cansada hoje. (ser/estar)',a:['estou'],e:'Estado temporário: estar.'},
{k:'gap',q:'Ela ___ professora. (ser/estar)',a:['é'],e:'Profissão: ser.'},
{k:'gap',q:'A biblioteca ___ no primeiro andar. (ficar)',a:['fica'],e:'Localização de algo fixo: ficar.'},
{k:'mc',q:'Que horas são?',o:['Estão três horas.','São três horas.','Ficam três horas.'],a:1,e:'As horas indicam-se com «ser».'},
{k:'gap',q:'Hoje ___ muito calor. (estar)',a:['está'],e:'Tempo atmosférico: está calor.'}
]},
{id:'a1-presente', lv:'A1', t:'Presente do indicativo: verbos regulares', tag:'Verbos',
b:`<table><thead><tr><th></th><th>falar</th><th>comer</th><th>partir</th></tr></thead><tbody>
<tr><td>eu</td><td>falo</td><td>como</td><td>parto</td></tr><tr><td>tu</td><td>falas</td><td>comes</td><td>partes</td></tr>
<tr><td>ele / ela / você</td><td>fala</td><td>come</td><td>parte</td></tr><tr><td>nós</td><td>falamos</td><td>comemos</td><td>partimos</td></tr>
<tr><td>eles / elas / vocês</td><td>falam</td><td>comem</td><td>partem</td></tr></tbody></table>
<p>Usa-se para hábitos (<span class="say">Acordo às sete.</span>), verdades gerais (<span class="say">A água ferve a cem graus.</span>) e futuro próximo (<span class="say">Amanhã jogo futebol.</span>).</p>
<p class="note">A forma «vós» (falais, comeis, partis) é hoje pouco usada no dia a dia; o conjugador da app mostra-a para referência.</p>`,
ex:[
{k:'gap',q:'Nós ___ português na escola. (falar)',a:['falamos'],e:'nós + -ar → -amos.'},
{k:'gap',q:'Tu ___ a sopa toda. (comer)',a:['comes'],e:'tu + -er → -es.'},
{k:'gap',q:'Eles ___ no Porto. (viver)',a:['vivem'],e:'eles + -er → -em.'},
{k:'gap',q:'Eu ___ às oito. (partir)',a:['parto'],e:'eu → -o.'},
{k:'gap',q:'A Mariana ___ a janela. (abrir)',a:['abre'],e:'ela + -ir → -e.'}
]},
{id:'a1-contracoes', lv:'A1', t:'Contrações: de, em, a, por + artigo', tag:'Gramática',
b:`<table><thead><tr><th></th><th>o</th><th>a</th><th>os</th><th>as</th><th>um / uma</th></tr></thead><tbody>
<tr><td><b>de</b></td><td>do</td><td>da</td><td>dos</td><td>das</td><td>dum / duma</td></tr>
<tr><td><b>em</b></td><td>no</td><td>na</td><td>nos</td><td>nas</td><td>num / numa</td></tr>
<tr><td><b>a</b></td><td>ao</td><td>à</td><td>aos</td><td>às</td><td>—</td></tr>
<tr><td><b>por</b></td><td>pelo</td><td>pela</td><td>pelos</td><td>pelas</td><td>—</td></tr></tbody></table>
<p class="say">Vou à escola. Moro em Lisboa. O livro está na mesa. Gosto da praia. Passei pelo parque.</p>
<p class="note">«À» (com acento grave) é a contração de a + a. As cidades geralmente não levam artigo: em Lisboa, de Braga. Exceção: o Porto (no Porto, do Porto).</p>`,
ex:[
{k:'gap',q:'Vou ___ escola de autocarro.',a:['à'],e:'a + a (escola) = à.'},
{k:'gap',q:'O caderno está ___ mochila.',a:['na'],e:'em + a = na.'},
{k:'gap',q:'Gosto muito ___ praia.',a:['da'],e:'gostar de + a = da.'},
{k:'gap',q:'Moro ___ Porto.',a:['no'],e:'O Porto leva artigo: em + o = no.'},
{k:'gap',q:'Passámos ___ jardim.',a:['pelo'],e:'por + o = pelo.'}
]},
{id:'a1-numeros', lv:'A1', t:'Números, horas e datas', tag:'Comunicação',
b:`<p class="say">zero, um, dois, três, quatro, cinco, seis, sete, oito, nove, dez, onze, doze, treze, catorze, quinze, dezasseis, dezassete, dezoito, dezanove, vinte.</p>
<p>21 vinte e um · 30 trinta · 40 quarenta · 50 cinquenta · 60 sessenta · 70 setenta · 80 oitenta · 90 noventa · 100 cem · 101 cento e um · 200 duzentos · 1000 mil.</p>
<p class="note">Em Portugal escreve-se <b>dezasseis, dezassete, dezanove</b> (no Brasil: dezesseis, dezessete, dezenove). «Um» e «dois» têm feminino: uma caneta, duas canetas.</p>
<p><b>Horas</b>: <span class="say">É uma hora. São duas horas. São três e um quarto. São quatro e meia. São cinco menos dez. É meio-dia. É meia-noite.</span></p>
<p><b>Datas</b>: os dias da semana e os meses escrevem-se com minúscula: <span class="say">Hoje é segunda-feira, dez de dezembro.</span></p>`,
ex:[
{k:'gap',q:'16 escreve-se:',a:['dezasseis'],e:'Norma europeia: dezasseis.'},
{k:'mc',q:'13:30 —',o:['É uma e meia.','São treze e meio.','É uma e meio.'],a:0,e:'«É uma e meia (da tarde)». Também se diz «treze e trinta».'},
{k:'gap',q:'Tenho ___ irmãs. (2)',a:['duas'],e:'«Irmãs» é feminino: duas.'},
{k:'mc',q:'Escolhe a grafia correta (AO90):',o:['Janeiro','janeiro'],a:1,e:'Os meses escrevem-se com minúscula.'}
]},
{id:'a1-possessivos', lv:'A1', t:'Possessivos e demonstrativos', tag:'Gramática',
b:`<p>No português europeu, o possessivo vem normalmente com artigo: <span class="say">o meu irmão, a minha mãe, os teus livros.</span></p>
<table><thead><tr><th>pessoa</th><th>masc.</th><th>fem.</th></tr></thead><tbody>
<tr><td>eu</td><td>meu / meus</td><td>minha / minhas</td></tr><tr><td>tu</td><td>teu / teus</td><td>tua / tuas</td></tr>
<tr><td>ele, ela, você</td><td>seu / seus</td><td>sua / suas</td></tr><tr><td>nós</td><td>nosso / nossos</td><td>nossa / nossas</td></tr>
<tr><td>vós / vocês</td><td>vosso / vossos</td><td>vossa / vossas</td></tr></tbody></table>
<p>Para evitar ambiguidade usa-se <b>dele, dela, deles, delas</b>: <span class="say">o carro dela.</span></p>
<p><b>Demonstrativos</b>: <i>este</i> (perto de quem fala), <i>esse</i> (perto de quem ouve), <i>aquele</i> (longe dos dois). Invariáveis: <i>isto, isso, aquilo</i>.</p>`,
ex:[
{k:'gap',q:'___ minha mãe é enfermeira. (artigo)',a:['a'],e:'Em PT-PT: a minha mãe.'},
{k:'gap',q:'Esta é a mochila ___ Ana. (de + a)',a:['da'],e:'A mochila da Ana.'},
{k:'mc',q:'O objeto está na tua mão. Pergunto:',o:['O que é isto?','O que é isso?','O que é aquilo?'],a:1,e:'Perto de quem ouve: isso.'},
{k:'gap',q:'Os ___ livros (nós) estão na biblioteca.',a:['nossos'],e:'livros (masc. pl.) → nossos.'}
]},
/* ===================== A2 ===================== */
{id:'a2-perfeito', lv:'A2', t:'Pretérito perfeito simples', tag:'Verbos',
b:`<p>Ação terminada num momento passado: <span class="say">Ontem fui ao cinema. No sábado estudámos muito.</span></p>
<table><thead><tr><th></th><th>falar</th><th>comer</th><th>partir</th><th>ser / ir</th><th>ter</th><th>fazer</th></tr></thead><tbody>
<tr><td>eu</td><td>falei</td><td>comi</td><td>parti</td><td>fui</td><td>tive</td><td>fiz</td></tr>
<tr><td>tu</td><td>falaste</td><td>comeste</td><td>partiste</td><td>foste</td><td>tiveste</td><td>fizeste</td></tr>
<tr><td>ele</td><td>falou</td><td>comeu</td><td>partiu</td><td>foi</td><td>teve</td><td>fez</td></tr>
<tr><td>nós</td><td>falámos</td><td>comemos</td><td>partimos</td><td>fomos</td><td>tivemos</td><td>fizemos</td></tr>
<tr><td>eles</td><td>falaram</td><td>comeram</td><td>partiram</td><td>foram</td><td>tiveram</td><td>fizeram</td></tr></tbody></table>
<p class="note">Em português europeu escreve-se habitualmente <b>falámos</b> (passado) para distinguir de <b>falamos</b> (presente). O AO90 torna este acento facultativo.</p>
<p class="note">Atenção à ortografia: fiquei (ficar), cheguei (chegar), comecei (começar).</p>`,
ex:[
{k:'gap',q:'Ontem eu ___ ao museu. (ir)',a:['fui'],e:'ir → fui.'},
{k:'gap',q:'Eles ___ o trabalho ontem. (fazer)',a:['fizeram'],e:'fazer → fizeram.'},
{k:'gap',q:'A semana passada nós ___ muito. (estudar)',a:['estudámos','estudamos'],e:'Na norma europeia: estudámos.'},
{k:'gap',q:'Eu ___ tarde à aula. (chegar)',a:['cheguei'],e:'g → gu antes de e: cheguei.'},
{k:'gap',q:'Tu ___ medo? (ter)',a:['tiveste'],e:'ter → tiveste.'}
]},
{id:'a2-imperfeito', lv:'A2', t:'Pretérito imperfeito', tag:'Verbos',
b:`<p>Usa-se para <b>hábitos no passado</b>, <b>descrições</b> e ações <b>em curso</b> interrompidas:</p>
<p class="say">Quando era pequeno, brincava no parque. A casa era grande. Estava a ler quando o telefone tocou.</p>
<table><thead><tr><th></th><th>falar</th><th>comer / partir</th><th>ser</th><th>ter</th></tr></thead><tbody>
<tr><td>eu</td><td>falava</td><td>comia / partia</td><td>era</td><td>tinha</td></tr><tr><td>tu</td><td>falavas</td><td>comias</td><td>eras</td><td>tinhas</td></tr>
<tr><td>ele</td><td>falava</td><td>comia</td><td>era</td><td>tinha</td></tr><tr><td>nós</td><td>falávamos</td><td>comíamos</td><td>éramos</td><td>tínhamos</td></tr>
<tr><td>eles</td><td>falavam</td><td>comiam</td><td>eram</td><td>tinham</td></tr></tbody></table>
<p>Só quatro verbos são irregulares: <b>ser, ter, vir, pôr</b> (era, tinha, vinha, punha).</p>
<p class="note">Também serve para pedidos delicados: <span class="say">Queria um sumo, por favor.</span></p>`,
ex:[
{k:'gap',q:'Quando eu ___ criança, vivia na Índia. (ser)',a:['era'],e:'Descrição no passado: era.'},
{k:'gap',q:'Nós ___ todos os dias à praia. (ir)',a:['íamos'],e:'Hábito: íamos.'},
{k:'mc',q:'Escolhe: «Ontem ___ um bolo.»',o:['comia','comi'],a:1,e:'Ação pontual e terminada: perfeito.'},
{k:'gap',q:'Eu ___ a dormir quando tocaste. (estar)',a:['estava'],e:'Ação em curso: estava a dormir.'}
]},
{id:'a2-estara', lv:'A2', t:'Estar a + infinitivo e ir + infinitivo', tag:'Verbos',
b:`<p><b>Ação em curso</b>: em Portugal usa-se <b>estar a + infinitivo</b>: <span class="say">Estou a estudar. Eles estão a jogar.</span></p>
<p class="note">«Estou estudando» (gerúndio) é a forma do português do Brasil e de algumas regiões do sul de Portugal. Ambas estão corretas; na escola em Portugal usa-se a norma europeia.</p>
<p><b>Futuro próximo</b>: <b>ir + infinitivo</b>: <span class="say">Vou fazer os trabalhos de casa. Vamos jantar fora.</span></p>
<p class="note">Não se diz «vou ir». Diz-se: <span class="say">Amanhã vou a Lisboa.</span></p>`,
ex:[
{k:'mc',q:'Norma europeia:',o:['Estou lendo.','Estou a ler.'],a:1,e:'PT-PT: estar a + infinitivo.'},
{k:'gap',q:'O que estás a ___? (fazer)',a:['fazer'],e:'estar a + infinitivo: fazer.'},
{k:'gap',q:'Amanhã ___ visitar a minha avó. (ir, eu)',a:['vou'],e:'ir + infinitivo: vou visitar.'},
{k:'mc',q:'Escolhe a frase correta:',o:['Amanhã vou ir ao médico.','Amanhã vou ao médico.'],a:1,e:'Evita «vou ir».'}
]},
{id:'a2-pronomes', lv:'A2', t:'Pronomes átonos e sua colocação', tag:'Gramática',
b:`<table><thead><tr><th>sujeito</th><th>c. direto</th><th>c. indireto</th></tr></thead><tbody>
<tr><td>eu</td><td>me</td><td>me</td></tr><tr><td>tu</td><td>te</td><td>te</td></tr><tr><td>ele / ela / você</td><td>o / a</td><td>lhe</td></tr>
<tr><td>nós</td><td>nos</td><td>nos</td></tr><tr><td>vós / vocês</td><td>vos</td><td>vos</td></tr><tr><td>eles / elas</td><td>os / as</td><td>lhes</td></tr></tbody></table>
<p><b>Regra geral (frases afirmativas)</b>: o pronome vem <b>depois</b> do verbo, com hífen: <span class="say">Eu conheço-o. Dá-me o livro.</span></p>
<p><b>Vem antes do verbo</b> quando há: negação (<i>não, nunca, ninguém</i>), alguns advérbios (<i>já, também, ainda, só, sempre</i>), palavras interrogativas, pronomes relativos, conjunções subordinativas (<i>que, quando, se</i>) e certos pronomes indefinidos (<i>alguém, todos</i>):</p>
<p class="say">Não o conheço. Já te disse. Quem te contou? Acho que o vi. Alguém me ligou.</p>
<p><b>Mudanças de forma</b>: depois de <b>-r, -s, -z</b>, o verbo perde a consoante e o pronome passa a <b>-lo, -la</b>: <span class="say">Vou comprá-lo. Fá-lo amanhã.</span> Depois de som nasal (-m, -ão, -õe) usa-se <b>-no, -na</b>: <span class="say">Compram-no. Põe-no aqui.</span></p>
<p class="note">Com «nos», a forma de «nós» perde o -s: levantamos + nos → <b>levantamo-nos</b>.</p>`,
ex:[
{k:'mc',q:'Norma europeia:',o:['Eu o conheço.','Eu conheço-o.'],a:1,e:'Frase afirmativa simples: ênclise.'},
{k:'mc',q:'Escolhe:',o:['Não conheço-o.','Não o conheço.'],a:1,e:'A negação atrai o pronome para antes do verbo.'},
{k:'gap',q:'Vou comprar o livro → Vou ___.',a:['comprá-lo'],e:'comprar + o → comprá-lo.'},
{k:'gap',q:'Eles vendem a casa → Eles ___.',a:['vendem-na'],e:'Depois de -m: -na.'},
{k:'mc',q:'Escolhe:',o:['Já disse-te.','Já te disse.'],a:1,e:'«Já» atrai o pronome.'}
]},
{id:'a2-comparativos', lv:'A2', t:'Comparativos e superlativos', tag:'Gramática',
b:`<p><b>Superioridade</b>: mais … (do) que · <b>Inferioridade</b>: menos … (do) que · <b>Igualdade</b>: tão … como / quanto</p>
<p class="say">O Rui é mais alto do que o Tiago. A matemática é tão interessante como a música.</p>
<p>Formas especiais: bom → <b>melhor</b>, mau → <b>pior</b>, grande → <b>maior</b>, pequeno → <b>menor</b> (em Portugal também é correto e frequente <i>mais pequeno</i>).</p>
<p><b>Superlativo relativo</b>: <span class="say">É o aluno mais alto da turma.</span> · <b>Absoluto</b>: muito fácil = <b>facílimo</b>; muito difícil = <b>dificílimo</b>; muito bom = <b>ótimo</b>; muito mau = <b>péssimo</b>.</p>`,
ex:[
{k:'gap',q:'Este filme é ___ do que o outro. (bom)',a:['melhor'],e:'bom → melhor.'},
{k:'mc',q:'Escolhe:',o:['mais bom','melhor'],a:1,e:'Não se diz «mais bom».'},
{k:'gap',q:'O exercício era muito fácil = era ___.',a:['facílimo'],e:'fácil → facílimo.'},
{k:'gap',q:'A Ana é tão simpática ___ a irmã.',a:['como','quanto'],e:'tão … como / quanto.'}
]},
{id:'a2-imperativo', lv:'A2', t:'Imperativo: dar instruções', tag:'Verbos',
b:`<table><thead><tr><th></th><th>afirmativo</th><th>negativo</th></tr></thead><tbody>
<tr><td>tu</td><td>fala, come, abre</td><td>não fales, não comas, não abras</td></tr>
<tr><td>você / o senhor</td><td>fale, coma, abra</td><td>não fale, não coma, não abra</td></tr>
<tr><td>vocês</td><td>falem, comam, abram</td><td>não falem, não comam, não abram</td></tr></tbody></table>
<p>O afirmativo de <b>tu</b> é igual à 3.ª pessoa do presente (ele fala → fala!). As outras formas e todo o negativo vêm do <b>presente do conjuntivo</b>.</p>
<p>Irregulares (tu): <i>sê</i> (ser), <i>está</i> (estar), <i>vai</i> (ir), <i>vem</i> (vir), <i>faz</i> (fazer), <i>diz</i> (dizer), <i>põe</i> (pôr), <i>dá</i> (dar), <i>vê</i> (ver), <i>lê</i> (ler).</p>
<p class="say">Abre o livro na página dez. Não fales tão alto. Sentem-se, por favor.</p>`,
ex:[
{k:'gap',q:'___ a janela, por favor! (abrir, tu)',a:['abre'],e:'tu afirmativo = 3.ª pessoa: abre.'},
{k:'gap',q:'Não ___ alto! (falar, tu)',a:['fales'],e:'Negativo → conjuntivo: não fales.'},
{k:'gap',q:'___ o texto em voz alta. (ler, tu)',a:['lê'],e:'ler → lê.'},
{k:'gap',q:'Por favor, ___ aqui. (sentar-se, vocês)',a:['sentem-se'],e:'vocês → sentem-se.'}
]},
{id:'a2-porpara', lv:'A2', t:'Por e para', tag:'Gramática',
b:`<table><thead><tr><th>para</th><th>por</th></tr></thead><tbody>
<tr><td>destino: <span class="say">Vou para casa.</span></td><td>causa: <span class="say">Não saí por causa da chuva.</span></td></tr>
<tr><td>finalidade: <span class="say">Estudo para aprender.</span></td><td>lugar por onde se passa: <span class="say">Passei pela praça.</span></td></tr>
<tr><td>prazo: <span class="say">O trabalho é para sexta.</span></td><td>meio: <span class="say">Falei por telefone.</span></td></tr>
<tr><td>opinião: <span class="say">Para mim, é fácil.</span></td><td>troca, agradecimento: <span class="say">Obrigado pelo presente.</span></td></tr>
<tr><td>destinatário: <span class="say">Isto é para ti.</span></td><td>agente da passiva: <span class="say">Escrito por Camões.</span></td></tr></tbody></table>`,
ex:[
{k:'gap',q:'Obrigada ___ ajuda. (por + a)',a:['pela'],e:'Agradecimento: por + a = pela.'},
{k:'gap',q:'Este presente é ___ ti.',a:['para'],e:'Destinatário: para.'},
{k:'gap',q:'Fiquei em casa ___ causa da febre.',a:['por'],e:'Causa: por causa de.'},
{k:'gap',q:'Estudo muito ___ passar no teste.',a:['para'],e:'Finalidade: para.'}
]},
/* ===================== B1 ===================== */
{id:'b1-conjuntivo', lv:'B1', t:'Presente do conjuntivo', tag:'Verbos',
b:`<p><b>Formação</b>: parte-se da 1.ª pessoa do presente, retira-se o -o e junta-se: -ar → <b>-e</b>; -er / -ir → <b>-a</b>.</p>
<p>falo → fal<b>e</b> · faço → faç<b>a</b> · tenho → tenh<b>a</b> · digo → dig<b>a</b> · peço → peç<b>a</b></p>
<p>Irregulares: <b>ser</b> (seja), <b>estar</b> (esteja), <b>haver</b> (haja), <b>ir</b> (vá), <b>saber</b> (saiba), <b>querer</b> (queira), <b>dar</b> (dê).</p>
<p><b>Quando se usa</b>:</p><ul>
<li>depois de verbos de desejo, ordem, dúvida, sentimento + <i>que</i>: <span class="say">Espero que venhas. Duvido que ele saiba.</span></li>
<li>expressões impessoais: <span class="say">É importante que estudes.</span></li>
<li>conjunções: <i>embora, para que, antes que, sem que, caso, a não ser que, até que</i>: <span class="say">Embora esteja cansada, vou ao treino.</span></li>
<li>com <i>talvez</i> antes do verbo: <span class="say">Talvez chova amanhã.</span></li></ul>
<p class="note">Compara: <i>Acho que ele <b>vem</b></i> (certeza → indicativo) / <i>Não acho que ele <b>venha</b></i> (dúvida → conjuntivo).</p>`,
ex:[
{k:'gap',q:'Espero que tu ___ bem. (estar)',a:['estejas'],e:'estar → esteja(s).'},
{k:'gap',q:'É importante que nós ___ a verdade. (dizer)',a:['digamos'],e:'digo → diga → digamos.'},
{k:'gap',q:'Embora ___ frio, vou à praia. (estar)',a:['esteja'],e:'«Embora» exige conjuntivo.'},
{k:'mc',q:'Escolhe:',o:['Acho que ele venha.','Acho que ele vem.'],a:1,e:'«Achar que» (afirmativo) → indicativo.'},
{k:'gap',q:'Talvez eles ___ a resposta. (saber)',a:['saibam'],e:'saber → saiba → saibam.'}
]},
{id:'b1-composto', lv:'B1', t:'Pretérito perfeito composto', tag:'Verbos',
b:`<p>Forma-se com <b>ter</b> no presente + <b>particípio</b>: <i>tenho estudado, tens feito, tem chovido</i>.</p>
<p>No português europeu, indica uma ação <b>repetida ou contínua</b> que começou no passado e <b>continua até agora</b>:</p>
<p class="say">Tenho estudado muito ultimamente. Tem chovido todos os dias.</p>
<p class="note">Atenção, falantes de inglês: «I have seen that film» traduz-se <span class="say">Já vi esse filme</span> (perfeito simples), e não «tenho visto».</p>
<p>Particípios irregulares frequentes: feito (fazer), dito (dizer), visto (ver), vindo (vir), posto (pôr), escrito (escrever), aberto (abrir).</p>`,
ex:[
{k:'mc',q:'Ação repetida até ao presente:',o:['Estudei muito ultimamente.','Tenho estudado muito ultimamente.'],a:1,e:'Repetição até agora: perfeito composto.'},
{k:'mc',q:'«I have already eaten.»',o:['Já tenho comido.','Já comi.'],a:1,e:'Ação única e concluída: perfeito simples.'},
{k:'gap',q:'Ultimamente ___ muito calor. (fazer, perf. composto)',a:['tem feito'],e:'ter + feito.'},
{k:'gap',q:'Particípio de «escrever»:',a:['escrito'],e:'escrever → escrito.'}
]},
{id:'b1-futuro', lv:'B1', t:'Futuro e condicional', tag:'Verbos',
b:`<p><b>Futuro simples</b>: infinitivo + -ei, -ás, -á, -emos, -eis, -ão. Na fala prefere-se <i>ir + infinitivo</i>; o futuro simples é mais comum na escrita e para <b>suposições</b>: <span class="say">Serão umas dez horas.</span></p>
<p><b>Condicional</b>: infinitivo + -ia, -ias, -ia, -íamos, -íeis, -iam. Serve para hipóteses, cortesia e futuro do passado: <span class="say">Gostaria de ajudar. Ele disse que viria.</span></p>
<p>Irregulares: <b>fazer</b> → farei / faria · <b>dizer</b> → direi / diria · <b>trazer</b> → trarei / traria.</p>
<p class="note">Em Portugal, para pedidos delicados, também se usa muito o imperfeito: <span class="say">Podia ajudar-me?</span></p>`,
ex:[
{k:'gap',q:'Amanhã eu ___ o trabalho. (fazer, futuro)',a:['farei'],e:'fazer → farei.'},
{k:'gap',q:'Ele ___ que vinha. (dizer, perfeito)',a:['disse'],e:'dizer → disse.'},
{k:'gap',q:'Nós ___ de viajar. (gostar, condicional)',a:['gostaríamos'],e:'gostar → gostaríamos.'},
{k:'gap',q:'Eles ___ os livros amanhã. (trazer, futuro)',a:['trarão'],e:'trazer → trarão.'}
]},
{id:'b1-passiva', lv:'B1', t:'Voz passiva', tag:'Gramática',
b:`<p><b>Passiva com ser</b>: ser + particípio, que concorda com o sujeito: <span class="say">O livro foi escrito por Saramago. As cartas foram enviadas ontem.</span></p>
<p><b>Passiva pronominal</b> (com <i>se</i>): o verbo concorda com o sujeito: <span class="say">Vendem-se casas. Aluga-se quarto.</span></p>
<p><b>Estar + particípio</b> indica um estado resultante: <span class="say">A porta está fechada.</span></p>`,
ex:[
{k:'gap',q:'As janelas foram ___ pelo funcionário. (abrir)',a:['abertas'],e:'Particípio concorda: abertas.'},
{k:'mc',q:'Escolhe:',o:['Vende-se casas.','Vendem-se casas.'],a:1,e:'O sujeito é «casas» (plural).'},
{k:'gap',q:'O poema foi escrito ___ Camões.',a:['por'],e:'Agente da passiva: por.'}
]},
{id:'b1-relativos', lv:'B1', t:'Pronomes relativos', tag:'Gramática',
b:`<ul><li><b>que</b> — pessoas e coisas: <span class="say">O livro que li é ótimo.</span></li>
<li><b>quem</b> — pessoas, depois de preposição: <span class="say">A amiga com quem falei.</span></li>
<li><b>onde</b> — lugares: <span class="say">A cidade onde nasci.</span></li>
<li><b>o qual, a qual, os quais, as quais</b> — depois de preposições: <span class="say">A razão pela qual saí.</span></li>
<li><b>cujo, cuja, cujos, cujas</b> — posse; concorda com o possuído e não leva artigo: <span class="say">O aluno cuja mãe é médica.</span></li></ul>`,
ex:[
{k:'gap',q:'A escola ___ estudo é grande.',a:['onde','em que'],e:'Lugar: onde.'},
{k:'gap',q:'O rapaz com ___ falei é ucraniano.',a:['quem'],e:'Pessoa após preposição: quem.'},
{k:'gap',q:'A autora ___ livros li é brasileira.',a:['cujos'],e:'cujo concorda com «livros»: cujos.'},
{k:'mc',q:'Escolhe:',o:['O aluno cujo o pai…','O aluno cujo pai…'],a:1,e:'Depois de «cujo» não se usa artigo.'}
]},
{id:'b1-indireto', lv:'B1', t:'Discurso indireto', tag:'Gramática',
b:`<table><thead><tr><th>Discurso direto</th><th>Discurso indireto</th></tr></thead><tbody>
<tr><td>«Estou cansado.» (presente)</td><td>Ele disse que <b>estava</b> cansado. (imperfeito)</td></tr>
<tr><td>«Fui ao cinema.» (perfeito)</td><td>Disse que <b>tinha ido</b> ao cinema. (mais-que-perfeito)</td></tr>
<tr><td>«Irei amanhã.» (futuro)</td><td>Disse que <b>iria</b> no dia seguinte. (condicional)</td></tr>
<tr><td>«Sai!» (imperativo)</td><td>Mandou-me que <b>saísse</b>. (imperf. do conjuntivo)</td></tr></tbody></table>
<p>Também mudam: hoje → naquele dia · amanhã → no dia seguinte · ontem → no dia anterior · aqui → ali / lá · este → aquele.</p>`,
ex:[
{k:'gap',q:'«Tenho fome.» → Ela disse que ___ fome.',a:['tinha'],e:'Presente → imperfeito.'},
{k:'gap',q:'«Amanhã chego.» → Disse que chegaria no dia ___.',a:['seguinte'],e:'amanhã → no dia seguinte.'},
{k:'gap',q:'«Vi o filme.» → Disse que tinha ___ o filme.',a:['visto'],e:'Perfeito → mais-que-perfeito: tinha visto.'}
]},
/* ===================== B2 ===================== */
{id:'b2-condicionais', lv:'B2', t:'Frases condicionais', tag:'Verbos',
b:`<table><thead><tr><th>Tipo</th><th>Estrutura</th><th>Exemplo</th></tr></thead><tbody>
<tr><td>Possível (futuro)</td><td>se + futuro do conjuntivo → presente / futuro / imperativo</td><td class="say">Se chover, fico em casa.</td></tr>
<tr><td>Geral</td><td>se + presente do indicativo → presente</td><td class="say">Se aquecemos o gelo, ele derrete.</td></tr>
<tr><td>Hipotética</td><td>se + imperfeito do conjuntivo → condicional (ou imperfeito, na fala)</td><td class="say">Se tivesse tempo, viajaria.</td></tr>
<tr><td>Irreal no passado</td><td>se + mais-que-perfeito do conjuntivo → condicional composto</td><td class="say">Se tivesses estudado, terias passado.</td></tr></tbody></table>
<p>Imperfeito do conjuntivo: parte da 3.ª pessoa do plural do perfeito (tiveram → tive-) + <b>-sse, -sses, -sse, -ssemos, -sseis, -ssem</b>.</p>`,
ex:[
{k:'gap',q:'Se eu ___ dinheiro, comprava um computador. (ter)',a:['tivesse'],e:'Hipótese: imperfeito do conjuntivo.'},
{k:'gap',q:'Se ___ amanhã, não vamos à praia. (chover)',a:['chover'],e:'Possibilidade futura: futuro do conjuntivo.'},
{k:'gap',q:'Se tu ___ cedo, terias apanhado o comboio. (sair, mais-que-perf. conj.)',a:['tivesses saído'],e:'tivesses + particípio.'},
{k:'gap',q:'Se nós ___ mais, falaríamos melhor. (praticar)',a:['praticássemos'],e:'praticaram → praticá- + ssemos.'}
]},
{id:'b2-futconj', lv:'B2', t:'Futuro do conjuntivo', tag:'Verbos',
b:`<p>Usa-se em orações com valor de futuro introduzidas por <b>quando, se, enquanto, logo que, assim que, sempre que, como, onde, quem, o que</b>:</p>
<p class="say">Quando chegares, liga-me. Faz como quiseres. Quem quiser, pode sair. Assim que souber, digo-te.</p>
<p><b>Formação</b>: 3.ª pessoa do plural do perfeito sem <i>-am</i>: tiveram → <b>tiver, tiveres, tiver, tivermos, tiverdes, tiverem</b>.</p>
<p class="note">Erro frequente: «Quando eu chego, telefono» para falar do futuro. Correto: <span class="say">Quando eu chegar, telefono.</span></p>`,
ex:[
{k:'gap',q:'Quando ___ a Lisboa, visita o Oceanário. (ir, tu)',a:['fores'],e:'foram → for → fores.'},
{k:'gap',q:'Se ___, ajudo-te. (poder, eu)',a:['puder'],e:'puderam → puder.'},
{k:'gap',q:'Assim que ___ o resultado, digo-te. (saber, eu)',a:['souber'],e:'souberam → souber.'},
{k:'gap',q:'Faz o que ___ . (querer, tu)',a:['quiseres'],e:'quiseram → quiser → quiseres.'}
]},
{id:'b2-infpessoal', lv:'B2', t:'Infinitivo pessoal', tag:'Verbos',
b:`<p>O português tem um infinitivo que se flexiona: <b>falar, falares, falar, falarmos, falardes, falarem</b>.</p>
<p>Usa-se quando o sujeito do infinitivo é diferente do da oração principal ou se quer explicitar:</p>
<p class="say">É importante estudarmos todos os dias. Antes de saíres, fecha a porta. O professor pediu para lermos o texto. É melhor eles chegarem cedo.</p>
<p class="note">Nos verbos regulares, o infinitivo pessoal coincide com o futuro do conjuntivo; nos irregulares não: <i>para fazermos</i> (infinitivo) / <i>quando fizermos</i> (futuro do conjuntivo).</p>`,
ex:[
{k:'gap',q:'É fundamental (nós) ___ a natureza. (proteger)',a:['protegermos'],e:'proteger + -mos.'},
{k:'gap',q:'Antes de ___, desliga o computador. (sair, tu)',a:['saíres'],e:'sair + -es → saíres (com acento).'},
{k:'gap',q:'O professor pediu para (nós) ___ o exercício. (fazer)',a:['fazermos'],e:'Infinitivo pessoal: fazermos.'}
]},
{id:'b2-mesoclise', lv:'B2', t:'Mesóclise e registo formal', tag:'Gramática',
b:`<p>No futuro e no condicional, em textos formais, o pronome fica <b>no meio</b> do verbo: <span class="say">Dar-te-ei a resposta. Dir-lhe-emos amanhã. Far-se-ia tudo.</span></p>
<p>Com <i>o, a</i>: far + o + ei → <b>fá-lo-ei</b>; dir + a + ia → <b>di-la-ia</b>.</p>
<p>Se houver palavra que atrai o pronome, usa-se a próclise: <span class="say">Não te darei.</span></p>
<p class="note">Na conversa do dia a dia prefere-se: <span class="say">Vou dar-te a resposta.</span></p>`,
ex:[
{k:'gap',q:'(formal) Eu ___ amanhã. (dizer + lhe, futuro)',a:['dir-lhe-ei'],e:'dir + lhe + ei.'},
{k:'mc',q:'Escolhe:',o:['Não dar-te-ei.','Não te darei.'],a:1,e:'A negação impõe próclise.'},
{k:'gap',q:'(formal) Nós ___ o trabalho. (fazer + o, futuro)',a:['fá-lo-emos'],e:'far + o → fá-lo + emos.'}
]},
{id:'b2-conectores', lv:'B2', t:'Conectores e coesão', tag:'Escrita',
b:`<table><thead><tr><th>Valor</th><th>Conectores</th></tr></thead><tbody>
<tr><td>adição</td><td>além disso, também, ainda, não só… mas também</td></tr>
<tr><td>oposição</td><td>mas, porém, contudo, no entanto, todavia; embora (+ conjuntivo)</td></tr>
<tr><td>causa</td><td>porque, visto que, uma vez que, dado que, já que</td></tr>
<tr><td>consequência</td><td>por isso, portanto, logo, de modo que, por conseguinte</td></tr>
<tr><td>exemplificação</td><td>por exemplo, nomeadamente, como</td></tr>
<tr><td>conclusão</td><td>em suma, em conclusão, em síntese</td></tr></tbody></table>`,
ex:[
{k:'mc',q:'«Estudou muito; ___, teve boa nota.»',o:['contudo','por isso','embora'],a:1,e:'Consequência: por isso.'},
{k:'mc',q:'«___ estivesse doente, foi à escola.»',o:['Embora','Porque','Portanto'],a:0,e:'Concessão com conjuntivo: embora.'},
{k:'mc',q:'«Gosto de ler; ___, prefiro banda desenhada.»',o:['no entanto','visto que','logo'],a:0,e:'Oposição: no entanto.'}
]},
/* ===================== C1 ===================== */
{id:'c1-mqp', lv:'C1', t:'Mais-que-perfeito', tag:'Verbos',
b:`<p>Indica uma ação anterior a outra ação passada.</p>
<p><b>Composto</b> (ter no imperfeito + particípio): <span class="say">Quando cheguei, o comboio já tinha partido.</span></p>
<p><b>Simples</b> (sobretudo literário): parte de -ram do perfeito: partiram → <b>partira</b>; fizeram → <b>fizera</b>. <span class="say">Quando chegou, já o comboio partira.</span></p>
<p><b>Conjuntivo</b>: tivesse + particípio: <span class="say">Se tivesse sabido, teria vindo.</span></p>`,
ex:[
{k:'gap',q:'Quando acordei, a minha mãe já ___ saído. (ter, imperfeito)',a:['tinha'],e:'Mais-que-perfeito composto: tinha saído.'},
{k:'gap',q:'Mais-que-perfeito simples de «fazer» (ele):',a:['fizera'],e:'fizeram → fizera.'},
{k:'mc',q:'Ação anterior a outra no passado:',o:['Já tinha jantado quando ligaste.','Já janto quando ligaste.'],a:0,e:'tinha jantado → anterioridade.'}
]},
{id:'c1-variacao', lv:'C1', t:'Variedades do português', tag:'Cultura',
b:`<p>O português é língua oficial em vários países (Portugal, Brasil, Angola, Moçambique, Cabo Verde, Guiné-Bissau, São Tomé e Príncipe, Timor-Leste e Guiné Equatorial) e tem variedades igualmente corretas. Na escola em Portugal segue-se a norma europeia.</p>
<table class="stack"><thead><tr><th>Portugal</th><th>Brasil</th></tr></thead><tbody>
<tr><td>autocarro</td><td>ônibus</td></tr><tr><td>comboio</td><td>trem</td></tr><tr><td>pequeno-almoço</td><td>café da manhã</td></tr>
<tr><td>telemóvel</td><td>celular</td></tr><tr><td>ecrã</td><td>tela</td></tr><tr><td>casa de banho</td><td>banheiro</td></tr>
<tr><td>frigorífico</td><td>geladeira</td></tr><tr><td>sumo</td><td>suco</td></tr><tr><td>rato (computador)</td><td>mouse</td></tr>
<tr><td>estou a fazer</td><td>estou fazendo</td></tr><tr><td>dá-me</td><td>me dá</td></tr></tbody></table>
<p class="note">Algumas palavras mudam de sentido: em Portugal «rapariga» é uma palavra neutra (= jovem); no Brasil pode ser ofensiva.</p>`,
ex:[
{k:'mc',q:'«Celular» em Portugal diz-se:',o:['telemóvel','telefone fixo','tablet'],a:0,e:'PT-PT: telemóvel.'},
{k:'mc',q:'«Trem» em Portugal diz-se:',o:['elétrico','comboio','metro'],a:1,e:'PT-PT: comboio.'},
{k:'gap',q:'Primeira refeição do dia (PT-PT):',a:['pequeno-almoço'],e:'pequeno-almoço.'}
]},
{id:'c1-expressoes', lv:'C1', t:'Expressões idiomáticas', tag:'Vocabulário',
b:`<table class="stack"><thead><tr><th>Expressão</th><th>Significado</th></tr></thead><tbody>
<tr><td class="say">Meter água</td><td>fazer asneira, errar</td></tr>
<tr><td class="say">Pagar o pato</td><td>sofrer as consequências do que outro fez</td></tr>
<tr><td class="say">Custar os olhos da cara</td><td>ser muito caro</td></tr>
<tr><td class="say">Estar com a pulga atrás da orelha</td><td>desconfiar</td></tr>
<tr><td class="say">Não ter papas na língua</td><td>falar com franqueza</td></tr>
<tr><td class="say">Chover a potes</td><td>chover muito</td></tr>
<tr><td class="say">Dar com a língua nos dentes</td><td>revelar um segredo</td></tr>
<tr><td class="say">Andar às aranhas</td><td>estar confuso, sem saber o que fazer</td></tr>
<tr><td class="say">Estar nas nuvens</td><td>estar distraído</td></tr>
<tr><td class="say">Tirar o cavalinho da chuva</td><td>desistir de uma expectativa</td></tr>
<tr><td class="say">Engolir sapos</td><td>aceitar algo desagradável sem reagir</td></tr></tbody></table>`,
ex:[
{k:'mc',q:'«Este telemóvel custou os olhos da cara.»',o:['foi muito barato','foi muito caro','foi oferecido'],a:1,e:'Custar os olhos da cara = ser muito caro.'},
{k:'mc',q:'«O Pedro deu com a língua nos dentes.»',o:['revelou um segredo','magoou-se','ficou calado'],a:0,e:'= revelou um segredo.'},
{k:'mc',q:'«Meti água no teste.»',o:['correu muito bem','errei / fiz asneira','bebi água'],a:1,e:'Meter água = fazer asneira.'},
{k:'mc',q:'«Ando às aranhas com este exercício.»',o:['estou confuso','estou com medo','acabei'],a:0,e:'= estou confuso, não sei o que fazer.'}
]},
{id:'c1-ao90', lv:'C1', t:'Acordo Ortográfico de 1990', tag:'Ortografia',
b:`<p>Em Portugal, o AO90 aplica-se no sistema educativo desde o ano letivo de 2011-2012 (Resolução do Conselho de Ministros n.º 8/2011).</p>
<ul><li><b>Consoantes não pronunciadas</b> desaparecem: ação, ótimo, direção, atual, coleção. Mantêm-se quando se pronunciam: pacto, facto (em Portugal), ficção.</li>
<li><b>Minúsculas</b> nos meses e estações: janeiro, primavera.</li>
<li><b>Acentos</b>: deixam de se acentuar <i>voo, enjoo, leem, veem, creem</i> e <i>para</i> (verbo). Mantêm-se <i>pôr</i> (verbo) e <i>pôde</i> (pretérito).</li>
<li><b>Hífen</b>: perde-se em locuções como <i>fim de semana, dia a dia</i>; junta-se em <i>autoestrada, antirrugas</i>.</li></ul>`,
ex:[
{k:'mc',q:'Grafia segundo o AO90:',o:['acção','ação'],a:1,e:'O «c» não se pronuncia: ação.'},
{k:'mc',q:'Grafia segundo o AO90:',o:['fim-de-semana','fim de semana'],a:1,e:'Locução sem hífen.'},
{k:'mc',q:'Grafia segundo o AO90:',o:['Eles lêem','Eles leem'],a:1,e:'leem, sem acento.'},
{k:'mc',q:'Qual mantém o acento?',o:['pára (verbo)','pôr (verbo)','vôo'],a:1,e:'pôr mantém o acento.'}
]},
{id:'c1-falsosamigos', lv:'C1', t:'Falsos amigos', tag:'Vocabulário',
b:`<table class="stack"><thead><tr><th>Palavra</th><th>Significa</th><th>Não confundir com</th></tr></thead><tbody>
<tr><td>puxar</td><td>pull (trazer para si)</td><td>push = empurrar</td></tr>
<tr><td>atualmente</td><td>currently, nowadays</td><td>actually = na verdade</td></tr>
<tr><td>pretender</td><td>tencionar, querer</td><td>pretend = fingir</td></tr>
<tr><td>assistir a</td><td>ver, estar presente</td><td>assist = ajudar</td></tr>
<tr><td>livraria</td><td>loja de livros</td><td>library = biblioteca</td></tr>
<tr><td>constipado</td><td>com uma constipação (resfriado)</td><td>constipated</td></tr>
<tr><td>esquisito</td><td>estranho</td><td>esp. «exquisito» = delicioso</td></tr>
<tr><td>propina</td><td>valor pago à universidade</td><td>esp. «propina» = gorjeta</td></tr>
<tr><td>embaraçada</td><td>envergonhada, atrapalhada</td><td>esp. «embarazada» = grávida</td></tr></tbody></table>`,
ex:[
{k:'mc',q:'Na porta está escrito «Puxe». O que fazes?',o:['empurro a porta','puxo a porta para mim'],a:1,e:'Puxar = pull.'},
{k:'mc',q:'«Atualmente vivo em Oeiras.» significa:',o:['Na verdade vivo…','Hoje em dia vivo…'],a:1,e:'atualmente = currently.'},
{k:'mc',q:'Onde se pede um livro emprestado?',o:['na livraria','na biblioteca'],a:1,e:'A biblioteca empresta; a livraria vende.'}
]},
{id:'c1-argumentar', lv:'C1', t:'Escrever um texto de opinião', tag:'Escrita',
b:`<ol><li><b>Introdução</b>: apresenta o tema e a tua <b>tese</b> (a tua posição).</li>
<li><b>Desenvolvimento</b>: dois ou três <b>argumentos</b>, cada um num parágrafo, com <b>exemplos</b> ou dados.</li>
<li><b>Contra-argumento</b>: refere uma opinião contrária e responde-lhe (<i>É certo que…; no entanto…</i>).</li>
<li><b>Conclusão</b>: retoma a tese e termina com uma ideia forte.</li></ol>
<p>Expressões úteis: <i>Na minha opinião… · Em primeiro lugar… · Além disso… · Por exemplo… · Por outro lado… · Em suma…</i></p>
<p class="note">Revê sempre: concordância, acentos, pontuação e repetição de palavras.</p>`,
ex:[
{k:'mc',q:'Onde se apresenta a tese?',o:['Na introdução','Só na conclusão','No título'],a:0,e:'A tese apresenta-se na introdução e retoma-se na conclusão.'},
{k:'mc',q:'«É certo que…; no entanto…» serve para:',o:['exemplificar','refutar um contra-argumento','concluir'],a:1,e:'Reconhece e responde a uma opinião contrária.'}
]}
];

/* Vocabulário: [palavra em PT-PT, gloss EN] */
const V = [
{id:'zero-primeiras-palavras',t:'Primeiras palavras',lv:'N0',w:[['olá','hello'],['bom dia','good morning'],['por favor','please'],['sim','yes'],['não','no'],['o livro','book'],['o lápis','pencil'],['a caneta','pen'],['a professora','teacher'],['a escola','school']]},
{id:'escola',t:'Escola',lv:'A1',w:[['a sala de aula','classroom'],['o caderno','notebook'],['o lápis','pencil'],['a borracha','eraser'],['o estojo','pencil case'],['a mochila','school bag'],['o quadro','board'],['a biblioteca','library'],['o recreio','break / playground'],['o horário','timetable'],['o teste','test'],['os trabalhos de casa','homework'],['o professor bibliotecário','teacher librarian'],['a cantina','canteen']]},
{id:'familia',t:'Família',lv:'A1',w:[['a mãe','mother'],['o pai','father'],['os pais','parents'],['o irmão','brother'],['a irmã','sister'],['o avô','grandfather'],['a avó','grandmother'],['o tio','uncle'],['a tia','aunt'],['o primo','cousin (m.)'],['a prima','cousin (f.)'],['o filho','son'],['a filha','daughter']]},
{id:'casa',t:'Casa',lv:'A1',w:[['a cozinha','kitchen'],['a sala','living room'],['o quarto','bedroom'],['a casa de banho','bathroom'],['a varanda','balcony'],['o frigorífico','fridge'],['o fogão','stove'],['a cama','bed'],['o armário','cupboard / wardrobe'],['a janela','window'],['a porta','door'],['a chave','key']]},
{id:'comida',t:'Comida e bebida',lv:'A1',w:[['o pequeno-almoço','breakfast'],['o almoço','lunch'],['o lanche','afternoon snack'],['o jantar','dinner'],['o pão','bread'],['o queijo','cheese'],['o fiambre','ham'],['o sumo','juice'],['o leite','milk'],['a sopa','soup'],['o peixe','fish'],['a carne','meat'],['a fruta','fruit'],['o gelado','ice cream'],['a pastelaria','pastry shop / café']]},
{id:'cidade',t:'Cidade e transportes',lv:'A2',w:[['o autocarro','bus'],['o comboio','train'],['o metro','underground'],['o elétrico','tram'],['a paragem','bus stop'],['a estação','station'],['a passadeira','pedestrian crossing'],['o semáforo','traffic light'],['a farmácia','pharmacy'],['o centro de saúde','health centre'],['a câmara municipal','town hall'],['a junta de freguesia','parish council'],['o passe','travel pass']]},
{id:'tempo',t:'Tempo e estações',lv:'A2',w:[['a primavera','spring'],['o verão','summer'],['o outono','autumn'],['o inverno','winter'],['está calor','it is hot'],['está frio','it is cold'],['está a chover','it is raining'],['o guarda-chuva','umbrella'],['o vento','wind'],['a nuvem','cloud'],['o sol','sun'],['a trovoada','thunderstorm']]},
{id:'corpo',t:'Corpo e saúde',lv:'A2',w:[['a cabeça','head'],['o braço','arm'],['a perna','leg'],['a mão','hand'],['o pé','foot'],['a barriga','belly'],['as costas','back'],['dói-me a cabeça','I have a headache'],['estou constipado','I have a cold'],['a febre','fever'],['o médico de família','family doctor'],['a receita','prescription']]},
{id:'tecnologia',t:'Tecnologia',lv:'B1',w:[['o telemóvel','mobile phone'],['o ecrã','screen'],['o rato','computer mouse'],['o teclado','keyboard'],['o portátil','laptop'],['a palavra-passe','password'],['o ficheiro','file'],['guardar','to save'],['descarregar','to download'],['a ligação','connection / link'],['a rede','network'],['carregar a bateria','to charge the battery']]},
{id:'emocoes',t:'Emoções e personalidade',lv:'B1',w:[['contente','happy'],['triste','sad'],['zangado','angry'],['preocupado','worried'],['envergonhado','embarrassed / shy'],['orgulhoso','proud'],['ansioso','anxious'],['simpático','friendly'],['teimoso','stubborn'],['trabalhador','hard-working'],['ter saudades','to miss someone / something'],['estar farto','to be fed up']]},
{id:'profissoes',t:'Profissões e trabalho',lv:'B1',w:[['o enfermeiro','nurse'],['o canalizador','plumber'],['o eletricista','electrician'],['o advogado','lawyer'],['o engenheiro','engineer'],['o empregado de mesa','waiter'],['o rececionista','receptionist'],['o currículo','CV'],['a entrevista','interview'],['o salário','salary'],['as férias','holidays'],['o contrato','contract']]},
{id:'sociedade',t:'Sociedade e cidadania',lv:'B2',w:[['a cidadania','citizenship'],['o direito','right'],['o dever','duty'],['a igualdade','equality'],['a sustentabilidade','sustainability'],['a reciclagem','recycling'],['o voluntariado','volunteering'],['a desinformação','disinformation'],['a sondagem','opinion poll'],['a manifestação','demonstration'],['o desafio','challenge'],['a inclusão','inclusion']]},
{id:'academico',t:'Linguagem académica',lv:'C1',w:[['a hipótese','hypothesis'],['a fundamentação','justification'],['a conclusão','conclusion'],['o pressuposto','assumption'],['a fonte','source'],['a citação','quotation'],['a síntese','summary'],['o argumento','argument'],['o contra-argumento','counterargument'],['salientar','to highlight'],['inferir','to infer'],['refutar','to refute']]}
];

/* Leituras originais */
const R = [
{id:'r-n0',lv:'N0',t:'Na escola',x:`Olá. Eu sou a Lina. Esta é a minha escola. Aqui está a sala. Este é o livro. Esta é a professora. Bom dia!`,
q:[{q:'Como se chama a aluna?',o:['Lina','Ana','Iryna'],a:0},{q:'O que está na sala?',o:['um livro','um comboio','uma praia'],a:0},{q:'Que saudação aparece no fim?',o:['Boa noite!','Bom dia!','Adeus!'],a:1}]},
{id:'r-a1',lv:'A1',t:'A Iryna',x:`Olá! Chamo-me Iryna e tenho treze anos. Sou da Ucrânia, mas agora moro em Oeiras, com a minha mãe e o meu irmão mais novo. Ando no 8.º ano. A minha escola é grande e tem uma biblioteca muito bonita. Gosto de ler e de desenhar. Ao fim de semana, passeio na praia com a minha família. Ainda não falo bem português, mas estudo todos os dias.`,
q:[{q:'De onde é a Iryna?',o:['de Portugal','da Ucrânia','do Brasil'],a:1},{q:'Com quem mora?',o:['com a mãe e o irmão','com os avós','sozinha'],a:0},{q:'O que faz ao fim de semana?',o:['estuda na escola','passeia na praia','joga futebol'],a:1}]},
{id:'r-a2',lv:'A2',t:'Um sábado diferente',x:`No sábado passado, acordei cedo porque fui com a turma ao Oceanário de Lisboa. Apanhámos o comboio às nove horas e chegámos às dez. Vimos tubarões, pinguins e uma lontra muito engraçada. Ao almoço, comemos sanduíches no jardim. Quando era pequeno, no meu país, também visitava aquários com o meu pai, mas este era muito maior. À tarde estava cansado, mas muito contente.`,
q:[{q:'Como foram a Lisboa?',o:['de autocarro','de comboio','de carro'],a:1},{q:'Onde almoçaram?',o:['num restaurante','no jardim','no comboio'],a:1},{q:'O que fazia o narrador quando era pequeno?',o:['visitava aquários','ia à praia','jogava à bola'],a:0}]},
{id:'r-b1',lv:'B1',t:'A biblioteca da escola',x:`A biblioteca escolar é muito mais do que um lugar com livros. É um espaço onde os alunos podem estudar, fazer pesquisas, usar computadores e participar em clubes de leitura. O professor bibliotecário ajuda a encontrar informação fiável e a distinguir notícias verdadeiras de falsas. Para os alunos que chegaram há pouco tempo a Portugal, a biblioteca pode ser um lugar de acolhimento: há livros noutras línguas, dicionários e atividades em que todos participam. É importante que cada aluno conheça este espaço logo no início do ano.`,
q:[{q:'Segundo o texto, a biblioteca escolar é…',o:['só um depósito de livros','um espaço de estudo, pesquisa e participação','uma sala de computadores'],a:1},{q:'Quem ajuda a encontrar informação fiável?',o:['o diretor','o professor bibliotecário','os pais'],a:1},{q:'Porque é que a biblioteca é importante para os alunos recém-chegados?',o:['porque tem livros noutras línguas e atividades de acolhimento','porque é obrigatória','porque não tem regras'],a:0}]},
{id:'r-b2',lv:'B2',t:'Ecrãs e leitura',x:`Discute-se muito se os jovens leem menos por causa dos ecrãs. É certo que passam muitas horas no telemóvel; no entanto, isso não significa que não leiam. Leem mensagens, publicações e legendas, embora essa leitura seja geralmente rápida e fragmentada. O desafio está em equilibrar estas práticas com a leitura prolongada, que exige concentração e desenvolve o vocabulário e o pensamento crítico. Se as escolas e as famílias criarem momentos regulares de leitura, os jovens terão mais oportunidades de descobrir o prazer de um livro.`,
q:[{q:'Qual é a posição do texto?',o:['Os jovens não leem nada.','Os jovens leem, mas de forma fragmentada; é preciso equilibrar.','Os ecrãs devem ser proibidos.'],a:1},{q:'«No entanto» introduz uma ideia de…',o:['oposição','consequência','exemplo'],a:0},{q:'Que tempo verbal aparece em «Se as escolas… criarem»?',o:['futuro do conjuntivo','presente do indicativo','infinitivo impessoal'],a:0}]},
{id:'r-c1',lv:'C1',t:'Língua e pertença',x:`Aprender uma língua num país novo não é apenas adquirir vocabulário e regras gramaticais. É também negociar uma identidade: quem fala uma segunda língua transporta consigo a primeira, com as suas memórias e formas de ver o mundo. Longe de ser um obstáculo, esse repertório plurilingue constitui um recurso, porquanto permite comparar estruturas, estabelecer pontes e compreender que cada língua recorta a realidade à sua maneira. Caberá à escola valorizar estas línguas de origem, sem prejuízo do domínio do português, condição essencial para o sucesso escolar e para a participação plena na sociedade.`,
q:[{q:'Para o autor, a língua materna dos alunos é…',o:['um obstáculo','um recurso','irrelevante'],a:1},{q:'«Porquanto» tem valor…',o:['causal','temporal','concessivo'],a:0},{q:'A expressão «sem prejuízo de» significa…',o:['sem prejudicar / mantendo','por causa de','em vez de'],a:0}]}
];

/* Ditados */
const D = {
N0:['Olá. Bom dia.','Chamo-me Lina.','Não percebo.','Pode repetir, por favor?','Este é o livro.'],

A1:['Chamo-me Ana e tenho doze anos.','A escola fica perto da estação.','Hoje está muito frio.','Gosto de ler livros na biblioteca.','O meu irmão é alto.','Posso ir à casa de banho?'],
A2:['Ontem fomos ao cinema com os nossos amigos.','Quando era pequena, vivia numa aldeia.','Estou a fazer os trabalhos de casa.','Não fales tão alto, por favor.','A minha mãe trabalha num hospital.'],
B1:['Espero que tenhas um ótimo fim de semana.','Tenho estudado muito para o exame.','O livro foi escrito por uma autora angolana.','A cidade onde nasci fica longe do mar.'],
B2:['Se tivesse mais tempo, leria todos os dias.','Quando chegares a casa, envia-me uma mensagem.','É importante protegermos o ambiente.','Embora estivesse cansado, continuou a trabalhar.'],
C1:['Quando cheguei, a reunião já tinha começado.','Não obstante as dificuldades, o projeto foi concluído.','Caberá a cada um de nós contribuir para uma sociedade mais justa.']
};

/* Teste de posicionamento (orientativo) */
const P = [
{lv:'A1',q:'Eu ___ estudante.',o:['sou','estou','tenho'],a:0},
{lv:'A1',q:'Ela ___ catorze anos.',o:['é','tem','está'],a:1},
{lv:'A1',q:'Vou ___ escola.',o:['na','à','da'],a:1},
{lv:'A2',q:'Ontem nós ___ ao cinema.',o:['vamos','fomos','íamos'],a:1},
{lv:'A2',q:'Quando era criança, ___ muito.',o:['brinquei','brincava','brinco'],a:1},
{lv:'A2',q:'Norma europeia:',o:['Eu te ajudo.','Eu ajudo-te.','Eu ajudo te.'],a:1},
{lv:'B1',q:'Espero que tu ___ bem.',o:['estás','estejas','estarás'],a:1},
{lv:'B1',q:'Ultimamente ___ muito.',o:['tem chovido','choveu ontem','chovia amanhã'],a:0},
{lv:'B1',q:'A rapariga com ___ falei é simpática.',o:['que','quem','cujo'],a:1},
{lv:'B2',q:'Se eu ___ tempo, viajaria.',o:['tenho','tivesse','tiver'],a:1},
{lv:'B2',q:'Quando ___ a casa, telefona-me.',o:['chegas','chegares','chegasses'],a:1},
{lv:'B2',q:'É importante (nós) ___ cedo.',o:['chegarmos','chegamos','chegemos'],a:0},
{lv:'C1',q:'«Pagar o pato» significa:',o:['comprar comida','sofrer as consequências do que outro fez','pagar a conta'],a:1},
{lv:'C1',q:'Quando cheguei, o filme já ___.',o:['começou','tinha começado','começava'],a:1},
{lv:'C1',q:'(formal) «Eu dar-lhe-ei a resposta» é um exemplo de…',o:['próclise','ênclise','mesóclise'],a:2}
];
return {LV,L,V,R,D,P};
})();
