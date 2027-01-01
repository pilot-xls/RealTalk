
// Ícones vetoriais locais. Cada desenho representa a ação do respetivo botão.
const icons={
 pause:'M7 5V19M17 5V19',
 taxi:'M4 10L6 5H18L20 10M3 19V12Q3 10 5 10H19Q21 10 21 12V19H3ZM7 14H8M16 14H17M10 5V2H14V5M5 19V21M19 19V21',
 hotel:'M3 20V4M3 15H21V20M4 12H20V15M11 12V7H18Q21 7 21 10V14M6 9H8V11H6Z',
 shirt:'M9 3Q12 8 15 3L22 7L19 12L17 11V21H7V11L5 12L2 7Z',
 cart:'M2 4H5L8 16H19L22 7H6M10 20H11M17 20H18',
 train:'M5 15V6Q5 3 12 3Q19 3 19 6V15Q19 18 16 18H8Q5 18 5 15ZM5 11H19M12 4V11M8 14V15M16 14V15M8 18L5 21M16 18L19 21',
 translate:'M2 5H14M8 2V5M5 8Q7 13 12 15M12 5Q11 12 3 16M12 21L17 9L22 21M14 17H20',
 home:'M3 10 12 3 21 10V20H15V14H9V20H3Z',grid:'M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z',
 book:'M12 6Q8 3 2 5V20Q8 18 12 21Q16 18 22 20V5Q16 3 12 6V21',chart:'M4 20V11M11 20V4M18 20V8',moon:'M20 14A9 9 0 0 1 10 3A9.2 9.2 0 1 0 20 14Z',sun:'M17 12A5 5 0 1 1 7 12A5 5 0 1 1 17 12M12 1V3M12 21V23M1 12H3M21 12H23M4 4L6 6M18 18L20 20M20 4L18 6M6 18L4 20',
 mic:'M9 5A3 3 0 0 1 15 5V12A3 3 0 0 1 9 12ZM5 11V12A7 7 0 0 0 19 12V11M12 19V22M9 22H15',
 play:'M6 4Q6 2 8 3L21 11Q22 12 21 13L8 21Q6 22 6 20Z',stop:'M5 5H19V19H5Z',save:'M6 3H18Q19 3 19 4V21L12 16L5 21V4Q5 3 6 3Z',
 chat:'M11 17H8L3 20V6Q3 3 6 3H17Q20 3 20 6V8M12 10H20Q22 10 22 12V21L19 19H12Q10 19 10 17V12Q10 10 12 10Z',
 head:'M3 17V12A9 9 0 0 1 21 12V17M3 14H7V21H5Q3 21 3 19ZM21 14H17V21H19Q21 21 21 19Z',
 speaker:'M3 9H7L12 5V19L7 15H3ZM16 9Q19 12 16 15M19 6Q25 12 19 18',
 sparkle:'M10 3Q10 11 2 12Q10 13 10 21Q11 13 18 12Q11 11 10 3ZM19 2V8M16 5H22',
 close:'M6 6L18 18M6 18L18 6',check:'M4 12L9 17L20 6',back:'M15 5L8 12L15 19',edit:'M15 5L19 9M3 21L8 20L21 7Q22 6 20 4Q18 2 17 3L4 16Z',plus:'M4 12H20M12 4V20',
 info:'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M12 11V17M12 7V7.5',trash:'M3 6H21M6 6L7 21H17L18 6M9 6V3H15V6M10 10V17M14 10V17',
 plane:'M3 11L4 9L11 10L18 3Q23 1 21 6L14 13L15 20L13 21L10 15L6 18L4 17L7 13Z',users:'M13 8A4 4 0 1 1 5 8A4 4 0 1 1 13 8M2 21V19Q2 15 9 15Q16 15 16 19V21M17 4Q23 8 17 12M18 15Q22 16 22 20',
 food:'M4 3V9Q7 14 10 9V3M7 3V21M19 21V3Q13 6 15 14H19',radio:'M3 17V12A9 9 0 0 1 21 12V17M3 14H7V19H3ZM21 14H17V19H21V14M19 19Q18 22 12 21'}
function ic(i){return `<svg viewBox="0 0 24 24" fill="${['play','stop'].includes(i)?'currentColor':'none'}" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[i]}"/></svg>`}
// Abrevia a leitura do DOM e protege o texto escrito pelo utilizador antes de o mostrar.
const $=id=>document.getElementById(id)
const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const list=cases.flatMap(s=>s.lessons),times=['Passado','Presente','Futuro'],modes=['Escrito','Ouvido','Falado']
const findLesson=id=>id===flight.id?flight:list.find(x=>x.id===id)
const db={engine:'kokoro',cast:['bf_emma','bm_george'],translate:false,voices:['',''],counts:{},done:[],favorites:[],words:[],extra:[],rate:1,dark:false,last:null}
try{Object.assign(db,JSON.parse(localStorage.getItem('realtalk.v1:'+new URL('.',location.href).pathname)))}catch{}
// Guarda apenas o progresso e preferências neste navegador.
function persist(){try{localStorage.setItem('realtalk.v1:'+new URL('.',location.href).pathname,JSON.stringify(db))}catch{notify('Os dados só ficam disponíveis nesta sessão.')}}
let timer
function notify(txt){clearTimeout(timer);$('toast').textContent=txt;timer=setTimeout(()=>$('toast').textContent='',3000)}
const bar=$('bar'),main=$('main'),modal=$('modal')
let page='home',filter='Todos',scene=cases[0],time=1,current,mode=0,revealed=false,focusWord='',focusLine=1
const nav=[['home','Início','home'],['scenes','Cenários','grid'],['book','Caderno','book'],['records','Gravações','mic'],['stats','Progresso','chart']]
function header(){
 document.body.classList.toggle('dark',db.dark);document.body.classList.toggle('hidePT',!db.translate)
 bar.innerHTML=`<button class="brand" onclick="go('home')"><svg viewBox="0 0 40 40"><path fill="#6948e9" d="M4 16Q4 3 19 3H23Q37 3 37 18V21Q37 34 22 34H15L6 39L7 29Q4 26 4 20Z"/><path d="M11 17V21M16 13V25M21 9V28M26 14V23M31 17V20" stroke="white" stroke-width="2.8" stroke-linecap="round"/></svg>RealTalk</button>
 <nav>${nav.map(([key,label,icon])=>`<button onclick="go('${key}')" class="${page===key||(page==='story'&&key==='home')||(['scene','practice','talk'].includes(page)&&key==='scenes')?'on':''}">${ic(icon)}${label}</button>`).join('')}</nav>
 <div class="account"><button class="round" aria-label="Mudar tema" onclick="db.dark=!db.dark;persist();header()">${ic(db.dark?'sun':'moon')}</button><button class="avatar" aria-label="Preferências" onclick="settings()">F</button></div>`
}
function popup(title,body){modal.innerHTML=`<div class="stack"><div class="row"><h2>${title}</h2><button class="round" aria-label="Fechar" onclick="modal.close()">${ic('close')}</button></div>${body}</div>`;if(!modal.open)modal.showModal();modal.scrollTop=0}
modal.addEventListener('click',e=>{if(e.target===modal&&e.clientX>0)modal.close()})
function settings(){if(film?.rec||film?.busy)return
 if(film){
  filmPause()
  // Confere se houve uma alteração de voz ao fechar as preferências.
  if(!modal.open)modal.addEventListener('close',()=>{if(film?.step===0)filmDraw()},{once:true})
 }
 popup('Preferências',`${translationButton()}<h3>Vozes em inglês</h3>${engineOptions()}<div id="voiceList" class="stack">${voiceOptions()}</div><small id="voiceNote">${engineStatus()}</small><p>Velocidade do áudio</p>${speedButtons()}<button class="border" onclick="db.dark=!db.dark;persist();header();settings()">${ic(db.dark?'sun':'moon')}Usar modo ${db.dark?'claro':'escuro'}</button><small>O progresso, o caderno e as gravações ficam neste navegador.</small>`)}
function speedButtons(){return `<div class="tabs">${[.75,1,1.25].map(x=>`<button class="tab ${db.rate===x?'on':''}" onclick="db.rate=${x};persist();if(player)player.playbackRate=db.rate;filmRate();this.parentNode.outerHTML=speedButtons()">${String(x).replace('.',',')}×</button>`).join('')}</div>`}
// O histórico do navegador permite voltar ao cenário depois de abrir uma conversa.
function go(p,arg='',replace=false){
 if(recording||pending){notify('Termina primeiro a gravação.');return}
 if(modal.open)modal.close()
 if(film)filmLeave()
 if(chat)leaveTalk();stopAudio();page=p
 if(p==='scene'){scene=cases[arg.i];time=arg.t}
 if(p==='practice'){
 lineOverrides.clear();current=findLesson(arg.id);scene=cases[current.scene];time=current.time;mode=arg.mode||0
 revealed=false;focusWord=arg.word||'';focusLine=arg.line??current.targetLine??1
 db.last={id:current.id,mode};persist()
 }
 if(p==='home'||p==='scenes')filter='Todos'
 if(!replace)history.pushState({p,arg},'',p==='story'?episodeURL:'#'+p+(p==='practice'?'-'+arg.id:''))
 header();({home:home,story:()=>filmOpen(arg),scenes:catalogue,book:notebook,records:recordList,stats:stats,scene:selectTime,practice:practice,talk:()=>beginChat(arg.id)})[p]()
 window.scrollTo(0,0)
}
window.onpopstate=e=>{if(recording){finish();}const {p='home',arg=''}=e.state||{};go(p,arg,true)}
function openScene(i,t=1){go('scene',{i,t})}
function lesson(id,m=0){go('practice',{id,mode:m})}
const lessons=s=>s.lessons.filter(l=>l.generated||l.idx<9||db.extra.includes(l.id))
const completed=l=>modes.filter((_,m)=>db.done.includes(l.id+':'+m)).length
function progress(s){
 const ls=lessons(s),n=ls.reduce((a,l)=>a+completed(l),0),pct=Math.round(100*n/(ls.length*3))
 return `<span class="meter row"><span class="track"><i style="width:${pct}%"></i></span>${pct}%</span>`
}
// A história abre a página. O acesso à última conversa curta mantém-se logo abaixo.
function home(){
 const last=db.last&&findLesson(db.last.id)
 main.innerHTML=filmCover()+`
 ${last?`<button class="item continueOld" onclick="lesson('${last.id}',${db.last.mode})">${ic('play')}<span class="grow">Continuar · ${last.name}<small>${cases[last.scene].name} · ${modes[db.last.mode]}</small></span></button>`:''}
 <div class="row section"><h2>Explorar cenários</h2><div class="filters" id="filters"></div></div><div class="grid" id="cards"></div>`
 cards()
}
function catalogue(){
 main.innerHTML=`<h1>Cenários</h1><div class="row section"><input id="search" type="search" aria-label="Pesquisar cenários" placeholder="Pesquisar cenários ou conversas" style="max-width:400px" oninput="cards()"><div class="filters" id="filters"></div></div><div class="grid" id="cards"></div>`
 cards()
}
function empty(icon,title,desc){return `<div class="panel empty">${ic(icon)}<h3>${title}</h3><p>${desc}</p><button class="primary" onclick="go('scenes')">Explorar cenários</button></div>`}
function toggleFavorite(i){db.favorites=db.favorites.includes(i)?db.favorites.filter(n=>n!==i):[...db.favorites,i];persist();cards()}
const norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
function cards(){
 $('filters').innerHTML=['Todos','Dia a dia','Aviação','Guardados'].map(k=>`<button class="${filter===k?'on':''}" onclick="filter='${k}';cards()">${k==='Guardados'?ic('save'):''}${k}</button>`).join('')
 const q=norm($('search')?.value.trim()||'')
 const matches=cases.filter(s=>({'Todos':true,'Dia a dia':s.category!=='Aviação','Aviação':s.category==='Aviação','Guardados':db.favorites.includes(s.id)})[filter]&&norm([s.name,s.category,s.heading,...lessons(s).map(l=>l.name)].join(' ')).includes(q))
 $('cards').innerHTML=matches.map(s=>{
 const saved=db.favorites.includes(s.id)
 return `<article class="card"><button class="cover" onclick="openScene(${s.id})"><img src="view${s.id}.webp" alt=""><span class="info"><b>${s.name}</b><span class="meta">${ic('chat')}${lessons(s).length} conversas</span>${progress(s)}</span></button><button class="saved ${saved?'on':''}" aria-pressed="${saved}" aria-label="${saved?'Remover dos guardados':'Guardar'} — ${s.name}" onclick="toggleFavorite(${s.id})">${ic('save')}</button></article>`}).join('')||empty('save',q?'Sem resultados':'Ainda não guardaste cenários',q?'Experimenta outra pesquisa.':'Usa o marcador no canto de cada ilustração.')
}
// As fontes distinguem os factos de cada caso das falas criadas para fins pedagógicos.
function source(i){const s=cases[i];popup('O caso real',`<p>${s.fact}</p><p class="muted">As falas são adaptações para treino e podem explorar respostas alternativas. A fonte documenta o acontecimento original.</p><a target="_blank" rel="noopener noreferrer" href="${s.url}">${s.source}</a>`)}
function sourceBtn(){return `<button class="source" onclick="source(${scene.id})">${ic('info')}Ver caso real e fonte</button>`}
function back(text,action){return `<button class="crumb" onclick="${action}">${ic('back')}${text}</button>`}
function selectTime(){
 const ls=lessons(scene).filter(l=>l.time===time)
 main.innerHTML=`${back('Cenários',"go('scenes')")}<div class="stage">
 <article class="aside card"><img src="view${scene.id}.webp" alt=""><div class="panel stack"><h2>${scene.name}</h2><p>${scene.heading}</p>${sourceBtn()}${chatLink(ls[0],"Conversar · "+times[time])}${progress(scene)}</div></article>
 <section class="stack"><div class="tabs">${times.map((t,i)=>`<button class="tab ${time===i?'on':''}" onclick="time=${i};selectTime();history.replaceState({p:'scene',arg:{i:scene.id,t:time}},'')">${t}</button>`).join('')}</div>
 ${ls.length>6?`<button class="border violet" onclick="addExtra()">${ic("plus")}Gerar outra conversa</button>`:""}
 ${ls.map((l,i)=>`<button class="item" onclick="lesson('${l.id}')"><span class="number">${completed(l)===3?ic('check'):i+1}</span><span class="grow">${l.name}<small>${l.role} · ${completed(l)} de 3 atividades</small></span>${ic('play')}</button>`).join('')}
 <button class="border violet" onclick="addExtra()">${ic("plus")}Gerar outra conversa</button><small>Novas combinações de falas adaptadas ao mesmo caso real.</small></section></div>`
}

function playBtn(id,k){return `<button class="round violet" aria-label="Ouvir frase ${k+1}" onclick="playClip('${id}',${k},this)">${ic('speaker')}</button>`}
// Extrai as palavras em inglês, mantendo contrações e pontuação no diálogo.
const tokens=terms
// Uma exceção afeta apenas a fala selecionada na conversa atual.
const lineOverrides=new Map()
function showLine(k){return lineOverrides.get(k)??db.translate}
function toggleLine(k){
 const visible=!showLine(k)
 if(visible===db.translate)lineOverrides.delete(k)
 else lineOverrides.set(k,visible)
 const button=$('lineToggle'+k)
 $('linePT'+k).hidden=!visible
 button.setAttribute('aria-expanded',String(visible))
 button.innerHTML=ic('translate')+(visible?'Ocultar tradução':'Traduzir frase')
}
function lineHTML(line,k,sourceId=current.id,sourceIndex=k){
 let n=0
 const sentence=line.en.replace(wordPattern,w=>`<button class="word ${w===focusWord?'highlight':''}" onclick="wordBox(${sourceIndex},${n++},-1,'${sourceId}')">${w}</button>`)
 const visible=showLine(k)
 return `<div class="msg ${k%2?'me':''}"><div class="speaker">${k%2?'Tu':current.role}</div>
 <p lang="en">${sentence}</p><small id="linePT${k}" lang="pt-PT" ${visible?'':'hidden'}>${line.pt}</small>
 <div class="lineTools"><button onclick="playClip('${sourceId}',${sourceIndex},this)" aria-label="Ouvir frase ${k+1}">${ic('speaker')}Ouvir frase</button>
 <button id="lineToggle${k}" aria-controls="linePT${k}" aria-expanded="${visible}" onclick="toggleLine(${k})">${ic('translate')}${visible?'Ocultar tradução':'Traduzir frase'}</button></div></div>`
}
function drawLines(){
 $('lines').innerHTML=mode===1&&!revealed?`<div class="empty">${ic('head')}<h3>Ouve primeiro</h3><p>O diálogo fica oculto para poderes treinar a compreensão oral.</p><button class="border" onclick="revealed=true;drawLines()">Mostrar diálogo</button></div>`:`
 <div class="row flex"><span></span>${mode===1?'<button class="source" onclick="revealed=false;drawLines()">Ocultar diálogo</button>':''}</div>
 ${current.lines.map(lineHTML).join('')}<small>Toca numa palavra em inglês para a guardar no caderno.</small>`
}
function practice(){
 stopAudio()
 main.innerHTML=`${back(scene.name,`openScene(${scene.id},${time})`)}
 <div class="row flex"><h1>${current.name}</h1>${sourceBtn()}</div>
 <p class="muted" style="margin-top:8px">${times[time]} · ${scene.name} · Diálogo adaptado</p>
 <div class="study" style="margin-top:24px">
 <section class="panel stack"><div class="row"><h3>Conversa</h3><button class="primary" onclick="playClip('${current.id}',0,this,true)">${ic('play')}Ouvir tudo</button></div>
 <div class="row flex">${translationButton()}<button class="source" onclick="settings()">${ic("speaker")}Vozes</button></div><small class="engineStatus" role="status">${compactStatus()}</small><div id="lines" class="stack"></div></section>
 <div class="stack"><section class="panel stack" id="training"></section>${chatLink(current,"Conversar com a personagem")}<button class="border violet" onclick="addExtra()">${ic("plus")}Gerar outra conversa · ${times[time]}</button></div></div>`
 drawLines();training()
}
function switchMode(m){
 if(recording||pending){notify('Termina a gravação antes de mudar de modo.');return}
 stopAudio();mode=m;db.last.mode=m;persist();revealed=false;drawLines();training()
}
function success(){
 if(!focusWord&&!db.done.includes(current.id+':'+mode)){db.done.push(current.id+':'+mode);persist()}
 const next=modes.map((_,i)=>i).find(i=>!db.done.includes(current.id+':'+i)&&i!==mode)
 $('result').innerHTML=`<strong class="good">${ic('check')} ${mode===2?'Gravação concluída':'Resposta certa!'}</strong>
 ${focusWord?`<button class="primary" onclick="go('book')">Voltar ao caderno</button>`:next===undefined?`<button class="primary" onclick="openScene(${scene.id},${time})">Escolher outra conversa</button>`:`<button class="primary" onclick="switchMode(${next})">Praticar · ${modes[next]}</button>`}`
}
function checkAnswer(value){
 const target=focusWord||current.target
 if(value.trim().toLowerCase().replaceAll('’',"'")===target.toLowerCase()){success();if(mode===1){revealed=true;drawLines()}}
 else $('result').innerHTML=`<span class="danger">Tenta novamente. ${mode===0?'A palavra começa por «'+target[0]+'».':'Ouve novamente a frase.'}</span>${playBtn(current.id,focusLine)}`
}
// Mantém o contexto original nos exercícios de escrita e de reconhecimento auditivo.
function training(){
 const k=focusLine,pair=current.lines[k],target=focusWord||current.target
 let hidden=false
 let wordIndex=0
 const gap=pair.en.replace(wordPattern,w=>{
 const pos=wordIndex++
 if(hidden||keyFor(w)!==keyFor(target))return `<button class="word" onclick="wordBox(${k},${pos})">${w}</button>`
 hidden=true;return '<span class="answer">…</span>'
 })
 const choices=[...new Set([target,...scene.lessons.slice(0,12).map(l=>l.target).filter(w=>keyFor(w)!==keyFor(target))])].slice(0,3).sort((a,b)=>a.localeCompare(b))
 $('training').innerHTML=`<div class="tabs">${modes.map((m,i)=>`<button class="tab ${mode===i?'on':''}" onclick="switchMode(${i})">${ic(['edit','head','mic'][i])}${m}</button>`).join('')}</div>
 ${focusWord?'<div class="label">Revisão do caderno</div>':''}
 ${mode===0?`<h3>Completa a frase</h3><div class="exercise"><b lang="en">${gap}</b><p class="muted pt">${pair.pt}</p></div>
 <form class="stack" onsubmit="event.preventDefault();checkAnswer($('answer').value)"><input lang="en" id="answer" aria-label="Palavra em falta" placeholder="Escreve a palavra em inglês" autocomplete="off" autocapitalize="off" spellcheck="false" required><button class="primary">Verificar resposta</button></form>`:
 mode===1?`<h3>Que palavra ouves?</h3><p>Ouve a frase e escolhe a palavra que falta.</p><div class="row exercise"><b lang="en">${gap}</b>${playBtn(current.id,k)}</div><div class="actions">${choices.map(w=>`<button class="border" onclick="checkAnswer(this.textContent)">${w}</button>`).join('')}</div><small>Velocidade do áudio</small>${speedButtons()}`:
 `<h3>Grava a tua voz</h3><p>Ouve a frase e repete-a em voz alta. Compara as duas versões.</p>
 <div class="row exercise"><b lang="en">${pair.en.replace(wordPattern,((pos=0)=>w=>`<button class="word" onclick="wordBox(${k},${pos++})">${w}</button>`)())}</b>${playBtn(current.id,k)}</div>
 <button class="primary" id="mic" onclick="recording?finish():startRecording()">${ic('mic')}Gravar a minha voz</button>
 <small id="micInfo">Até 60 segundos. A gravação fica apenas neste navegador.</small><div class="stack" id="take"></div>`}
 <div id="result" class="stack" aria-live="polite"></div>`
 if(mode===2)lastRecording(current.id,k)
}
// Mostra as conversas que incluem esta palavra.
function review(i){
 const w=db.words[i]
 if(w.id===flight.id)return studyFlight(i)
 // Procura exemplos já verificados, sem inventar ocorrências para os tempos em falta.
 const matches=cases.flatMap(lessons).map(l=>({l,k:l.lines.findIndex(p=>tokens(p.en).some(t=>keyFor(t)===keyFor(w.word)))})).filter(x=>x.k!==-1)
 popup('Praticar «'+w.word+'»',`<small>Conversas disponíveis com esta palavra. Escolhe uma para praticar a escrita, o ouvido ou a fala.</small>`+
 times.map((t,idx)=>`<strong>${t}</strong>`+(matches.filter(x=>x.l.time===idx).map(({l,k})=>`<button class="item" onclick="go('practice',{id:'${l.id}',word:db.words[${i}].word,line:${l.id===w.id?w.k:k}})"><span class="grow">${l.name}<small>${cases[l.scene].name}</small></span>${ic('play')}</button>`).join('')||'<small>Sem ocorrências neste tempo.</small>')).join(''))
}
function removeWord(i){popup('Remover palavra?',`<p>Vais remover «${db.words[i].word}» e a respetiva nota.</p><button class="border danger" onclick="db.words.splice(${i},1);persist();modal.close();notebook()">Remover do caderno</button>`)}
function notebook(){
 main.innerHTML=`<div class="stack"><h1>O meu caderno</h1><p class="muted">Palavras guardadas no contexto da conversa.</p>${translationButton()}
 ${db.words.map((w,i)=>{
 if(w.id===flight.id)return flightEntry(w,i)
 const l=findLesson(w.id),p=l.lines[w.k]
 return `<article class="panel entry"><div><small>${cases[l.scene].name} · ${times[l.time]}</small><h2><button class="word" onclick="wordBox(${w.k},0,${i})">${w.word}</button></h2><small class="pt">${dictionary[keyFor(w.word)]||""}</small><p>${p.en} ${playBtn(l.id,w.k)}</p><p class="muted pt">${p.pt}</p>${w.note?`<p>${safe(w.note)}</p>`:''}</div><div class="actions"><button class="primary" onclick="review(${i})">Praticar</button><button class="round" aria-label="Editar nota" onclick="wordBox(${w.k},0,${i})">${ic('edit')}</button><button class="round" aria-label="Remover" onclick="removeWord(${i})">${ic('trash')}</button></div></article>`}).join('')||empty('book','O teu caderno está vazio','Toca numa palavra em inglês durante uma conversa para a guardar aqui.')}</div>`
}


// Guarda gravações em IndexedDB, com memória temporária se o armazenamento estiver indisponível.
let clips=[],clipDB=null,recTimer
const ready=new Promise(resolve=>{
 try{
 const req=indexedDB.open('RealTalkVoice:'+new URL('.',location.href).pathname,1)
 req.onupgradeneeded=()=>req.result.createObjectStore('voice',{keyPath:'stamp'})
 req.onsuccess=()=>{clipDB=req.result;const read=clipDB.transaction('voice').objectStore('voice').getAll()
 read.onsuccess=()=>{clips=read.result.reverse();resolve()};read.onerror=()=>resolve()}
 req.onerror=()=>resolve()
 }catch{resolve()}
})
function storeVoice(row,remove=false){
 try{
 const tx=clipDB.transaction('voice','readwrite'),store=tx.objectStore('voice')
 if(remove)store.delete(row.stamp);else store.put(row)
 tx.onabort=()=>notify('A alteração à gravação só fica nesta sessão.')
 }catch{notify('A alteração à gravação só fica nesta sessão.')}
}
function playback(c){if(!c.url)c.url=URL.createObjectURL(c.file);return `<audio controls preload="metadata" onplay="stopAudio()" src="${c.url}"></audio>`}
async function lastRecording(id,k){await ready;const c=clips.find(v=>v.id===id&&v.k===k);if(c&&$('take')&&id===current.id)$('take').innerHTML='Última gravação'+playback(c)}
async function startRecording(){
 if(pending||recording)return
 stopAudio();document.querySelectorAll('audio').forEach(el=>el.pause())
 const button=$('mic'),msg=$('micInfo'),id=current.id,k=focusLine
 if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){msg.textContent='Este navegador não permite gravação. Abre a aplicação no Safari ou Chrome e permite o microfone.';return}
 let stream;pending=true;button.disabled=true;msg.textContent='A aguardar acesso ao microfone…'
 try{
 stream=await navigator.mediaDevices.getUserMedia({audio:true})
 if(!button.isConnected){stream.getTracks().forEach(t=>t.stop());return}
 const rec=new MediaRecorder(stream),chunks=[]
 rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
 rec.onstop=async()=>{
 clearInterval(recTimer);stream.getTracks().forEach(t=>t.stop());recording=null
 button.innerHTML=ic('mic')+'Gravar novamente';button.style.background=''
 if(!chunks.length){msg.textContent='Não recebemos áudio. Tenta novamente.';return}
 const c={stamp:Date.now(),id,k,file:new Blob(chunks,{type:rec.mimeType||chunks[0].type})}
 await ready;clips.unshift(c);storeVoice(c)
 if(button.isConnected){msg.textContent='Ouve a gravação e compara-a com a frase em inglês.';lastRecording(id,k);success()}
 }
 rec.start();recording=rec;button.innerHTML=ic('stop')+'Parar gravação';button.style.background='#b42e4c'
 let sec=0;msg.textContent='A gravar…';recTimer=setInterval(()=>{msg.textContent='A gravar · '+(++sec)+' s';if(sec>=60)finish()},1000)
 }catch{if(stream)stream.getTracks().forEach(t=>t.stop());msg.textContent='Sem acesso ao microfone. Verifica as permissões do navegador e tenta novamente.'}
 finally{pending=false;button.disabled=false}
}
function finish(){if(recording?.state==='recording')recording.stop()}
// Interrompe sempre o microfone ao sair da página, mesmo quando o navegador a conserva.
window.addEventListener('pagehide',()=>{if(film){filmPause();filmStopRec(film)}finish();stopAudio()})
function eraseClip(stamp){popup('Apagar gravação?',`<p>Esta ação é permanente.</p><button class="border danger" id="deleteAudio">Apagar</button>`)
 $('deleteAudio').onclick=()=>{const c=clips.find(r=>r.stamp===stamp);storeVoice(c,true);URL.revokeObjectURL(c.url);clips=clips.filter(r=>r!==c);modal.close();recordList()}}
async function recordList(){
 await ready;if(page!=='records')return
 main.innerHTML=`<div class="stack"><h1>Gravações</h1><p class="muted">Ouve a tua voz e compara-a com a frase de referência. Os ficheiros ficam neste navegador.</p>${clips.map(c=>{
 const l=findLesson(c.id)
 return `<article class="panel stack"><div class="row"><strong>${l.name}</strong><button class="round" onclick="eraseClip(${c.stamp})" aria-label="Apagar gravação">${ic('trash')}</button></div><small>${new Date(c.stamp).toLocaleString('pt-PT')} · ${cases[l.scene].name}</small><div>${l.lines[c.k].en} ${playBtn(c.id,c.k)}</div>${playback(c)}</article>`}).join('')||empty('mic','Ainda não tens gravações','Escolhe o modo Falado numa conversa e grava a tua primeira resposta.')}</div>`
}
// Os totais refletem exercícios concluídos, sem atribuir classificações à pronúncia.
function stats(){
 const ls=cases.flatMap(lessons)
 main.innerHTML=`<div class="stack"><h1>O teu progresso</h1><p class="muted">Uma conversa fica concluída quando praticas os três modos.</p><div class="actions violet">${ic("chat")} Sessões com personagens concluídas · ${db.sessions||0}</div>
 ${db.flight?`<button class="item" onclick="go('story',{phase:2})">The Last Flight Home · ${db.flight.answers.filter(Boolean).length} de 8 falas · ${db.flight.heard?'História ouvida':'Escuta em curso'}</button>`:''}
 <div class="stats">${[[ls.filter(l=>completed(l)===3).length,'Conversas'],[db.done.length,'Atividades'],[db.words.length,'Palavras']].map(([n,k])=>`<div class="panel"><b>${n}</b>${k}</div>`).join('')}</div>
 ${cases.map(s=>`<button class="item" onclick="openScene(${s.id})"><span class="number">${ic(s.icon)}</span><span class="grow">${s.name}<small>${lessons(s).reduce((a,l)=>a+completed(l),0)} de ${lessons(s).length*3} atividades</small>${progress(s)}</span></button>`).join('')}<small>Os resultados ficam guardados neste navegador.</small></div>`
}
// Aplica a preferência de tradução sem apagar a resposta em curso, o som ou a gravação.
function translationButton(){return `<button class="source ptToggle" aria-pressed="${db.translate}" onclick="toggleTranslations()">${db.translate?'Ocultar':'Mostrar'} todas as traduções</button>`}
function toggleTranslations(){
 db.translate=!db.translate;lineOverrides.clear();persist();if(page==='practice')drawLines();if(page==='talk'&&chat){if(!chat.finished){chatLines();$('talkHint').innerHTML=displayTurn(chat.turn*2+1)}else document.querySelectorAll('.summaryTalk .msg').forEach((el,i)=>el.outerHTML=displayTurn(i*2+1))}
 document.body.classList.toggle('hidePT',!db.translate)
 document.querySelectorAll('.ptToggle').forEach(el=>{el.textContent=(db.translate?'Ocultar':'Mostrar')+' todas as traduções';el.setAttribute('aria-pressed',String(db.translate))})
}
// Traduzir uma palavra nunca altera a preferência de tradução do resto da conversa.
let activeExamples=[]
function hearWord(i,button){
 const line=activeExamples[i]
 speakRows([line],i===0?1:0,button,'example'+i)
}
function wordBox(k,n,index=-1,sourceId=null){
 const entry=db.words[index],l=entry?findLesson(entry.id):sourceId?findLesson(sourceId):current,pair=l.lines[k],word=entry?.word||terms(pair.en)[n],key=keyFor(word)
 const found=db.words.findIndex(v=>keyFor(v.word)===key&&v.id===l.id&&k===v.k)
 const label=dictionary[key],specific=l===flight?flightWords[key]||'':keyFor(l.target)===key&&l.meaning?l.meaning:''
 const selected=(examples.get(key)||[]).filter(p=>p.en!==pair.en)
 activeExamples=[{en:word},...selected.slice(0,2)]
 stopAudio()
 popup(word,`<div class="actions"><button class="border" onclick="hearWord(0,this)">${ic('speaker')}Ouvir palavra</button><button class="border" id="translateOne" aria-expanded="false" onclick="toggleOne()">${ic('book')}Traduzir</button></div>
 <div class="exercise" id="translationOne" hidden><strong>${specific||label}</strong>${specific&&specific!==label?`<p class="muted">${label}</p>`:''}<p>${pair.pt}</p></div>
 <div class="row"><strong lang="en">${pair.en}</strong>${playBtn(l.id,k)}</div>
 <button id="wordSave" class="primary">${ic('save')}${found===-1?'Guardar no caderno':'Guardar alterações'}</button>
 <h3>Outros exemplos</h3>${activeExamples.slice(1).map((p,i)=>`<div class="row"><div><p lang="en">${p.en.replace(wordPattern,w=>keyFor(w)===key?'<strong class="violet">'+w+'</strong>':w)}</p><p class="muted singleTranslation" hidden>${p.pt}</p></div><button class="round violet" aria-label="Ouvir exemplo ${i+1}" onclick="hearWord(${i+1},this)">${ic('speaker')}</button></div>`).join('')}
 <label>Nota pessoal<textarea rows="2" id="note" placeholder="Escreve aqui as tuas notas…">${safe(db.words[found]?.note||'')}</textarea></label>
 ${found!==-1?`<button class="border" onclick="review(${found})">Praticar esta palavra</button>`:''}
 <small>${l===flight?flight.name:cases[l.scene].name+' · '+times[l.time]}</small><small class="engineStatus" role="status">${compactStatus()}</small>`)
 // No episódio a tradução é a primeira informação a consultar.
 if(l===flight&&$('translationOne').hidden)toggleOne()
 $('wordSave').onclick=()=>{
 const item={id:l.id,k,word,note:$('note').value.trim()}
 if(found<0)db.words.unshift(item);else db.words[found]=item
 persist();modal.close();if(page==='book')notebook();notify('Guardado no caderno.')
 }
}
function toggleOne(){
 const show=$('translationOne').hidden
 $('translationOne').hidden=!show
 document.querySelectorAll('.singleTranslation').forEach(el=>el.hidden=!show)
 $('translateOne').textContent=show?'Ocultar tradução':'Traduzir'
 $('translateOne').setAttribute('aria-expanded',String(show))
}
// Regista novas variantes sem duplicar o texto na memória persistente.
function hydrate(s,t,n){
 const l=variant(s,t,n)
 cases[s].lessons.push(l);list.push(l);return l
}
function addExtra(){
 if(recording||pending){notify('Termina primeiro a gravação.');return}
 const s=scene.id,t=time,bonus=scene.lessons[9+t]
 let l=bonus
 if(!db.extra.includes(bonus.id))db.extra.push(bonus.id)
 else {
 const key=s*3+t
 const n=db.counts[key]||0
 l=hydrate(s,t,n);db.counts[key]=n+1
 }
 persist();lesson(l.id)
}


// Restaura primeiro os diálogos já criados para manter válidos os favoritos, notas e gravações.
cases.forEach((s,i)=>times.forEach((_,t)=>{
 const count=db.counts[3*i+t]||0
 for(let n=0;n<count;n++)hydrate(i,t,n)
}))
// Atualiza a lista quando o sistema terminar de disponibilizar as vozes instaladas.
modal.addEventListener('close',()=>{if(playing.startsWith('test')||playing.startsWith('example'))stopAudio()})
synth?.addEventListener?.('voiceschanged',refreshVoices)
refreshVoices()
// Um endereço estável permite partilhar o episódio sem mudar o endereço das restantes páginas.
const openFilm=location.hash===episodeURL
history.replaceState({p:openFilm?'story':'home'},'',location.pathname+(openFilm?episodeURL:''))
go(openFilm?'story':'home','',true)
window.addEventListener('hashchange',()=>{if(location.hash===episodeURL&&page!=='story')go('story','',true)})
