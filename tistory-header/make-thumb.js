// 티스토리 글 대표 이미지(썸네일) 만들기: node tistory-header/make-thumb.js [가로] [세로] [배율]
// 퀘스트 로그(index.html, 백악기 낮)와 일지(journal.html) 바다를 한 장씩 그려요.
const fs = require('fs'), zlib = require('zlib'), path = require('path');
const [LW = 200, LH = 150, S = 6] = process.argv.slice(2).map(Number);
const root = path.join(__dirname, '..');

const crcT = new Int32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c; });
const crc = b => { let c = -1; for (const x of b) c = crcT[(c ^ x) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; };
const chunk = (t, d) => { const l = Buffer.alloc(4); l.writeUInt32BE(d.length); const td = Buffer.concat([Buffer.from(t), d]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([l, td, c]); };
function png(rgba, w, h, s) {
  const W = w * s, H = h * s, raw = Buffer.alloc((W * 3 + 1) * H);
  for (let y = 0; y < H; y++) {
    const o = y * (W * 3 + 1), sy = Math.floor(y / s);
    for (let x = 0; x < W; x++) { const i = (sy * w + Math.floor(x / s)) * 4, j = o + 1 + x * 3; raw[j] = rgba[i]; raw[j + 1] = rgba[i + 1]; raw[j + 2] = rgba[i + 2]; }
  }
  const ih = Buffer.alloc(13); ih.writeUInt32BE(W, 0); ih.writeUInt32BE(H, 4); ih[8] = 8; ih[9] = 2;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ih), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}
const stubCanvas = { getContext: () => ({ putImageData() {} }), getBoundingClientRect: () => ({ width: 0 }) };
const doc = { querySelector: () => stubCanvas };
const params = ['document', 'matchMedia', 'ResizeObserver', 'requestAnimationFrame', 'ImageData', 'location', 'setInterval'];
const args = [doc, () => ({ matches: true }), class { observe() {} }, () => 0, class {}, { search: '?tod=day' }, () => 0];
const save = (name, buf) => { const out = path.join(__dirname, name); fs.writeFileSync(out, png(new Uint8Array(buf.d.buffer), LW, LH, S)); console.log(name); };

// 퀘스트 로그: 백악기 바다 + 티라노 해안
{
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const js = html.match(/<script>\n\{([\s\S]*?)\/\* ---------- quest board/)[1];
  const r = new Function(...params, js + '\nreturn {build,spawn,draw,set:(e,w,h)=>{shown=e;bw=w;bh=h},run:n=>{for(let i=0;i<n;i++){tick++;draw()}},buf:()=>frame};')(...args);
  r.set('cre', LW, LH); r.build(); r.spawn(); r.run(40);
  save('thumb-quest.png', r.buf());
}
// 일지: 혼합층 · 수온약층 · 심해층
{
  const html = fs.readFileSync(path.join(root, 'journal.html'), 'utf8');
  const js = html.match(/<script>\n\{([\s\S]*?)const ro=new ResizeObserver/)[1];
  const r = new Function(...params, js + '\nreturn {build,spawn,draw,set:(w,h)=>{bw=w;bh=h},run:n=>{for(let i=0;i<n;i++){tick++;draw()}},buf:()=>frame};')(...args);
  r.set(LW, LH); r.build(); r.spawn(); r.run(40);
  save('thumb-journal.png', r.buf());
}
