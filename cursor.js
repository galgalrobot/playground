/* galgalrobot의 공룡시대 · 픽셀 커서와 물방울 클릭, 앵무조개 탭 아이콘
   <script src="https://galgalrobot.github.io/playground/cursor.js"></script> 한 줄이면 돼요. */
(function(){
if(window.__ggCursor)return;window.__ggCursor=1;
var BASE='https://galgalrobot.github.io/playground/';

/* ---------- 탭 아이콘: 앵무조개 ---------- */
function icons(){
 var h=document.head;if(!h||h.querySelector('link[data-gg-icon]'))return;
 [].slice.call(h.querySelectorAll('link[rel~="icon"],link[rel="shortcut icon"],link[rel="apple-touch-icon"]')).forEach(function(l){l.parentNode.removeChild(l)});
 [['icon',BASE+'favicon-32.png','image/png','32x32'],['icon',BASE+'favicon.svg','image/svg+xml','any'],['apple-touch-icon',BASE+'apple-touch-icon.png','','192x192']].forEach(function(a){
  var l=document.createElement('link');l.rel=a[0];l.href=a[1];if(a[2])l.type=a[2];l.sizes=a[3];l.setAttribute('data-gg-icon','');h.appendChild(l)});
}
icons();

/* ---------- 커서 그림 (픽셀 문자열 → PNG) ---------- */
var fine=window.matchMedia&&matchMedia('(pointer:fine)').matches;
var PAL={K:'#0b1630',W:'#f4fbff',A:'#bfeef5',T:'#5cc8d8',D:'#2a8fb0',
 a:'#7a3a20',b:'#b5562e',c:'#f3e6cc',d:'#5a2a18',e:'#0b1620',f:'#e8b89a',o:'#0b1630'};
var ARROW=[
 'K..........',
 'KK.........',
 'KWK........',
 'KWWK.......',
 'KWAWK......',
 'KWAAWK.....',
 'KWAAAWK....',
 'KWAAATWK...',
 'KWAATTTWK..',
 'KWATTTTTWK.',
 'KWATTKKKKKK',
 'KWTKTDK....',
 'KWK.KTDK...',
 'KK..KTDK...',
 'K....KTDK..',
 '......KK...'];
/* 탭 아이콘과 같은 앵무조개를 좌우로 뒤집어서 촉수가 가리키는 쪽이 클릭 지점 */
var NAUT=[
 '.....aaaaa......',
 '...aabbcbbaa....',
 '..aaccbccbcaa...',
 '..abbccbcbcba...',
 '.abccbbbcbcbca..',
 '.accbbdddcbcce..',
 '.accbbdddbccbdff',
 '.acbccdddbbbddd.',
 '.acccccccccccdff',
 '..acccccccccad..',
 '..aacccccccaa.ff',
 '...aacccccaa....',
 '.....aaaaa......'].map(function(r){return r.split('').reverse().join('')});
/* 밝은 바탕에서도 보이게 바깥에 1픽셀 테두리 */
function outline(rows){
 var h=rows.length+2,w=rows[0].length+2,g=[];
 for(var y=0;y<h;y++){g.push([]);for(var x=0;x<w;x++){var r=rows[y-1],ch=r&&r[x-1];g[y].push(ch&&ch!=='.'?ch:'.')}}
 var out=g.map(function(r){return r.slice()});
 for(y=0;y<h;y++)for(x=0;x<w;x++)if(g[y][x]==='.'){
  for(var dy=-1;dy<=1;dy++)for(var dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;var n=g[y+dy]&&g[y+dy][x+dx];if(n&&n!=='.'&&n!=='o'){out[y][x]='o';dy=2;break}}
 }
 return out.map(function(r){return r.join('')});
}
function url(rows,s){
 var c=document.createElement('canvas');c.width=rows[0].length*s;c.height=rows.length*s;var g=c.getContext('2d');
 rows.forEach(function(r,y){for(var x=0;x<r.length;x++){var col=PAL[r[x]];if(col){g.fillStyle=col;g.fillRect(x*s,y*s,s,s)}}});
 try{return c.toDataURL('image/png')}catch(e){return null}
}
function cur(rows,hx,hy,fb,imp){
 var a=url(rows,2),b=url(rows,4),i=imp?' !important':'';if(!a)return '';
 return 'cursor:url("'+a+'") '+hx+' '+hy+','+fb+i+';cursor:-webkit-image-set(url("'+a+'") 1x,url("'+b+'") 2x) '+hx+' '+hy+','+fb+i+';';
}
function styles(){
 if(!fine||document.getElementById('gg-cursor-css'))return;
 var nr=outline(NAUT),arrow=cur(ARROW,0,0,'auto'),hand=cur(nr,2,14,'pointer',1);
 if(!arrow)return;
 var st=document.createElement('style');st.id='gg-cursor-css';
 st.textContent='html,body{'+arrow+'}'+
  'a,a *,button,button *,summary,label[for],select,[role=button],[role=link],[role=tab],[onclick],input[type=submit],input[type=button],input[type=checkbox],input[type=radio],.cursor-pointer{'+hand+'}'+
  'input:not([type=submit]):not([type=button]):not([type=checkbox]):not([type=radio]),textarea,[contenteditable=true]{cursor:text !important}';
 (document.head||document.documentElement).appendChild(st);
}

/* ---------- 클릭하면 물방울 ---------- */
var still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var cv,ctx,parts=[],running=false,P=3;
var COL=['#ffffff','#bff4ff','#7fe0ee','#5cc8d8','#9fd8ff'];
function canvas(){
 if(cv)return;cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');
 cv.style.cssText='position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:2147483646;image-rendering:pixelated';
 document.body.appendChild(cv);ctx=cv.getContext('2d');size();addEventListener('resize',size);
}
function size(){cv.width=Math.ceil(innerWidth/P);cv.height=Math.ceil(innerHeight/P)}
function burst(x,y){
 canvas();x=Math.round(x/P);y=Math.round(y/P);
 for(var i=0;i<8;i++){var a=i/8*Math.PI*2+Math.random()*.4,v=1.1+Math.random()*.9;
  parts.push({k:'drop',x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1.2,life:18+Math.random()*8,c:COL[i%COL.length]})}
 for(i=0;i<3;i++)parts.push({k:'bub',x:x+(i-1)*4,y:y-1,vx:0,vy:-(.5+Math.random()*.4),life:34+i*6,ph:Math.random()*6,r:i===1?2:1});
 parts.push({k:'ring',x:x,y:y,life:10,t:0});
 if(!running){running=true;requestAnimationFrame(step)}
}
function step(){
 ctx.clearRect(0,0,cv.width,cv.height);
 parts=parts.filter(function(p){return p.life>0});
 parts.forEach(function(p){
  p.life--;
  if(p.k==='drop'){p.vy+=.16;p.x+=p.vx;p.y+=p.vy;ctx.fillStyle=p.c;ctx.fillRect(Math.round(p.x),Math.round(p.y),1,1);if(p.life>12){ctx.fillStyle='#ffffff';ctx.fillRect(Math.round(p.x-p.vx*.6),Math.round(p.y-p.vy*.6),1,1)}}
  else if(p.k==='bub'){p.y+=p.vy;var bx=Math.round(p.x+Math.sin(p.life*.35+p.ph)),by=Math.round(p.y),r=p.r;
   ctx.fillStyle='#bff4ff';ctx.fillRect(bx-r,by-r-1,r*2+1,1);ctx.fillRect(bx-r,by+r+1,r*2+1,1);ctx.fillRect(bx-r-1,by-r,1,r*2+1);ctx.fillRect(bx+r+1,by-r,1,r*2+1);
   ctx.fillStyle='#ffffff';ctx.fillRect(bx-r,by-r,1,1)}
  else{p.t++;var R=p.t+1,rx=p.x,ry=p.y;ctx.fillStyle=p.t<5?'#ffffff':'#7fe0ee';
   for(var k=0;k<12;k++){var an=k/12*Math.PI*2;ctx.fillRect(Math.round(rx+Math.cos(an)*R*1.4),Math.round(ry+Math.sin(an)*R*.7),1,1)}}
 });
 if(parts.length)requestAnimationFrame(step);else{running=false;ctx.clearRect(0,0,cv.width,cv.height)}
}
function onDown(e){if(e.button!==0||(e.pointerType&&e.pointerType!=='mouse'&&e.pointerType!=='pen'))return;burst(e.clientX,e.clientY)}

function boot(){styles();icons();if(!still&&document.body)addEventListener('pointerdown',onDown,{passive:true})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
