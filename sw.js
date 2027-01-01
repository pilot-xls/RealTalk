// Atualiza a versão ao alterar os recursos locais para renovar a cache.
const versao = "3fa14f3b088078c37468"
const ficheiros = ["400Regular.woff","700Bold.woff","OFL.txt","app.js","audios.js","cases.js","dialogues.js","episode.js","expansion.js","flight.mp3","hero.webp","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","instalacao.js","kokoro.js","last-flight.webp","manifest.webmanifest","practice-chat.js","speech.js","style.css","terminal.mp3","view0.webp","view1.webp","view2.webp","view3.webp","view4.webp","view5.webp","view6.webp","view7.webp","view8.webp","view9.webp","vocabulary.js","voice-worker.js"]
// Limita a cache ao caminho desta instalação mesmo quando há outros projetos no domínio.
const raiz = self.registration.scope
const prefixo = 'RealTalk|' + raiz + '|'
const nome = prefixo + versao
const inicio = new URL('index.html', raiz).href
const recursos = new Set(ficheiros.map(f => new URL(f, raiz).href))

// Só disponibiliza uma nova versão se todos os recursos essenciais estiverem completos.
self.addEventListener('install', evento => {
  evento.waitUntil(caches.open(nome).then(cache =>
    cache.addAll([...recursos].map(url => new Request(url, {cache:'reload'}))))
    .then(() => self.skipWaiting()))
})
// Mantém as páginas abertas. O próximo carregamento já usa a nova versão completa.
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
