// O registo está limitado à pasta onde a aplicação está instalada.
if ('serviceWorker' in navigator && window.isSecureContext) {
  window.addEventListener('load', async () => {
    try {
      // Procura atualizações do código local sem depender da cache HTTP do navegador.
      await navigator.serviceWorker.register('./sw.js', {scope:'./', updateViaCache:'none'})
    } catch (error) {
      // Uma falha da cache não deve impedir a prática com ligação à Internet.
      console.warn('O modo sem ligação não está disponível.', error)
    }
  })
}
