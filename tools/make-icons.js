// 產生「加到手機桌面」用的遊戲圖示（橘色底＋黃色星星，跟首頁的 🌟 呼應）
// 用法（在專案根目錄）：node tools/make-icons.js
// 只用 Node 內建的 zlib，不需要安裝套件。產出 icon-512.png、icon-192.png、apple-touch-icon.png
const fs = require('fs');
const zlib = require('zlib');

function crc32(buf) {
  let c, crc = 0xffffffff;
  for (let n = 0; n < buf.length; n++) {
    c = (crc ^ buf[n]) & 0xff;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    crc = (crc >>> 8) ^ c;
  }
  return (crc ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}
function inPoly(x, y, pts) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i], [xj, yj] = pts[j];
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
function makeIcon(size) {
  const S = 4; // 每個像素取 4x4 個點平均，邊緣才不會鋸齒
  const cx = size / 2, cy = size * 0.52, R = size * 0.36, r = R * 0.45;
  const star = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r : R;
    star.push([cx + rad * Math.cos(a), cy + rad * Math.sin(a)]);
  }
  const raw = Buffer.alloc(size * (size * 3 + 1));
  for (let y = 0; y < size; y++) {
    raw[y * (size * 3 + 1)] = 0;
    for (let x = 0; x < size; x++) {
      let rr = 0, gg = 0, bb = 0;
      for (let sy = 0; sy < S; sy++) for (let sx = 0; sx < S; sx++) {
        const px = x + (sx + 0.5) / S, py = y + (sy + 0.5) / S;
        const t = py / size; // 上淺下深的橘色漸層
        let c = [255 - 10 * t, 167 - 60 * t, 38 + 10 * t];
        if (inPoly(px, py, star)) c = [255, 235, 59];
        rr += c[0]; gg += c[1]; bb += c[2];
      }
      const o = y * (size * 3 + 1) + 1 + x * 3;
      raw[o] = rr / (S * S); raw[o + 1] = gg / (S * S); raw[o + 2] = bb / (S * S);
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0); ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; ihdr[9] = 2; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))
  ]);
}
for (const [name, size] of [['icon-512.png', 512], ['icon-192.png', 192], ['apple-touch-icon.png', 180]]) {
  fs.writeFileSync(name, makeIcon(size));
  console.log('✅ ' + name + '（' + size + 'x' + size + '）');
}
