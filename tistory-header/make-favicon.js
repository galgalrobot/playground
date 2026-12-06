// favicon.svg(앵무조개)를 PNG와 ICO로 바꿔요: node tistory-header/make-favicon.js
// 티스토리 [블로그 관리 → 블로그 → 파비콘]에 favicon.ico를 올리면 탭 아이콘이 앵무조개가 돼요.
const fs = require('fs'), zlib = require('zlib'), path = require('path');
const root = path.join(__dirname, '..');
const svg = fs.readFileSync(path.join(root, 'favicon.svg'), 'utf8');
const bg = svg.match(/<rect width="16" height="16" rx="\d+" fill="(#[0-9a-f]{6})"/)[1];
const grid = Array.from({ length: 16 }, (_, y) => Array.from({ length: 16 }, (_, x) => {
  const corner = (x === 0 || x === 15) && (y === 0 || y === 15);
  return corner ? null : bg;
}));
for (const [, x, y, c] of svg.matchAll(/<rect x="(\d+)" y="(\d+)" width="1" height="1" fill="(#[0-9a-f]{6})"/g)) grid[+y][+x] = c;

const crcT = new Int32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c; });
const crc = b => { let c = -1; for (const x of b) c = crcT[(c ^ x) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; };
const chunk = (t, d) => { const l = Buffer.alloc(4); l.writeUInt32BE(d.length); const td = Buffer.concat([Buffer.from(t), d]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([l, td, c]); };
function png(size) {
  const s = size / 16, raw = Buffer.alloc((size * 4 + 1) * size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const c = grid[Math.floor(y / s)][Math.floor(x / s)], j = y * (size * 4 + 1) + 1 + x * 4;
    if (c) { const n = parseInt(c.slice(1), 16); raw[j] = n >> 16; raw[j + 1] = (n >> 8) & 255; raw[j + 2] = n & 255; raw[j + 3] = 255; }
  }
  const ih = Buffer.alloc(13); ih.writeUInt32BE(size, 0); ih.writeUInt32BE(size, 4); ih[8] = 8; ih[9] = 6;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ih), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}
const sizes = [16, 32, 48], pngs = sizes.map(png);
const head = Buffer.alloc(6); head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(sizes.length, 4);
let off = 6 + 16 * sizes.length;
const dir = Buffer.concat(sizes.map((s, i) => { const e = Buffer.alloc(16); e[0] = s; e[1] = s; e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6); e.writeUInt32LE(pngs[i].length, 8); e.writeUInt32LE(off, 12); off += pngs[i].length; return e; }));
fs.writeFileSync(path.join(root, 'favicon.ico'), Buffer.concat([head, dir, ...pngs]));
fs.writeFileSync(path.join(root, 'favicon-32.png'), png(32));
fs.writeFileSync(path.join(root, 'apple-touch-icon.png'), png(192));
console.log('favicon.ico favicon-32.png apple-touch-icon.png');
