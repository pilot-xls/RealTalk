// Atualiza a versão ao alterar os recursos locais para renovar a cache.
const versao = "69b5ff825613713bcc24"
const ficheiros = ["index.html","style.css","manifest.webmanifest","icon.svg","hero.webp","OFL.txt","400Regular.woff","700Bold.woff","icon-180.png","icon-192.png","icon-512.png","app.js","cases.js","dialogues.js","expansion.js","vocabulary.js","instalacao.js","audios.js","kokoro.js","speech.js","practice-chat.js","voice-worker.js","view0.webp","view1.webp","view2.webp","view3.webp","view4.webp","view5.webp","view6.webp","view7.webp","view8.webp","view9.webp"]
// Limita a cache ao caminho desta instalação mesmo quando há outros projetos no domínio.
const raiz = self.registration.scope
const prefixo = 'RealTalk|' + raiz + '|'
const nome = prefixo + versao
const inicio = new URL('index.html', raiz).href
const recursos = new Set(ficheiros.map(f => new URL(f, raiz).href))

// Só disponibiliza uma nova versão se todos os recursos essenciais estiverem completos.
self.addEventListener('install', evento => {
  evento.waitUntil(caches.open(nome).then(cache =>
    cache.addAll([...recursos].map(url => new Request(url, {cache:'reload'})))))
})
// Permite que as sessões abertas acabem antes de apagar as versões anteriores.
self.addEventListener('activate', evento => {
  evento.waitUntil((async () => {
    const antigos = (await caches.keys()).filter(chave => chave.startsWith(prefixo) && chave !== nome)
    await Promise.all(antigos.map(chave => caches.delete(chave)))
    await self.clients.claim()
  })())
})
// Deixa gravações, pedidos externos, áudio parcial e modelos de voz a cargo do navegador.
self.addEventListener('fetch', evento => {
  const pedido = evento.request
  if (pedido.method !== 'GET' || pedido.headers.has('range')) return
  const url = new URL(pedido.url)
  url.search = ''
  url.hash = ''
  const chave = url.href === raiz ? inicio : url.href
  if (!recursos.has(chave)) return
  // Se o sistema tiver libertado a cache, permite a recuperação pela rede.
  evento.respondWith(caches.open(nome).then(async cache => (await cache.match(chave)) || fetch(pedido)))
})
