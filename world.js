/* galgalrobot의 공룡시대 · 블로그를 하늘-육지-바다 픽셀 월드로 (자동 생성: build-world.py) */
(function(){
if(window.__ggWorld)return;window.__ggWorld=1;
const ERAS={
 tri:{name:'트라이아스기',yrs:'약 2억 5200만 ~ 2억 100만 년 전',sky:['#552848','#93384c','#d4553e','#f08a46','#ffc66c'],sun:'#fff0a8',sunX:.36,sunY:.4,sunR:.1,cloud:'#ffb07a',far:'#a9524a',land:'#93452c',grass:'#cf9a48',water:['#3aa3a8','#23788e','#164f6c','#0c2f48'],sand:['#c4945a','#9a7042'],plant:'#7ea84a',rep:[['ichthy',2],['plesio',1]],ammo:6,nauti:1,ptero:1,shore:'dino',dpal:'dino'},
 jur:{name:'쥐라기',yrs:'약 2억 100만 ~ 1억 4500만 년 전',sky:['#1d5a98','#3a86c4','#6db4de','#a8dcea','#e2f5ee'],sun:'#fffbe0',sunX:.32,sunY:.3,sunR:.09,cloud:'#ffffff',far:'#5e98a0',land:'#3d7a3c',grass:'#8fd05a',water:['#2bb5b0','#1a8496','#11587a','#0a3150'],sand:['#d6b878','#a88a54'],plant:'#4fae6a',rep:[['plesio',1],['ichthy',2]],ammo:4,nauti:2,ptero:2,shore:'sauro',dpal:'sauro'},
 cre:{name:'백악기',yrs:'약 1억 4500만 ~ 6600만 년 전',sky:['#2a2150','#5a3878','#a14f7e','#e2717a','#ffae6e'],sun:'#ffd27a',sunX:.38,sunY:.92,sunR:.15,cloud:'#f09aa0',far:'#493868',land:'#3b5638',grass:'#7caa52',water:['#3d86a8','#286088','#1a3f66','#0e2444'],sand:['#bfa070','#8a7050'],plant:'#5aa078',rep:[['mosa',1],['plesio',1]],ammo:4,nauti:1,ptero:3,shore:'rex',dpal:'rex',volcano:1},
 ice:{name:'빙하기',yrs:'공부를 며칠 쉬면 찾아오는 시대',sky:['#7f9cb8','#9cb6cc','#bcd0e0','#d8e6f0','#eef6fa'],sun:'#ffffff',sunX:.3,sunY:.35,sunR:.07,cloud:'#f4f8fc',far:'#b8cadc',land:'#cfdce8',grass:'#ffffff',water:['#76aac4','#4a84a6','#2c5c80','#163856'],sand:['#c4d0da','#98a8b6'],plant:'#88aeb6',rep:[['plesio',1]],ammo:2,nauti:1,ptero:0,shore:'dino',dpal:'dinoIce',ice:1}
};
const SP={
 plesio:{rows:["                        ###  ","                       ##e###","                      ###    ","                     ##      ","                    ##       ","     #########     ##        ","  ##################         ","###################          ","  #oooooooooooooo#           ","    ff       ff              ","   ff       ff               "],pal:['#3f7f86','#74b8ac','#24505c','#cfe4c4','#2d6670']},
 ichthy:{rows:["##            ##          "," ##          ####         ","  ##  ################    ","   ##################e##  ","   ###oooooooooooooo######","  ##    ff       oo       "," ##     f                 ","##                        "],pal:['#5a80aa','#94bcdc','#344f75','#e2ecf4','#3e5f8a']},
 mosa:{rows:["                    ########          ","              ##################e#    ","##     ############################## "," #####################################","##     ##oooooooooooooooooooo###o#o#o ","         ff          ff               ","        fff         fff               "],pal:['#4f6e4a','#86a86e','#2b4230','#ddd6a8','#3a5838']},
 pA:{rows:["#             #   ","##           ##   "," ##         ##    ","  ###     ###c    ","    ########c     ","      #####e######","       #          "],pal:['#b0623e','#e2965c','#6e3824','#f0e0c0','#8a4a30','#f0c24a'],a:5},
 pB:{rows:["           c      ","          c       ","      #####e######","    #########     ","  ###     ###     "," ##         ##    ","##           ##   ","#             #   "],pal:['#b0623e','#e2965c','#6e3824','#f0e0c0','#8a4a30','#f0c24a'],a:2},
 sauro:{rows:["                          ### ","                         ##e##","                        ##    ","                       ##     ","                      ##      ","                     ##       ","            ######  ##        ","         #############        ","       ###############        ","     ################         ","   ###ooooooooooo###          "," ###    ##     ##             ","##      ##     ##             ","        ##     ##             ","       ###    ###             "],pal:['#8a6a4a','#bc965e','#56402c','#d8c49a','#6a5038']},
 dino:{rows:["             ####  ","            ##e####","            ###    ","           ##      ","    ##########     ","###########oo#     ","      ######  #    ","       #  #        ","       #  #        ","      ##  ##       "],pal:['#5f7a44','#92b05a','#3a4f2a','#d8d8a0','#4a6036']}
};
SP.sauro2={rows:SP.sauro.rows,pal:['#6a6a8a','#9a98b8','#403e5a','#d0c8d8','#54546e']};
SP.dinoIce={rows:SP.dino.rows,pal:['#9ab4c4','#dceaf2','#6a8494','#eef4f8','#7a94a4']};
SP.rex={rows:["                    ########  ","                   ##e#######","                   ##########","                   ######cccc","                   #######   ","                  ######     ","#              #########     ","###         ###########f     "," #######################f    ","    ############oooooo##     ","       ##########oooo##      ","         #########           ","          ##    ##           ","          ##     ##          ","         ###    ###          "],pal:['#5e8a4a','#8ab86a','#3e6034','#e8d8a8','#3e6034','#fffbe8']};
const ICONS={rex:'티라노사우루스',ptero:'익룡',ammo:'암모나이트',mosa:'모사사우루스',plesio:'수장룡',ichthy:'어룡',nauti:'앵무조개',sauro:'용각류',dino:'초기 공룡'};
const AMMO=[['#f0d49a','#c08a4a'],['#eaa87c','#b0603a'],['#d8c4e2','#9a7ab0'],['#cfe0b0','#8aa060']];
/* ---------- pixel renderer ---------- */
const CC={};
function u32(h){if(CC[h])return CC[h];const n=parseInt(h.slice(1),16);return CC[h]=((255<<24)|((n&255)<<16)|(n&0xff00)|(n>>16))>>>0}
function mix(a,b,t){const k=a+b+t;if(CC[k])return CC[k];const p=parseInt(a.slice(1),16),q=parseInt(b.slice(1),16);const ch=s=>Math.round(((p>>s)&255)*(1-t)+((q>>s)&255)*t);return CC[k]='#'+((1<<24)|(ch(16)<<16)|(ch(8)<<8)|ch(0)).toString(16).slice(1)}
function Buf(w,h){this.w=w;this.h=h;this.d=new Uint32Array(w*h)}
function px(b,x,y,c){x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=b.w||y>=b.h)return;b.d[y*b.w+x]=u32(c)}
function rect(b,x,y,w,h,c){for(let j=0;j<h;j++)for(let i=0;i<w;i++)px(b,x+i,y+j,c)}
const BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
function grad(b,y0,y1,cols,ray){const n=cols.length;for(let y=y0;y<y1;y++){const t=(y-y0)/Math.max(1,y1-y0-1)*(n-1);const i=Math.min(Math.floor(t),n-2),f=t-i;for(let x=0;x<b.w;x++){let c=f>(BY[(y&3)*4+(x&3)]+.5)/16?cols[i+1]:cols[i];if(ray&&(((x+(y-y0)*.6)%46+46)%46)<7&&y-y0<(y1-y0)*.7)c=mix(c,'#ffffff',.1);px(b,x,y,c)}}}
const rng=s=>()=>(s=s*16807%2147483647)/2147483647;
function sprite(b,k,x,y,flip){const s=SP[k],R=s.rows,w=Math.max(...R.map(r=>r.length)),P=s.pal;y-=s.a||0;
 const at=(r,c)=>r>=0&&r<R.length&&c>=0&&R[r][c]&&R[r][c]!==' ';
 for(let r=0;r<R.length;r++)for(let c=0;c<R[r].length;c++){const ch=R[r][c];if(ch===' ')continue;let col;
  if(ch==='#')col=!at(r-1,c)?P[1]:!at(r+1,c)?P[2]:P[0];else if(ch==='o')col=P[3];else if(ch==='f')col=P[4];else if(ch==='c')col=P[5]||P[1];else col='#0b1620';
  px(b,x+(flip?w-1-c:c),y+r,col)}}
function sw(k){return Math.max(...SP[k].rows.map(r=>r.length))}
function ammo(b,x,y,R,cols,flip,nauti){
 for(let dy=-R;dy<=R;dy++)for(let dx=-R;dx<=R;dx++){const d=Math.hypot(dx,dy);if(d>R+.35)continue;const a=Math.atan2(dy,dx);let c;
  if(nauti){c=d>R-.6?'#7a4a30':(dy<0&&Math.floor((a+4)*2.2)%2)?'#c4572e':'#f3e6cf';if(d<1)c='#5a3424'}
  else{c=d>R-.6?mix(cols[1],'#000000',.35):(Math.floor(a*6/Math.PI+d*1.3)%2?cols[0]:cols[1]);if(d<.9)c=mix(cols[1],'#000000',.4)}
  px(b,x+dx,y+dy,c)}
 const s=flip?1:-1,e=x+s*(R+1);
 if(nauti){px(b,e,y-1,'#7a4a30');px(b,e,y,'#7a4a30')}
 for(let k=-1;k<=1;k++)for(let l=0;l<(k?2:3);l++)px(b,e+s*l+(nauti?s:0),y+k,'#f2c0a6')}
function cloud(b,x,y,len,c){rect(b,x,y,len,2,c);rect(b,x+3,y-1,len-7,1,c);rect(b,x+len*.4,y-2,len*.3,1,c);rect(b,x+2,y+2,len-3,1,mix(c,'#000000',.12))}
function tree(b,x,base,h,E){for(let i=0;i<h;i++){px(b,x,base-i,i%3?'#5a3a24':'#7a5232');px(b,x+1,base-i,'#4a2e1c')}
 const t=base-h;[[-1,0],[1,0],[-1,-.6],[1,-.6],[-.5,-1],[.5,-1]].forEach(([dx,dy],j)=>{for(let k=1;k<7;k++)px(b,x+dx*k+(dx>0),t+dy*k*.6+k*k*.09,j%2?E.grass:E.plant)})}

const SNOWPAL={H:'#20202a',h:'#44445a',R:'#d42a3a',r:'#f05a5a',W:'#ffffff',S:'#c8dcec',E:'#20202a',N:'#f0821e',K:'#20202a',F:'#d42a3a',f:'#9a1a2a',b:'#6a4424'};
const SNOW_S=['..HHHHH..','..RRrRR..','.HHHHHHH.','..WWWWS..','.WEWWEWS.','.WWWNNWS.','..WEEEW..','bFFFFFFFb','.bWWFWSb.','.WWWFWWS.','WWWKWWWSS','WWWWWWWSS','.WWWKWWS.','..SSSSS..'];
const SNOW_L=['.......HHHHHHH.......','.......HhHHHHH.......','.......HhHHHHH.......','.......RrRRRRR.......','......HHHHHHHHH......','.......WWWWWWS.......','......WWEWWWEWS......','......WWWWWWWWS......','......WWWWNNNNS......','......WEWWWWWES......','.......WEEEEES.......','........WWWWS........','b.....FFFFFFFFF.....b','.b....FfFfFfFfF....b.','..b..WWWWWWWFFWS..b..','...bWWWWWWWWFFWSSb...','....WWWWKWWWFFWSS....','....WWWWWWWWFfWSS....','....WWWWKWWWWWWSS....','.....WWWWWWWWWSS.....','....WWWWWWWWWWWSSS...','...WWWWWWWKWWWWWSSS..','...WWWWWWWWWWWWWSSS..','...WWWWWWWKWWWWWSSS..','...WWWWWWWWWWWWWSSS..','....WWWWWWKWWWWSSS...','.....WWWWWWWWWSSS....','.......SSSSSSSS......'];
function snowman(b,rows,x0,y0,line){const g=(x,y)=>(rows[y]||'')[x]||'.';
 for(let y=-1;y<=rows.length;y++)for(let x=-1;x<=rows[0].length;x++){const c=g(x,y);
  if(c!=='.'){px(b,x0+x,y0+y,SNOWPAL[c]);continue}
  let n=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const q=g(x+dx,y+dy);if(q!=='.'&&q!=='b')n=1}
  if(n)px(b,x0+x,y0+y,line)}}
const TOD={dawn:{name:'새벽',sky:['#3a3a78','#7a5a9a','#d88a9a','#f8b890','#ffe0b0'],sun:'#fff0c0',sunY:.88,sunR:.09,cloud:'#f8c0c0',dark:0},
 day:{name:'낮',sky:['#2a6ab0','#4a90d0','#78b8e4','#a8d8ee','#dff2f4'],sun:'#fffbe0',sunY:.22,sunR:.08,cloud:'#ffffff',dark:0},
 dusk:{name:'노을',sky:['#552848','#93384c','#d4553e','#f08a46','#ffc66c'],sun:'#fff0a8',sunY:.6,sunR:.11,cloud:'#ffb07a',dark:.05},
 night:{name:'밤',sky:['#060b22','#0c1838','#16264c','#22355e','#33466e'],sun:'#f4f0d8',sunY:.3,sunR:.06,cloud:'#3a4a6a',dark:.42,moon:1}};
function todKey(){try{const q=new URLSearchParams(location.search).get('tod');if(TOD[q])return q}catch(e){}const h=new Date().getHours();return h>=5&&h<8?'dawn':h>=8&&h<17?'day':h>=17&&h<20?'dusk':'night'}
let todNow=todKey();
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

/* ---------- 블로그 화면을 게임 창처럼 ---------- */
const WBASE='https://galgalrobot.github.io/playground/';
const CSS=`
html.gg-world{--gw-ink:#eaf6ff;--gw-mute:#a9c6da;--gw-sand:#ffd27a;--gw-line:#0b1630;--gw-acc:#5cc8d8;--gw-panel:rgba(8,22,44,.88);--gw-paper:#fbf6e8;
 --gw-step:polygon(0 6px,6px 6px,6px 0,calc(100% - 6px) 0,calc(100% - 6px) 6px,100% 6px,100% calc(100% - 6px),calc(100% - 6px) calc(100% - 6px),calc(100% - 6px) 100%,6px 100%,6px calc(100% - 6px),0 calc(100% - 6px))}
html.gg-world{background:#0b1630!important}html.gg-world body{background:transparent!important}
#gg-world{position:fixed;inset:0;width:100vw;height:100vh;z-index:-1;pointer-events:none;image-rendering:pixelated;display:block}
html.gg-world #wrap{background:transparent!important}
html.gg-world .container,html.gg-world #content,html.gg-world .cover-list,html.gg-world .cover-gallery,html.gg-world .cover-footer,html.gg-world #footer{background:transparent!important;border-color:transparent!important}
html.gg-world .gw-font,html.gg-world #header h1,html.gg-world .cover-list h2,html.gg-world .cover-gallery h2,html.gg-world .cover-slider .title,html.gg-world .hgroup h1{font-family:Galmuri14,Galmuri11,sans-serif!important;font-weight:400!important}

/* HUD */
html.gg-world #header{background:rgba(6,16,36,.84)!important;border:0!important;box-shadow:0 3px 0 var(--gw-line),inset 0 -3px 0 rgba(92,200,216,.35)!important}
html.gg-world #header h1 a{color:var(--gw-sand)!important;text-shadow:2px 2px 0 var(--gw-line);display:inline-flex;align-items:center;gap:8px}
html.gg-world #header h1 a::before{content:'';width:26px;height:26px;background:url(${WBASE}favicon.svg) center/contain no-repeat;image-rendering:pixelated}
html.gg-world #header .mobile-menu,html.gg-world #header .search,html.gg-world #header [class*=search] button{filter:invert(1) brightness(1.3)}
html.gg-world .gw-hud{position:absolute;left:64px;top:50%;transform:translateY(-50%);display:flex;gap:10px;align-items:center;font:12px/1 Galmuri11,sans-serif;color:var(--gw-mute);pointer-events:none;z-index:1}
html.gg-world .gw-hud b{font-weight:400;color:var(--gw-ink);padding:5px 8px;background:rgba(0,0,0,.35);box-shadow:inset 0 0 0 2px rgba(92,200,216,.45)}
html.gg-world .gw-gh{pointer-events:auto;font:12px/1 Galmuri11,sans-serif;color:#06141e!important;background:var(--gw-acc);padding:7px 9px;box-shadow:0 0 0 2px var(--gw-line),0 3px 0 2px var(--gw-line);text-decoration:none!important}
html.gg-world .gw-gh:hover{background:var(--gw-sand)}
/* 분류 페이지 머리: 게임 창 + 주인장 글쓰기 */
html.gg-world #content > .post-header{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;max-width:880px;margin:36px auto 0!important;padding:20px 24px!important;background:var(--gw-panel)!important;border:0!important;box-shadow:inset 0 0 0 3px #3e78a0,inset 0 0 0 6px var(--gw-line);clip-path:var(--gw-step);color:var(--gw-ink)}
html.gg-world #content > .post-header h1{margin:0!important;font:400 28px/1.2 Galmuri14,Galmuri11,sans-serif!important;color:var(--gw-sand)!important;text-shadow:2px 2px 0 var(--gw-line)}
html.gg-world #content > .post-header h1::before{content:'◆ ';color:var(--gw-acc)}
html.gg-world #content > .post-header > span[style]{padding:2px 8px!important;font:400 13px/1.4 Galmuri11,sans-serif!important;color:#06141e;background:var(--gw-acc)}
html.gg-world #content > .post-header .list-type{margin-left:auto;display:flex;gap:6px}
html.gg-world #content > .post-header .list-type button{font:12px Galmuri11,sans-serif;color:var(--gw-ink);background:rgba(0,0,0,.3);border:0;padding:6px 9px;box-shadow:inset 0 0 0 2px rgba(92,200,216,.45);text-indent:0;width:auto;height:auto}
html.gg-world #content > .post-header .list-type button.current{color:#06141e;background:var(--gw-acc)}
html.gg-world .gw-write{flex-basis:100%;display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin-top:4px}
html.gg-world .gw-write a{font:14px/1 Galmuri11,sans-serif;color:#2a1a08!important;background:var(--gw-sand);padding:10px 14px;text-decoration:none!important;box-shadow:0 0 0 2px var(--gw-line),0 4px 0 2px var(--gw-line)}
html.gg-world .gw-write a:hover{transform:translateY(-1px)}
html.gg-world .gw-write small{font:12px/1.5 Galmuri11,sans-serif;color:var(--gw-mute)}
html.gg-world .gw-empty{max-width:880px;margin:14px auto 60px;padding:28px 24px;text-align:center;font:15px/1.7 Galmuri11,sans-serif;color:var(--gw-mute);background:rgba(6,16,36,.7);box-shadow:inset 0 0 0 2px rgba(92,200,216,.35)}
html.gg-world .gw-empty b{display:block;font:400 18px/1.4 Galmuri14,Galmuri11,sans-serif;color:var(--gw-ink);margin-bottom:4px}
@media (max-width:600px){html.gg-world #content > .post-header{margin:16px 8px 0!important;padding:16px!important}html.gg-world #content > .post-header h1{font-size:22px!important}html.gg-world .gw-empty{margin:12px 8px 40px}}
/* 휴대폰 */
@media (pointer:coarse){html.gg-world .gw-menu-hint{display:none}}
@media (max-width:600px){
 html.gg-world #header .gw-gh{display:none}
 html.gg-world .gw-menu-hint{display:none}
 html.gg-world .cover-list .inner,html.gg-world .cover-gallery .inner{padding:20px 14px!important}
 html.gg-world .cover-list li a{padding:18px 0!important}
 html.gg-world .cover-list figure{width:84px!important;height:84px!important;margin-left:12px!important}
 html.gg-world .cover-list figure img{width:100%!important;height:100%!important;object-fit:cover}
 html.gg-world #content > .inner.gw-paper{padding:22px 14px!important;margin:12px 6px 36px!important}
 html.gg-world .gw-paper .entry-content{padding-left:2px!important;padding-right:2px!important}
}
@media (max-width:1000px){html.gg-world .gw-hud b:nth-of-type(odd){display:none}}
@media (max-width:760px){html.gg-world .gw-hud b{display:none}html.gg-world .gw-gh{padding:6px 7px}}

/* 사이드 메뉴 */
html.gg-world #header .menu{background:#0a1a32!important;box-shadow:3px 0 0 var(--gw-line),6px 0 0 rgba(92,200,216,.45)!important;color:var(--gw-ink)}
html.gg-world #header .menu a{color:var(--gw-ink)!important;font-family:Galmuri11,sans-serif}
html.gg-world #header .menu a:hover{color:var(--gw-sand)!important}
html.gg-world #header .menu .link_tit{color:var(--gw-sand)!important}
html.gg-world #header .menu .category_list > li > a::before{content:'▸ ';color:var(--gw-acc)}
html.gg-world #header .menu .c_cnt{color:var(--gw-mute)}
html.gg-world #header .menu p,html.gg-world #header .menu p a{color:var(--gw-mute)!important}
html.gg-world #header .menu button{filter:invert(1)}

/* 첫 화면 */
html.gg-world .cover-slider,html.gg-world .cover-slider ul,html.gg-world .cover-slider li{background:transparent!important}
html.gg-world .cover-slider li{background-image:none!important}
html.gg-world .cover-slider li::before,html.gg-world .cover-slider li::after{display:none!important}
html.gg-world .cover-slider .title{word-break:keep-all;color:#fff!important;font-size:clamp(30px,5vw,52px)!important;text-shadow:4px 4px 0 var(--gw-line),-2px -2px 0 var(--gw-line),2px -2px 0 var(--gw-line),-2px 2px 0 var(--gw-line)}
html.gg-world .cover-slider .btn{font:15px/1 Galmuri11,sans-serif!important;color:#2a1a08!important;background:var(--gw-sand)!important;border:0!important;border-radius:0!important;padding:12px 18px!important;box-shadow:0 0 0 3px var(--gw-line),0 6px 0 3px var(--gw-line)!important;transition:transform .1s}
html.gg-world .cover-slider a:hover .btn{transform:translateY(-2px)}
html.gg-world .cover-slider .text-box::after{order:9;content:'▼ 스크롤하면 바다로 잠수해요';display:block;margin-top:22px;font:13px/1 Galmuri11,sans-serif;color:#fff;text-shadow:2px 2px 0 var(--gw-line);animation:gwBlink 1.2s steps(2) infinite}
@keyframes gwBlink{50%{opacity:0}}

/* 게임 창 */
html.gg-world .cover-list .inner,html.gg-world .cover-gallery .inner,html.gg-world .gw-panel{background:var(--gw-panel)!important;color:var(--gw-ink);padding:26px 28px!important;box-shadow:inset 0 0 0 3px #3e78a0,inset 0 0 0 6px var(--gw-line),inset 0 -10px 0 rgba(0,0,0,.25);clip-path:var(--gw-step)}
html.gg-world .cover-list h2,html.gg-world .cover-gallery h2{color:var(--gw-sand)!important;font-size:20px!important;text-shadow:2px 2px 0 var(--gw-line)}
html.gg-world .cover-list h2::before,html.gg-world .cover-gallery h2::before{content:'◆ ';color:var(--gw-acc)}
html.gg-world .cover-list li{border-color:rgba(157,188,203,.22)!important;border-style:dashed!important}
html.gg-world .cover-list li a,html.gg-world .cover-gallery li a{color:var(--gw-ink)!important;transition:transform .1s}
html.gg-world .cover-list li a:hover,html.gg-world .cover-gallery li a:hover{transform:translate(-2px,-2px)}
html.gg-world .cover-list .title,html.gg-world .cover-gallery .title{color:#fff!important;font-family:Galmuri11,sans-serif!important}
html.gg-world .cover-list a:hover .title,html.gg-world .cover-gallery a:hover .title{color:var(--gw-sand)!important}
html.gg-world .cover-list .excerpt{color:var(--gw-mute)!important}
html.gg-world .cover-list .category{display:inline-block;width:auto!important;color:#06141e!important;background:var(--gw-acc);padding:2px 7px;font:12px/1.4 Galmuri11,sans-serif!important;border:0!important}
html.gg-world .cover-list figure,html.gg-world .cover-gallery figure{background:#06141e!important;box-shadow:0 0 0 3px var(--gw-line),0 0 0 6px #3e78a0;overflow:hidden}
html.gg-world .cover-list figure img,html.gg-world .cover-gallery figure img{image-rendering:pixelated}
html.gg-world .cover-footer a,html.gg-world #footer,html.gg-world #footer a{color:var(--gw-ink)!important;font-family:Galmuri11,sans-serif}
html.gg-world .cover-footer li a{display:inline-block;padding:8px 14px;background:rgba(6,16,36,.8);box-shadow:inset 0 0 0 2px rgba(92,200,216,.45)}
html.gg-world .cover-footer li a:hover{color:var(--gw-sand)!important}

/* 글 읽는 화면: 밝은 양피지 창 (읽기 편하게) */
html.gg-world #content > .inner.gw-paper{background:var(--gw-paper)!important;color:#1d2433;margin-top:36px!important;margin-bottom:60px!important;padding:40px 44px!important;box-shadow:inset 0 0 0 3px var(--gw-line),inset 0 0 0 7px #e8c890,inset 0 0 0 10px var(--gw-line);clip-path:var(--gw-step)}
@media (max-width:760px){html.gg-world #content > .inner.gw-paper{padding:26px 20px!important;margin:16px 8px 40px!important}}
html.gg-world .hgroup .category,html.gg-world .hgroup .category a{display:inline-block;color:#06141e!important;background:var(--gw-acc);padding:2px 8px;font:12px/1.5 Galmuri11,sans-serif;border:0!important;text-decoration:none!important}
html.gg-world .hgroup h1{color:#102038!important}
/* 첫 화면 메뉴: 방향키나 마우스로 고르기 */
html.gg-world .cover-slider .gw-menu{display:flex;flex-direction:column;gap:10px;align-items:stretch;width:min(300px,80vw);margin:26px auto 0;padding:14px;background:rgba(6,16,36,.82);box-shadow:0 0 0 3px var(--gw-line),inset 0 0 0 2px rgba(92,200,216,.45)}
html.gg-world .gw-menu a{display:flex;align-items:center;gap:10px;padding:12px 14px;font:16px/1 Galmuri11,sans-serif;color:var(--gw-ink)!important;text-decoration:none!important;outline:0}
html.gg-world .gw-menu a::before{content:'▶';width:14px;color:transparent}
html.gg-world .gw-menu a.on{color:#2a1a08!important;background:var(--gw-sand);box-shadow:0 0 0 3px var(--gw-line),0 5px 0 3px var(--gw-line)}
html.gg-world .gw-menu a.on::before{color:#2a1a08;animation:gwBlink 1s steps(2) infinite}
html.gg-world .gw-menu a:focus-visible{box-shadow:0 0 0 3px var(--gw-line),0 0 0 6px var(--gw-acc)}
html.gg-world .gw-menu-hint{margin-top:12px;font:12px/1 Galmuri11,sans-serif;color:var(--gw-mute);text-shadow:1px 1px 0 var(--gw-line)}
/* 거북이에 올리면 나오는 정보창 */
.gw-me{position:fixed;z-index:50;width:240px;padding:14px 16px 12px;font:13px/1.55 Galmuri11,sans-serif;color:#eaf6ff;background:#0b2236;box-shadow:0 0 0 3px #0b1630,0 0 0 6px #6ad27a,6px 6px 0 6px rgba(0,0,0,.35);opacity:0;transform:translateY(6px);transition:opacity .12s,transform .12s;pointer-events:none}
.gw-me.on{opacity:1;transform:none;pointer-events:auto}
.gw-me b{display:block;font:400 17px/1.3 Galmuri14,Galmuri11,sans-serif;color:#ffd27a}
.gw-me .lv{display:inline-block;margin:4px 0 6px;padding:1px 6px;font-size:11px;color:#06141e;background:#6ad27a}
.gw-me p{margin:0 0 8px;color:#a9c6da}
.gw-me nav{display:flex;gap:6px;flex-wrap:wrap}
.gw-me nav a{font-size:12px;padding:5px 8px;color:#06141e!important;background:#5cc8d8;text-decoration:none!important}
.gw-me nav a:hover{background:#ffd27a}
/* 화석 갤러리: 이미지 크기와 상관없이 같은 칸 */
html.gg-world .cover-gallery ul{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:20px 18px;width:auto!important;height:auto!important;margin:0!important;padding:0!important}
html.gg-world .cover-gallery li{list-style:none!important;width:auto!important;height:auto!important;float:none!important;position:static!important;margin:0!important;padding:0!important;transform:none!important;left:auto!important;top:auto!important}
html.gg-world .cover-gallery li a{display:block!important;position:relative;background:transparent!important;padding:0!important;border:0!important}
html.gg-world .cover-gallery li a::before,html.gg-world .cover-gallery li a::after,html.gg-world .cover-gallery figure::before,html.gg-world .cover-gallery figure::after{display:none!important}
html.gg-world .cover-gallery figure{display:block!important;width:100%!important;height:auto!important;aspect-ratio:4/3;margin:0 0 10px!important;padding:0!important;position:relative!important}
html.gg-world .cover-gallery figure img{display:block;width:100%!important;height:100%!important;object-fit:cover;position:static!important;max-width:none!important}
html.gg-world .cover-gallery .title{position:static!important;display:block!important;visibility:visible!important;width:auto!important;font-size:14px!important;line-height:1.45!important;white-space:normal!important;word-break:keep-all;overflow-wrap:anywhere;opacity:1!important;transform:none!important;background:none!important;padding:0!important}
html.gg-world .tt_box_namecard{background:#f1e8d2!important;box-shadow:inset 0 0 0 2px #d8c49a}
`;
const COVER_TITLES={'리스트':'최근 탐험 기록','갤러리':'발견한 화석 갤러리'};
function hud(){const h=document.getElementById('header');if(!h||h.querySelector('.gw-hud'))return;
 const n=(document.querySelector('#header .link_tit .c_cnt')||{}).textContent||'';const T=TOD[todNow];
 const d=document.createElement('div');d.className='gw-hud';
 d.innerHTML=`<a class="gw-gh" href="https://galgalrobot.github.io/" target="_blank" rel="noopener">GitHub ↗</a><b aria-hidden="true">${T.name}</b><b aria-hidden="true">올린 글 ${n.replace(/[()]/g,'')||0}편</b>`;h.appendChild(d);
 /* 햄버거 버튼 바로 오른쪽에서 띄워서 시작 */
 const place=()=>{const m=h.querySelector('.mobile-menu,button[class*=menu]'),hr=h.getBoundingClientRect();const r=m&&m.getBoundingClientRect();d.style.left=Math.max(64,r&&r.width?Math.round(r.right-hr.left+20):0)+'px'};
 place();addEventListener('resize',place);setTimeout(place,500)}
function tidy(){
 document.querySelectorAll('.cover-footer nav ul').forEach(u=>{if(u.querySelector('.gw-gh-li'))return;const li=document.createElement('li');li.className='gw-gh-li';li.innerHTML='<a href="https://galgalrobot.github.io/" target="_blank" rel="noopener">GitHub</a>';u.appendChild(li)});
 document.querySelectorAll('.cover-list h2,.cover-gallery h2').forEach(h=>{const m=h.textContent.trim().match(/^(리스트|갤러리) 예시/);if(m)h.textContent=COVER_TITLES[m[1]]});
 document.querySelectorAll('#content > .inner').forEach(i=>{if(i.querySelector('.hgroup,#article-view,.post-item,article,li')||i.textContent.trim().length>40)i.classList.add('gw-paper')});
}
/* 첫 화면 메뉴: ▲▼ 방향키나 마우스로 고르고 Enter/클릭으로 열기 */
const MENU=[['퀘스트 로그 열기',WBASE],['일지 로그 열기',WBASE+'journal.html']];
function menu(){const box=document.querySelector('.cover-slider a.text-box,.cover-slider .text-box');if(!box||box.dataset.gwMenu)return;
 const div=document.createElement('div');div.className=box.className;div.dataset.gwMenu='1';
 const t=box.querySelector('.title');if(t)div.appendChild(t.cloneNode(true));
 const m=document.createElement('div');m.className='gw-menu';m.setAttribute('role','menu');m.setAttribute('aria-label','어디로 갈까요');
 MENU.forEach(([label,href],i)=>{const a=document.createElement('a');a.href=href;a.textContent=label;a.setAttribute('role','menuitem');a.tabIndex=i?-1:0;if(!i)a.className='on';m.appendChild(a)});
 const hint=document.createElement('p');hint.className='gw-menu-hint';hint.textContent='▲▼ 고르기 · Enter 열기';
 div.append(m,hint);box.replaceWith(div);
 const items=[...m.querySelectorAll('a')];let cur=0;
 const pick=(i,focus)=>{cur=(i+items.length)%items.length;items.forEach((a,j)=>{a.classList.toggle('on',j===cur);a.tabIndex=j===cur?0:-1});if(focus)items[cur].focus({preventScroll:true})};
 items.forEach((a,i)=>{a.addEventListener('mouseenter',()=>pick(i));a.addEventListener('focus',()=>pick(i))});
 const inView=()=>{const r=div.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight};
 document.addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey)return;const ae=document.activeElement,mine=m.contains(ae);
  if(!mine&&!(ae===document.body||ae===document.documentElement||!ae))return;if(!mine&&!inView())return;
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();pick(cur+(e.key==='ArrowDown'?1:-1),true)}
  else if(e.key==='Enter'&&!mine){e.preventDefault();items[cur].click()}});
}
/* 거북이에 마우스를 올리면 주인장 정보 */
let tip=null,tipHide=0;
function meTip(){tip=document.createElement('div');tip.className='gw-me';tip.setAttribute('role','tooltip');
 tip.innerHTML='<b>galgalrobot</b><span class="lv">초록 바다거북 · 주인장</span><p>중생대 바다에서 클라우드, 네트워크, 코딩테스트, 스프링부트, 프론트엔드를 공부하고 있어요.</p><nav><a href="https://galgalrobot.github.io/" target="_blank" rel="noopener">GitHub ↗</a><a href="'+WBASE+'">퀘스트 로그</a><a href="'+WBASE+'journal.html">일지</a></nav>';
 document.body.appendChild(tip);
 tip.addEventListener('mouseenter',()=>{clearTimeout(tipHide);if(me)me.hold=1});tip.addEventListener('mouseleave',()=>hideTip());
 const BLOCK='a,button,input,textarea,select,label,#header,.gw-paper,.cover-list .inner,.cover-gallery .inner,.gw-menu,.gw-me,.title';
 addEventListener('mousemove',e=>{if(!me||!me.vis||!me.sr)return;const s=me.sr,hit=Math.abs(e.clientX-me.sx)<17*s&&Math.abs(e.clientY-me.sy)<10*s;
  const el=document.elementFromPoint(e.clientX,e.clientY),blocked=el&&el.closest(BLOCK);
  if(hit&&!blocked)showTip();else if(tip.classList.contains('on')&&!tip.contains(el))hideTip(250)},{passive:true});
}
function showTip(){clearTimeout(tipHide);me.hold=1;const s=me.sr,w=240,x=Math.min(innerWidth-w-12,Math.max(12,me.sx-w/2)),above=me.sy-14*s-150>8;
 tip.style.left=x+'px';tip.style.top=(above?me.sy-14*s-150:me.sy+12*s)+'px';tip.classList.add('on');document.documentElement.classList.add('gw-me-hover')}
function hideTip(ms){clearTimeout(tipHide);tipHide=setTimeout(()=>{tip.classList.remove('on');if(me)me.hold=0;document.documentElement.classList.remove('gw-me-hover')},ms||120)}
/* 화면에 보이는 글 창들의 좌우 끝 (거북이가 피해 다닐 곳) */
function trackCol(){const top=(document.getElementById('header')||{getBoundingClientRect:()=>({bottom:0})}).getBoundingClientRect().bottom,H=innerHeight,Wd=innerWidth;
 const vis=[...document.querySelectorAll('.gw-paper,.cover-list .inner,.cover-gallery .inner,.cover-slider .text-box')].map(e=>e.getBoundingClientRect()).filter(r=>r.width&&r.bottom>top&&r.top<H).sort((a,b)=>a.top-b.top);
 const F=[];if(!vis.length){F.push({x0:0,x1:Wd,y0:Math.max(0,top),y1:H})}else{
  const l=Math.min(...vis.map(r=>r.left)),r=Math.max(...vis.map(r=>r.right));
  if(l>40)F.push({x0:0,x1:l-8,y0:top,y1:H});if(Wd-r>40)F.push({x0:r+8,x1:Wd,y0:top,y1:H});
  let y=Math.max(0,top);vis.forEach(v=>{if(v.top-y>36)F.push({x0:0,x1:Wd,y0:y+4,y1:v.top-4});y=Math.max(y,v.bottom)});if(H-y>36)F.push({x0:0,x1:Wd,y0:y+4,y1:H})}
 window.__gwFree=F}
/* 분류 페이지: 비어 있으면 안내, 주인장이면 이 분류에 글쓰기 */
function catHead(){const h=document.querySelector('#content > .post-header');if(!h||h.dataset.gw||!/^\/category\//.test(location.pathname))return;h.dataset.gw='1';
 const name=(h.querySelector('h1')||{}).textContent||'',inner=document.querySelector('#content > .inner'),empty=inner&&!inner.textContent.trim()&&!inner.querySelector('li,article,a');
 let owner=false;try{owner=window.T&&T.config&&T.config.ROLE==='owner'}catch(e){}
 if(owner){const w=document.createElement('div');w.className='gw-write';w.innerHTML=`<a href="/manage/newpost/?type=post">✎ ${name.replace(/[<>&]/g,'')}에 글쓰기</a><small>글쓰기 화면 위쪽 카테고리에서 '${name.replace(/[<>&]/g,'')}'를 골라 주세요</small>`;h.appendChild(w)}
 if(empty){const e=document.createElement('div');e.className='gw-empty';e.innerHTML=`<b>아직 이 바다엔 기록이 없어요</b>${owner?'위의 버튼으로 첫 글을 남겨 보세요.':'첫 글이 가라앉기를 기다리는 중이에요.'}`;inner.after(e)}}
/* 사진 없는 글: 돌에 박힌 픽셀 화석을 그려서 썸네일로 */
function fossilPng(seed){const w=64,h=48,b=new Buf(w,h),r=rng(seed*97+11);
 const stones=[['#4a4258','#3a3448','#2c2838'],['#5a4a3a','#463a2e','#362c24'],['#3e4a5a','#323c4a','#262e3a']][Math.floor(seed/3)%3];
 grad(b,0,h,stones);for(let i=0;i<70;i++)px(b,Math.floor(r()*w),Math.floor(r()*h),r()<.5?mix(stones[0],'#ffffff',.12):mix(stones[2],'#000000',.2));
 for(let i=0;i<3;i++){const y=Math.floor(8+r()*(h-16));for(let x=0;x<w;x++)if(r()<.7)px(b,x,y+Math.round(Math.sin(x*.2+i)),mix(stones[1],'#000000',.15))}
 const B='#e8dcc0',B2='#c4b28c',D='#7a6a50',E='#2a2018',cx=Math.round(w/2+r()*6-3),cy=h/2,kind=seed%3;
 if(kind===0){const R=14;for(let dy=-R;dy<=R;dy++)for(let dx=-R;dx<=R;dx++){const d=Math.hypot(dx,dy);if(d>R+.35)continue;const a=Math.atan2(dy,dx);
   let c=d>R-.8?D:(Math.floor(a*7/Math.PI+d*1.1)%2?B:B2);const sp=((d-(a+Math.PI)/(2*Math.PI)*4.5)%4.5+4.5)%4.5;if(sp<.7&&d>2)c=D;if(d<1.5)c=D;px(b,cx+dx,cy+dy,c)}}
 else if(kind===1){for(let dy=-12;dy<=12;dy++){const hw=Math.round(Math.sqrt(1-(dy/13)**2)*12);for(let dx=-hw;dx<=hw;dx++){let c=Math.abs(dx)<4?B:B2;if(dy%3===0)c=D;if(Math.abs(dx)===hw)c=D;if(dy<-9)c=Math.abs(dx)<6?B:D;px(b,cx+dx,cy+dy,c)}}
  px(b,cx-3,cy-11,E);px(b,cx+3,cy-11,E)}
 else{for(let x=-18;x<=18;x++){px(b,cx+x,cy,B);if(x%3===0&&x>-14&&x<12){const L=Math.round(7-Math.abs(x)*.25);for(let k=1;k<=L;k++){px(b,cx+x+Math.round(k*.3),cy-k,k===L?D:B2);px(b,cx+x+Math.round(k*.3),cy+k,k===L?D:B2)}}}
  for(let dy=-5;dy<=5;dy++)for(let dx=0;dx<=8-Math.abs(dy);dx++)px(b,cx+19+dx,cy+dy,dx===8-Math.abs(dy)?D:B2);px(b,cx+22,cy-2,E);
  for(let k=0;k<6;k++){px(b,cx-19-k,cy-k,B2);px(b,cx-19-k,cy+k,B2)}}
 const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(b.d.buffer),w,h),0,0);return c.toDataURL()}
function fossils(){document.querySelectorAll('.cover-gallery li figure').forEach((f,i)=>{if(f.dataset.gwF)return;f.dataset.gwF='1';const a=f.closest('a'),n=parseInt(((a&&a.getAttribute('href'))||'').replace(/\D/g,''),10)||i;
 const toFossil=im=>{im.src=fossilPng(n);im.classList.add('gw-fossil');im.style.imageRendering='pixelated';im.removeAttribute('srcset')};
 const img=f.querySelector('img');
 if(!img){const im=document.createElement('img');im.alt='';f.textContent='';f.appendChild(im);toFossil(im);return}
 /* 썸네일을 못 불러오면 티스토리가 곰 그림(xBoxReplace)으로 바꾸는데, 그때도 화석으로 */
 const check=()=>{if(!img.classList.contains('gw-fossil')&&/xBoxReplace/.test(img.src))toFossil(img)};
 img.addEventListener('load',check);img.addEventListener('error',()=>toFossil(img));check()})}
function boot(){
 const st=document.createElement('style');st.id='gg-world-css';st.textContent=CSS;document.head.appendChild(st);
 if(!document.querySelector('link[href*="galmuri"]')){const l=document.createElement('link');l.rel='stylesheet';l.href='https://cdn.jsdelivr.net/npm/galmuri@2.40.3/dist/galmuri.css';document.head.appendChild(l)}
 document.documentElement.classList.add('gg-world');tidy();fossils();menu();catHead();hud();trackCol();addEventListener('scroll',trackCol,{passive:true});addEventListener('resize',trackCol);startWorld();if(matchMedia('(pointer:fine)').matches)meTip();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();

})();
