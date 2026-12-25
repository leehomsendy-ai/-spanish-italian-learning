"""
把課本原音切成每句一個音檔（真人錄音），寫入 src/data/audio-manifest-recorded.json
用法：python3 scripts/cut-recording.py <原始 mp3>
目前只有一段：義大利文 Unità 6「A che ora parte il treno?」（it-tr1）
切點依 ffmpeg silencedetect 找到的停頓，前後各留 0.12 秒。
"""
import json, os, subprocess, sys
sys.path.insert(0, os.path.dirname(__file__))

SRC = sys.argv[1]
LANG, DID = 'it', 'it-tr1'
# (開始秒, 結束秒)，順序對應對話的每一句
SEGMENTS = [(16.13, 20.66), (21.90, 29.61), (30.48, 34.23), (35.95, 45.19), (46.00, 48.65), (49.96, 53.95),
            (55.04, 56.09), (57.01, 74.98), (75.86, 77.32), (78.45, 80.21), (80.79, 82.92)]
PAD = 0.12
out_dir = os.path.join('public', 'audio', LANG)
os.makedirs(out_dir, exist_ok=True)

lines = json.loads(subprocess.run(['node', '-e', f"import('./src/data/italian-treno.js').then(m=>import('./src/speechText.js').then(s=>console.log(JSON.stringify(m.trenoDialogue.lines.map(l=>s.speechText(l.text))))))"], capture_output=True, text=True, check=True).stdout)
assert len(lines) == len(SEGMENTS), (len(lines), len(SEGMENTS))

man = {}
for i, ((a, b), text) in enumerate(zip(SEGMENTS, lines), 1):
    name = f'rec-{DID}-{i:02d}.mp3'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{max(0, a - PAD):.2f}', '-to', f'{b + PAD:.2f}', '-i', SRC,
                    '-ac', '1', '-ar', '22050', '-b:a', '64k', os.path.join(out_dir, name)], check=True)
    man[f'{LANG}|{text}'] = f'audio/{LANG}/{name}'
full = f'rec-{DID}-full.mp3'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', SRC, '-ac', '1', '-ar', '22050', '-b:a', '64k', os.path.join(out_dir, full)], check=True)
man[f'dialogue|{DID}'] = f'audio/{LANG}/{full}'
MAN = 'src/data/audio-manifest-recorded.json'
kept = {k: v for k, v in json.load(open(MAN, encoding='utf-8')).items() if DID not in v}  # 保留其他段落（例如 it-sm1 整段音檔）
json.dump({**kept, **man}, open('src/data/audio-manifest-recorded.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('cut', len(SEGMENTS), 'lines + full track')
