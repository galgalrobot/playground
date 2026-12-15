/* galgalrobot의 공룡시대 · 주인장 편집 모드
   GitHub 토큰(이 저장소의 Contents 읽기/쓰기만 허용한 fine-grained 토큰)을 이 브라우저에만 저장하고,
   TODO.md / JOURNAL.md를 GitHub API로 바로 불러오고 저장해요. 토큰이 없으면 아무것도 바뀌지 않아요. */
(function(){
if(window.GG&&window.GG.store)return;
var REPO='galgalrobot/playground',BR='main',KEY='gg-gh-token',API='https://api.github.com/repos/'+REPO;
function tok(){try{return localStorage.getItem(KEY)||''}catch(e){return ''}}
function b64e(s){var u=new TextEncoder().encode(s),out='';for(var i=0;i<u.length;i+=0x8000)out+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(out)}
function b64d(b){var bin=atob(b.replace(/\s/g,'')),u=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return new TextDecoder().decode(u)}
function req(url,opt){opt=opt||{};var h={Authorization:'Bearer '+tok(),Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'};if(opt.body)h['Content-Type']='application/json';
 return fetch(url,{method:opt.method||'GET',headers:h,body:opt.body,cache:'no-store'}).then(function(r){if(!r.ok){var e=new Error('GitHub '+r.status);e.status=r.status;throw e}return r.json()})}
var files={},queue=Promise.resolve();
function load(path){return req(API+'/contents/'+path+'?ref='+BR).then(function(j){files[path]={text:b64d(j.content),sha:j.sha};return files[path].text})}
/* 되돌리기: 이 페이지에서 저장한 것만 순서대로 기억해요 (새로고침하면 비워져요) */
var hist=[],restorers={},MAXH=30;
function save(path,text,msg,isUndo,noUndo){
 var p=queue.catch(function(){}).then(function(){var f=files[path]||{},before=f.text,body={message:msg,content:b64e(text),branch:BR};if(f.sha)body.sha=f.sha;
  toast('저장 중…');
  return req(API+'/contents/'+path,{method:'PUT',body:JSON.stringify(body)}).then(function(j){files[path]={text:text,sha:j.content.sha};
   if(!isUndo&&!noUndo&&before!=null&&before!==text){hist.push({path:path,before:before,msg:msg});if(hist.length>MAXH)hist.shift()}
   paintUndo();
   if(isUndo)toast('되돌렸어요: '+msg.replace(/^되돌리기:\s*/,''));else toast('저장했어요. 다른 사람에게는 1분쯤 뒤에 보여요',0,hist.length?'되돌리기':null);return text})
   .catch(function(e){if(e.status===409||e.status===422){return load(path).then(function(t){toast('다른 곳에서 먼저 바뀌어서 새로 불러왔어요. 다시 해 주세요',1);var x=new Error('conflict');x.fresh=t;throw x})}
    toast(e.status===403?'토큰에 쓰기 권한이 없어요. GitHub 토큰 설정에서 Contents를 Read and write로 바꿔 주세요':e.status===401?'토큰이 만료됐거나 맞지 않아요. 주인장 로그인을 다시 해 주세요':'저장하지 못했어요 ('+(e.status||'네트워크')+')',1);throw e})});
 queue=p;return p}

/* ---------- 화면: 토스트, 로그인 창, 주인장 버튼 ---------- */
var css='.ggs-toast{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:2147483000;padding:10px 16px;font:14px/1.4 Galmuri11,sans-serif;color:#eaf6ff;background:#0b2236;box-shadow:0 0 0 3px #0b1630,0 0 0 6px #5cc8d8;max-width:calc(100vw - 40px)}'
 +'.ggs-toast.bad{box-shadow:0 0 0 3px #0b1630,0 0 0 6px #ff7a7a}'
 +'.ggs-back{position:fixed;inset:0;z-index:2147482000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(3,12,22,.72)}'
 +'.ggs-card{position:relative;width:440px;max-width:100%;max-height:calc(100vh - 32px);overflow:auto;padding:24px 24px 20px;font:15px/1.6 Galmuri11,sans-serif;color:#eaf6ff;background:#13304a;box-shadow:inset 0 0 0 3px #3e78a0,inset 0 0 0 6px #0b1630}'
 +'.ggs-card h3{margin:0 0 8px;font:400 22px/1.3 Galmuri14,Galmuri11,sans-serif;color:#ffd27a}.ggs-card p{margin:0 0 10px}.ggs-card ol{margin:0 0 12px;padding-left:20px}.ggs-card a{color:#9fe6f0}'
 +'.ggs-card input{width:100%;box-sizing:border-box;padding:10px;font:14px Galmuri11,monospace;color:#eaf6ff;background:#06141e;border:0;box-shadow:inset 0 0 0 2px #3e78a0}'
 +'.ggs-row{display:flex;gap:8px;justify-content:flex-end;margin-top:14px;flex-wrap:wrap}'
 +'.ggs-btn{font:14px/1 Galmuri11,sans-serif;padding:10px 14px;border:0;cursor:pointer;color:#06141e;background:#ffd27a;box-shadow:0 0 0 2px #0b1630,0 4px 0 2px #0b1630}.ggs-btn.sub{background:#9fc0d8}'
 +'.ggs-x{position:absolute;top:8px;right:8px;width:36px;height:36px;border:0;background:rgba(3,12,22,.5);color:#eaf6ff;font-size:18px;cursor:pointer}'
 +'.ggs-note{font-size:12px;color:#a9c6da}'
 +'.ggs-own{display:inline-flex;align-items:center;min-height:40px;padding:0 14px;margin:0;font:15px/1 Galmuri11,sans-serif;border:0;border-radius:0;cursor:pointer;color:var(--mute,#a9c6da);background:transparent;box-shadow:inset 0 0 0 2px var(--line,#3e78a0)}'
 +'.ggs-own{white-space:nowrap;flex:none}@media(max-width:600px){.ggs-own{padding:0 10px;font-size:14px}.ggs-own .ggs-t{display:none}.ggs-undo{min-width:40px;justify-content:center}}'
 +'.ggs-undo:disabled{opacity:.4;cursor:default}.ggs-undo[hidden]{display:none}.ggs-tact{margin-left:12px;padding:4px 8px;border:0;cursor:pointer;font:13px Galmuri11,sans-serif;color:#06141e;background:#ffd27a}'
 +'.ggs-own:hover{color:var(--ink,#eaf6ff)}.ggs-own:focus-visible{outline:3px solid var(--sand,#ffd27a);outline-offset:2px}.ggs-own.on{color:#0b2030;background:#8fdcae;box-shadow:none}';
function style(){if(document.getElementById('ggs-css'))return;var s=document.createElement('style');s.id='ggs-css';s.textContent=css;document.head.appendChild(s)}
var tt=null;
function toast(msg,bad,act){style();var el=document.querySelector('.ggs-toast');if(!el){el=document.createElement('div');el.className='ggs-toast';el.setAttribute('role','status');document.body.appendChild(el)}
 el.textContent=msg;el.classList.toggle('bad',!!bad);
 if(act){var b=document.createElement('button');b.type='button';b.className='ggs-tact';b.textContent='↶ '+act;b.onclick=function(){el.remove();undo()};el.appendChild(b)}
 clearTimeout(tt);tt=setTimeout(function(){el.remove()},bad?6000:act?6000:3000)}
function undo(){if(!tok()||!hist.length)return;var h=hist.pop();paintUndo();
 (restorers[h.path]||[]).forEach(function(f){try{f(h.before)}catch(e){}});
 return save(h.path,h.before,'되돌리기: '+h.msg,1).catch(function(e){
  var now=e&&e.fresh!=null?e.fresh:(files[h.path]||{}).text;if(!(e&&e.fresh!=null))hist.push(h);paintUndo();
  if(now!=null)(restorers[h.path]||[]).forEach(function(f){try{f(now)}catch(x){}})})}
function paintUndo(){document.querySelectorAll('.ggs-undo').forEach(function(b){var on=!!tok()&&hist.length>0;b.hidden=!tok();b.disabled=!on;
 b.title=on?'되돌리기: '+hist[hist.length-1].msg+' (⌘/Ctrl+Z)':'되돌릴 변경이 없어요';b.setAttribute('aria-label',on?'방금 바꾼 것 되돌리기: '+hist[hist.length-1].msg:'되돌릴 변경 없음')})}
function undoButton(){style();var b=document.createElement('button');b.type='button';b.className='ggs-own ggs-undo';b.innerHTML='↶<span class="ggs-t"> 되돌리기</span>';b.addEventListener('click',undo);paintUndo.call(null);setTimeout(paintUndo);return b}
document.addEventListener('keydown',function(e){if(!(e.metaKey||e.ctrlKey)||e.shiftKey||e.altKey||(e.key!=='z'&&e.key!=='Z'))return;
 var a=document.activeElement;if(a&&(a.tagName==='INPUT'||a.tagName==='TEXTAREA'||a.tagName==='SELECT'||a.isContentEditable))return;
 if(!tok()||!hist.length)return;e.preventDefault();undo()});
function dialog(html){style();var back=document.createElement('div');back.className='ggs-back';back.innerHTML='<div class="ggs-card" role="dialog" aria-modal="true"><button class="ggs-x" aria-label="닫기">×</button>'+html+'</div>';
 var prev=document.activeElement;function close(){back.remove();document.removeEventListener('keydown',onKey);if(prev&&prev.focus)prev.focus()}
 function onKey(e){if(e.key==='Escape')close()}
 back.addEventListener('click',function(e){if(e.target===back||e.target.closest('.ggs-x'))close()});document.addEventListener('keydown',onKey);document.body.appendChild(back);return{el:back,close:close}}
var listeners=[];
function changed(){if(!tok())hist=[];listeners.forEach(function(f){try{f(!!tok())}catch(e){}});document.querySelectorAll('.ggs-own:not(.ggs-undo)').forEach(paintBtn);paintUndo()}
function login(){
 if(tok()){var d=dialog('<h3>주인장 모드</h3><p>이 브라우저에서 바로 고칠 수 있어요. 고친 내용은 GitHub에 커밋으로 저장돼요.</p><p class="ggs-note">공용 컴퓨터라면 다 쓰고 나서 꼭 로그아웃해 주세요.</p><div class="ggs-row"><button class="ggs-btn sub" data-a="out">로그아웃</button><button class="ggs-btn" data-a="ok">계속 쓰기</button></div>');
  d.el.querySelector('[data-a=out]').onclick=function(){try{localStorage.removeItem(KEY)}catch(e){}d.close();toast('로그아웃했어요');changed()};d.el.querySelector('[data-a=ok]').onclick=d.close;return}
 var d2=dialog('<h3>주인장 로그인</h3><p>GitHub 토큰을 한 번 넣으면 이 브라우저에서 할 일과 일지를 바로 고칠 수 있어요. 토큰은 이 브라우저에만 저장돼요.</p>'
  +'<ol><li><a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">GitHub 토큰 만들기 ↗</a> (Fine-grained token)</li><li>Repository access → <b>Only select repositories</b> → <b>playground</b></li><li>Permissions → Repository permissions → <b>Contents: Read and write</b></li><li>Generate token 누르고 복사해서 아래에 붙여넣기</li></ol>'
  +'<label for="ggsTok" class="ggs-note">토큰</label><input id="ggsTok" type="password" autocomplete="off" spellcheck="false" placeholder="github_pat_…"><p class="ggs-note" id="ggsMsg" aria-live="polite"></p><div class="ggs-row"><button class="ggs-btn" data-a="go">로그인</button></div>');
 var inp=d2.el.querySelector('#ggsTok'),msg=d2.el.querySelector('#ggsMsg');inp.focus();
 function go(){var v=inp.value.trim();if(!v){msg.textContent='토큰을 붙여넣어 주세요';return}msg.textContent='확인 중…';
  fetch(API,{headers:{Authorization:'Bearer '+v,Accept:'application/vnd.github+json'},cache:'no-store'}).then(function(r){return r.ok?r.json():Promise.reject(r.status)}).then(function(j){
   if(!j.permissions||!j.permissions.push){msg.textContent='이 계정은 playground 저장소에 쓸 수 없어요';return}
   /* 토큰 자체에 쓰기 권한이 있는지: 일부러 틀린 sha로 PUT하면 권한이 있을 땐 409(아무것도 안 바뀜), 없을 땐 403 */
   return fetch(API+'/contents/TODO.md',{method:'PUT',headers:{Authorization:'Bearer '+v,Accept:'application/vnd.github+json','Content-Type':'application/json'},body:JSON.stringify({message:'권한 확인',content:'eA==',sha:'0000000000000000000000000000000000000000',branch:BR})}).then(function(r){
    if(r.status===403||r.status===401){msg.innerHTML='토큰에 쓰기 권한이 없어요. GitHub 토큰 설정에서 <b>Contents</b>를 <b>Read and write</b>로 바꾸고 다시 눌러 주세요';return}
    try{localStorage.setItem(KEY,v)}catch(e){}d2.close();toast('주인장 모드가 켜졌어요');changed()})}).catch(function(s){msg.textContent=s===401?'토큰이 맞지 않아요':'확인하지 못했어요 ('+s+')'})}
 d2.el.querySelector('[data-a=go]').onclick=go;inp.addEventListener('keydown',function(e){if(e.key==='Enter')go()})}
function paintBtn(b){var on=!!tok();b.classList.toggle('on',on);b.innerHTML=on?'✎ 주인장<span class="ggs-t"> 모드</span>':'✎ 편집';b.setAttribute('aria-label',on?'주인장 모드 켜짐, 누르면 로그아웃 메뉴':'주인장 로그인')}
function button(){style();var b=document.createElement('button');b.type='button';b.className='ggs-own';paintBtn(b);b.addEventListener('click',login);return b}
window.GG=window.GG||{};
window.GG.store={owner:function(){return !!tok()},load:load,save:function(p,t,m,o){return save(p,t,m,0,!!(o&&o.noUndo))},undo:undo,clearUndo:function(){hist=[];paintUndo()},undoButton:undoButton,onRestore:function(path,f){(restorers[path]=restorers[path]||[]).push(f)},toast:toast,login:login,button:button,dialog:dialog,onChange:function(f){listeners.push(f)}};
})();
