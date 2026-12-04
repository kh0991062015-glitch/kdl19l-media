# usage: pvgrid.sh out.jpg slug1 slug2 ...   (5 frames per reel, one row each)
cd /home/claude; out=$1; shift; rows=""
for k in "$@"; do read clip cut < cfg8/$k.args
 times=$(python3 -c "
import json;c=json.load(open('cfg8/$k.json'));ts=sorted(set([round(s['t']+0.8,2) for s in c['symbols'] if s['t']>=0]));import math
n=len(ts);pick=[ts[int(i*n/5)] for i in range(min(5,n))] if n else [];pick=([0.2]+pick)[:5]
while len(pick)<5: pick.append(round(pick[-1]+1.5,2))
print(','.join(map(str,pick)))")
 python3 kdl_tools/build.py ${k}P 2026-12-03_$clip $cut cfg8/$k.json --preview $times >/tmp/pvg_$k.log 2>&1
 ffmpeg -v error -y $(for i in 00 01 02 03 04; do echo -n "-i reels/${k}P/sheet/pv/$i.jpg "; done) -filter_complex "[0:v]scale=170:-1[a];[1:v]scale=170:-1[b];[2:v]scale=170:-1[c];[3:v]scale=170:-1[d];[4:v]scale=170:-1[e];[a][b][c][d][e]hstack=5,drawtext=text='$k':fontcolor=yellow:fontsize=18:x=4:y=4" /tmp/row_$k.jpg
 rows="$rows -i /tmp/row_$k.jpg"; done
n=$(echo $rows | grep -o "\-i" | wc -l); ffmpeg -v error -y $rows -filter_complex "vstack=$n" $out; echo $out
