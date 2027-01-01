
// As escolhas para as duas personagens são independentes das vozes do sistema.
const voiceLabels={bf_emma:'Emma · Reino Unido',bm_george:'George · Reino Unido',af_sarah:'Sarah · EUA',am_michael:'Michael · EUA'}
const localTTS={context:null,worker:null,source:null,state:'idle',serial:0,waiting:new Map(),cache:new Map(),progress:''}
function compactStatus(){
 if(db.engine!=='kokoro')return 'Vozes do dispositivo'
 switch(localTTS.state){
 case 'loading':return 'A carregar o Kokoro… '+localTTS.progress
 case 'busy':return 'Kokoro · A preparar a voz…'
 case 'failed':return 'Kokoro indisponível. A usar o áudio alternativo.'
 case 'ready':return 'Kokoro · '+db.cast.map(v=>voiceLabels[v].split(' · ')[0]).join(' e ')
 default:return 'Kokoro · A primeira utilização requer Internet e pode demorar.'
 }
}
function engineStatus(){
 return db.engine==='kokoro'?compactStatus()+' O modelo é descarregado para o dispositivo na primeira utilização. Se falhar, volta a selecionar Kokoro para tentar de novo.':'A aplicação dá prioridade às vozes naturais disponíveis no teu dispositivo.'
}
function statusChanged(){
 // A transferência pode terminar enquanto se navega noutra área.
 if(typeof filmLoading==='function')filmLoading()
 document.querySelectorAll('.engineStatus').forEach(el=>{el.textContent=compactStatus()})
 if($('voiceNote')&&modal.open)$('voiceNote').textContent=engineStatus()
}
function engineOptions(){
 return `<div class="tabs">${['kokoro','device'].map(k=>`<button aria-pressed="${db.engine===k}" class="tab ${db.engine===k?'on':''}" onclick="setEngine('${k}')">${k==='kokoro'?'Kokoro':'Dispositivo'}</button>`).join('')}</div>`
}
function setEngine(key){
 stopAudio();db.engine=key
 if(key==='kokoro'&&localTTS.state==='failed')localTTS.state='idle'
 persist();settings();statusChanged()
}
function castOptions(){
 return [0,1].map(k=>`<label class="stack">${k?'A tua personagem':'Interlocutor'}<select onchange="db.cast[${k}]=this.value;persist();statusChanged();previewVoice(${k},null)">${Object.entries(voiceLabels).map(([v,label])=>`<option value="${v}" ${db.cast[k]===v?'selected':''}>${label}</option>`).join('')}</select></label><button class="border" onclick="previewVoice(${k},this)">${ic('speaker')}Testar voz ${k+1}</button>`).join('')
}
// Uma falha de descarga ou síntese desbloqueia todos os pedidos e ativa a alternativa.
function failKokoro(){
 const t=localTTS
 t.worker?.terminate();t.worker=null;t.state='failed';t.progress=''
 for(const p of t.waiting.values()){clearTimeout(p.timer);p.reject(Error('Voz indisponível'))}
 t.waiting.clear();t.cache.clear();statusChanged()
}
function receiveAudio({data}){
 const t=localTTS
 if(data.kind==='failure'){failKokoro();return}
 if(data.kind==='progress'){t.progress=data.percent+'%';statusChanged();return}
 if(data.kind==='ready'){t.state='busy';statusChanged();return}
 const request=t.waiting.get(data.id)
 if(!request)return
 try{
  const buf=t.context.createBuffer(1,data.samples.length,data.hz)
  buf.copyToChannel(data.samples,0)
  clearTimeout(request.timer);t.waiting.delete(data.id);request.resolve(buf)
  t.state=t.waiting.size?'busy':'ready';statusChanged()
 }catch{failKokoro()}
}
// A fila de reprodução reutiliza até 48 excertos na sessão, sem guardar áudio pessoal.
function getKokoro(text,voice,rate){
 const t=localTTS,key=JSON.stringify([text,voice,rate])
 if(t.cache.has(key))return t.cache.get(key)
 if(!t.worker){
  t.worker=new Worker('voice-worker.js',{type:'module'})
  t.worker.onmessage=receiveAudio;t.worker.onerror=failKokoro
  t.state='loading';t.progress=''
 }else if(t.state!=='loading')t.state='busy'
 statusChanged()
 const task=new Promise((resolve,reject)=>{
  const id=++t.serial
  const timer=setTimeout(failKokoro,t.state==='loading'||(typeof film!=='undefined'&&film?.preparing)?180000:45000)
  t.waiting.set(id,{timer,resolve,reject});t.worker.postMessage({id,voice,text,rate})
 })
 t.cache.set(key,task)
 if(t.cache.size>48)t.cache.delete(t.cache.keys().next().value)
 return task
}
function haltKokoro(){
 const t=localTTS
 if(t.source){t.source.onended=null;t.source.stop();t.source.disconnect();t.source=null}
}
// Abre o áudio no gesto do utilizador e verifica se o pedido ainda é atual após a síntese.
async function playKokoro(rows,pos,first,ticket,advance,device){
 const t=localTTS
 try{
  const AudioEngine=window.AudioContext||window.webkitAudioContext
  if(!t.context||t.context.state==='closed')t.context=new AudioEngine()
  const ctx=t.context
  if(ctx.state!=='running')await ctx.resume()
  if(ticket!==epoch)return
  const k=first+pos
  const buf=await getKokoro(rows[pos].en,db.cast[k%2],db.rate)
  if(ticket!==epoch)return
  const src=t.source=ctx.createBufferSource()
  src.buffer=buf;src.connect(ctx.destination)
  src.onended=()=>{src.disconnect();if(t.source===src)t.source=null;advance()}
  src.start()
  // Prepara a réplica da outra personagem durante a fala atual.
  if(rows[pos+1])getKokoro(rows[pos+1].en,db.cast[(k+1)%2],db.rate).catch(()=>{})
 }catch{
  if(ticket!==epoch)return
  if(t.state!=='failed')failKokoro()
  device()
 }
}

