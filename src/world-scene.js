/* ---------- world: 하늘 → 육지 → 바다 → 심해, 스크롤하면 카메라가 내려가요 ---------- */
const WATER=['#7ad6e2','#43aed0','#2886b4','#1b6496','#124676','#0b2e56','#061c3a','#030f24'];
function envW(){const T=TOD[todNow],d=T.dark||0,n='#050c1c';
 return{T,d,sky:T.sky,sun:T.sun,moon:T.moon,cloud:T.cloud,sunR:T.sunR,sunY:T.sunY,
  water:WATER.map((c,i)=>mix(c,n,d*(1-i/9))),grass:mix('#79b84e',n,d*.7),grass2:mix('#4f8f3a',n,d*.7),plant:mix('#3f7a34',n,d*.7),
  dirt:[mix('#8a6040',n,d*.6),mix('#6e4a32',n,d*.6),mix('#58392a',n,d*.6)],rock:[mix('#4e4660',n,d*.5),mix('#3c3650',n,d*.5),mix('#2c283e',n,d*.5)],
  far:mix('#7c6c9c',n,d),far2:mix('#5a4c7c',n,d),sand:[mix('#3a4a66',n,d*.3),mix('#28344c',n,d*.3)]}}
const cv=document.createElement('canvas'),ctx=cv.getContext('2d');cv.id='gg-world';cv.setAttribute('aria-hidden','true');
let W=0,VH=0,WH=0,P=4,bg=null,frame=null,img=null,mobs=[],tick=0,cam=0,G={};
const still=matchMedia('(prefers-reduced-motion: reduce)');
function geoW(){const HZ=Math.round(VH*.66),lift=Math.max(10,Math.round(VH*.1)),LX=Math.round(W*(W<160?.5:.42)),FL=WH-Math.round(VH*.3);
 const shore=LX+Math.round(lift*1.3);
 return{HZ,lift,LX,FL,shore,cliff:y=>{if(y<=HZ)return shore;const end=Math.round(W*.05),k=(shore-end)/((FL-HZ)*.4);return Math.max(end,Math.round(shore-(y-HZ)*k+Math.sin(y*.21)*2+Math.sin(y*.05)*3))},top:HZ-lift}}
function fern(b,x,base,h,c,c2){for(let j=0;j<h;j++){px(b,x,base-j,c2);if(j>1&&j%2===0){const s=j%4?1:-1;for(let k=1;k<=Math.ceil((h-j)/2)+1;k++)px(b,x+s*k,base-j-Math.round(k*.5),c)}}}
function palm(b,x,base,h,E){for(let i=0;i<h;i++){px(b,x+Math.round(Math.sin(i*.18)*1.2),base-i,i%3?'#6a4428':'#8a5a34');px(b,x+1+Math.round(Math.sin(i*.18)*1.2),base-i,'#4a2e1c')}
 const tx=x+Math.round(Math.sin(h*.18)*1.2),t=base-h;[[-1,0],[1,0],[-1,-.7],[1,-.7],[-.4,-1],[.5,-1],[-1,.5],[1,.5]].forEach(([dx,dy],j)=>{for(let k=1;k<8;k++)px(b,tx+dx*k+(dx>0),t+dy*k*.6+k*k*.1,j%2?E.grass:E.plant)})}
/* 플레이어: 초록 바다거북. 위에서는 해변을 걷고, 스크롤하면 바다로 따라 내려와요 */
const TP={shell:'#3fae4a',shell2:'#2a8a3a',rim:'#1f6a2c',scute:'#8ad860',belly:'#e8e0a0',skin:'#6ad27a',skin2:'#3a9a4a',eye:'#0b1620'};
let me=null;
/* 공룡은 거북이와 헷갈리지 않게 초록을 빼요: 티라노는 주황, 초기 공룡은 보라, 용각류는 모래색 */
SP.rex.pal=['#c8643a','#ec9a5c','#8a3a22','#f4dcae','#8a3a22','#fffbe8'];
SP.dino.pal=['#7a62b8','#a894e0','#4a3a82','#e6ddf4','#5a4894'];
SP.mosa.pal=['#56607e','#8a96b8','#323a56','#e2dcec','#424c6a'];
SP.sauro.pal=['#a87a4a','#d6a66a','#6a4a2c','#eedcb4','#80603c'];
function turtle(b,x,y,t,f,swim){x=Math.round(x);y=Math.round(y);const X=dx=>x+(f?-dx:dx);
 const flip=(x0,y0,len,ph,big)=>{const a=swim?Math.sin(t*.45+ph):Math.sin(t*.6+ph)*.35;for(let i=0;i<len;i++){const px0=x0+(f?i*.9:-i*.9)*(big?1:.7),py=y0+i*(swim?(.25+a*.6):(.8+a));px(b,px0,py,i===len-1?TP.skin2:TP.skin);px(b,px0,py+1,TP.skin2)}};
 flip(X(-6),y+2,swim?5:3,1.6,0);
 for(let dy=-5;dy<=2;dy++)for(let dx=-9;dx<=9;dx++){if(dx*dx/81+(dy<0?dy*dy/25:dy*dy/4)>1)continue;
  let c=dy>=1?TP.belly:dy<=-4?TP.scute:TP.shell;if(dy<1&&dy>-4&&(Math.abs(dx)%5===0||dy===-2))c=TP.shell2;if(dy===0)c=TP.rim;px(b,X(dx),y+dy,c)}
 for(let ay=-2;ay<=1;ay++)for(let ax=-2;ax<=2;ax++)if(ax*ax/4+ay*ay/3<=1)px(b,X(11+ax),y-1+ay,ay<0?TP.skin:TP.skin2);
 px(b,X(12),y-2,TP.eye);px(b,X(10),y,TP.skin2);px(b,X(13),y,'#c0505a');
 flip(X(5),y+2,swim?7:3,0,1);
 if(!swim){px(b,X(-3),y+3+(Math.floor(t/3)%2),TP.skin2);px(b,X(4),y+3+(Math.floor(t/3+1)%2),TP.skin2)}}
function buildW(){
 const E=envW(),b=new Buf(W,WH),r=rng(77),g=geoW(),{HZ,lift,LX,FL,shore,cliff,top}=g;G=g;
 // 하늘
 grad(b,0,HZ,E.sky);
 if(E.moon)for(let i=0;i<W*HZ/90;i++){px(b,r()*W,r()*HZ*.8,i%6?'#8fa0cc':'#ffffff')}
 const sx=Math.round(W*.8),sy=Math.round(HZ*E.sunY*.9),sr=Math.max(4,Math.round(VH*E.sunR*.8));
 for(let dy=-sr;dy<=sr;dy++)for(let dx=-sr;dx<=sr;dx++){if(Math.hypot(dx,dy)>sr+.3)continue;if(!E.moon&&dy>sr*.15&&dy%3===0)continue;px(b,sx+dx,sy+dy,dy<-sr*.4?mix(E.sun,'#ffffff',.4):E.sun)}
 if(E.moon)for(let dy=-sr;dy<=sr;dy++)for(let dx=-sr;dx<=sr;dx++)if(Math.hypot(dx-sr*.55,dy+sr*.2)<=sr*.85)px(b,sx+dx,sy+dy,E.sky[Math.min(4,Math.floor(Math.max(0,sy)/HZ*5))]);
 for(let i=0;i<Math.max(5,W/40);i++)cloud(b,Math.round(r()*W),Math.round(6+r()*HZ*.45),Math.round(12+r()*26),E.cloud);
 // 먼 산과 화산
 for(let x=0;x<W;x++){const h=(Math.sin(x*.045+1)*.6+Math.sin(x*.017+3)*.9+1.7)*VH*.045;const t0=HZ-Math.round(h);for(let y=t0;y<HZ;y++)px(b,x,y,y===t0?mix(E.far,'#ffffff',.2):mix(E.far,E.sky[4],(y-t0)/(h+1)*.4))}
 const vx=Math.round(W*.2),vh=Math.round(VH*.3);
 for(let j=0;j<vh;j++){const half=Math.round(3+j*.85);for(let i=-half;i<=half;i++)px(b,vx+i,HZ-vh+j,i<-half*.3?mix(E.far2,'#ffffff',.08):E.far2)}
 rect(b,vx-3,HZ-vh,7,1,'#ff9a3a');rect(b,vx-2,HZ-vh-1,5,1,'#ffd27a');for(let j=1;j<9;j++)px(b,vx+(j%2)-(j>4?1:0),HZ-vh+j*2,j%3?'#ff7a3a':'#ffb04a');
 G.vol={x:vx,y:HZ-vh};
 // 바다 (수면 아래 전부)
 grad(b,HZ,FL,E.water,1);
 rect(b,0,HZ,W,1,mix(E.water[0],'#ffffff',.5));
 // 해저
 for(let y=FL;y<WH;y++)for(let x=0;x<W;x++){const t=(y-FL)/(WH-FL);px(b,x,y,t>(BY[(y&3)*4+(x&3)]+.5)/16?E.sand[1]:E.sand[0])}
 for(let x=0;x<W;x++){const h=Math.round((Math.sin(x*.05)*.5+Math.sin(x*.13+2)*.4+1)*VH*.04);for(let y=FL-h;y<FL;y++)px(b,x,y,mix(E.water[6],E.sand[0],.5))}
 for(let i=0;i<W/25;i++){const x=Math.round(r()*W),rw=Math.round(3+r()*6);rect(b,x,FL-2,rw,2,'#3a4a5e');rect(b,x+1,FL-3,rw-2,1,'#566a80')}
 for(let i=0;i<W/60;i++){const x=Math.round(W*.3+r()*W*.65),y=Math.round(FL+4+r()*(WH-FL-8)),R=2+Math.round(r()*2);ammo(b,x,y,R,['#6a7488','#4a5468'],r()<.5,false)}
 // 육지: 고원 + 바다로 내려가는 절벽
 for(let y=top-2;y<FL;y++){const edge=y<HZ?Math.round(LX+(y-top)/(lift)*(shore-LX)+(y<top+3?Math.sin(y)*.5:0)):cliff(y);
  for(let x=0;x<edge;x++){const depth=y-top;let c;
   if(y<HZ){c=depth<2?E.grass:depth<4?E.grass2:E.dirt[Math.floor((y*3+Math.floor(x/7))/9)%3];if(depth>=4&&(x*7+y*3)%17===0)c=mix(c,'#000000',.2)}
   else{const dd=(y-HZ)/(FL-HZ),bx=Math.floor((x+(Math.floor(y/5)%2)*4)/8),by=Math.floor(y/5),hsh=(bx*73856093^by*19349663)>>>0;c=E.rock[hsh%3];if(y%5===0||(x+(Math.floor(y/5)%2)*4)%8===0)c=mix(c,'#000000',.3);if(x>edge-3)c=mix(E.rock[0],'#9fb0c8',.25);c=mix(c,E.water[5],dd*.6)}
   px(b,x,y,c)}}
 for(let x=0;x<shore;x++){const yy=top+Math.round(Math.max(0,(x-LX)/(shore-LX))*lift);if(x<LX&&(x*13)%7===0)px(b,x,yy-3>top-3?top-1:yy-1,E.grass)}
 // 육지 장식
 palm(b,Math.round(LX*.12),top,Math.round(VH*.16),E);palm(b,Math.round(LX*.86),top,Math.round(VH*.2),E);palm(b,Math.round(LX*.62),top,Math.round(VH*.12),E);
 for(let i=0;i<LX/9;i++)fern(b,Math.round(r()*LX),top,3+Math.round(r()*4),E.grass,E.plant);
 for(let i=0;i<3;i++){const x=Math.round(LX*(.35+i*.04)),y=top-2;rect(b,x,y,2,2,'#f3e6cc');px(b,x,y,'#ffffff')}
 // 절벽의 산호와 해초
 const corals=['#ff7aa0','#ff9a4a','#b27aff','#ffd04a','#6ae0c0'];
 for(let i=0;i<(FL-HZ)/14;i++){const y=Math.round(HZ+12+r()*(FL-HZ-20)),x=cliff(y),h=Math.round(3+r()*5),c=corals[i%5];for(let j=0;j<h;j++){px(b,x+j,y-Math.round(j*.4),c);if(j%2)px(b,x+j,y-Math.round(j*.4)-1,mix(c,'#ffffff',.3))}}
 for(let y=HZ+1;y<HZ+(FL-HZ)*.4;y+=2){const x=cliff(y);if(rng(y)()<.5)px(b,x-1,y,mix('#3f8a5a',E.water[2],(y-HZ)/(FL-HZ)))}
 G.weeds=[];for(let i=0;i<W/10;i++)G.weeds.push([Math.round(r()*W),Math.round(5+r()*VH*.12)]);
 bg=b;frame=new Buf(W,VH);img=new ImageData(new Uint8ClampedArray(frame.d.buffer),W,VH);
}
function spawnW(){
 const{HZ,LX,FL,top}=G,r=rng(13);mobs=[];me={x:LX*.55,y:top-3,f:false};
 const land=(k,x,v)=>mobs.push({k,x,y:top-SP[k].rows.length+1,v,ph:r()*6,land:1,min:2,max:LX-sw(k)-2});
 land('rex',LX*.45,.22);land('sauro',LX*.08,.08);if(W>200)land('dino',LX*.7,-.3);
 for(let i=0;i<3;i++)mobs.push({k:'ptero',x:r()*W,y:Math.round(VH*.12+r()*HZ*.35),v:(.35+r()*.3)*(i%2?-1:1),ph:r()*6});
 const sea=(k,y,v)=>mobs.push({k,x:r()*W,y:Math.round(y),v,ph:r()*6});
 sea('plesio',HZ+VH*.12,.3);sea('mosa',HZ+(FL-HZ)*.3,-.42);sea('ichthy',HZ+(FL-HZ)*.18,.5);sea('ichthy',HZ+(FL-HZ)*.5,-.45);sea('plesio',HZ+(FL-HZ)*.62,-.25);
 for(let i=0;i<6;i++)mobs.push({k:'ammo',x:r()*W,y:Math.round(HZ+12+(FL-HZ-24)*r()),v:(.08+r()*.1)*(r()<.5?-1:1),ph:r()*6,c:AMMO[i%4],R:W>200?3:2});
 for(let i=0;i<3;i++)mobs.push({k:'nauti',x:r()*W,y:Math.round(HZ+(FL-HZ)*(.6+r()*.35)),v:(.1+r()*.08)*(i%2?1:-1),ph:r()*6,R:W>200?4:3});
 for(let i=0;i<6;i++)mobs.push({k:'fish',x:r()*W,y:Math.round(HZ+8+(FL-HZ-16)*r()),v:(.4+r()*.3)*(i%2?-1:1),ph:r()*6,c:['#f2e6a0','#9fe6f0','#ffb0a0'][i%3]});
 for(let i=0;i<24;i++)mobs.push({k:'bub',x:r()*W,y:HZ+r()*(FL-HZ),v:.25+r()*.25,ph:r()*6});
}
function drawW(){
 if(!bg)return;const E=envW(),{HZ,FL}=G,t=tick,c=Math.max(0,Math.min(WH-VH,Math.round(cam)));
 frame.d.set(bg.d.subarray(c*W,(c+VH)*W));mobs=mobs.filter(m=>m.life==null||(m.life>0&&m.y>HZ+1));
 const P2=(x,y,col)=>px(frame,x,y-c,col),on=(y,h)=>y+h>=c&&y-h<=c+VH;
 // 수면 반짝임과 해 그림자
 if(on(HZ,6)){const sx=Math.round(W*.8);for(let k=1;k<5;k++){const w=Math.max(1,Math.round(VH*E.sunR*(1.2-k*.2)));const o=Math.round(Math.sin(t*.3+k)*2);for(let i=-w;i<w;i++)P2(sx+i+o,HZ+k*2,mix(E.sun,E.water[0],.35+k*.1))}
  for(let i=0;i<W/8;i++)if((i*7+t)%9<2)P2((i*37+t)%W,HZ+1+(i%3),'#ffffff')}
 // 화산 연기
 if(G.vol&&on(G.vol.y,30))for(let i=0;i<5;i++){const a=(t*.4+i*9)%40,x=G.vol.x+Math.round(Math.sin((t+i*13)*.05)*3+a*.15),y=G.vol.y-3-a;const s=1+Math.floor(a/14);for(let dx=0;dx<s;dx++)for(let dy=0;dy<s;dy++)P2(x+dx,y+dy,mix('#d8d0e0',E.sky[1],a/40))}
 // 해초
 if(on(FL,VH*.15))G.weeds.forEach(([x,h],i)=>{for(let j=0;j<h;j++)P2(x+Math.round(Math.sin(t*.12+i+j*.3)*j/h*2),FL-j,j%2?'#3f8a5a':'#2c6a46')});
 for(const m of mobs){
  if(m.land){const roar=m.k==='rex'&&(t%100)>78;if(!roar){m.x+=m.v;if(m.x<m.min||m.x>m.max){m.v=-m.v;m.x=Math.max(m.min,Math.min(m.max,m.x))}}
   if(!on(m.y,30))continue;const f=m.v<0,step=Math.floor(t/3+m.ph)%2;sprite(frame,m.k,Math.round(m.x),m.y-c-(step&&!roar?1:0),f);
   if(roar){const w=sw('rex'),X=k=>Math.round(m.x)+(f?w-1-k:k),Y=m.y-c;for(let k=24;k<=29;k++){px(frame,X(k),Y+3,'#7a1a2a');px(frame,X(k),Y+4,'#5a1020');px(frame,X(k),Y+5,k%2?'#fffbe8':'#c8643a');px(frame,X(k),Y+6,'#8a3a22')}
    for(let q=0;q<3;q++){const d=(f?-1:1)*(3+q*3+(t%4)),rx=X(29)+d,ry=Y+4;px(frame,rx,ry-1-q,'#fff6d8');px(frame,rx+(f?1:-1),ry,'#fff6d8');px(frame,rx,ry+1+q,'#fff6d8')}}
   continue}
  if(m.k!=='bub'){m.x+=m.v;const span=48;if(m.v>0&&m.x>W+span)m.x=-span;if(m.v<0&&m.x<-span)m.x=W+span}
  else{m.y-=m.v;if(m.life!=null)m.life--;else if(m.y<HZ+2){m.y=FL-3;m.x=Math.random()*W}}
  if(!on(m.y,40))continue;
  const bob=Math.round(Math.sin(t*.1+m.ph)*1.5),f=m.v<0,y=m.y-c+bob;
  if(m.k==='ammo'||m.k==='nauti'){ammo(frame,m.x,y,m.R,m.c,!f,m.k==='nauti');if(m.k==='nauti'&&(t+Math.round(m.ph*10))%16<8)px(frame,Math.round(m.x)+(f?-m.R-2:m.R+2),y-2,'#fff3a0')}
  else if(m.k==='ptero')sprite(frame,(Math.floor(t/4+m.ph)%2)?'pA':'pB',m.x,y,f);
  else if(m.k==='fish'){for(let j=0;j<7;j++){const fx=Math.round(m.x+(j%4)*4-(j>3?2:0)),fy=y+(j>3?3:0)+Math.round(Math.sin(t*.2+j)*.6);px(frame,fx,fy,m.c);px(frame,fx+(f?1:-1),fy,mix(m.c,'#000000',.3))}}
  else if(m.k==='bub')px(frame,Math.round(m.x+Math.sin(t*.2+m.ph)),m.y-c,'#bfeaf0');
  else sprite(frame,m.k,m.x,y,f)}
 if(me){const{top,LX,shore,HZ,cliff}=G,margin=W>=300?W-16:Math.round(W*.82);
  const sp=c/(VH*.35);let tx,ty;
  if(sp<.5){tx=LX*.55+(LX-4-LX*.55)*(sp/.5);ty=top-3}
  else if(sp<1){const k=(sp-.5)/.5;tx=LX+(shore+8-LX)*k;ty=top-3+(HZ+3-top)*k}
  else{if(!me.g||(t>me.gt&&!me.hold)){me.g={x:Math.random(),y:Math.random(),side:Math.floor(Math.random()*8)};me.gt=t+80+Math.floor(Math.random()*120)}
   /* 글 창 뒤로 숨지 않게: 화면에서 비어 있는 바다(창 옆, 창 사이)에서만 떠다녀요 */
   const sc=innerWidth/W,F=(window.__gwFree||[]).filter(z=>z.x1-z.x0>=10*sc&&z.y1-z.y0>=8*sc);
   if(F.length){const z=F[me.g.side%F.length],pad=4*sc;ty=c+(z.y0+pad+(z.y1-z.y0-2*pad)*me.g.y)/sc;tx=(z.x0+pad+(z.x1-z.x0-2*pad)*me.g.x)/sc}
   else{ty=c+VH*(.22+me.g.y*.6);tx=W-14}
   ty=Math.min(Math.max(HZ+6,ty),G.FL-8);tx=Math.min(W-12,Math.max(cliff(ty)+14,tx))}
  const sea=sp>=1&&me.y>HZ+1,far=Math.abs(tx-me.x)+Math.abs(ty-me.y)>24,k1=sea?(far?.035:.012):.06,k2=sea?(far?.05:.015):.12,dx=tx-me.x;if(sea&&me.pc!=null)me.y+=c-me.pc;me.pc=c;if(!me.hold){me.x+=dx*k1;me.y+=(ty-me.y)*k2}if(Math.abs(dx)>(sea?3:.6))me.f=dx<0;
  const swim=me.y>HZ+1,yy=me.y-c+(swim?Math.round(Math.sin(t*.12)*2+Math.sin(t*.047)*1.5):0);
  const sc=innerWidth/W;me.sx=me.x*sc;me.sy=(yy-1)*sc;me.sr=sc;me.vis=yy>-12&&yy<VH+12;
  if(yy>-12&&yy<VH+12){turtle(frame,me.x,yy,t,me.f,swim);
   const ay=yy-10+(Math.floor(t/5)%2);for(let i=-2;i<=2;i++)px(frame,Math.round(me.x)+i,ay,'#ffd27a');for(let i=-1;i<=1;i++)px(frame,Math.round(me.x)+i,ay+1,'#ffd27a');px(frame,Math.round(me.x),ay+2,'#ffd27a');
   if(swim&&t%10===0)mobs.push({k:'bub',x:me.x+(me.f?-12:12),y:me.y-3,v:.4,ph:0,life:45})}}
 ctx.putImageData(img,0,0);
}
function camTarget(){const de=document.documentElement,max=Math.max(1,de.scrollHeight-innerHeight);return Math.min(1,Math.max(0,scrollY/max))*(WH-VH)}
function sizeW(){const p=innerWidth<620?3:4,w=Math.ceil(innerWidth/p),h=Math.ceil(innerHeight/p);
 if(w===W&&Math.abs(h-VH)<VH*.15&&p===P)return;P=p;W=w;VH=h;WH=Math.round(VH*3.2);cv.width=W;cv.height=VH;buildW();spawnW();cam=camTarget();drawW()}
let last=0,lastCam=-1;
function loopW(ts){const tgt=camTarget();cam+=(tgt-cam)*.2;if(Math.abs(tgt-cam)<.3)cam=tgt;
 const moved=Math.round(cam)!==lastCam;
 if(!still.matches&&ts-last>83){last=ts;tick++;lastCam=Math.round(cam);drawW()}else if(moved){lastCam=Math.round(cam);drawW()}
 requestAnimationFrame(loopW)}
setInterval(()=>{const k=todKey();if(k!==todNow){todNow=k;if(W){buildW();drawW()}}},60000);
window.GGWorld={me:()=>me};
function startWorld(){document.body.insertBefore(cv,document.body.firstChild);sizeW();addEventListener('resize',sizeW);requestAnimationFrame(loopW)}
