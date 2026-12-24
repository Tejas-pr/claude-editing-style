#!/usr/bin/env python3
"""Records the voice with VoxCPM2 (open weights, Apache-2.0) on this computer. The voice is made from a description; it copies
no real person. Set up once:  python3.11 -m venv v && v/bin/pip install voxcpm "torch==2.8.*" soundfile
1.  v/bin/python make-voice.py design           three drafts, <out>/draft-1.wav to draft-3.wav. Let the user pick one
2.  v/bin/python make-voice.py say 1            all lines in the voice of draft 1, as v1.wav, v2.wav ...
    v/bin/python make-voice.py say 1 4 9        only lines 4 and 9 (set SEED=23 for another take)
Runs on the processor: about 30-60 s a line. On a 16 GB Mac the graphics chip needs 12 GB for this model and is far slower."""
import os, sys, soundfile as sf, torch
from voxcpm import VoxCPM
OUT = os.environ.get('OUT', 'audio-src/ledger'); SEED = int(os.environ.get('SEED', 11)); os.makedirs(OUT, exist_ok=True)
VOICES = ['A man in his forties, deep warm calm voice, documentary film narrator, slow confident pace, close to the microphone',
          'A woman in her thirties, low warm voice, cinematic trailer narrator, calm and certain, close to the microphone',
          'An Indian man in his thirties, warm deep voice, clear light Indian English accent, documentary narrator, calm and confident']
HOW = 'calm, deep, confident documentary narrator'
# Write names the way they sound: "Saifuu" is "Sigh-foo" here.
LINES = ['Money never stops moving.',
         'From something we counted, to something we printed, to something we just tap.',
         'And for thousands of years, we wrote it down. On clay. In ledgers. On the back of a receipt.',
         'But paying got faster. Writing it down never did.',
         'Sigh-foo changes that. Type an amount. Tap a reason. Saved.',
         'At the counter. On the way home. Before you forget.',
         'Every day. Every rupee. All in one place.',
         'And it all stays on your phone.',
         'Sigh-foo. Know where your money went.']
mode, rest = sys.argv[1], sys.argv[2:]
m = VoxCPM.from_pretrained('openbmb/VoxCPM2', load_denoiser=False, device='cpu', optimize=False)
def say(text, name, **kw):
    torch.manual_seed(SEED); w = m.generate(text=text, cfg_value=2.0, inference_timesteps=10, **kw)
    sf.write(f'{OUT}/{name}.wav', w, m.tts_model.sample_rate); print(name, round(len(w) / m.tts_model.sample_rate, 2), 's', flush=True)
if mode == 'design':
    for i, v in enumerate(VOICES, 1): say(f'({v}){LINES[0]} {LINES[1]}', f'draft-{i}')
else:
    for i, l in enumerate(LINES, 1):
        if not rest[1:] or str(i) in rest[1:]: say(f'({HOW}){l}', f'v{i}', reference_wav_path=f'{OUT}/draft-{rest[0]}.wav')
