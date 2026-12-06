// 티스토리 헤더용 PNG 만들기: node tistory-header/make-header.js [가로픽셀] [세로픽셀] [배율]
// index.html의 바다 렌더러를 그대로 가져와서, 시대별로 한 장씩 그려요.
const fs = require('fs'), zlib = require('zlib'), path = require('path');
const [LW = 480, LH = 120, S = 4] = process.argv.slice(2).map(Number);

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const js = html.match(/<script>\n\{([\s\S]*?)\/\* ---------- quest board/)[1];
const stubCanvas = { getContext: () => ({ putImageData() {} }), getBoundingClientRect: () => ({ width: 0 }) };
const make = new Function('document', 'matchMedia', 'ResizeObserver', 'requestAnimationFrame', 'ImageData',
  js + '\nreturn {build,spawn,draw,set:(e,w,h)=>{shown=e;bw=w;bh=h},run:n=>{for(let i=0;i<n;i++){tick++;draw()}},buf:()=>frame};');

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

const names = { tri: 'triassic', jur: 'jurassic', cre: 'cretaceous' };
for (const era of Object.keys(names)) {
  const r = make({ querySelector: () => stubCanvas }, () => ({ matches: true }), class { observe() {} }, () => 0, class {});
  r.set(era, LW, LH); r.build(); r.spawn(); r.run(30);
  const out = path.join(__dirname, `header-${names[era]}-${LW * S}x${LH * S}.png`);
  fs.writeFileSync(out, png(new Uint8Array(r.buf().d.buffer), LW, LH, S));
  console.log(path.basename(out));
}
