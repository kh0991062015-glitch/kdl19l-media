# for every inbox clip: wav -> demucs vocals -> whisper (small) on vocals with word timestamps -> triage/<name>.v.json
import os,glob,subprocess,json,numpy as np
from faster_whisper import WhisperModel
T='/home/claude/triage';os.makedirs(T,exist_ok=True)
m=WhisperModel('small',compute_type='int8',cpu_threads=2)
for f in sorted(glob.glob('/home/claude/kdl19l-media/inbox/*')):
    n=os.path.splitext(os.path.basename(f))[0];out=f'{T}/{n}.v.json'
    if os.path.exists(out) or n.endswith('clip15'): continue
    wav=f'{T}/{n}.wav'
    if not os.path.exists(wav): subprocess.run(['ffmpeg','-v','error','-y','-i',f,'-ac','1','-ar','44100',wav],check=True)
    voc=wav  # owner 4 Dec: no music in these clips — keep the original audio, no separation
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',voc,'-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout,np.int16).astype(np.float32)/32768
    segs,_=m.transcribe(a,language='ar',word_timestamps=True,beam_size=5,vad_filter=True)
    ws=[{'w':w.word.strip(),'s':round(w.start,2),'e':round(w.end,2),'p':round(w.probability,2)} for s in segs for w in s.words]
    dur=len(a)/16000
    json.dump({'dur':dur,'words':ws},open(out,'w'),ensure_ascii=False);print(n,len(ws),flush=True)
