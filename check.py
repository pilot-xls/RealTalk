# Verifica o leitor em Chromium com o ficheiro final, sem acesso ao microfone ou serviços externos.
from playwright.sync_api import sync_playwright
from pathlib import Path
import time
with sync_playwright() as pl:
 b=pl.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--disable-dev-shm-usage'])
 for name,width,height in [('desk',1370,940),('mob',390,844),('tiny',320,720),('tablet',870,970)]:
  p=b.new_page(viewport={'width':width,'height':height})
  p.set_default_timeout(5000)
  p.on('pageerror',lambda e: print('ERROR',e))
  p.on('console',lambda msg:print(msg.text[:130]) if msg.type=='error' else None)
  p.route('**/*',lambda route:route.continue_() if '127.0.0.1' in route.request.url else route.abort())
  before=time.monotonic()
  requests=[]
  p.on('request',lambda r:requests.append(r.url))
  p.goto('http://127.0.0.1:8153/#the-last-flight-home')
  p.screenshot(path='pro/'+name+'-start.png')
  p.wait_for_selector('#roll:enabled',timeout=4000)
  assert not any('voice-worker.js' in x or 'huggingface.co' in x or 'audios.js' in x for x in requests),requests
  print(name,p.evaluate('[film.muted, !!film.room, film.track.duration,film.track.readyState]'))
  assert p.evaluate('film.muted && !film.room && film.track.duration>235 && film.track.duration<238')
  assert p.evaluate('document.documentElement.scrollWidth')==width
  print(name,'ready',round(time.monotonic()-before,2),'width',p.evaluate('document.documentElement.scrollWidth'))
  # A página acaba no texto. O acesso às cenas e a interpretação mantêm-se no topo.
  assert p.locator('.join').count()==0
  if width<=850:
   assert not p.locator('.sections').is_visible()
   p.click('.sceneMenu')
   assert p.locator('dialog[open] [data-chapter]').count()==3
   p.keyboard.press('Escape')
   assert not p.locator('dialog').is_visible()
   assert p.evaluate('film.at===0 && !film.active')
   p.click('.sceneMenu')
   p.click('dialog [data-chapter="1"]')
   p.wait_for_selector('#reading14 .spoken')
   assert not p.locator('dialog').is_visible()
   p.click('#roll')
   p.click('.begin') if p.locator('.begin').is_visible() else p.locator('#seekTime').press('Home')
  else:
   assert p.locator('.sections').is_visible()
  p.click('#roll')
  p.wait_for_selector('.spoken',timeout=4000)
  p.screenshot(path='pro/'+name+'.png')
  print(p.locator('.spoken').text_content(),p.locator('.lit').text_content())
  p.wait_for_selector('.lit .spoken')
  if name=='desk':
   p.click('#w0-3')
   assert 'chuvosa' in p.inner_text('#translationOne')
   saved=p.evaluate('film.track.currentTime')
   assert p.evaluate('film.track.paused')
   p.get_by_role('button',name='Fechar',exact=True).click()
   p.wait_for_function('!film.track.paused && film.active && film.track.currentTime > '+str(saved))
   resumed=p.evaluate('film.track.currentTime')
   print('Pausa e retoma', saved, resumed)
   assert saved<resumed<saved+1
   p.click('#room')
   assert p.evaluate('film.room && film.room.volume<=0.5')
   p.click('[data-chapter="1"]')
   p.wait_for_selector('#reading14 .spoken')
   p.click('#ptBtn')
   p.click('button[aria-label="Aumentar texto"]')
   p.click('button[aria-label="Mudar tema"]')
   p.wait_for_timeout(450)
   p.screenshot(path='pro/night.png')
   p.select_option('.deck select',value='1.25')
   assert p.evaluate('film.track.playbackRate==1.25')
   p.click('#roll')
   p.get_by_role('button',name='02 Interpretar').click();p.click('text=Ir à próxima fala')
   p.click('text=Ouvir a deixa')
   p.wait_for_timeout(500)
   print('Clip',p.evaluate('player?.currentTime'))
  else:
   p.click('button[aria-label="Aumentar texto"]')
   p.click('#ptBtn')
   p.locator('#seekTime').press('End')
   print('Estado ao saltar para o fim',p.evaluate('[film.at,film.track.currentTime,film.finished,film.track.duration]'))
   p.wait_for_function('film.finished')
   p.click('#roll')
   p.wait_for_selector('#reading0 .spoken')
   p.get_by_role('button',name='02 Interpretar').click()
   p.wait_for_selector('text=Agora és o Tom')
  p.close()
 b.close()

# Verifica também a versão pública num perfil novo. A medição inclui navegação e transferência.
with sync_playwright() as pl:
 b=pl.chromium.launch(executable_path='/usr/bin/google-chrome')
 p=b.new_page(viewport={'width':390,'height':844})
 p.set_default_timeout(20000)
 requests=[]
 p.on('request',lambda r:requests.append(r.url))
 start=time.monotonic()
 p.goto('https://pilot-xls.github.io/RealTalk/#the-last-flight-home')
 p.wait_for_selector('#roll:enabled')
 print('Pages ready',round(time.monotonic()-start,2))
 assert p.evaluate('film.track.duration>235 && film.track.duration<238 && film.muted')
 assert any(x.endswith('/flight.mp3') for x in requests)
 assert not any('voice-worker.js' in x or 'huggingface.co' in x for x in requests)
 p.click('#roll')
 p.wait_for_selector('.lit .spoken')
 p.screenshot(path='pro/pages.png')
 p.click('#w0-3')
 assert 'chuvosa' in p.inner_text('#translationOne')
 p.get_by_role('button',name='Fechar',exact=True).click()
 p.wait_for_selector('#phrase0-1.lit .spoken')
 print('Pages sincronização, áudio e tradução verificados')
 b.close()
