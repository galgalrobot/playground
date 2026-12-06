# renderer.js의 픽셀 엔진과 생물 스프라이트 + world-scene.js + world-ui.js → ~/Desktop/playground/world.js
import os,re
R=open('renderer.js',encoding='utf-8').read().split('\n')
start=next(i for i,l in enumerate(R) if l.startswith('const ERAS='))
stop=next(i for i,l in enumerate(R) if l.startswith('let bw=0'))
t0=next(i for i,l in enumerate(R) if l.startswith('const TOD='))
t1=next(i for i,l in enumerate(R) if l.startswith('let todNow'))
engine='\n'.join(R[start:stop]+R[t0:t1+1])
scene=open('world-scene.js',encoding='utf-8').read()
ui=open('world-ui.js',encoding='utf-8').read()
out="/* galgalrobot의 공룡시대 · 블로그를 하늘-육지-바다 픽셀 월드로 (자동 생성: build-world.py) */\n(function(){\nif(window.__ggWorld)return;window.__ggWorld=1;\n"+engine+"\n"+scene+"\n"+ui+"\n})();\n"
open(os.path.expanduser('~/Desktop/playground/world.js'),'w',encoding='utf-8').write(out)
print(len(out))
