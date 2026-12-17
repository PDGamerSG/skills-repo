"""Make a placeholder narration with macOS `say`, so the video can be timed before the real voice exists.

Usage: python3 placeholder_vo.py <video-root> [--rate 150] [--voice Samantha]
Optional <video-root>/say_fix.json: {"R5": "R five", "MCP": "M C P"} to spell out words `say` reads badly.
Writes asr/placeholder.aiff and remotion/public/vo.mp3. Replace it with the face cam voice later, then re-run align.py.
Rate 150 is close to the owner's face cam pace once pauses are counted; ElevenLabs voices run 140 to 155 wpm.
"""
import json
import os
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from script import narration

args = sys.argv[1:]
ROOT = args[0]
rate = args[args.index('--rate') + 1] if '--rate' in args else '150'
voice = args[args.index('--voice') + 1] if '--voice' in args else 'Samantha'
text = narration(ROOT).replace('(pause)', ' [[slnc 600]] ')
if os.path.exists(f'{ROOT}/say_fix.json'):
    for k, v in json.load(open(f'{ROOT}/say_fix.json')).items():
        text = text.replace(k, v)
os.makedirs(f'{ROOT}/asr', exist_ok=True)
os.makedirs(f'{ROOT}/remotion/public', exist_ok=True)
open(f'{ROOT}/asr/placeholder.txt', 'w').write(text)
subprocess.run(['say', '-v', voice, '-r', rate, '-f', f'{ROOT}/asr/placeholder.txt', '-o', f'{ROOT}/asr/placeholder.aiff'], check=True)
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', f'{ROOT}/asr/placeholder.aiff', '-af', 'adelay=400|400',
                '-ar', '44100', '-b:a', '160k', f'{ROOT}/remotion/public/vo.mp3'], check=True)
dur = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'{ROOT}/remotion/public/vo.mp3'],
                     capture_output=True, text=True).stdout.strip()
print(f'wrote remotion/public/vo.mp3 ({float(dur):.1f} s)')
