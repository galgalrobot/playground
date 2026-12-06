/* galgalrobot 입장 애니메이션: 픽셀 수장룡이 헤엄치는 로딩 화면.
   한 세션에 한 번만 보여요. 클릭하면 바로 넘어가요. 움직임 줄이기 설정이면 건너뛰어요.
   다른 사이트(티스토리 스킨 등)에서도 이 한 줄이면 돼요:
   <script src="https://galgalrobot.github.io/playground/splash.js"></script> */
(function(){
 if(window.__ggSplash)return;window.__ggSplash=1;
 var KEY='gg-splash-'+location.host;
 try{if(sessionStorage.getItem(KEY))return;sessionStorage.setItem(KEY,'1')}catch(e){}
 if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;

 var TIPS=[
  '개복치는 해파리를 먹으러 수온약층까지 내려가요.',
  '아귀의 불빛은 몸속에 사는 발광 박테리아가 내는 빛이에요.',
  '앵무조개는 수억 년 동안 모습이 거의 그대로인 살아 있는 화석이에요.',
  '모사사우루스는 백악기 바다의 꼭대기 포식자였어요.',
  '블롭피시는 깊은 바닷속에서는 평범한 물고기 모양이에요.',
  '암모나이트는 백악기 말에 공룡과 함께 사라졌어요.',
  '혼합층은 바람과 파도로 물이 고루 섞이는 바다 윗부분이에요.',
  '쏠배감펭의 화려한 지느러미 가시에는 독이 있어요.'
 ];
 var tip=TIPS[Math.floor(Math.random()*TIPS.length)];

 if(!document.querySelector('link[href*="galmuri"]')){var l=document.createElement('link');l.rel='stylesheet';l.href='https://cdn.jsdelivr.net/npm/galmuri@2.40.3/dist/galmuri.css';document.head&&document.head.appendChild(l)}
 var st=document.createElement('style');
 st.textContent='#gg-splash{position:fixed;inset:0;z-index:2147483647;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;background:radial-gradient(circle at 50% 42%,#0f3550 0,#071b2c 60%,#030c16 100%);color:#eef6f7;font:15px/1.6 Galmuri11,"Apple SD Gothic Neo",sans-serif;text-align:center;cursor:pointer;transition:opacity .45s ease,visibility .45s}'
  +'#gg-splash.out{opacity:0;visibility:hidden}'
  +'#gg-splash canvas{width:288px;max-width:80vw;height:auto;image-rendering:pixelated}'
  +'#gg-splash b{font:400 22px/1.2 Galmuri14,Galmuri11,sans-serif;color:#f2da9c;letter-spacing:.02em}'
  +'#gg-splash b i{display:inline-block;width:2.2em;text-align:left;font-style:normal}'
  +'#gg-splash small{display:block;font-size:12px;color:#6fe3d3;letter-spacing:.12em;margin-bottom:2px}'
  +'#gg-splash p{margin:0;max-width:30ch;color:#9dbccb;font-size:14px;text-wrap:balance}';
 (document.head||document.documentElement).appendChild(st);

 var el=document.createElement('div');el.id='gg-splash';el.setAttribute('role','status');el.setAttribute('aria-label','불러오는 중');
 el.innerHTML='<canvas width="72" height="45"></canvas><b>잠수하는 중<i></i></b><p><small>알고 있었나요?</small></p>';
 el.querySelector('p').appendChild(document.createTextNode(tip));
 document.documentElement.appendChild(el);

 var cv=el.querySelector('canvas'),c=cv.getContext('2d'),W=72,H=45,t=0,dots=el.querySelector('b i');
 function p(x,y,col){c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),1,1)}
 var B='#5fd3e0',L='#b4f3f6',D='#2b8aa6',O='#f2da9c',E='#0b1620';
 var bub=[[20,40,0],[52,30,9],[34,44,17]];
 function frame(){
  c.clearRect(0,0,W,H);
  var oy=Math.round(Math.sin(t*.35)*1.5),cx=28,cy=25+oy,k=Math.sin(t*.5);
  /* sand + weeds */
  for(var x=0;x<W;x++){p(x,H-2,x%3?'#3a3654':'#4a4468');p(x,H-1,'#28243c')}
  [[8,6],[13,4],[60,7],[65,5]].forEach(function(w,i){for(var j=0;j<w[1];j++)p(w[0]+Math.round(Math.sin(t*.25+i+j*.5)*j/w[1]*1.5),H-3-j,j%2?'#3fae6a':'#2e8a52')});
  /* flippers (paddle) */
  function fl(fx,ph){var a=Math.sin(t*.5+ph);for(var i=0;i<5;i++)p(fx-i*.6,cy+4+i*(.4+a*.35),i<3?D:B)}
  fl(cx-6,0);fl(cx+5,1.6);
  /* tail */
  for(var i=0;i<8;i++){p(cx-11-i,cy+1+Math.round(Math.sin(t*.4+i*.5)*i*.15),i<5?B:D)}
  /* body */
  for(var dy=-5;dy<=5;dy++)for(var dx=-12;dx<=12;dx++){if(dx*dx/144+dy*dy/25>1)continue;var col=dy<=-4?L:dy>=3?O:B;if(dy===5||(dy===4&&Math.abs(dx)>6))col=D;p(cx+dx,cy+dy,col)}
  for(var s=-8;s<=8;s+=4)p(cx+s,cy-2,'#8ce6ee');
  /* neck */
  var hx=0,hy=0;
  for(var n=0;n<16;n++){var nx=cx+10+n*1.05,ny=cy-3-n*1.0+Math.sin(t*.3+n*.25)*n*.06;p(nx,ny,L);p(nx,ny+1,B);p(nx,ny+2,D);hx=nx;hy=ny}
  /* head */
  for(var ay=-2;ay<=2;ay++)for(var ax=-3;ax<=4;ax++){if(ax*ax/16+ay*ay/5>1)continue;p(hx+1+ax,hy-1+ay,ay<=-2?L:ay>=2?D:B)}
  p(hx+2,hy-2,E);p(hx+5,hy,D);
  /* bubbles */
  bub.forEach(function(b){var yy=b[1]-((t+b[2])*.6)%34;var bx=b[0]+Math.round(Math.sin(t*.3+b[2]));if(yy>2){p(bx,yy,'#e8ffff');if((b[2]+t)%20<10)p(bx+1,yy-1,'#9fdce8')}});
  /* sparkle near head */
  if(t%16<6)p(hx+3,hy-6+Math.round((t%16)/3),'#fff3a0');
 }
 var start=Date.now(),done=false,loaded=document.readyState==='complete',last=0;
 function loop(ts){if(done)return;if(ts-last>70){last=ts;t++;frame();dots.textContent='...'.slice(0,1+Math.floor(t/6)%3)}
  var el2=Date.now()-start;if((loaded&&el2>1300)||el2>3500)finish();requestAnimationFrame(loop)}
 function finish(){if(done)return;done=true;el.classList.add('out');setTimeout(function(){el.remove();st.remove()},500)}
 window.addEventListener('load',function(){loaded=true});
 el.addEventListener('click',finish);
 document.addEventListener('keydown',function(e){if(e.key==='Escape')finish()},{once:true});
 frame();requestAnimationFrame(loop);
})();
