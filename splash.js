/* galgalrobot 입장 애니메이션: 들어올 때마다 바다 친구 하나가 무작위로 나오는 로딩 화면.
   한 세션에 한 번만 보여요. 클릭하면 바로 넘어가요. 움직임 줄이기 설정이거나 다른 페이지 안에 임베드돼 있으면 건너뛰어요.
   다른 사이트(티스토리 스킨 등)에서도 이 한 줄이면 돼요:
   <script src="https://galgalrobot.github.io/playground/splash.js"></script> */
(function(){
 if(window.__ggSplash)return;window.__ggSplash=1;
 try{if(window.top!==window.self)return}catch(e){return}
 var KEY='gg-splash-'+location.host;
 try{if(sessionStorage.getItem(KEY))return;sessionStorage.setItem(KEY,'1')}catch(e){}
 if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;

 var W=72,H=45,c,t=0;
 function p(x,y,col){c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),1,1)}
 function mix(a,b,k){var p1=parseInt(a.slice(1),16),q=parseInt(b.slice(1),16);function ch(s){return Math.round(((p1>>s)&255)*(1-k)+((q>>s)&255)*k)}return'#'+((1<<24)|(ch(16)<<16)|(ch(8)<<8)|ch(0)).toString(16).slice(1)}

 /* ---------- shared scenery ---------- */
 var bub=[[20,40,0],[52,30,9],[34,44,17],[62,38,5]];
 function seabed(){for(var x=0;x<W;x++){p(x,H-2,x%3?'#3a3654':'#4a4468');p(x,H-1,'#28243c')}
  [[8,6],[13,4],[60,7],[65,5]].forEach(function(w,i){for(var j=0;j<w[1];j++)p(w[0]+Math.round(Math.sin(t*.25+i+j*.5)*j/w[1]*1.5),H-3-j,j%2?'#3fae6a':'#2e8a52')})}
 function bubbles(top){bub.forEach(function(b){var yy=b[1]-((t+b[2])*.6)%34;var bx=b[0]+Math.round(Math.sin(t*.3+b[2]));if(yy>(top||2)){p(bx,yy,'#e8ffff');if((b[2]+t)%20<10)p(bx+1,yy-1,'#9fdce8')}})}

 /* ---------- grid creatures (face right) ---------- */
 function Grid(w,h,cy){this.w=w;this.h=h;this.cy=cy;this.c=new Array(w*h)}
 Grid.prototype.set=function(x,y,col){x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<this.w&&y<this.h)this.c[y*this.w+x]=col};
 function drawGrid(g,ox,oy,wave){for(var y=0;y<g.h;y++)for(var x=0;x<g.w;x++){var col=g.c[y*g.w+x];if(!col)continue;var f=1-x/g.w;p(ox+x,oy+y+Math.round(Math.sin(t*.45-x*.16)*wave*f*f),col)}}
 function jaws(g,x,u,from,cy,bot,k,MOUTH,BEL,BELD){var jaw=(u-from)/(1-from),gap=Math.round(jaw*3.4*k)+1;if(gap<2)return bot;
  for(var y=cy;y<cy+gap;y++)g.set(x,y,MOUTH);if(x%2===0)g.set(x,cy,'#fffbe8');else g.set(x,cy+gap-1,'#fffbe8');
  for(y=cy+gap;y<=bot+gap-1;y++)g.set(x,y,y>=bot+gap-2?BELD:BEL);return bot+gap-1}
 function sharkG(L,o){
  var k=L/46,cy=Math.round(9*k)+2,g=new Grid(L,Math.round(22*k)+4,cy),Hm=(o.fat||4.4)*k,tops=[],bots=[];
  for(var x=0;x<L;x++){var u=x/(L-1),w=u<.55?u/.55*.5:.5+(u-.55)/.45*.5,half=.8+(Hm-.8)*Math.pow(Math.sin(Math.PI*w),1.1);
   if(o.blunt&&u>.75)half=Math.max(half,Hm*(.85-(u-.75)/.25*.35));
   var top=Math.round(cy-half),bot=Math.round(cy+half);tops.push(top);
   for(var y=top;y<=bot;y++){var r=(y-top)/Math.max(1,bot-top),col=y===top?o.top:r<.52?o.up:y===bot?o.beld:o.bel;
    if(o.spots&&r<.5&&y>top&&((x+(y%4<2?0:2))%4===0)&&y%2===0)col='#e8f4f8';g.set(x,y,col)}
   bots.push(o.jaw&&u>.8?jaws(g,x,u,.8,cy+1,bot,k,'#5a1424',o.bel,o.beld):bot)}
  var b0=Math.round(.5*L),b1=Math.round(.63*L),ax=b0+Math.round((b1-b0)*.25),FH=(o.fin||6.5)*k;
  for(x=b0;x<=b1;x++){var hh=x<ax?(x-b0)/Math.max(1,ax-b0)*FH:(b1-x)/Math.max(1,b1-ax)*FH;for(var y2=0;y2<hh;y2++)g.set(x,tops[x]-1-y2,y2===Math.floor(hh)-1?o.top:o.finc)}
  for(var j=0;j<=Math.round(8*k);j++){var tx=Math.round(2.5*k-j*.55);g.set(tx,cy-j,o.finc);g.set(tx+1,cy-j,o.finc);if(j<3*k)g.set(tx+2,cy-j,o.finc)}
  for(j=0;j<=Math.round(4.5*k);j++){var tx2=Math.round(2.5*k-j*.45);g.set(tx2,cy+j,o.finc);g.set(tx2+1,cy+j,o.finc)}
  var p0=Math.round(.64*L);for(j=0;j<=Math.round(5.5*k);j++){g.set(p0-j*.75,bots[p0]+j*.8,o.finc);g.set(p0-j*.75+1,bots[p0]+j*.8,o.finc)}
  [.7,.725,.75].forEach(function(f){var gx=Math.round(f*L);for(var y=cy-1;y<=cy+1;y++)g.set(gx,y,o.gill)});
  g.set(Math.round(.86*L),cy-Math.round(1.2*k),'#0b1620');
  return g}
 function mosaG(L){
  var k=L/56,cy=Math.round(8*k)+2,g=new Grid(L,Math.round(24*k)+4,cy),bots=[],NEON='#6fe3d3',FIN='#24506a';
  for(var x=0;x<L;x++){var u=x/(L-1),half=(u<.22?.7+u/.22*2.3:u<.72?3+Math.sin((u-.22)/.5*Math.PI)*1.8:u<.82?3-(u-.72)/.1*.7:2.3-(u-.82)/.18*1.4)*k*1.2;
   var top=Math.round(cy-half),bot=Math.round(cy+half*1.05);
   for(var y=top;y<=bot;y++){var r=(y-top)/Math.max(1,bot-top);g.set(x,y,y===top?'#8fd0e2':r<.42?'#3d7690':r<.6?'#2f6680':y===bot?'#9fb8b0':'#d6e4d2')}
   bots.push(u>.83?jaws(g,x,u,.83,cy,bot,k,'#4a1426','#d6e4d2','#9fb8b0'):bot);
   if(u>.1&&u<.8&&x%4!==3)g.set(x,Math.round(cy-half*.2),NEON)}
  g.set(Math.round(.87*L),cy-Math.round(1.5*k),'#e8ffff');
  for(var j=0;j<=Math.round(7*k);j++){g.set(Math.round(3*k-j*.5),cy+j,FIN);g.set(Math.round(3*k-j*.5)+1,cy+j,FIN)}
  for(j=0;j<=Math.round(3*k);j++){g.set(Math.round(2*k-j*.5),cy-j,FIN);g.set(Math.round(2*k-j*.5)+1,cy-j,FIN)}
  [[.66,6.5],[.36,4.5]].forEach(function(f){var x0=Math.round(f[0]*L),b=bots[x0];for(var i=0;i<=Math.round(f[1]*k);i++){g.set(x0-i*.9,b+i*.75,FIN);g.set(x0-i*.9+1,b+i*.75,FIN)}});
  return g}
 function gridScene(g,wave,extra){return function(){seabed();var ox=Math.round((W-g.w)/2+Math.sin(t*.12)*2),oy=21-g.cy+Math.round(Math.sin(t*.3)*1.2);if(extra)extra(ox,oy);drawGrid(g,ox,oy,wave);bubbles()}}

 /* ---------- hand-drawn creatures ---------- */
 function plesio(){seabed();
  var B='#5fd3e0',L='#b4f3f6',D='#2b8aa6',O='#f2da9c',oy=Math.round(Math.sin(t*.35)*1.5),cx=28,cy=25+oy,hx=0,hy=0;
  function fl(fx,ph){var a=Math.sin(t*.5+ph);for(var i=0;i<5;i++)p(fx-i*.6,cy+4+i*(.4+a*.35),i<3?D:B)}
  fl(cx-6,0);fl(cx+5,1.6);
  for(var i=0;i<8;i++)p(cx-11-i,cy+1+Math.round(Math.sin(t*.4+i*.5)*i*.15),i<5?B:D);
  for(var dy=-5;dy<=5;dy++)for(var dx=-12;dx<=12;dx++){if(dx*dx/144+dy*dy/25>1)continue;var col=dy<=-4?L:dy>=3?O:B;if(dy===5||(dy===4&&Math.abs(dx)>6))col=D;p(cx+dx,cy+dy,col)}
  for(var n=0;n<16;n++){var nx=cx+10+n*1.05,ny=cy-3-n+Math.sin(t*.3+n*.25)*n*.06;p(nx,ny,L);p(nx,ny+1,B);p(nx,ny+2,D);hx=nx;hy=ny}
  for(var ay=-2;ay<=2;ay++)for(var ax=-3;ax<=4;ax++){if(ax*ax/16+ay*ay/5>1)continue;p(hx+1+ax,hy-1+ay,ay<=-2?L:ay>=2?D:B)}
  p(hx+2,hy-2,'#0b1620');bubbles()}
 function shell(cx,cy,R,spin,o){
  for(var dy=-R;dy<=R;dy++)for(var dx=-R;dx<=R;dx++){var d=Math.hypot(dx,dy);if(d>R+.3)continue;var a=Math.atan2(dy,dx)+spin,col;
   if(d>R-1)col=o.line;else if(o.ribs){col=(Math.floor((a+Math.PI)*o.ribs/Math.PI)%2)?o.base:o.rib;if(Math.abs(d-R*.55)<.6)col=o.line}
   else{col=o.base;if(dy<R*.3&&(Math.floor(a*3+d*.45)%2===0))col=o.rib}
   if(d<2.2)col=o.core;p(cx+dx,cy+dy,col)}}
 function tentacles(x,y,col,n){for(var j=0;j<n;j++)for(var i=0;i<6;i++)p(x+i,y+j+Math.round(Math.sin(t*.4+i*.6+j)*.9),i===5?mix(col,'#ffffff',.3):col)}
 function nautilus(){seabed();var cx=32+Math.round(Math.sin(t*.15)*3),cy=22+Math.round(Math.sin(t*.25)*2);
  tentacles(cx+10,cy-1,'#e8b89a',5);
  for(var dy=-3;dy<=3;dy++)for(var dx=-2;dx<=2;dx++)if(dx*dx/4+dy*dy/9<=1)p(cx+9+dx,cy+1+dy,dy<-1?'#7a3a20':'#5a2a18');
  shell(cx,cy,10,0,{base:'#f3e6cc',rib:'#b5562e',line:'#7a3a20',core:'#5a2a18'});
  p(cx+9,cy-1,'#0b1620');bubbles()}
 function ammonite(){seabed();var cx=34,cy=23+Math.round(Math.sin(t*.2)*2);
  tentacles(cx+10,cy,'#d88a7a',4);
  shell(cx,cy,10,t*.06,{base:'#c8a86a',rib:'#9a7a42',line:'#5a4422',core:'#7a5a30',ribs:9});
  p(cx+10,cy-2,'#0b1620');bubbles()}
 function archelon(){seabed();var cx=32+Math.round(Math.sin(t*.12)*3),cy=22+Math.round(Math.sin(t*.3)*1.5),f=Math.sin(t*.4);
  function flip(x0,y0,len,ph){var a=Math.sin(t*.4+ph);for(var i=0;i<len;i++){var X=x0-i*.9,Y=y0+i*(.3+a*.55);p(X,Y,'#5e7044');p(X,Y+1,'#7c8e5a')}}
  flip(cx-9,cy+3,6,1.5);
  for(var dy=-6;dy<=3;dy++)for(var dx=-13;dx<=13;dx++){if(dx*dx/169+(dy<0?dy*dy/36:dy*dy/9)>1)continue;
   var col=dy>=2?'#d8c890':dy<=-5?'#8a9a64':'#6a7a4a';if(dy<2&&(Math.abs(dx)%6===0||dy===-2))col='#4a5a32';p(cx+dx,cy+dy,col)}
  for(var ay=-2;ay<=2;ay++)for(var ax=-3;ax<=3;ax++)if(ax*ax/9+ay*ay/4<=1)p(cx+16+ax,cy+ay,ay<0?'#9aaa76':'#7c8e5a');
  p(cx+19,cy+1,'#5a4422');p(cx+17,cy-1,'#0b1620');
  for(var i=0;i<3;i++)p(cx+13+i,cy+1,'#7c8e5a');
  flip(cx+6,cy+3,9,0);bubbles()}
 function ptero(){
  var sea=30;
  for(var y=0;y<sea;y++)for(var x=0;x<W;x++)if((x*7+y*13)%97===0&&(t+x)%23>3)p(x,y,'#cfe0ff');
  for(var dy=-4;dy<=4;dy++)for(var dx=-4;dx<=4;dx++)if(dx*dx+dy*dy<=16)p(60+dx,8+dy,dx+dy>2?'#e8dca8':'#fff3c8');
  for(x=0;x<W;x++){for(y=sea;y<H;y++)p(x,y,(x+y)%2?'#0f3a6a':'#124c80');}
  for(x=0;x<W;x+=1)if((x+Math.floor(t*.6))%6<3)p(x,sea,'#8fd6ee');
  for(var r=0;r<4;r++){var ry=sea+3+r*3;for(x=56;x<65;x++)if((x+r+Math.floor(t*.5))%3===0)p(x+Math.round(Math.sin(t*.3+r)),ry,'#e8dca8')}
  var cx=30+Math.round(Math.sin(t*.1)*8),cy=15+Math.round(Math.sin(t*.2)*2),f=Math.sin(t*.5),tipY=cy-11*f;
  function wing(tx,ty,col){var sx=cx+1,sy=cy-1,hx=cx-3,hy=cy+1;
   var minY=Math.floor(Math.min(sy,ty,hy)),maxY=Math.ceil(Math.max(sy,ty,hy));
   for(var y=minY;y<=maxY;y++)for(var x=Math.floor(tx);x<=sx;x++){var w1=((sy-hy)*(x-hx)+(hx-sx)*(y-hy)),w2=((hy-ty)*(x-hx)+(tx-hx)*(y-hy)),w3=((ty-sy)*(x-sx)+(sx-tx)*(y-sy));
    if((w1>=0&&w2>=0&&w3>=0)||(w1<=0&&w2<=0&&w3<=0))p(x,y,col)}
   for(var i=0;i<=10;i++)p(sx+(tx-sx)*i/10,sy+(ty-sy)*i/10,'#7a3a2a')}
  wing(cx-15,cy-1-7*f,'#a85a48');
  for(var dy2=-2;dy2<=2;dy2++)for(var dx2=-5;dx2<=5;dx2++)if(dx2*dx2/25+dy2*dy2/4<=1)p(cx+dx2,cy+dy2,dy2<0?'#e8987a':'#c8785a');
  for(var i=0;i<9;i++){p(cx+4+i,cy-1+Math.round(i*.15),'#f0d8a0');if(i<6)p(cx+4+i,cy+Math.round(i*.15),'#d8b880')}
  for(i=0;i<6;i++)p(cx+3-i*.6,cy-2-i*.8,i<4?'#ff7a5a':'#ffb08a');
  p(cx+4,cy-2,'#0b1620');
  wing(cx-21,tipY,'#c86a54');
  for(i=0;i<3;i++)p(cx-4-i,cy+1+i*.3,'#a85a48');
  if(t%40>30){var fx=44+(t%40-30),fy=sea-Math.round(Math.sin((t%40-30)/10*Math.PI)*5);p(fx,fy,'#c8e8f0');p(fx+1,fy,'#8ab8d0')}}


 /* ---------- more friends ---------- */
 function spinoG(L){
  var k=L/58,cy=Math.round(13*k)+2,g=new Grid(L,Math.round(28*k)+4,cy),tops=[],bots=[],SAIL='#c8604a',SAIL2='#e8906a';
  for(var x=0;x<L;x++){var u=x/(L-1),half=(u<.3?1+u/.3*2.6:u<.68?3.6+Math.sin((u-.3)/.38*Math.PI)*1.4:u<.8?3.4-(u-.68)/.12*1.4:2-(u-.8)/.2*1.1)*k;
   var top=Math.round(cy-half),bot=Math.round(cy+half);tops.push(top);bots.push(bot);
   for(var y=top;y<=bot;y++){var r=(y-top)/Math.max(1,bot-top);g.set(x,y,y===top?'#a8b878':r<.5?'#6a7a48':y===bot?'#a89a68':'#c8b888')}
   if(u>.84&&x%2===0)g.set(x,bot,'#fffbe8')}
  for(x=Math.round(.3*L);x<=Math.round(.66*L);x++){var v=(x-.3*L)/(.36*L),h=Math.round(Math.sin(v*Math.PI)*9*k);for(var j=1;j<=h;j++)g.set(x,tops[x]-j,j===h?SAIL2:(x%3===0?'#8a3a2a':SAIL))}
  for(j=-Math.round(4*k);j<=Math.round(4*k);j++){g.set(Math.round(1+Math.abs(j)*.25),cy+j,'#5a6a3a')}
  g.set(Math.round(.82*L),tops[Math.round(.82*L)]+1,'#0b1620');
  [[.6,0],[.36,1]].forEach(function(f){var x0=Math.round(f[0]*L);for(var i=0;i<4*k;i++){g.set(x0-i*.6,bots[x0]+i,'#5a6a3a');g.set(x0-i*.6+1,bots[x0]+i,'#5a6a3a')}});
  return g}
 function ichthyG(L){
  var k=L/50,cy=Math.round(9*k)+2,g=new Grid(L,Math.round(22*k)+4,cy),tops=[],bots=[];
  for(var x=0;x<L;x++){var u=x/(L-1),half=u<.12?.8+u/.12*.8:u<.78?1.6+Math.sin((u-.12)/.66*Math.PI)*3.4*k:u<.84?2.4*k-(u-.78)/.06*1.4*k:.9*k;
   var top=Math.round(cy-half),bot=Math.round(cy+half);tops.push(top);bots.push(bot);
   for(var y=top;y<=bot;y++){var r=(y-top)/Math.max(1,bot-top);g.set(x,y,y===top?'#9ab8e0':r<.5?'#5a7aa8':y===bot?'#b8c8d8':'#e0e8f0')}}
  var ex=Math.round(.79*L);for(var dy=-1;dy<=1;dy++)for(var dx=-1;dx<=1;dx++)g.set(ex+dx,cy-1+dy,(dx||dy)?'#fff6d8':'#0b1620');
  var b0=Math.round(.44*L),b1=Math.round(.56*L);for(x=b0;x<=b1;x++){var hh=Math.round((x<b0+3?(x-b0)/3:(b1-x)/(b1-b0-3))*5*k);for(var j=1;j<=hh;j++)g.set(x,tops[x]-j,'#4a6898')}
  for(j=0;j<=Math.round(6*k);j++){var tx=Math.round(2.5*k-j*.45);g.set(tx,cy-j,'#4a6898');g.set(tx+1,cy-j,'#4a6898');g.set(tx,cy+j,'#4a6898');g.set(tx+1,cy+j,'#4a6898')}
  [[.64,5],[.32,3.5]].forEach(function(f){var x0=Math.round(f[0]*L);for(var i=0;i<f[1]*k;i++){g.set(x0-i*.8,bots[x0]+i*.7,'#4a6898');g.set(x0-i*.8+1,bots[x0]+i*.7,'#4a6898')}});
  return g}
 function dunkleG(L){
  var k=L/52,cy=Math.round(10*k)+2,g=new Grid(L,Math.round(24*k)+4,cy),bots=[];
  for(var x=0;x<L;x++){var u=x/(L-1),half=(u<.2?.8+u/.2*2:u<.6?2.8+(u-.2)/.4*2.6:u<.92?5.4:5.4-(u-.92)/.08*2.4)*k;
   var top=Math.round(cy-half),bot=Math.round(cy+half),armor=u>.6;
   for(var y=top;y<=bot;y++){var r=(y-top)/Math.max(1,bot-top),col=armor?(y===top?'#c8bca0':r<.55?'#8a7e66':'#b0a488'):(y===top?'#8a9a9a':r<.55?'#4e5e60':'#a8b4b0');
    if(armor&&(x===Math.round(.6*L)||x===Math.round(.76*L)||(y===Math.round(cy+half*.15))))col='#5a5040';g.set(x,y,col)}
   bots.push(u>.84?jaws(g,x,u,.84,cy+1,bot,k*1.2,'#3a1418','#b0a488','#8a7e66'):bot)}
  for(x=Math.round(.86*L);x<L;x++){g.set(x,cy+1,'#f4f0e0');}
  var ex=Math.round(.82*L);g.set(ex,cy-Math.round(2*k),'#0b1620');g.set(ex+1,cy-Math.round(2*k),'#ffcf6a');
  for(var j=0;j<=Math.round(6*k);j++){var tx=Math.round(2*k-j*.5);g.set(tx,cy-j,'#4e5e60');g.set(tx+1,cy-j,'#4e5e60')}
  for(j=0;j<=Math.round(3*k);j++){g.set(Math.round(2*k-j*.4),cy+j,'#4e5e60')}
  var p0=Math.round(.6*L);for(j=0;j<5*k;j++){g.set(p0-j*.8,bots[p0]+j*.6,'#4e5e60');g.set(p0-j*.8+1,bots[p0]+j*.6,'#4e5e60')}
  return g}
 var REX=[
  "                    ########  ",
  "                   ##e#######",
  "                   ##########",
  "                   ######wwww",
  "                   #######   ",
  "                  ######     ",
  "#              #########     ",
  "###         ###########a     ",
  " #######################a    ",
  "    ############oooooo##     ",
  "       ##########oooo##      ",
  "         #########           "];
 var REXLEG=[["          ##    ##   ","          ##     ##  ","         ###    ###  "],["           ##  ##    ","          ##   ##    ","         ###  ###    "]];
 function trex(){
  var sea=26;
  for(var y=0;y<sea;y++)for(var x=0;x<W;x++){var k=y/sea;p(x,y,k<.35?'#ffb36b':k<.7?'#ff8a5a':'#e0607a')}
  for(var dy=-5;dy<=5;dy++)for(var dx=-5;dx<=5;dx++)if(dx*dx+dy*dy<=25&&sea-2+dy<sea)p(56+dx,sea-2+dy,'#ffe6a0');
  for(x=34;x<W;x++)for(y=sea;y<H;y++)p(x,y,(x+y)%2?'#2a7ab0':'#2f8ac0');
  for(x=34;x<W;x++)if((x+Math.floor(t*.5))%7<3)p(x,sea,'#cfefff');
  for(y=sea;y<H;y++)for(x=0;x<36-Math.floor((y-sea)*.4);x++)p(x,y,(x*3+y)%7?'#e6c88a':'#d0b070');
  for(x=0;x<34;x++)if((x*7)%11<2)p(x,sea-1,'#5e9a50');
  var roar=t%36>22,step=Math.floor(t/5)%2,ox=4,oy=sea-15-(step?1:0),SK='#5e8a4a',HI='#8ab86a',SH='#3e6034',BE='#e8d8a8';
  REX.forEach(function(row,r){for(var c2=0;c2<row.length;c2++){var ch=row[c2];if(ch===' ')continue;
   var col=ch==='#'?((r===0||REX[r-1][c2]===' '||REX[r-1][c2]===undefined)?HI:(r===REX.length-1||!REX[r+1][c2]||REX[r+1][c2]===' ')?SH:SK):ch==='o'?BE:ch==='w'?'#fffbe8':ch==='a'?SH:'#0b1620';
   var yy=r;if(roar&&c2>=24&&r>=3&&r<=4)yy+=2;p(ox+c2,oy+yy,col)}});
  if(roar){for(var mx=24;mx<=29;mx++){p(ox+mx,oy+3,'#7a1a2a');p(ox+mx,oy+4,'#5a1020')}for(mx=24;mx<=29;mx+=2)p(ox+mx,oy+5,'#fffbe8');
   for(var w=0;w<3;w++){var rx=ox+32+w*3+(t%4),ry=oy+3;p(rx,ry-1-w,'#fff6d8');p(rx+1,ry,'#fff6d8');p(rx,ry+1+w,'#fff6d8')}}
  REXLEG[step].forEach(function(row,r){for(var c3=0;c3<row.length;c3++)if(row[c3]!==' ')p(ox+c3,oy+12+r,r===2?SH:SK)});
  for(var i=0;i<3;i++){var gx=((t*.4+i*14)%40)+34,gy=6+i*3+Math.round(Math.sin(t*.2+i)*1);p(gx,gy,'#3a2a3a');p(gx-1,gy-1,'#3a2a3a');p(gx+1,gy-1,'#3a2a3a')}}
 var CREW=[
  {cap:'수장룡이랑 잠수하는 중',tip:'수장룡은 노처럼 생긴 지느러미 네 개로 헤엄쳤어요.',draw:plesio},
  {cap:'메갈로돈 피해서 잠수하는 중',tip:'메갈로돈은 몸길이가 15m 넘었을 것으로 추정되는 거대한 상어예요.',
   draw:gridScene(sharkG(58,{top:'#9aa8b6',up:'#5a6878',bel:'#e6eaec',beld:'#b8c0c6',finc:'#47545f',gill:'#2f3a44',jaw:1,fat:4.8,fin:7}),1.4,function(ox,oy){for(var i=0;i<3;i++){var fx=ox+62+((t*1.2+i*9)%14),fy=oy+8+i*3;p(fx,fy,'#ffd36b');p(fx+1,fy,'#ffd36b');p(fx-1,fy,'#e0a040')}})},
  {cap:'고래상어 따라 잠수하는 중',tip:'고래상어는 세상에서 가장 큰 물고기지만 작은 플랑크톤을 먹어요.',
   draw:gridScene(sharkG(60,{top:'#6f9cc0',up:'#3f6f96',bel:'#dfe9ee',beld:'#b0c4d0',finc:'#335c80',gill:'#24466a',spots:1,blunt:1,fat:5,fin:5}),1.1,function(ox,oy){for(var i=0;i<3;i++){var fx=ox+30+i*6+Math.round(Math.sin(t*.3+i)*1),fy=oy+21+(i%2);p(fx,fy,'#c8d8e0');p(fx+1,fy,'#e8f0f4');p(fx-1,fy,'#8aa8b8')}})},
  {cap:'익룡 타고 날아가는 중',tip:'익룡은 공룡이 아니라, 공룡과 가까운 하늘을 나는 파충류예요.',draw:ptero},
  {cap:'앵무조개랑 둥둥 뜨는 중',tip:'앵무조개는 껍데기 속 방의 기체와 물을 조절해서 뜨고 가라앉아요.',draw:nautilus},
  {cap:'암모나이트랑 빙글빙글 가라앉는 중',tip:'암모나이트는 백악기 말에 공룡과 함께 사라졌어요.',draw:ammonite},
  {cap:'모사사우루스랑 잠수하는 중',tip:'모사사우루스는 백악기 바다의 꼭대기 포식자였어요.',draw:gridScene(mosaG(56),1.6)},
  {cap:'아르켈론 등에 타고 가는 중',tip:'아르켈론은 몸길이가 4m 넘는 백악기의 거대한 바다거북이에요.',draw:archelon},
  {cap:'티라노사우루스가 바다 보고 포효하는 중',tip:'티라노사우루스는 백악기 후기의 육식 공룡이에요. 바다엔 안 살았지만 바다 구경은 했겠죠?',draw:trex},
  {cap:'스피노사우루스랑 헤엄치는 중',tip:'스피노사우루스는 등에 커다란 돛이 달린 공룡으로, 물속에서 사냥했다는 연구도 있어요.',draw:gridScene(spinoG(58),1.6)},
  {cap:'어룡이랑 물살 가르는 중',tip:'어룡은 돌고래처럼 생겼지만 중생대 바다에 살았던 파충류예요.',draw:gridScene(ichthyG(50),1.3)},
  {cap:'둔클레오스테우스 피해서 잠수하는 중',tip:'둔클레오스테우스는 데본기 바다에 살았던, 갑옷 입은 거대한 물고기예요.',draw:gridScene(dunkleG(54),1.2)}
 ];
 var pick=CREW[Math.floor(Math.random()*CREW.length)];

 if(!document.querySelector('link[href*="galmuri"]')){var l=document.createElement('link');l.rel='stylesheet';l.href='https://cdn.jsdelivr.net/npm/galmuri@2.40.3/dist/galmuri.css';document.head&&document.head.appendChild(l)}
 var st=document.createElement('style');
 st.textContent='#gg-splash{position:fixed;inset:0;z-index:2147483647;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;background:radial-gradient(circle at 50% 42%,#0f3550 0,#071b2c 60%,#030c16 100%);color:#eef6f7;font:15px/1.6 Galmuri11,"Apple SD Gothic Neo",sans-serif;text-align:center;cursor:pointer;transition:opacity .45s ease,visibility .45s}'
  +'#gg-splash.out{opacity:0;visibility:hidden}'
  +'#gg-splash canvas{width:288px;max-width:80vw;height:auto;image-rendering:pixelated}'
  +'#gg-splash b{font:400 22px/1.3 Galmuri14,Galmuri11,sans-serif;color:#f2da9c;letter-spacing:.02em;text-wrap:balance}'
  +'#gg-splash b i{display:inline-block;width:1.6em;text-align:left;font-style:normal}'
  +'#gg-splash small{display:block;font-size:12px;color:#6fe3d3;letter-spacing:.12em;margin-bottom:2px}'
  +'#gg-splash p{margin:0;max-width:30ch;color:#9dbccb;font-size:14px;text-wrap:balance}';
 (document.head||document.documentElement).appendChild(st);

 var el=document.createElement('div');el.id='gg-splash';el.setAttribute('role','status');el.setAttribute('aria-label','불러오는 중');
 el.innerHTML='<canvas width="'+W+'" height="'+H+'"></canvas><b></b><p><small>알고 있었나요?</small></p>';
 var bEl=el.querySelector('b');bEl.appendChild(document.createTextNode(pick.cap));var dots=document.createElement('i');bEl.appendChild(dots);
 el.querySelector('p').appendChild(document.createTextNode(pick.tip));
 document.documentElement.appendChild(el);
 c=el.querySelector('canvas').getContext('2d');

 function frame(){c.clearRect(0,0,W,H);pick.draw()}
 var start=Date.now(),done=false,loaded=document.readyState==='complete',last=0;
 function loop(ts){if(done)return;if(ts-last>70){last=ts;t++;frame();dots.textContent='...'.slice(0,1+Math.floor(t/6)%3)}
  var el2=Date.now()-start;if((loaded&&el2>1500)||el2>3800)finish();requestAnimationFrame(loop)}
 function finish(){if(done)return;done=true;el.classList.add('out');setTimeout(function(){el.remove();st.remove()},500)}
 window.addEventListener('load',function(){loaded=true});
 el.addEventListener('click',finish);
 document.addEventListener('keydown',function(e){if(e.key==='Escape')finish()},{once:true});
 window.__ggSplashCrew=CREW.length;
 frame();requestAnimationFrame(loop);
})();
