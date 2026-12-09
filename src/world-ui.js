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
