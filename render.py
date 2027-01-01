"""Cria uma faixa de voz e os tempos das frases do guião público, sem usar gravações pessoais."""
import json, re, wave
from pathlib import Path
import numpy as np
from kokoro import KPipeline
import torch

# Atribui ao narrador, Tom, Sarah e Grace as quatro vozes habituais do episódio.
torch.set_num_threads(2)
voices = ['am_michael', 'bm_george', 'bf_emma', 'af_sarah']
pipes = {lang: KPipeline(lang_code=lang, repo_id='hexgrad/Kokoro-82M', device='cpu') for lang in 'ab'}
rows = Path('episode.js').read_text().split('const flightScript = `')[1].split('`')[0].strip().splitlines()
rate = 24000
marks = []
with wave.open('flight.wav', 'wb') as out:
    # Mantém uma base temporal única para todos os intervenientes.
    out.setparams((1, 2, rate, 0, 'NONE', 'not compressed'))
    for row in rows:
        if row.startswith('#'):
            continue
        actor, english, *_ = row.split('|')
        voice = voices[int(actor)]
        times = []
        marks.append(times)
        for sentence in english.split(' / '):
            # Gera cada frase separadamente para obter fronteiras exatas no leitor.
            results = list(pipes[voice[0]](sentence, voice=voice, speed=1.0))
            samples = np.concatenate([r.audio.detach().cpu().numpy().reshape(-1) for r in results])
            assert len(samples) > 1200 and np.isfinite(samples).all()
            # Aproxima o volume das quatro personagens e evita picos digitais.
            rms = np.sqrt(np.mean(samples**2))
            samples *= min(0.126 / max(0.0001, rms), 0.93 / max(abs(samples)))
            start = out.tell() / rate
            entry = {'start': round(start, 4), 'end': round(start + len(samples)/rate, 4)}
            if len(results) == 1:
                # Guarda referências de palavra quando fornecidas pelo sintetizador.
                entry['tokens'] = [[t.text, round(t.start_ts, 4), round(t.end_ts, 4)] for t in (getattr(results[0],'tokens',None) or []) if getattr(t,'start_ts',None) is not None and getattr(t,'end_ts',None) is not None]
            times.append(entry)
            out.writeframes((samples * 32767).astype('<i2').tobytes())
            out.writeframes(bytes(2*int(rate * (0.25 if sentence==english.split(' / ')[-1] else 0.09))))
        print('Passagem', len(marks), flush=True)
assert len(marks)==36
Path('marks.json').write_text(json.dumps(marks,ensure_ascii=False))
