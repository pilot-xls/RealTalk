
// O modelo só é transferido quando se pede áudio. A execução fica fora da interface.
let model
async function getModel(){
 const {KokoroTTS}=await import('https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/dist/kokoro.web.js')
 return KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX',{
  device:'wasm',dtype:'q8',
  // Mostra o progresso da transferência do modelo principal, sem contar os ficheiros pequenos.
  progress_callback:p=>{
   if(p.status==='progress'&&p.file?.endsWith('.onnx')&&Number.isFinite(p.progress))
    self.postMessage({kind:'progress',percent:Math.round(p.progress)})
  }
 })
}
// Evita executar duas inferências simultâneas em dispositivos com pouca memória.
let queue=Promise.resolve()
self.onmessage=({data})=>{
 queue=queue.then(async()=>{
  const {id,voice,text,rate}=data
  try{
   if(!model){model=await getModel();self.postMessage({kind:'ready'})}
   const result=await model.generate(text,{voice,speed:rate})
   const samples=Float32Array.from(result.audio)
   if(!samples.length||!samples.every(Number.isFinite))throw Error('Áudio inválido')
   self.postMessage({kind:'clip',id,samples,hz:result.sampling_rate||24000},[samples.buffer])
  }catch{self.postMessage({kind:'failure',id})}
 })
}

