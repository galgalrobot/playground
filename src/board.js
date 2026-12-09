/* ---------- quest board: reads TODO.md ---------- */
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const BYNAME=Object.fromEntries(Object.entries(ICONS).map(([k,v])=>[v,k]));
const CAT=['#ff8a4c','#6fdca8','#7ab8ff','#ffd36b','#ff7aa6','#b59cff','#5fd3e0','#c8e07a'];
const DAY='일월화수목금토';
const pad=d=>d.getMonth()+1+'/'+d.getDate();
const ymd=s=>{const m=s.match(/(\d{4})-(\d{1,2})-(\d{1,2})/);return m?new Date(+m[1],+m[2]-1,+m[3]):null};
function parse(md){
 const out={title:'',start:new Date(2026,11,21),end:new Date(2027,2,2),groups:[],quests:[],days:{},dayAt:{},cal:null,calEnd:null};
 let sec='goals',grp=null,q=null,day=null,first=true;
 const L=md.split(/\r?\n/);L.forEach((line,ln)=>{
  let m;
  if((m=line.match(/^#\s+(.+)/))){const t=m[1].trim();if(first){out.title=t;first=false}else{if(sec==='cal'&&out.calEnd==null)out.calEnd=ln;sec=/캘린더|calendar/i.test(t)?'cal':'goals';if(sec==='cal')out.cal=ln}q=null;day=null;return}
  if((m=line.match(/^개강\s*[:：]\s*(.+)/))){out.end=ymd(m[1])||out.end;return}
  if((m=line.match(/^시작\s*[:：]\s*(.+)/))){out.start=ymd(m[1])||out.start;return}
  if(sec==='goals'){
   if((m=line.match(/^##\s+(.+)/))&&!line.startsWith('###')){grp={name:m[1].trim(),quests:[],ln};out.groups.push(grp);q=null}
   else if((m=line.match(/^###\s+(.+)/))){const p=m[1].split(/\s*[·|]\s*/),an=(p[1]||'').trim();
    if(!grp){grp={name:'목표',quests:[]};out.groups.push(grp)}
    q={name:p[0].trim(),icon:BYNAME[an]||(ICONS[an]&&an)||'ammo',cat:(p[2]||'').trim(),tasks:[],c:CAT[out.quests.length%CAT.length],ln};grp.quests.push(q);out.quests.push(q)}
   else if(q&&(m=line.match(/^\s*[-*]\s+\[([ xX])\]\s+(.+)/)))q.tasks.push({t:m[2].trim(),done:m[1]!==' ',ln});
  }else{
   if((m=line.match(/^###\s+(\d{1,2})\/(\d{1,2})/))){let y=out.start.getFullYear();if(+m[1]-1<out.start.getMonth())y++;const dd=new Date(y,+m[1]-1,+m[2]);day=pad(dd);out.days[day]=out.days[day]||[];out.dayAt[day]={ln,d:dd}}
   else if(day&&(m=line.match(/^\s*[-*]\s+\[([ xX])\]\s+(.+)/))){const t=m[2].trim(),k=t.match(/^([^:：]{1,20})[:：]\s*(.+)/);out.days[day].push({cat:k?k[1].trim():'',t:k?k[2]:t,done:m[1]!==' ',ln})}
  }
 });
 if(out.cal!=null&&out.calEnd==null)out.calEnd=L.length;
 return out;
}
let state=parse(''),auto=true,week=0;
let jdays=new Set();
const wrote=d=>jdays.has(pad(d));
const active=d=>(state.days[pad(d)]||[]).some(x=>x.done)||wrote(d);
function idle(){const t=t0();if(t<=state.start||active(t))return 0;let n=0;for(let d=addD(t,-1);d>=state.start&&!active(d);d=addD(d,-1))n++;return n}
const eraOf=p=>p>=.75?'cre':p>=.4?'jur':'tri';
function totals(){let d=0,n=0;state.quests.forEach(q=>q.tasks.forEach(t=>{n++;if(t.done)d++}));return{d,n,p:n?d/n:0}}
const t0=()=>{const n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate())};
const addD=(d,k)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+k);
function weeks(){const s=addD(state.start,-((state.start.getDay()+6)%7)),out=[];for(let w=s;w<state.end;w=addD(w,7))out.push(w);return out}
function catColor(c){const q=state.quests.find(q=>q.name===c)||state.quests.find(q=>c&&(q.name.startsWith(c)||c.startsWith(q.name)));return q?q.c:'#8fa9b3'}
function iconCanvas(k){
 let b;if(k==='ammo'||k==='nauti'){b=new Buf(13,11);ammo(b,6,5,4,AMMO[0],true,k==='nauti')}
 else{const sk=k==='ptero'?'pA':k;b=new Buf(sw(sk)+2,SP[sk].rows.length+2);sprite(b,sk,1,1+(SP[sk].a||0),false)}
 return b}
function paintIcons(root){root.querySelectorAll('canvas.ico').forEach(c=>{const b=iconCanvas(c.dataset.i);c.width=b.w;c.height=b.h;c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(b.d.buffer),b.w,b.h),0,0)})}
const MON=['January','February','March','April','May','June','July','August','September','October','November','December'],WD=['SUN','MON','TUE','WED','THU','FRI','SAT'];
function months(){const out=[];for(let m=new Date(state.start.getFullYear(),state.start.getMonth(),1);m<state.end;m=new Date(m.getFullYear(),m.getMonth()+1,1))out.push(m);return out}
function dayInfo(d){const today=t0(),items=state.days[pad(d)]||[],out=d<state.start||d>=state.end;return{items,out,isT:+d===+today,wrote:wrote(d),frozen:!out&&d<today&&d>=state.start&&!items.some(t=>t.done)&&!wrote(d)}}
function renderCal(){
 const M=months();week=Math.max(0,Math.min(week,M.length-1));const m0=M[week],y=m0.getFullYear(),mo=m0.getMonth();
 $('#wkLabel').innerHTML=`<span class="mname">${MON[mo]}</span><span class="mym">${y}.${String(mo+1).padStart(2,'0')}</span>`;
 $('#wkPrev').disabled=week===0;$('#wkNext').disabled=week===M.length-1;
 $('#wkChips').innerHTML=M.map((m,i)=>`<button data-w="${i}" aria-pressed="${i===week}">${m.getMonth()+1}월</button>`).join('');
 const lead=m0.getDay(),days=new Date(y,mo+1,0).getDate(),cells=Math.ceil((lead+days)/7)*7;let h=WD.map((w,i)=>`<b class="wd${i===0?' sun':i===6?' sat':''}">${w}</b>`).join('');
 for(let c=0;c<cells;c++){const n=c-lead+1;if(n<1||n>days){h+='<span class="mday blank" aria-hidden="true"></span>';continue}
  const d=new Date(y,mo,n),I=dayInfo(d),wd=d.getDay(),done=I.items.filter(t=>t.done).length;
  const label=`${mo+1}월 ${n}일 ${DAY[wd]}요일${I.isT?', 오늘':''}${I.frozen?', 얼음':''}, 할 일 ${I.items.length}개 중 ${done}개 완료`;
  h+=`<button class="mday${wd===0?' sun':wd===6?' sat':''}${I.isT?' today':''}${I.out?' off':''}${I.frozen?' ice':''}" data-d="${+d}" aria-label="${label}"><span class="n">${n}</span>${I.frozen?'<span class="frz">얼음</span>':''}${I.items.slice(0,3).map(t=>`<i class="${t.done?'done':''}" style="--c:${catColor(t.cat)}">${esc(t.cat||t.t)}</i>`).join('')}${I.items.length>3?`<span class="more">+${I.items.length-3}</span>`:''}</button>`}
 $('#cal').innerHTML=h;
 const t=t0(),ref=t<state.start?state.start:t,ws=addD(ref,-((ref.getDay()+6)%7));let wd2=0,wn=0;for(let i=0;i<7;i++)(state.days[pad(addD(ws,i))]||[]).forEach(x=>{wn++;if(x.done)wd2++});
 $('#sWeek').textContent=wd2+'/'+wn;
}
let dlg=null,dlgFrom=null;
let dlgTs=null;
const OWN=()=>!!(window.GG&&GG.store&&GG.store.owner()&&!framedQ);
const BLOG='https://cloudhoop.tistory.com'; /* 목표의 세 번째 칸(분류)이 가리키는 티스토리 */
const framedQ=(()=>{try{return window.top!==window.self}catch(e){return true}})();
function dayCard(d){const I=dayInfo(d),done=I.items.filter(t=>t.done).length,own=OWN();
 const status=I.out?'방학 계획 밖의 날이에요':I.frozen?'체크도 일지도 없어서 얼어붙은 날이에요':I.isT?(done?`오늘 ${done}개 했어요. 바다가 따뜻해요`:'오늘이에요. 하나만 체크해도 얼음을 막을 수 있어요'):d>t0()?'아직 오지 않은 날이에요':`${I.items.length}개 중 ${done}개 했어요`;
 const cats=state.quests.map(q=>q.name),opt=sel=>`<option value="">분류 없음</option>${cats.map(c=>`<option${c===sel?' selected':''}>${esc(c)}</option>`).join('')}`;
 const li=t=>own?`<li class="${t.done?'done':''}" data-ln="${t.ln}"><button class="box" data-a="tog" aria-label="${esc(t.t)} ${t.done?'완료 취소':'완료'}"></button><button class="tx ed" data-a="edit" title="눌러서 고치기">${t.cat?`<em style="--c:${catColor(t.cat)}">${esc(t.cat)}</em>`:''}${esc(t.t)}</button><button class="del" data-a="del" aria-label="${esc(t.t)} 삭제">×</button></li>`
  :`<li class="${t.done?'done':''}"><i class="box"></i><span class="tx">${t.cat?`<em style="--c:${catColor(t.cat)}">${esc(t.cat)}</em>`:''}${esc(t.t)}</span></li>`;
 return `<button class="dclose" aria-label="닫기">×</button>
  <p class="dym">${d.getFullYear()}.${String(d.getMonth()+1).padStart(2,'0')}</p><h3 id="dTitle">${d.getMonth()+1}월 ${d.getDate()}일 <span>${DAY[d.getDay()]}요일</span></h3>
  <p class="dstat">${status}</p>
  ${I.items.length?`<div class="dbar" aria-hidden="true"><i style="width:${Math.round(done/I.items.length*100)}%"></i></div><ul>${I.items.map(li).join('')}</ul>`:'<p class="none">이 날은 적어 둔 할 일이 없어요.</p>'}
  ${own?`<form class="addf"><select name="c" aria-label="분류">${opt('')}</select><input name="t" placeholder="할 일 추가하고 Enter" aria-label="새 할 일" autocomplete="off"><button class="add">추가</button></form><p class="dhow">글자를 누르면 고칠 수 있어요. 바꾸면 바로 GitHub에 저장돼요.</p>`
   :`<p class="dhow">TODO.md의 <code>### ${pad(d)}</code> 아래에 적고, 끝나면 <code>[x]</code>로 바꿔요.</p>`}`;
}
function openDay(ts,btn){
 closeDay();dlgFrom=btn;dlgTs=ts;const d=new Date(ts),I=dayInfo(d);
 dlg=document.createElement('div');dlg.className='dback';
 dlg.innerHTML=`<div class="dcard${I.frozen?' ice':''}" role="dialog" aria-modal="true" aria-labelledby="dTitle">${dayCard(d)}</div>`;
 document.body.appendChild(dlg);(OWN()&&dlg.querySelector('.addf input')||dlg.querySelector('.dclose')).focus();
 dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('.dclose')){closeDay();return}dayAction(e)});
 dlg.addEventListener('submit',e=>{e.preventDefault();const f=e.target;
  if(f.classList.contains('addf')){const t=f.t.value.trim();if(t)addTask(new Date(dlgTs),f.c.value,t,'.addf input')}
  else if(f.classList.contains('edt')){const t=f.t.value.trim(),ln=+f.dataset.ln;if(t)editTask(ln,f.c.value,t);else delTask(ln)}});
}
function refreshDay(focusSel){if(!dlg||dlgTs==null)return;const card=dlg.querySelector('.dcard'),d=new Date(dlgTs);card.classList.toggle('ice',dayInfo(d).frozen);card.innerHTML=dayCard(d);const f=focusSel&&card.querySelector(focusSel);if(f)f.focus()}
function dayAction(e){const b=e.target.closest('[data-a]');if(!b||!OWN())return;const li=b.closest('li'),ln=+li.dataset.ln,it=dayInfo(new Date(dlgTs)).items.find(x=>x.ln===ln);if(!it)return;
 if(b.dataset.a==='tog')toggleTask(ln);
 else if(b.dataset.a==='del')delTask(ln);
 else if(b.dataset.a==='edit'){const cats=state.quests.map(q=>q.name);li.innerHTML=`<form class="edt" data-ln="${ln}"><select name="c" aria-label="분류"><option value="">분류 없음</option>${cats.map(c=>`<option${c===it.cat?' selected':''}>${esc(c)}</option>`).join('')}</select><input name="t" value="${esc(it.t)}" aria-label="할 일 고치기" autocomplete="off"><button>저장</button><button type="button" data-a="cancel" class="sub">취소</button></form>`;
  const inp=li.querySelector('input');inp.focus();inp.select();li.querySelector('[data-a=cancel]').onclick=()=>refreshDay();inp.addEventListener('keydown',k=>{if(k.key==='Escape'){k.stopPropagation();refreshDay()}})}}
/* ---------- TODO.md 고치기 ---------- */
let src='';
const lines=()=>src.split(/\r?\n/);
const taskLine=(done,cat,t)=>`- [${done?'x':' '}] ${cat?cat+': ':''}${t.replace(/\r?\n/g,' ')}`;
function commit(L,msg,focusSel){const prev=src;src=L.join('\n');state=parse(src);render();refreshDay(focusSel);
 return GG.store.save('TODO.md',src,msg).catch(e=>{src=e.fresh!=null?e.fresh:prev;state=parse(src);render();refreshDay()})}
function toggleTask(ln){const L=lines();L[ln]=L[ln].replace(/\[([ xX])\]/,(m,c)=>c===' '?'[x]':'[ ]');commit(L,(/\[x\]/.test(L[ln])?'완료: ':'완료 취소: ')+L[ln].replace(/^\s*[-*]\s+\[[ xX]\]\s+/,''))}
function editTask(ln,cat,t){const L=lines(),done=/\[[xX]\]/.test(L[ln]);L[ln]=taskLine(done,cat,t);commit(L,'할 일 수정: '+t)}
function delTask(ln){const L=lines(),old=L[ln];L.splice(ln,1);commit(L,'할 일 삭제: '+old.replace(/^\s*[-*]\s+\[[ xX]\]\s+/,''))}
function addTask(d,cat,t,focusSel){const L=lines(),k=pad(d),at=state.dayAt[k],row=taskLine(false,cat,t);
 if(at){let i=at.ln+1;while(i<L.length&&/^\s*[-*]\s+\[/.test(L[i]))i++;L.splice(i,0,row)}
 else{const head=`### ${d.getMonth()+1}/${d.getDate()} (${DAY[d.getDay()]})`;let next=null;
  Object.values(state.dayAt).forEach(a=>{if(a.d>d&&(next==null||a.ln<next))next=a.ln});
  if(next!=null){let i=next,j=i-1;while(j>0&&!L[j].trim())j--;if(/^##\s/.test(L[j])&&!/^###/.test(L[j]))i=j;L.splice(i,0,head,row,'')}
  else if(state.cal!=null){let e=state.calEnd;while(e>state.cal+1&&!L[e-1].trim())e--;L.splice(e,0,'',head,row)}
  else{while(L.length&&!L[L.length-1].trim())L.pop();L.push('','# 캘린더','',head,row)}}
 commit(L,`할 일 추가 (${d.getMonth()+1}/${d.getDate()}): ${t}`,focusSel)}
function goalToggle(e){const b=e.target.closest('[data-gln]');if(!b||!OWN())return;toggleTask(+b.dataset.gln)}
function closeDay(){if(!dlg)return;cancelAnimationFrame(eggRaf);dlg.remove();dlg=null;if(dlgFrom&&dlgFrom.focus)dlgFrom.focus()}
document.addEventListener('keydown',e=>{if(dlg&&e.key==='Escape')closeDay()});
/* ---------- 이스터에그: 빙하기에 바다를 누르면 눈사람 ---------- */
let realIce=false;
const iceNow=()=>realIce&&shown==='ice';
function eggs(id){let a=[];try{a=JSON.parse(localStorage.getItem('gg-eggs')||'[]')}catch(e){}if(id&&!a.includes(id)){a.push(id);try{localStorage.setItem('gg-eggs',JSON.stringify(a))}catch(e){}}return a}
let eggRaf=0;
function eggScene(c){const W=40,H=40,b=new Buf(W,H),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const flakes=Array.from({length:22},(_,i)=>({x:(i*17)%W,y:(i*11)%H,v:.15+(i%4)*.08}));
 const tree=(cx,base,h)=>{for(let j=0;j<h;j++){const w=Math.round((j+2)*.42);for(let i=-w;i<=w;i++)px(b,cx+i,base-h+j,(i+j)%5===0?'#a8cfe8':i<0?'#8ab8dc':'#76a6cc')}rect(b,cx,base,1,2,'#76a6cc');for(let j=2;j<h;j+=3)px(b,cx-Math.round((j+2)*.42)+1,base-h+j,'#e8f4fc')};
 const ctx=c.getContext('2d'),img=new ImageData(new Uint8ClampedArray(b.d.buffer),W,H);let t=0;
 function paint(){grad(b,0,22,['#6ea8dc','#86b8e4','#a4cbea']);grad(b,22,H,['#a4cbea','#bcdaf0']);
  tree(5,33,16);tree(35,33,18);tree(30,31,9);tree(10,31,8);
  for(let y=33;y<H;y++)for(let x=0;x<W;x++)px(b,x,y,y===33?'#ffffff':(x*3+y*7)%11===0?'#c8dcec':(x+y)%2?'#eef6fc':'#dcebf6');
  snowman(b,SNOW_L,10,7,'#3e5070');
  flakes.forEach(f=>{if(!still){f.y+=f.v;if(f.y>H)f.y=0}px(b,Math.round(f.x+Math.sin((t+f.x)*.08)),Math.round(f.y),'#ffffff')});
  ctx.putImageData(img,0,0);t++;if(!still&&dlg&&dlg.contains(c))eggRaf=requestAnimationFrame(paint)}
 paint()}
function openEgg(from){
 closeDay();dlgFrom=from;const n=eggs('snowman').length;
 dlg=document.createElement('div');dlg.className='dback';
 dlg.innerHTML=`<div class="dcard ice egg" role="dialog" aria-modal="true" aria-labelledby="eTitle"><button class="dclose" aria-label="닫기">×</button>
  <canvas width="40" height="40" aria-label="눈 내리는 숲 속 눈사람 픽셀아트"></canvas>
  <p class="dym">빙하기 이스터에그</p><h3 id="eTitle">이스터에그입니다!</h3>
  <p class="dstat">블로그 주인장이 게으르다는 걸 발견하셨어요!!<br>앞으로 많은 이스터에그가 있으니 많이 찾아주세요.</p>
  <p class="dhow">찾은 이스터에그 <b>${n}</b>개</p></div>`;
 document.body.appendChild(dlg);eggScene(dlg.querySelector('canvas'));dlg.querySelector('.dclose').focus();
 dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('.dclose'))closeDay()});
}
const seaLabel=cv.getAttribute('aria-label');
function eggState(){const on=iceNow();cv.classList.toggle('egg-on',on);if(on){cv.setAttribute('role','button');cv.tabIndex=0;cv.setAttribute('aria-label','얼어붙은 빙하기 바다. 눌러 보세요, 뭔가 숨어 있어요')}else{cv.removeAttribute('role');cv.removeAttribute('tabindex');cv.setAttribute('aria-label',seaLabel)}}
cv.addEventListener('click',()=>{if(iceNow())openEgg(cv)});
cv.addEventListener('keydown',e=>{if(iceNow()&&(e.key==='Enter'||e.key===' ')){e.preventDefault();openEgg(cv)}});
$('#cal').addEventListener('click',e=>{const b=e.target.closest('.mday[data-d]');if(b)openDay(+b.dataset.d,b)});
function renderGoals(){const own=OWN();
 $('#goals').innerHTML=state.groups.map(g=>{const all=g.quests.flatMap(q=>q.tasks),d=all.filter(t=>t.done).length;
  return `<h3 class="grp">${own&&g.ln!=null?`<button class="ged" data-a="gren" data-grp="${g.ln}" title="눌러서 이름 고치기">${esc(g.name)}</button>`:esc(g.name)} <span>${d}/${all.length}</span>${own&&g.ln!=null?`<button class="gx" data-a="gdel" data-grp="${g.ln}" aria-label="${esc(g.name)} 분류 삭제">×</button>`:''}</h3><div class="grid">${g.quests.map(q=>{const d=q.tasks.filter(t=>t.done).length,n=q.tasks.length,on=n?Math.round(d/n*10):0;
  return `<article class="card px" data-q="${q.ln}"><header><canvas class="ico" data-i="${q.icon}" style="--c:${q.c}"></canvas><div class="qh">${own?`<button class="ged" data-a="qedit" data-qln="${q.ln}" title="눌러서 이름과 동물 고치기"><h4>${esc(q.name)}</h4></button>`:`<h4>${esc(q.name)}</h4>`}<small>${ICONS[q.icon]} · ${d}/${n}</small></div>${own?`<button class="gx" data-a="qdel" data-qln="${q.ln}" aria-label="${esc(q.name)} 목표 삭제">×</button>`:''}</header>
  <div class="cells" aria-hidden="true">${Array.from({length:10},(_,i)=>`<i class="${i<on?'on':''}"></i>`).join('')}</div>
  ${q.cat?`<a class="qblog" href="${BLOG}/category/${q.cat.split('/').map(encodeURIComponent).join('/')}" target="_top" title="티스토리 '${esc(q.cat)}' 분류로 가기">▸ 티스토리 ${esc(q.cat)} 기록 보기</a>`:''}
  <ul>${q.tasks.map(t=>own?`<li class="${t.done?'done':''}" data-ln="${t.ln}"><button class="box" data-gln="${t.ln}" aria-label="${esc(t.t)} ${t.done?'완료 취소':'완료'}"></button><button class="tx ged" data-a="tedit" data-ln="${t.ln}" title="눌러서 고치기">${esc(t.t)}</button><button class="del" data-a="tdel" data-ln="${t.ln}" aria-label="${esc(t.t)} 삭제">×</button></li>`
   :`<li class="${t.done?'done':''}"><i class="box"></i><span class="tx">${esc(t.t)}</span></li>`).join('')}</ul>
  ${own?`<form class="tadd" data-qln="${q.ln}"><input name="t" placeholder="+ 할 일 추가하고 Enter" aria-label="${esc(q.name)}에 할 일 추가" autocomplete="off"></form>`:''}</article>`}).join('')}${own&&g.ln!=null?`<button class="qadd" data-a="qadd" data-grp="${g.ln}">+ 목표 추가</button>`:''}</div>`}).join('')
  +(own?'<button class="qadd gadd" data-a="gadd">+ 분류 추가</button>':'');
 paintIcons($('#goals'));
}
/* ---------- 목표 고치기 ---------- */
const H12=/^#{1,2}\s/,H123=/^#{1,3}\s/;
function endOf(L,start,re){let i=start+1;while(i<L.length&&!re.test(L[i]))i++;while(i>start+1&&!L[i-1].trim())i--;return i}
const ANIMALS=['익룡','암모나이트','모사사우루스','수장룡','어룡','앵무조개','용각류','초기 공룡','티라노사우루스'];
function goalsEnd(L){return state.cal!=null?state.cal:L.length}
function askDel(title,note,yes){const d=GG.store.dialog(`<h3>${esc(title)}</h3><p class="ggs-note">${note}</p><div class="ggs-row"><button class="ggs-btn sub" data-a="no">그대로 두기</button><button class="ggs-btn" data-a="yes">지우기</button></div>`);d.el.querySelector('[data-a=no]').onclick=d.close;d.el.querySelector('[data-a=yes]').onclick=()=>{d.close();yes()}}
function afterRender(sel){const el=sel&&document.querySelector(sel);if(el)el.click()}
function goalAction(e){if(!OWN())return;const b=e.target.closest('[data-a]');if(!b||!$('#goals').contains(b))return;const a=b.dataset.a,L=lines();
 if(a==='tedit'){const ln=+b.dataset.ln,t=L[ln].replace(/^\s*[-*]\s+\[[ xX]\]\s+/,'');const f=document.createElement('form');f.className='inl';f.innerHTML=`<input name="t" value="${esc(t)}" aria-label="할 일 고치기" autocomplete="off"><button>저장</button>`;
  b.replaceWith(f);const i=f.t;i.focus();i.select();i.addEventListener('keydown',k=>{if(k.key==='Escape'){k.preventDefault();renderGoals()}});
  f.onsubmit=ev=>{ev.preventDefault();const v=i.value.trim();if(!v){delTask(ln);return}if(v===t){renderGoals();return}const L2=lines();L2[ln]=L2[ln].replace(/^(\s*[-*]\s+\[[ xX]\]\s+).*/,'$1'+v.replace(/\r?\n/g,' '));commit(L2,'목표 할 일 수정: '+v)}}
 else if(a==='tdel')delTask(+b.dataset.ln);
 else if(a==='qedit'){const ln=+b.dataset.qln,q=state.quests.find(x=>x.ln===ln);if(!q)return;const f=document.createElement('form');f.className='inl qf';
  f.innerHTML=`<input name="n" value="${esc(q.name)}" aria-label="목표 이름" autocomplete="off"><select name="an" aria-label="목표 동물">${ANIMALS.map(x=>`<option${x===ICONS[q.icon]?' selected':''}>${x}</option>`).join('')}</select><button>저장</button>`;
  b.replaceWith(f);f.n.focus();f.n.select();f.addEventListener('keydown',k=>{if(k.key==='Escape'){k.preventDefault();renderGoals()}});
  f.onsubmit=ev=>{ev.preventDefault();const v=f.n.value.trim().replace(/[·|:：]/g,' ');if(!v)return;const L2=lines();L2[ln]=`### ${v} · ${f.an.value}${q.cat?' · '+q.cat:''}`;
   if(v!==q.name&&state.cal!=null)for(let i=state.cal;i<L2.length;i++){const m=L2[i].match(/^(\s*[-*]\s+\[[ xX]\]\s+)([^:：]{1,20})([:：]\s*.*)$/);if(m&&m[2].trim()===q.name)L2[i]=m[1]+v+m[3]}
   commit(L2,'목표 수정: '+v)}}
 else if(a==='qdel'){const ln=+b.dataset.qln,q=state.quests.find(x=>x.ln===ln);if(!q)return;
  askDel(`'${q.name}' 목표를 지울까요?`,`할 일 ${q.tasks.length}개도 같이 지워져요. 캘린더에 적은 할 일은 그대로예요. GitHub 기록에는 남아요.`,()=>{const L2=lines(),e2=endOf(L2,ln,H123);let k=e2;while(k<L2.length&&!L2[k].trim())k++;L2.splice(ln,k-ln);commit(L2,'목표 삭제: '+q.name)})}
 else if(a==='qadd'){const g=+b.dataset.grp,e2=endOf(L,g,H12),name='새 목표',at=e2;L.splice(at,0,'',`### ${name} · 앵무조개`);commit(L,'목표 추가');afterRender(`[data-a=qedit][data-qln="${at+1}"]`)}
 else if(a==='gren'){const ln=+b.dataset.grp,old=L[ln].replace(/^##\s+/,'');const f=document.createElement('form');f.className='inl';f.innerHTML=`<input name="n" value="${esc(old)}" aria-label="분류 이름" autocomplete="off"><button>저장</button>`;
  b.replaceWith(f);f.n.focus();f.n.select();f.addEventListener('keydown',k=>{if(k.key==='Escape'){k.preventDefault();renderGoals()}});
  f.onsubmit=ev=>{ev.preventDefault();const v=f.n.value.trim();if(!v||v===old){renderGoals();return}const L2=lines();L2[ln]='## '+v;commit(L2,'분류 이름 수정: '+v)}}
 else if(a==='gdel'){const ln=+b.dataset.grp,g=state.groups.find(x=>x.ln===ln);if(!g)return;
  askDel(`'${g.name}' 분류를 지울까요?`,`안에 있는 목표 ${g.quests.length}개와 할 일도 같이 지워져요. GitHub 기록에는 남아요.`,()=>{const L2=lines(),e2=endOf(L2,ln,H12);let k=e2;while(k<L2.length&&!L2[k].trim())k++;L2.splice(ln,k-ln);commit(L2,'분류 삭제: '+g.name)})}
 else if(a==='gadd'){let at=goalsEnd(L);while(at>0&&!L[at-1].trim())at--;L.splice(at,0,'','## 새 분류','');commit(L,'분류 추가');afterRender(`[data-a=gren][data-grp="${at+1}"]`)}
}
function goalAdd(e){const f=e.target.closest('form.tadd');if(!f||!OWN())return;e.preventDefault();const t=f.t.value.trim();if(!t)return;const ln=+f.dataset.qln,L=lines();
 let at=endOf(L,ln,H123);L.splice(at,0,taskLine(false,'',t));commit(L,'목표 할 일 추가: '+t);const inp=document.querySelector(`form.tadd[data-qln="${ln}"] input`);if(inp)inp.focus()}
function stats(){
 const{d,n,p}=totals(),pct=Math.round(p*100);$('#sDone').textContent=d+'/'+n;$('#sPct').textContent=pct+'%';
 const t=t0(),ds=Math.round((state.start-t)/864e5),de=Math.round((state.end-t)/864e5);
 $('#sDay').textContent=ds>0?'D-'+ds:de>0?'D-'+de:'개강!';$('#sDayL').textContent=ds>0?'방학 계획 시작까지':'개강까지';
 const idleN=idle(),iceOn=idleN>=3,fr=idleN===2?1:0;realIce=iceOn;
 const target=auto?(iceOn?'ice':eraOf(p)):shown,E=ERAS[target];
 if(target!==shown||fr!==frost){shown=target;frost=fr;if(bw){build();spawn();draw()}}
 document.body.dataset.era=shown;eggState();
 const cur=iceOn?'ice':eraOf(p);
 document.querySelectorAll('.eras button[data-v]').forEach(o=>{if(o.dataset.v==='auto')return;o.dataset.n=o.dataset.n||o.textContent;o.textContent=o.dataset.n+(o.dataset.v===cur?' (현재)':'')});
 $('#eName').textContent=E.name+(target===cur?' (현재)':' 미리보기');$('#eYears').textContent=E.yrs+' · 지금은 '+TOD[todNow].name;$('#xpBar').style.width=pct+'%';
 const nx=p<.4?['쥐라기',.4]:p<.75?['백악기',.75]:null;
 $('#eNext').textContent=shown==='ice'?(auto?`${idleN}일째 체크도 일지도 없어서 바다가 얼었어요. 오늘 하나만 체크하거나 일지를 쓰면 녹아요`:'3일 연속 아무것도 안 하면 이렇게 얼어붙어요'):auto&&fr?'이틀 쉬었더니 살얼음이 꼈어요. 내일도 쉬면 빙하기예요':nx?`${nx[0]}까지 목표 ${Math.max(1,Math.ceil(nx[1]*n)-d)}개 남았어요`:'마지막 시대예요. 다 깨면 방학 클리어!';
}
function render(){if(state.title){$('#title').textContent=state.title;document.title=state.title}renderCal();renderGoals();stats()}
function goWeek(i){week=i;renderCal()}
$('#wkPrev').addEventListener('click',()=>goWeek(week-1));
$('#wkNext').addEventListener('click',()=>goWeek(week+1));
$('#wkChips').addEventListener('click',e=>{const b=e.target.closest('button');if(b)goWeek(+b.dataset.w)});
$('#calBand').addEventListener('keydown',e=>{if(e.target.closest('input')||e.target.closest('.mday'))return;if(e.key==='ArrowLeft'&&week>0)goWeek(week-1);if(e.key==='ArrowRight')goWeek(week+1)});
document.querySelectorAll('.eras button').forEach(b=>b.addEventListener('click',()=>{const v=b.dataset.v;auto=v==='auto';if(!auto&&v!==shown){shown=v;if(bw){build();spawn();draw()}}
 document.querySelectorAll('.eras button').forEach(o=>o.setAttribute('aria-pressed',o===b));stats()}));

shown='tri';document.body.dataset.era=shown;size();requestAnimationFrame(loop);
fetch('JOURNAL.md',{cache:'no-store'}).then(r=>r.ok?r.text():'').then(md=>{const y=new Set();for(const m of md.matchAll(/^##\s+(\d{4})-(\d{2})-(\d{2})/gm))y.add(pad(new Date(+m[1],+m[2]-1,+m[3])));jdays=y;if(state&&state.days)render()}).catch(()=>{});
$('#goals').addEventListener('click',goalToggle);$('#goals').addEventListener('click',goalAction);$('#goals').addEventListener('submit',goalAdd);
const plainTodo=()=>fetch('TODO.md',{cache:'no-store'}).then(r=>r.ok?r.text():Promise.reject());
function loadTodo(){return (OWN()?GG.store.load('TODO.md').catch(plainTodo):plainTodo())}
if(window.GG&&GG.store&&!framedQ){const nav=document.querySelector('nav.nav');if(nav){const me=nav.querySelector('.ggp-me');nav.insertBefore(GG.store.button(),me);if(GG.store.undoButton)nav.insertBefore(GG.store.undoButton(),me)}if(GG.store.onRestore)GG.store.onRestore('TODO.md',t=>{src=t;state=parse(t);render();refreshDay()});GG.store.onChange(()=>loadTodo().then(md=>{src=md;state=parse(md);render();refreshDay()}))}
loadTodo().then(md=>{
 src=md;state=parse(md);const M=months(),t=t0();week=Math.max(0,M.findIndex(m=>t.getFullYear()===m.getFullYear()&&t.getMonth()===m.getMonth()));render();
}).catch(()=>{$('#goals').innerHTML='<p class="none">TODO.md를 읽지 못했어요. 로컬에서는 폴더에서 python3 -m http.server 로 열어 주세요.</p>'});
