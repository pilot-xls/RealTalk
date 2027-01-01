
// O motor do dispositivo dá prioridade a vozes de inglês de maior qualidade.
const synth=window.speechSynthesis
let voices=[],utterance=null,epoch=0,player=null,playing='',recording=null,pending=false,voiceTimeout
function score(v){
 const name=v.name.toLowerCase()
 return (/natural|neural|premium|enhanced|aprimorad|melhorad/.test(name)?100:/google|siri/.test(name)?72:/samantha|daniel|karen|serena|ava|zoe|allison/.test(name)?50:0)+
 (!v.localService?25:0)+(/en[-_]GB/i.test(v.lang)?8:/en[-_]US/i.test(v.lang)?7:0)-
 (/espeak|compact|eloquence|whisper|zarvox|trinoids|bells|bad news|good news|boing|bubbles|jester|reed |organ |grandma|grandpa/.test(name)?200:0)
}
function refreshVoices(){
 voices=(synth?.getVoices?.()||[]).filter(v=>/^en(?:[-_]|$)/i.test(v.lang)).sort((a,b)=>score(b)-score(a))
 // Ativa a alternativa apenas depois de o dispositivo anunciar uma voz inglesa.
 if(typeof filmLoading==='function')filmLoading()
 if($('voiceList')&&modal.open)$('voiceList').innerHTML=voiceOptions()
}
function chosen(k){
 const selected=voices.find(v=>v.voiceURI===db.voices[k%2])
 if(selected)return selected
 if(k%2===0)return voices[0]
 const primary=chosen(0)
 return voices.find(v=>v!==primary&&v.lang===primary?.lang&&score(v)>score(primary)-32)||voices.find(v=>v!==primary&&score(v)>=0)||primary
}
// A pré-escuta permite comparar vozes nas preferências antes de abrir o treino.
function voiceOptions(){
 if(db.engine==='kokoro')return castOptions()
 return [0,1].map(k=>`<label class="stack">${k?'A tua personagem':'Interlocutor'}<select onchange="db.voices[${k}]=this.value;persist();stopAudio();previewVoice(${k},null)"><option value="">Automática · ${safe(voices[k]?.name||voices[0]?.name||'Inglês')}</option>${voices.map(v=>`<option value="${safe(v.voiceURI)}" ${db.voices[k]===v.voiceURI?'selected':''}>${safe(v.name)} (${safe(v.lang)})</option>`).join('')}</select></label>
 <button class="border" onclick="previewVoice(${k},this)">${ic('speaker')}Testar voz ${k+1}</button>`).join('')
}
function previewVoice(k,button){speakRows([{en:k?"I'd like to check on my suitcase, please.":"Good morning! How can I help you today?"}],k,button,'test'+k)}
// Uma sessão de som é invalidada ao parar, mudar de conversa ou abrir o gravador.
function stopAudio(){
 epoch++;clearTimeout(voiceTimeout);haltKokoro()
 if(utterance){utterance.onend=utterance.onerror=null;utterance=null;synth?.cancel()}
 if(player){player.pause();player.onended=player.onerror=null;player=null}
 document.querySelectorAll('[data-playing]').forEach(el=>{el.innerHTML=el.dataset.playing;delete el.dataset.playing})
 playing=''
}
function voiceError(){
 stopAudio()
 const explanation='Não foi possível reproduzir esta fala. Ativa uma voz inglesa no dispositivo ou escolhe outra voz nas preferências.'
 if(modal.open&&$('voiceNote'))$('voiceNote').textContent=explanation
 else if(modal.open&&modal.querySelector('.engineStatus'))modal.querySelector('.engineStatus').textContent=explanation
 else notify(explanation)
}
// Carrega os clipes de recurso uma vez, sem atrasar o arranque do episódio.
let oldAudio
function fallbackAudio(){
 if(typeof audiosRealTalk!=='undefined')return Promise.resolve()
 if(!oldAudio)oldAudio=new Promise((resolve,reject)=>{
  const el=document.createElement('script')
  el.src='audios.js';el.onload=resolve;el.onerror=()=>{oldAudio=null;reject()}
  document.head.appendChild(el)
 })
 return oldAudio
}
// Os ficheiros anteriores só são usados se não for possível ler a fala original.
function speakRows(rows,first,button,key,all=false,clipId=null){
 const active=playing===key
 stopAudio();if(active||recording||pending)return
 document.querySelectorAll('audio').forEach(el=>el.pause())
 playing=key
 const ticket=epoch
 if(button){button.dataset.playing=button.innerHTML;button.innerHTML=ic('stop')+(all?'Parar':'')}
 function playAt(pos){
 if(epoch!==ticket)return
 const k=first+pos
 let settled=false
 function advance(){
 if(epoch!==ticket||settled)return
 settled=true;clearTimeout(voiceTimeout);utterance=null
 if(pos+1<rows.length)setTimeout(()=>playAt(pos+1),215)
 else stopAudio()
 }
 async function fallback(){
 if(epoch!==ticket||settled)return
 clearTimeout(voiceTimeout)
 if(utterance){utterance.onend=utterance.onerror=null;utterance=null;synth.cancel()}
 if(!clipId){voiceError();return}
 // Usa a gravação local correspondente quando o sintetizador não está disponível.
 if(typeof audiosRealTalk==='undefined'){
  try{await fallbackAudio()}catch{if(epoch===ticket)voiceError();return}
  if(epoch!==ticket||settled)return
 }
 player=new Audio(audiosRealTalk[clipId+'-'+k])
 player.playbackRate=db.rate;player.onended=advance
 player.play().catch(()=>{if(epoch===ticket)voiceError()})
 }
 // O dispositivo continua disponível quando o modelo não pode ser carregado.
 if(db.engine==='kokoro'&&localTTS.state!=='failed'){
  playKokoro(rows,pos,first,ticket,advance,device)
 }else device()
 function device(){
 if(epoch!==ticket||settled)return
 if(!synth||!window.SpeechSynthesisUtterance){fallback();return}
 try{
 const voice=chosen(k)
 const u=utterance=new window.SpeechSynthesisUtterance(rows[pos].en)
 if(voice)u.voice=voice
 u.lang=voice?.lang||'en-GB';u.rate=db.rate
 u.onend=advance;u.onerror=fallback
 u.onstart=()=>{if(epoch===ticket)clearTimeout(voiceTimeout)}
 voiceTimeout=setTimeout(fallback,9000)
 synth.resume();synth.speak(u)
 }catch{fallback()}
 }
 }
 playAt(0)
}
function playClip(id,i,button,all=false){
 if(id===flight.id){filmOne(i);return}
 const l=findLesson(id)
 speakRows(all?l.lines.slice(i):[l.lines[i]],i,button,id+':'+i+all,all,l.generated||l.scene>=4?null:id)
}

