/* galgalrobot 프로필 카드 + 첨벙 효과.
   data-gg-profile 이 붙은 버튼을 누르면 카드가 열리고, 바닷물이 차오르며 모사사우루스가 뛰어올랐다 첨벙해요.
   뱃지를 누르면 그 뱃지의 생물(모사사우루스, 상어, 향유고래)이 뛰어올라요. 아바타를 눌러도 다시 볼 수 있어요.
   canvas[data-gg-ava] 에는 작은 아바타를 그려요. */
(function(){
if(window.__ggProfile)return;window.__ggProfile=1;
var SITE='https://galgalrobot.github.io/playground/';
var ME=(document.currentScript&&document.currentScript.src)||'',HERE=ME?ME.replace(/[^/]*$/,''):SITE;
var still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- colour helpers ---------- */
var CC={},MC={};
function u32(h,a){var k=h+(a==null?'':','+a);if(CC[k])return CC[k];var n=parseInt(h.slice(1),16);return CC[k]=(((a==null?255:a)<<24)|((n&255)<<16)|(n&0xff00)|(n>>16))>>>0}
function mix(a,b,t){var k=a+b+t;if(MC[k])return MC[k];var p=parseInt(a.slice(1),16),q=parseInt(b.slice(1),16);function ch(s){return Math.round(((p>>s)&255)*(1-t)+((q>>s)&255)*t)}return MC[k]='#'+((1<<24)|(ch(16)<<16)|(ch(8)<<8)|ch(0)).toString(16).slice(1)}
var BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
function Grid(w,h,cy){this.w=w;this.h=h;this.cy=cy;this.c=new Array(w*h)}
Grid.prototype.set=function(x,y,c){x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=this.w||y>=this.h)return;this.c[y*this.w+x]=c};
function rng(s){return function(){return(s=s*16807%2147483647)/2147483647}}

/* ---------- creatures (face right, tail at x=0) ---------- */
function mosa(L){
 var k=L/56,cy=Math.round(8*k)+2,g=new Grid(L,Math.round(24*k)+4,cy);
 var TOP='#8fd0e2',UP='#3d7690',MID='#2f6680',BEL='#d6e4d2',BELD='#9fb8b0',FIN='#24506a',MOUTH='#4a1426',TOOTH='#fffbe8',NEON='#6fe3d3';
 var bots=[];
 for(var x=0;x<L;x++){var u=x/(L-1);
  var half=u<.22?.7+u/.22*2.3:u<.72?3+Math.sin((u-.22)/.5*Math.PI)*1.8:u<.82?3-(u-.72)/.1*.7:2.3-(u-.82)/.18*1.4;half*=k*1.2;
  var top=Math.round(cy-half),bot=Math.round(cy+half*1.05),jaw=u>.83?(u-.83)/.17:0,gap=jaw?Math.round(jaw*3.4*k)+1:0;
  for(var y=top;y<=bot;y++){var r=(y-top)/Math.max(1,bot-top);g.set(x,y,y===top?TOP:r<.42?UP:r<.6?MID:y===bot?BELD:BEL)}
  if(gap>1){for(y=cy;y<cy+gap;y++)g.set(x,y,MOUTH);if(x%2===0)g.set(x,cy,TOOTH);else g.set(x,cy+gap-1,TOOTH);
   for(y=cy+gap;y<=bot+gap-1;y++)g.set(x,y,y>=bot+gap-2?BELD:BEL)}
  bots.push(bot+(gap>1?gap-1:0));
  if(u>.1&&u<.8&&x%4!==3)g.set(x,Math.round(cy-half*.2),NEON);
 }
 var ex=Math.round(.87*L);g.set(ex,cy-Math.round(1.5*k),'#e8ffff');g.set(ex-1,cy-Math.round(1.5*k),NEON);
 for(var j=0;j<=Math.round(7*k);j++){g.set(Math.round(3*k-j*.5),cy+j,FIN);g.set(Math.round(3*k-j*.5)+1,cy+j,j>4*k?NEON:FIN)}
 for(j=0;j<=Math.round(3*k);j++){g.set(Math.round(2*k-j*.5),cy-j,FIN);g.set(Math.round(2*k-j*.5)+1,cy-j,FIN)}
 [[.66,6.5],[.36,4.5]].forEach(function(f){var x0=Math.round(f[0]*L),b=bots[x0];for(var i=0;i<=Math.round(f[1]*k);i++){g.set(x0-i*.9,b+i*.75,FIN);g.set(x0-i*.9+1,b+i*.75,i>f[1]*k-2?NEON:FIN)}});
 return g;
}
function shark(L){
 var k=L/46,cy=Math.round(9*k)+2,g=new Grid(L,Math.round(22*k)+4,cy),Hm=4.4*k;
 var TOP='#a8c4d6',UP='#5f7d94',BEL='#eef2f2',BELD='#c4ced2',FIN='#4c6a80',DARK='#2f4456';
 var tops=[],bots=[];
 for(var x=0;x<L;x++){var u=x/(L-1),w=u<.55?u/.55*.5:.5+(u-.55)/.45*.5,half=.8+(Hm-.8)*Math.pow(Math.sin(Math.PI*w),1.1);
  var top=Math.round(cy-half),bot=Math.round(cy+half);tops.push(top);bots.push(bot);
  for(var y=top;y<=bot;y++){var r=(y-top)/Math.max(1,bot-top);g.set(x,y,y===top?TOP:r<.52?UP:y===bot?BELD:BEL)}}
 var b0=Math.round(.5*L),b1=Math.round(.63*L),ax=b0+Math.round((b1-b0)*.25),FH=6.5*k;
 for(x=b0;x<=b1;x++){var hh=x<ax?(x-b0)/Math.max(1,ax-b0)*FH:(b1-x)/Math.max(1,b1-ax)*FH;for(var y2=0;y2<hh;y2++)g.set(x,tops[x]-1-y2,y2===Math.floor(hh)-1?TOP:FIN)}
 for(var j=0;j<=Math.round(8*k);j++){var tx=Math.round(2.5*k-j*.55);g.set(tx,cy-j,FIN);g.set(tx+1,cy-j,FIN);if(j<3*k)g.set(tx+2,cy-j,FIN)}
 for(j=0;j<=Math.round(4.5*k);j++){var tx2=Math.round(2.5*k-j*.45);g.set(tx2,cy+j,FIN);g.set(tx2+1,cy+j,FIN)}
 var p0=Math.round(.64*L);for(j=0;j<=Math.round(5.5*k);j++){g.set(p0-j*.75,bots[p0]+j*.8,FIN);g.set(p0-j*.75+1,bots[p0]+j*.8,FIN)}
 [.7,.725,.75].forEach(function(f){var gx=Math.round(f*L);for(var y=cy-1;y<=cy+1;y++)g.set(gx,y,DARK)});
 g.set(Math.round(.86*L),cy-Math.round(1.1*k),'#0b1620');
 for(x=Math.round(.84*L);x<Math.round(.96*L);x++)g.set(x,cy+Math.round(1.8*k-(x-.84*L)*.12),DARK);
 return g;
}
function whale(L){
 var k=L/64,cy=Math.round(9*k)+2,g=new Grid(L,Math.round(22*k)+4,cy),r=rng(11);
 var TOP='#8a98ae',UP='#55617a',MID='#46516a',BEL='#68748a',JAW='#dfe3ea',FIN='#3c465c',DARK='#323b4e';
 var bots=[];
 for(var x=0;x<L;x++){var u=x/(L-1),half=u<.3?.9+u/.3*(4.2-.9):u<.6?4.2+(u-.3)/.3*1.6:5.8;if(u>.96)half*=1-(u-.96)/.04*.35;half*=k;
  var top=Math.round(cy-half),bot=Math.round(cy+half*.95);bots.push(bot);
  for(var y=top;y<=bot;y++){var rr=(y-top)/Math.max(1,bot-top);g.set(x,y,y===top?TOP:rr<.5?UP:rr<.8?MID:BEL)}
  if(u>.66&&u<.95){g.set(x,bot,JAW);if(x%3===0)g.set(x,bot-1,'#f6f6ee')}
  if(u>.25&&u<.9&&r()<.22)g.set(x,Math.round(top+(bot-top)*(.3+r()*.4)),DARK)}
 g.set(Math.round(.64*L),cy+Math.round(2.2*k),'#0b1620');
 for(var j=-Math.round(5.5*k);j<=Math.round(5.5*k);j++){var fx=Math.round(1+Math.abs(j)*.3);g.set(fx,cy+j,FIN);g.set(fx+1,cy+j,FIN)}
 var p0=Math.round(.6*L);for(j=0;j<=Math.round(3.5*k);j++){g.set(p0-j*.8,bots[p0]+j*.7,FIN);g.set(p0-j*.8+1,bots[p0]+j*.7,FIN)}
 return g;
}
function turtle(L){
 var k=L/40,cy=Math.round(9*k)+2,g=new Grid(L,Math.round(20*k)+4,cy);
 var SH='#3fae4a',SH2='#2a8a3a',RIM='#1f6a2c',SC='#8ad860',BEL='#e8e0a0',SK='#6ad27a',SK2='#3a9a4a';
 var sx=.42*L,rx=.3*L,ryT=6*k,ryB=2.4*k;
 function fl(x0,y0,len,dir,dy){for(var i=0;i<len;i++){g.set(x0+dir*i*.9,y0+i*dy,SK);g.set(x0+dir*i*.9,y0+i*dy+1,SK2)}}
 fl(sx-rx*.55,cy+1,Math.round(5*k),-1,.55);
 for(var y=Math.floor(cy-ryT);y<=Math.ceil(cy+ryB);y++)for(var x=Math.floor(sx-rx);x<=Math.ceil(sx+rx);x++){var dx=(x-sx)/rx,dy=y<cy?(y-cy)/ryT:(y-cy)/ryB;if(dx*dx+dy*dy>1)continue;
  var c=y>cy?BEL:y<=cy-ryT*.7?SC:SH;if(y<cy&&y>cy-ryT*.7&&(Math.round(x-sx)%Math.max(3,Math.round(5*k))===0||y===Math.round(cy-ryT*.4)))c=SH2;if(y===cy)c=RIM;g.set(x,y,c)}
 var hx=sx+rx+2.6*k,hy=cy-1.4*k,hr=2.4*k;
 for(var yy=Math.floor(hy-hr);yy<=Math.ceil(hy+hr);yy++)for(var xx=Math.floor(hx-hr*1.3);xx<=Math.ceil(hx+hr*1.3);xx++){var a=(xx-hx)/(hr*1.3),b2=(yy-hy)/hr;if(a*a+b2*b2<=1)g.set(xx,yy,yy<hy?SK:SK2)}
 for(var n=0;n<Math.round(2*k)+1;n++)g.set(sx+rx-1+n,cy-.5,SK2);
 g.set(hx+hr*.5,hy-hr*.3,'#0b1620');g.set(hx+hr*1.2,hy+hr*.4,'#c0505a');
 fl(sx+rx*.35,cy+1,Math.round(8*k),1,.6);
 return g;
}
var GEN={turtle:function(){return turtle(48)},mosa:function(){return mosa(56)},shark:function(){return shark(46)},whale:function(){return whale(64)}};
var ICON={turtle:function(){return turtle(20)},mosa:function(){return mosa(22)},shark:function(){return shark(20)},whale:function(){return whale(24)}};

/* ---------- static pictures ---------- */
function toCanvas(cv,w,h,fn){cv.width=w;cv.height=h;var b=new Uint32Array(w*h);fn(b,w,h);cv.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(b.buffer),w,h),0,0)}
function stamp(b,w,h,g,ox,oy){for(var y=0;y<g.h;y++)for(var x=0;x<g.w;x++){var c=g.c[y*g.w+x];if(!c)continue;var X=ox+x,Y=oy+y;if(X>=0&&Y>=0&&X<w&&Y<h)b[Y*w+X]=u32(c)}}
function paintIcon(cv,kind){var g=ICON[kind](),pad=1,top=0,bot=g.h-1;
 while(top<g.h&&!g.c.slice(top*g.w,(top+1)*g.w).some(Boolean))top++;while(bot>0&&!g.c.slice(bot*g.w,(bot+1)*g.w).some(Boolean))bot--;
 toCanvas(cv,g.w+pad*2,bot-top+1+pad*2,function(b,w,h){stamp(b,w,h,g,pad,pad-top)})}
function paintAvatar(cv){toCanvas(cv,32,32,function(b,w,h){
 for(var y=0;y<h;y++)for(var x=0;x<w;x++){var d=Math.hypot(x-12,y-9)/30;b[y*w+x]=u32(d+BY[(y&3)*4+(x&3)]/40>.45?'#17649a':d>.3?'#2399b8':'#3cc0cc')}
 for(var i=0;i<5;i++)b[(26-i*5)*w+(4+i*2)]=u32('#e8ffff');
 var g=turtle(27);stamp(b,w,h,g,2,17-g.cy)})}
function paintBanner(cv){toCanvas(cv,85,30,function(b,w,h){var sea=12;
 for(var y=0;y<h;y++)for(var x=0;x<w;x++){var c;
  if(y<sea){var t=y/sea,i=t*2,lo=Math.floor(i),f=i-lo,P=['#ffd59a','#ff9a6a','#c86a8a'];c=f>(BY[(y&3)*4+(x&3)]+.5)/16?P[Math.min(lo+1,2)]:P[lo]}
  else{var t2=(y-sea)/(h-sea),Q=['#3cc0cc','#2399b8','#17649a','#0f3a6a'],j=t2*3,l2=Math.floor(j),f2=j-l2;c=f2>(BY[(y&3)*4+(x&3)]+.5)/16?Q[Math.min(l2+1,3)]:Q[l2];
   if((((x+(y-sea)*.7)%22)+22)%22<3)c=mix(c,'#ffffff',.15*(1-t2))}
  b[y*w+x]=u32(c)}
 for(var dy=-4;dy<=4;dy++)for(var dx=-4;dx<=4;dx++)if(dx*dx+dy*dy<=16&&8+dy<sea)b[(8+dy)*w+62+dx]=u32(dy<-1?'#fff6c8':'#ffe08a');
 for(x=0;x<w;x+=2)b[sea*w+x]=u32('#f4ffff');for(x=54;x<72;x+=3)b[(sea+1)*w+x]=u32('#fff0b0');
 var s=shark(14);stamp(b,w,h,s,18,21-s.cy);var m=whale(18);stamp(b,w,h,m,44,25-m.cy);
 [[10,16],[30,18],[70,22],[76,17],[5,25]].forEach(function(p){b[p[1]*w+p[0]]=u32('#e8ffff')})})}

/* ---------- breach effect ---------- */
var token=0,flip=0;
function play(card,kind){
 var name=card.querySelector('.ggp-name');
 function flash(){name.classList.remove('ggp-flash');void name.offsetWidth;name.classList.add('ggp-flash')}
 if(still){flash();return}
 var cv=card.querySelector('.ggp-fx'),rc=card.getBoundingClientRect(),P=3,W=Math.ceil(rc.width/P),H=Math.ceil(rc.height/P);
 cv.width=W;cv.height=H;var ctx=cv.getContext('2d'),buf=new Uint32Array(W*H),img=new ImageData(new Uint8ClampedArray(buf.buffer),W,H);
 var G=GEN[kind](),dir=(flip++%2)?-1:1,wy=Math.round(H*.62),id=++token,t0=performance.now(),last=t0,drops=[],rings=[],prevAbove=false,hitDone=false,R=Math.random;
 var S=new Float32Array(W);
 function ease(x){x=Math.max(0,Math.min(1,x));return 1-Math.pow(1-x,3)}
 function lvl(t){return t<.3?H-(H-wy)*ease(t/.3):t>2.8?wy+(H-wy+2)*ease((t-2.8)/.5):wy}
 function pos(s){var x0=W/2-dir*W*.44,x1=W/2+dir*W*.44,y0=wy+8,ap=Math.max(G.h,H*.17);return[x0+(x1-x0)*s,y0+(ap-y0)*4*s*(1-s)]}
 function splash(x,n,pw,t){rings.push({x:x,t:t,a:pw*2});for(var i=0;i<n;i++)drops.push({x:x+(R()-.5)*8,y:S[Math.max(0,Math.min(W-1,Math.round(x)))]-1,vx:(R()-.5)*60*pw,vy:-(25+R()*70)*pw,c:R()<.6?'#e8ffff':R()<.5?'#9fe8f0':'#6fe3d3'})}
 function px(x,y,c,a){x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<W&&y<H)buf[y*W+x]=u32(c,a)}
 function blit(cx,cy,ang){var c=Math.cos(ang),s=Math.sin(ang),Rr=Math.ceil(Math.hypot(G.w,G.h)/2)+1,ox=G.w/2,oy=G.cy;
  for(var dy=-Rr;dy<=Rr;dy++){var Y=Math.round(cy+dy);if(Y<0||Y>=H)continue;
   for(var dx=-Rr;dx<=Rr;dx++){var X=Math.round(cx+dx);if(X<0||X>=W)continue;
    var lx=dir*dx,u=Math.round(lx*c+dy*s+ox),v=Math.round(-lx*s+dy*c+oy);if(u<0||v<0||u>=G.w||v>=G.h)continue;
    var col=G.c[v*G.w+u];if(!col)continue;if(Y>S[X])col=mix(col,'#0e4a6e',.55);buf[Y*W+X]=u32(col)}}}
 function frame(now){
  if(id!==token)return;var t=(now-t0)/1000,dt=Math.min(.05,(now-last)/1000);last=now;
  if(t>3.4){ctx.clearRect(0,0,W,H);return}
  buf.fill(0);var L=lvl(t);
  for(var x=0;x<W;x++){var sy=L+Math.sin(x*.3+t*7)*.7;for(var i=0;i<rings.length;i++){var rg=rings[i],a=t-rg.t;if(a>0){var d=(x-rg.x)/(4+a*26);sy+=rg.a*Math.exp(-d*d)*Math.cos(a*14-Math.abs(x-rg.x)*.6)*Math.exp(-a*2.2)}}S[x]=sy}
  for(x=0;x<W;x++)for(var y=Math.max(0,Math.ceil(S[x]));y<H;y++){var dd=Math.min(1,(y-S[x])/(H-wy+1)*1.2),c2=dd+BY[(y&3)*4+(x&3)]/48>.5?mix('#2399b8','#0b3a5e',dd):mix('#3cc0cc','#17649a',dd);buf[y*W+x]=u32(c2,Math.round(165+dd*70))}
  for(i=0;i<W/5;i++){var cx0=(i*37+Math.floor(t*9))%W,cy0=Math.round(S[cx0]+3+(i*13)%Math.max(1,H-S[cx0]-3));if((i+Math.floor(t*8))%4===0&&cy0<H)px(cx0,cy0,'#bff6ff',220)}
  var s=(t-.45)/1.2;
  if(s>-.4&&s<1.35){var p=pos(s),q=pos(s+.01),ang=Math.atan2(q[1]-p[1],dir*(q[0]-p[0]));blit(p[0],p[1],ang);
   var hx=Math.max(0,Math.min(W-1,Math.round(p[0]))),above=p[1]<S[hx];
   if(above&&!prevAbove&&s>-.1)splash(p[0],32,1,t);
   if(!above&&prevAbove&&s>.5&&!hitDone){hitDone=true;splash(p[0],64,1.4,t);flash();
    card.animate&&card.animate([{transform:'translate(0,0)'},{transform:'translate(-4px,3px)'},{transform:'translate(4px,-2px)'},{transform:'translate(-2px,1px)'},{transform:'translate(0,0)'}],{duration:300})}
   if(above&&R()<.5){var tl=pos(Math.max(0,s-.06));drops.push({x:tl[0],y:tl[1],vx:(R()-.5)*10,vy:5,c:'#bff6ff'})}
   prevAbove=above}
  for(i=drops.length-1;i>=0;i--){var dp=drops[i];dp.vy+=170*dt;dp.x+=dp.vx*dt;dp.y+=dp.vy*dt;var sx=Math.round(dp.x);
   if(sx<0||sx>=W||dp.y>H||(dp.vy>0&&dp.y>S[sx])){drops.splice(i,1);continue}px(dp.x,dp.y,dp.c);if(dp.vy<0)px(dp.x,dp.y+1,'#9fe8f0',180)}
  for(x=0;x<W;x++){var yy=Math.round(S[x]);if(yy<H){px(x,yy,'#e6fdff');px(x,yy+1,'#8fe6f0',230)}}
  rings.forEach(function(rg){var a=t-rg.t;if(a>0&&a<1.3)for(var n=0;n<8;n++){var fx=rg.x+(n-3.5)*(2+a*7)+Math.sin(n*7+t*5);if(R()<.7)px(fx,S[Math.max(0,Math.min(W-1,Math.round(fx)))]-(n%2),'#ffffff')}});
  ctx.putImageData(img,0,0);requestAnimationFrame(frame)}
 requestAnimationFrame(frame);
}

/* ---------- card ---------- */
var BADGES=[{k:'turtle',t:'galgalrobot 본체',d:'초록 바다거북'},{k:'mosa',t:'백악기 바다의 왕',d:'모사사우루스'},{k:'shark',t:'혼합층 사냥꾼',d:'상어'},{k:'whale',t:'심해 잠수부',d:'향유고래'}];
var css='.ggp-back{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(3,12,22,.74)}'
 +'.ggp-card{position:relative;width:340px;max-width:100%;max-height:calc(100vh - 32px);overflow:hidden auto;background:#0d2a40;color:#eef6f7;font:15px/1.6 Galmuri11,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;text-align:left;box-shadow:0 0 0 3px #25587a,0 24px 64px rgba(0,0,0,.55);clip-path:polygon(0 8px,8px 8px,8px 0,calc(100% - 8px) 0,calc(100% - 8px) 8px,100% 8px,100% calc(100% - 8px),calc(100% - 8px) calc(100% - 8px),calc(100% - 8px) 100%,8px 100%,8px calc(100% - 8px),0 calc(100% - 8px))}'
 +'.ggp-card *{box-sizing:border-box}'
 +'.ggp-banner{display:block;width:100%;height:120px;image-rendering:pixelated}'
 +'.ggp-ava{position:absolute;left:18px;top:70px;width:96px;height:96px;padding:0;border:6px solid #0d2a40;border-radius:50%;overflow:hidden;background:#17649a;cursor:pointer}'
 +'.ggp-ava canvas{display:block;width:100%;height:100%;image-rendering:pixelated}'
 +'.ggp-ava:focus-visible,.ggp-badges button:focus-visible,.ggp-close:focus-visible,.ggp-links a:focus-visible{outline:3px solid #f2da9c;outline-offset:2px}'
 +'.ggp-badges{display:flex;gap:4px;justify-content:flex-end;padding:10px 14px 0;min-height:56px}'
 +'.ggp-badges button{width:44px;height:40px;display:grid;place-items:center;padding:0;border:0;background:#0a2234;cursor:pointer;box-shadow:inset 0 0 0 2px #25587a}'
 +'.ggp-badges button:hover{background:#123a5a}'
 +'.ggp-badges canvas{width:auto;height:18px;image-rendering:pixelated}'
 +'.ggp-body{padding:14px 20px 20px}'
 +'.ggp-name{margin:0;font:400 26px/1.15 Galmuri14,Galmuri11,sans-serif;color:#f2da9c}'
 +'.ggp-flash{animation:ggpf 1.3s ease-out}'
 +'@keyframes ggpf{0%{color:#fff;text-shadow:0 0 0 #6fe3d3}18%{color:#fff;text-shadow:0 0 10px #6fe3d3,0 0 22px #6fe3d3}100%{color:#f2da9c;text-shadow:none}}'
 +'.ggp-handle{margin:2px 0 0;color:#9dbccb;font-size:14px}'
 +'.ggp-hint{margin:6px 0 0;color:#6fe3d3;font-size:13px}'
 +'.ggp-box{margin-top:14px;padding:12px 14px;background:#0a2234}'
 +'.ggp-box h3{margin:0 0 2px;font:400 13px/1.4 Galmuri11,sans-serif;color:#9dbccb}'
 +'.ggp-box p{margin:0 0 10px}.ggp-box p:last-child{margin:0}'
 +'.ggp-links{display:flex;flex-wrap:wrap;gap:6px;margin-top:14px}'
 +'.ggp-links a{display:inline-flex;align-items:center;min-height:36px;padding:0 12px;color:#eef6f7;text-decoration:none;box-shadow:inset 0 0 0 2px #25587a;font-size:14px}'
 +'.ggp-links a:hover{background:#123a5a}'
 +'.ggp-close{position:absolute;top:8px;right:8px;z-index:4;width:40px;height:40px;border:0;background:rgba(3,12,22,.6);color:#eef6f7;font:20px/1 Galmuri11,sans-serif;cursor:pointer}'
 +'.ggp-fx{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:3;image-rendering:pixelated}'
 +'.ggp-me{display:inline-flex;align-items:center;gap:8px;min-height:40px;margin-left:auto;padding:0 12px 0 4px;border:0;background:#0d2a40;color:#eef6f7;box-shadow:inset 0 0 0 2px #25587a;font:15px Galmuri11,sans-serif;cursor:pointer}'
 +'.ggp-me:hover{background:#123a5a}.ggp-me:focus-visible{outline:3px solid #f2da9c;outline-offset:2px}'
 +'.ggp-me canvas{width:32px;height:32px;border-radius:50%;image-rendering:pixelated}'
 +'.ggp-pop{display:inline-flex;align-items:center;gap:6px;min-height:40px;margin-left:auto;padding:0 14px;background:#f2da9c;color:#0b2030;text-decoration:none;font:15px Galmuri11,sans-serif}'
 +'.ggp-pop:hover{background:#ffe9b8}.ggp-pop:focus-visible{outline:3px solid #6fe3d3;outline-offset:2px}'
 +'@media(max-width:430px){.ggp-me span{display:none}.ggp-me{padding:0 4px}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
if(!document.querySelector('link[href*="galmuri"]')){var l=document.createElement('link');l.rel='stylesheet';l.href='https://cdn.jsdelivr.net/npm/galmuri@2.40.3/dist/galmuri.css';document.head.appendChild(l)}

var opener=null,back=null;
function open(btn){
 if(back)return;opener=btn||document.activeElement;
 back=document.createElement('div');back.className='ggp-back';
 back.innerHTML='<div class="ggp-card" role="dialog" aria-modal="true" aria-labelledby="ggpName">'
  +'<canvas class="ggp-banner" aria-hidden="true"></canvas>'
  +'<button class="ggp-ava" aria-label="첨벙 다시 보기"><canvas></canvas></button>'
  +'<button class="ggp-close" aria-label="닫기">×</button>'
  +'<div class="ggp-badges">'+BADGES.map(function(b){return '<button data-k="'+b.k+'" title="'+b.t+' · '+b.d+'" aria-label="'+b.t+' 뱃지, '+b.d+' 첨벙 보기"><canvas></canvas></button>'}).join('')+'</div>'
  +'<div class="ggp-body"><h2 class="ggp-name" id="ggpName">galgalrobot</h2><p class="ggp-handle">굴렁쇠구름 · 겨울방학 공부 잠수 중</p><p class="ggp-hint">뱃지를 누르면 다른 친구가 첨벙해요</p>'
  +'<div class="ggp-box"><h3>소개</h3><p>중생대 바다에서 클라우드, 네트워크, 코딩테스트, 스프링부트, 프론트엔드를 공부하고 있어요.</p><h3>잠수 시작</h3><p>2026년 12월</p></div>'
  +'<nav class="ggp-links" aria-label="링크"><a href="'+SITE+'">퀘스트 로그</a><a href="'+SITE+'journal.html">일지</a><a href="https://cloudhoop.tistory.com" target="_blank" rel="noopener">블로그</a><a href="https://galgalrobot.github.io/" target="_blank" rel="noopener">GitHub</a></nav></div>'
  +'<canvas class="ggp-fx" aria-hidden="true"></canvas></div>';
 document.body.appendChild(back);
 var card=back.querySelector('.ggp-card');
 paintBanner(back.querySelector('.ggp-banner'));paintAvatar(back.querySelector('.ggp-ava canvas'));
 back.querySelectorAll('.ggp-badges button').forEach(function(b){paintIcon(b.querySelector('canvas'),b.dataset.k);b.addEventListener('click',function(){play(card,b.dataset.k)})});
 back.querySelector('.ggp-ava').addEventListener('click',function(){play(card,'turtle')});
 back.querySelector('.ggp-close').addEventListener('click',close);
 back.addEventListener('click',function(e){if(e.target===back)close()});
 document.addEventListener('keydown',onKey);
 back.querySelector('.ggp-close').focus();
 setTimeout(function(){play(card,'turtle')},160);
}
function onKey(e){if(!back)return;if(e.key==='Escape'){close();return}
 if(e.key==='Tab'){var f=back.querySelectorAll('button,a'),a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}}
function close(){if(!back)return;token++;back.remove();back=null;document.removeEventListener('keydown',onKey);if(opener&&opener.focus)opener.focus()}

function init(){
 document.querySelectorAll('canvas[data-gg-ava]').forEach(paintAvatar);
 document.querySelectorAll('[data-gg-profile]').forEach(function(b){b.addEventListener('click',function(){open(b)})});
}

/* ---------- embedding: inside an iframe → report height + pop-out button; on the host page → resize our iframes ---------- */
var ORIGIN='https://galgalrobot.github.io',framed=false;try{framed=window.top!==window.self}catch(e){framed=true}
function embedSetup(){
 if(framed){
  var me=document.querySelector('.ggp-me');
  var a=document.createElement('a');a.className='ggp-pop';a.href=location.href;a.target='_blank';a.rel='noopener';a.innerHTML='크게 보기 <span aria-hidden="true">↗</span>';
  if(me){me.parentNode.insertBefore(a,me);me.style.display='none'}else{var nav=document.querySelector('nav');if(nav)nav.appendChild(a)}
  var lastH=0;function report(){var h=Math.ceil(document.body.getBoundingClientRect().height);if(Math.abs(h-lastH)>2){lastH=h;parent.postMessage({gg:'height',h:h},'*')}}
  if(window.ResizeObserver)new ResizeObserver(report).observe(document.body);window.addEventListener('load',report);setTimeout(report,600);report();
 }else{
  window.addEventListener('message',function(e){if(e.origin!==ORIGIN||!e.data||e.data.gg!=='height')return;
   var fs=document.getElementsByTagName('iframe');for(var i=0;i<fs.length;i++)if(fs[i].contentWindow===e.source){fs[i].style.height=e.data.h+'px';fs[i].setAttribute('height',e.data.h);fs[i].setAttribute('scrolling','no');fs[i].style.border='0'}});
 }
}
window.ggProfile={open:open,close:close};
function cursor(){if(window.__ggCursor||document.querySelector('script[data-gg-cursor]'))return;var t=document.createElement('script');t.src=HERE+'cursor.js?v='+Math.floor(Date.now()/3e5);t.async=true;t.setAttribute('data-gg-cursor','');document.head.appendChild(t)}
function world(){if(framed||window.__ggWorld||!/(^|\.)tistory\.com$/.test(location.hostname)||/^\/(manage|admin|toolbar)/.test(location.pathname))return;var f=null;try{f=localStorage.getItem('gg-world')}catch(e){}if(f==='0')return;var t=document.createElement('script');t.src=HERE+'world.js?v='+Math.floor(Date.now()/3e5);t.async=true;document.head.appendChild(t)}
function boot(){init();embedSetup();cursor();world()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
