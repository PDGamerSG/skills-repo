"""Cut the narration and the face cam picture at the same timestamps, so the lips match.

Usage: python3 facecam_voice.py <video-root> <start-s> <end-s> [--voice <file in src-media> --offset <s>] [--speed <x>]
  start/end: the span of src-media/facecam.mov to keep (speech plus a little air), in face cam time.
  --voice/--offset: take the narration from a separately recorded track instead of the camera's audio;
                    offset from sync_audio.py (voice_time = facecam_time + offset).
  --speed: play voice and picture faster by this factor (pitch kept), e.g. 1.05 to fit a length limit.
Writes remotion/public/vo.mp3 (loudness-normalised) and remotion/public/facecam/facecam.mp4 (30 fps, no audio,
padded 3 s past the end by holding the last frame).
"""
import os
import subprocess
import sys

args = sys.argv[1:]
ROOT, START, END = args[0], float(args[1]), float(args[2])
voice = args[args.index('--voice') + 1] if '--voice' in args else None
offset = float(args[args.index('--offset') + 1]) if '--offset' in args else 0.0
speed = float(args[args.index('--speed') + 1]) if '--speed' in args else 1.0
cam = f'{ROOT}/src-media/facecam.mov'
os.makedirs(f'{ROOT}/remotion/public/facecam', exist_ok=True)
dur = END - START
asrc, astart = (f'{ROOT}/src-media/{voice}', START + offset) if voice else (cam, START)
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', f'{astart:.3f}', '-t', f'{dur:.3f}', '-i', asrc, '-vn', '-ac', '1', '-ar', '48000',
                '-af', f'atempo={speed},highpass=f=70,afftdn=nf=-30,acompressor=threshold=-24dB:ratio=2.5:attack=8:release=200,loudnorm=I=-16:TP=-1.5:LRA=9,afade=t=in:d=0.15',
                '-b:a', '192k', f'{ROOT}/remotion/public/vo.mp3'], check=True)
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', f'{START:.3f}', '-t', f'{dur:.3f}', '-i', cam, '-an',
                '-vf', f'setpts=PTS/{speed},fps=30,scale=-2:1080,tpad=stop_mode=clone:stop_duration=3',
                '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', f'{ROOT}/remotion/public/facecam/facecam.mp4'], check=True)
print(f'narration ({"voice track" if voice else "camera audio"}) and face cam cut from {START}s to {END}s ({dur:.2f}s, {dur / speed:.2f}s at {speed}x)')
