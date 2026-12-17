"""Find how far a separately recorded voice track sits from the face cam's own audio.

Usage (needs numpy):
  python3 sync_audio.py <video-root> <voice-file in src-media>
Prints OFFSET: voice_time = facecam_time + OFFSET (seconds). Pass it to facecam_voice.py --offset.
Cross-correlates the two tracks' loudness envelopes at 100 Hz, so a clap helps but is not needed.
"""
import subprocess
import sys

import numpy as np

ROOT, VOICE = sys.argv[1], sys.argv[2]
SR = 8000


def env(path, seconds=240):
    raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', path, '-t', str(seconds), '-vn', '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True, check=True).stdout
    x = np.frombuffer(raw, dtype=np.int16).astype(np.float32)
    hop = SR // 100
    n = len(x) // hop
    e = np.log(np.sqrt((x[: n * hop].reshape(n, hop) ** 2).mean(axis=1)) + 1.0)
    return (e - e.mean()) / (e.std() + 1e-6)


a = env(f'{ROOT}/src-media/facecam.mov')
b = env(f'{ROOT}/src-media/{VOICE}')
n = 1 << int(np.ceil(np.log2(len(a) + len(b))))
corr = np.fft.irfft(np.fft.rfft(b, n) * np.conj(np.fft.rfft(a, n)), n)
lag = int(np.argmax(corr))
if lag > n // 2:
    lag -= n
print(f'OFFSET {lag / 100:.2f}  (voice_time = facecam_time + offset; match strength {corr.max() / min(len(a), len(b)):.2f}, above 0.3 is good)')
