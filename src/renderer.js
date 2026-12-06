const $=s=>document.querySelector(s);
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
let bw=0,bh=0,bg=null,frame=null,img=null,mobs=[],weeds=[],tick=0,shown='tri',frost=0,rexAt=null;
/* time of day: the sky follows the clock (?tod=dawn|day|dusk|night to preview) */
const TOD={dawn:{name:'새벽',sky:['#3a3a78','#7a5a9a','#d88a9a','#f8b890','#ffe0b0'],sun:'#fff0c0',sunY:.88,sunR:.09,cloud:'#f8c0c0',dark:0},
 day:{name:'낮',sky:['#2a6ab0','#4a90d0','#78b8e4','#a8d8ee','#dff2f4'],sun:'#fffbe0',sunY:.22,sunR:.08,cloud:'#ffffff',dark:0},
 dusk:{name:'노을',sky:['#552848','#93384c','#d4553e','#f08a46','#ffc66c'],sun:'#fff0a8',sunY:.6,sunR:.11,cloud:'#ffb07a',dark:.05},
 night:{name:'밤',sky:['#060b22','#0c1838','#16264c','#22355e','#33466e'],sun:'#f4f0d8',sunY:.3,sunR:.06,cloud:'#3a4a6a',dark:.42,moon:1}};
function todKey(){try{const q=new URLSearchParams(location.search).get('tod');if(TOD[q])return q}catch(e){}const h=new Date().getHours();return h>=5&&h<8?'dawn':h>=8&&h<17?'day':h>=17&&h<20?'dusk':'night'}
let todNow=todKey();
function env(){const B=ERAS[shown],T=TOD[todNow],k=B.ice?.55:.25,E=Object.assign({},B);
 E.sky=T.sky.map((c,i)=>mix(c,B.sky[i],k));E.sun=T.moon?T.sun:mix(T.sun,B.sun,.3);E.sunY=T.sunY;E.sunR=T.sunR;E.cloud=mix(T.cloud,B.cloud,k);E.moon=T.moon;
 if(T.dark){const d=T.dark,n='#050c1c';E.water=B.water.map(c=>mix(c,n,d));E.far=mix(B.far,n,d);E.land=mix(B.land,n,d*.7);E.grass=mix(B.grass,n,d*.7);E.sand=B.sand.map(c=>mix(c,n,d*.8));E.plant=mix(B.plant,n,d*.6)}
 E.frost=B.ice?2:frost;return E}
const cv=$('#sea'),ctx=cv.getContext('2d');
function geo(){return{WL:Math.round(bh*.36),FY:Math.round(bh*.86)}}
function build(){
 const E=env(),W=bw,H=bh,{WL,FY}=geo(),b=new Buf(W,H),r=rng(97);
 grad(b,0,WL,E.sky);
 if(E.moon)for(let i=0;i<W/3;i++){const x=Math.round(r()*W),y=Math.round(r()*WL*.75);px(b,x,y,i%5?'#9fb0d8':'#ffffff')}
 for(let i=0;i<5;i++)cloud(b,Math.round(r()*W),Math.round(3+r()*WL*.5),Math.round(10+r()*22),E.cloud);
 const sx=Math.round(W*E.sunX),sy=Math.round(WL*E.sunY),sr=Math.max(4,Math.round(H*E.sunR));
 for(let dy=-sr;dy<=sr;dy++)for(let dx=-sr;dx<=sr;dx++){if(Math.hypot(dx,dy)>sr+.3)continue;if(dy>sr*.15&&(dy%3===0))continue;px(b,sx+dx,sy+dy,dy<-sr*.4?mix(E.sun,'#ffffff',.4):E.sun)}
 if(E.moon)for(let dy=-sr;dy<=sr;dy++)for(let dx=-sr;dx<=sr;dx++)if(Math.hypot(dx-sr*.55,dy+sr*.2)<=sr*.85)px(b,sx+dx,sy+dy,E.sky[Math.min(4,Math.floor(sy/WL*5))]);
 for(let x=0;x<W;x++){const h=(Math.sin(x*.07+1)*.5+Math.sin(x*.023+3)*.9+1.6)*H*.03;const top=WL-Math.round(h);for(let y=top;y<WL;y++)px(b,x,y,y===top?mix(E.far,'#ffffff',.18):mix(E.far,E.sky[4],(y-top)/(h+1)*.35))}
 if(E.volcano){const vx=Math.round(W*.58),vh=Math.round(H*.2);for(let j=0;j<vh;j++){const half=Math.round(3+j*.9);for(let i=-half;i<=half;i++)px(b,vx+i,WL-vh+j,i<-half*.3?'#5c3e62':'#3a2a50')}
  rect(b,vx-3,WL-vh,7,1,'#ff9a3a');rect(b,vx-2,WL-vh-1,5,1,'#ffd27a');for(let j=1;j<6;j++)px(b,vx+(j%2),WL-vh+j*2,'#ff7a3a')}
 grad(b,WL,FY,E.water,1);
 rect(b,0,WL,W,1,mix(E.water[0],'#ffffff',.45));
 if(E.frost>=2){for(let x=0;x<W;x++){const th=3+Math.round(Math.sin(x*.21)*.8+Math.sin(x*.07)*.7);for(let y=0;y<th;y++)px(b,x,WL+y,y===0?'#ffffff':(x*7+y*3)%13===0?'#a8d0e4':'#dcefff');if(x%9===0||x%13===0){const ln=2+((x*5)%5);for(let j=0;j<ln;j++)px(b,x,WL+th+j,j===ln-1?'#ffffff':'#c4e4f4')}}
  for(let i=0;i<W/18;i++){const x=Math.round(r()*W);for(let j=0;j<4;j++)px(b,x+j,WL+1+(j%2),'#8ab8d0')}
  snowman(b,SNOW_S,Math.round(W*.56),WL-SNOW_S.length+1,'#3e5070')}
 else if(E.frost===1){for(let i=0;i<W/12;i++){const x=Math.round(r()*W),len=3+Math.round(r()*6);rect(b,x,WL,len,1,'#f4fbff');rect(b,x+1,WL+1,Math.max(1,len-2),1,'#cde8f4')}}
 for(let x=0;x<W;x++){const h=Math.round((Math.sin(x*.05)*.5+Math.sin(x*.13+2)*.3+1)*H*.06);for(let y=FY-h;y<FY;y++)px(b,x,y,mix(E.water[3],E.water[2],.35))}
 const ix=Math.round(W*.72);
 for(let y=WL;y<FY;y++){const x0=Math.round(ix-(y-WL)*.35);for(let x=x0;x<W;x++)px(b,x,y,x<x0+1?mix(E.water[1],'#ffffff',.12):(((x*3+y*5)%11)<1?mix(E.water[2],E.plant,.35):mix(E.water[3],E.water[2],.4)))}
  for(let y=FY;y<H;y++)for(let x=0;x<W;x++){const t=(y-FY)/(H-FY);px(b,x,y,t>(BY[(y&3)*4+(x&3)]+.5)/16?E.sand[1]:E.sand[0])}
 for(let i=0;i<W/6;i++)px(b,r()*W,FY+1+r()*(H-FY-1),mix(E.sand[1],'#000000',.25));
 for(let i=0;i<W/40;i++){const x=Math.round(r()*W*.65),h=Math.round(5+r()*7);for(let j=0;j<h;j++)px(b,x+Math.round(Math.sin(j*.5)),FY-j,'#c9a0b0');for(let k=-2;k<=2;k++)px(b,x+k+Math.round(Math.sin(h*.5)),FY-h-Math.abs(k),'#e8b8c8')}
 for(let i=0;i<W/30;i++){const x=Math.round(r()*W),rw=Math.round(3+r()*5);rect(b,x,FY-2,rw,2,'#4a5a6a');rect(b,x+1,FY-3,rw-2,1,'#6a7a88')}
 const lift=Math.round(H*.13);
 for(let x=ix;x<W;x++){const t=Math.min(1,(x-ix)/(W*.07));const top=WL-Math.round(lift*t+Math.sin(x*.3)*t);for(let y=top;y<WL;y++)px(b,x,y,y<top+2?E.grass:y<top+4?mix(E.grass,E.land,.5):E.land)}
 const gy=WL-lift;
 if(E.frost>=2)for(let x=ix;x<W;x++){const t2=Math.min(1,(x-ix)/(W*.07)),top=WL-Math.round(lift*t2+Math.sin(x*.3)*t2);px(b,x,top,'#ffffff');px(b,x,top+1,'#eef6fa')}
 tree(b,Math.round(W*.83),gy,Math.round(H*.12),E);tree(b,Math.round(W*.95),gy+1,Math.round(H*.15),E);
 const sk=E.shore,swd=sw(sk),sh=SP[sk].rows.length;
 const dk=E.dpal;const keep=SP[sk];SP[sk]=SP[dk]||keep;const shx=Math.round(W*.86-swd/2),shy=gy-sh+1;sprite(b,sk,shx,shy,true);SP[sk]=keep;rexAt=sk==='rex'?{x:shx,y:shy,w:swd}:null;
 weeds=[];for(let i=0;i<W/14;i++)weeds.push([Math.round(r()*W*.7),Math.round(4+r()*H*.1)]);
 bg=b;frame=new Buf(W,H);img=new ImageData(new Uint8ClampedArray(frame.d.buffer),W,H);
}
function spawn(){
 const E=env(),{WL,FY}=geo(),r=rng(31),W=bw;mobs=[];
 E.rep.forEach(([k,n])=>{for(let i=0;i<n;i++)mobs.push({k,x:r()*W,y:WL+(FY-WL)*(.22+r()*.4),v:(.28+r()*.2)*(i%2?-1:1),ph:r()*6})});
 const R=bh>110?3:2;
 for(let i=0;i<E.ammo;i++)mobs.push({k:'ammo',x:r()*W,y:WL+6+(FY-WL-12)*r(),v:(.08+r()*.1)*(r()<.5?-1:1),ph:r()*6,c:AMMO[i%4],R});
 for(let i=0;i<E.nauti;i++)mobs.push({k:'nauti',x:r()*W,y:WL+8+(FY-WL-16)*r(),v:(.1+r()*.08)*(i%2?1:-1),ph:r()*6,R:R+1});
 for(let i=0;i<3;i++)mobs.push({k:'fish',x:r()*W,y:WL+6+(FY-WL-14)*r(),v:(.4+r()*.3)*(i%2?-1:1),ph:r()*6});
 for(let i=0;i<E.ptero;i++)mobs.push({k:'ptero',x:r()*W,y:6+r()*WL*.4,v:.45+r()*.3,ph:r()*6});
 for(let i=0;i<12;i++)mobs.push({k:'bub',x:r()*W*.7,y:WL+r()*(FY-WL),v:.25+r()*.25,ph:r()*6});
}
function draw(){
 if(!bg)return;const E=env(),{WL,FY}=geo(),W=bw,t=tick;frame.d.set(bg.d);
 const sx=Math.round(W*E.sunX);for(let k=1;k<5;k++){const w=Math.max(1,Math.round(bh*E.sunR*(1.4-k*.25)));const o=Math.round(Math.sin(t*.3+k)*2);rect(frame,sx-w+o,WL+k*2,w*2,1,mix(E.sun,E.water[0],.35+k*.1))}
 for(let i=0;i<W/10;i++){if((i*7+t)%9<2)px(frame,(i*37+t)%W,WL+1+(i%3),'#ffffff')}
 weeds.forEach(([x,h],i)=>{for(let j=0;j<h;j++)px(frame,x+Math.round(Math.sin(t*.12+i+j*.3)*j/h*2),FY-j,j%2?E.plant:mix(E.plant,'#000000',.2))});
 for(const m of mobs){
  if(m.k!=='bub'){m.x+=m.v*(E.frost>=2?.35:1);const span=m.k==='mosa'?44:32;if(m.v>0&&m.x>W+span)m.x=-span;if(m.v<0&&m.x<-span)m.x=W+span}
  const bob=Math.round(Math.sin(t*.1+m.ph)*1.5),f=m.v<0;
  if(m.k==='ammo'||m.k==='nauti')ammo(frame,m.x,m.y+bob,m.R,m.c,!f,m.k==='nauti');
  else if(m.k==='ptero')sprite(frame,(Math.floor(t/4+m.ph)%2)?'pA':'pB',m.x,m.y+bob,false);
  else if(m.k==='fish'){for(let j=0;j<7;j++){const fx=m.x+(j%4)*4-(j>3?2:0),fy=m.y+(j>3?3:0)+Math.round(Math.sin(t*.2+j)*.6);px(frame,fx,fy,'#f2e6a0');px(frame,fx+(f?1:-1),fy,'#e0a050')}}
  else if(m.k==='bub'){m.y-=m.v;if(m.y<WL+2){m.y=FY-2;m.x=Math.random()*W*.7}px(frame,m.x+Math.round(Math.sin(t*.2+m.ph)),m.y,'#bfeaf0')}
  else sprite(frame,m.k,m.x,m.y+bob,f)}
 if(E.frost){const n=E.frost>=2?W/4:W/14;for(let i=0;i<n;i++){const x=Math.round((i*53+Math.sin(t*.05+i)*6+t*.3)%W),y=Math.round((i*29+t*(.5+(i%3)*.25))%bh);px(frame,x,y,'#ffffff')}}
 if(rexAt&&(t%60)>44){const R=rexAt,X=c=>R.x+(R.w-1-c);for(let c=24;c<=29;c++){px(frame,X(c),R.y+3,'#7a1a2a');px(frame,X(c),R.y+4,'#5a1020');px(frame,X(c),R.y+5,c%2?'#fffbe8':'#5e8a4a');px(frame,X(c),R.y+6,'#3e6034')}
  for(let w=0;w<3;w++){const rx=X(29)-3-w*3-(t%4),ry=R.y+4;px(frame,rx,ry-1-w,'#fff6d8');px(frame,rx-1,ry,'#fff6d8');px(frame,rx,ry+1+w,'#fff6d8')}}
 ctx.putImageData(img,0,0);
}
function size(){const r=cv.getBoundingClientRect();if(!r.width)return;const P=r.width<620?3:4;const w=Math.ceil(r.width/P),h=Math.ceil(r.height/P);if(w===bw&&h===bh)return;bw=w;bh=h;cv.width=w;cv.height=h;build();spawn();draw()}
const still=matchMedia('(prefers-reduced-motion: reduce)');
let last=0;function loop(ts){if(!still.matches&&ts-last>83){last=ts;tick++;draw()}requestAnimationFrame(loop)}
setInterval(()=>{const k=todKey();if(k!==todNow){todNow=k;if(bw){build();spawn();draw()}}},60000);
const ro=new ResizeObserver(size);ro.observe(cv);


