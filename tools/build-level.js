// 檢查 L{N} 單字資料並插入 index.html（做 L3、L4 時用的工具，L5、L6 照用）
// 步驟：1. 在本資料夾寫 l5data.js（格式見下）  2. 先 check  3. 沒錯誤再 write
// 用法（在專案根目錄）：node tools/build-level.js . 5 check 10
//                       node tools/build-level.js . 5 write 10 2027-01-01
// 資料格式：module.exports = [ { key:'scene_L5_xxx', id:'L5_XX', name:'中文主題', nameEn:'English', emoji:'🎈',
//            words:[ ['english','中文','emoji','category','例句1','中文1','例句2','中文2'], ... ] }, ... ]
// 檢查項目：前面關卡用過的字、本關重複、句子超過字數、雙引號；emoji 重複只提醒
// 做完 lNdata.js 不用進 git（內容已寫進 index.html），可刪除
const fs = require('fs');
const dir = process.argv[2];
const lv = Number(process.argv[3]);
const mode = process.argv[4] || 'check';
const maxWords = Number(process.argv[5]);
const today = process.argv[6] || '';
if (!lv || !maxWords) { console.log('參數不足'); process.exit(1); }
const file = dir + '/index.html';
const orig = fs.readFileSync(file, 'utf8');
const isCRLF = orig.includes('\r\n');
let html = orig.replace(/\r\n/g, '\n');
const scenes = require(`./l${lv}data.js`);

const used = new Set();
for (const m of html.matchAll(/english:"([^"]+)"/g)) used.add(m[1].toLowerCase());
const errs = [], warns = [];
const seen = new Set(), emojis = {};
let total = 0;
for (const s of scenes) {
  if (!s.key.startsWith(`scene_L${lv}_`) || !s.id.startsWith(`L${lv}_`)) errs.push('場景代號不是 L' + lv + '：' + s.key);
  for (const w of s.words) {
    total++;
    const [en, zh, emo, cat, e1, z1, e2, z2] = w;
    if (w.length !== 8 || !en || !zh || !emo || !cat || !e1 || !z1 || !e2 || !z2) errs.push('欄位不完整：' + en);
    const lc = en.toLowerCase();
    if (used.has(lc)) errs.push('前面關卡已用過：' + en);
    if (seen.has(lc)) errs.push(`L${lv} 內重複：` + en);
    seen.add(lc);
    for (const e of [e1, e2]) {
      const n = e.trim().split(/\s+/).length;
      if (n > maxWords) errs.push(`句子超過 ${maxWords} 字（${n}）：${e}`);
      if (e.includes('"')) errs.push('句子含雙引號：' + e);
    }
    for (const z of [z1, z2, zh]) if (z.includes('"')) errs.push('中文含雙引號：' + z);
    (emojis[emo] = emojis[emo] || []).push(en);
  }
}
for (const [e, list] of Object.entries(emojis)) if (list.length > 1) warns.push(`emoji 重複 ${e}：${list.join('、')}`);
console.log(`L${lv} 單字數：${total}`);
console.log(errs.length ? '❌ 錯誤：\n' + errs.join('\n') : '✅ 無錯誤');
if (warns.length) console.log('⚠️ 提醒：\n' + warns.join('\n'));
if (mode !== 'write' || errs.length) process.exit(errs.length ? 1 : 0);

// ---- 產生程式碼 ----
const q = s => JSON.stringify(s);
let code = '  // ===================================================\n';
code += `  // LEVEL ${lv} 單字庫（${today} 新增，${total}字）\n`;
code += '  // ===================================================\n';
for (const s of scenes) {
  code += `  ${s.key}: {\n    id:${q(s.id)}, name:${q(s.name)}, nameEn:${q(s.nameEn)}, emoji:${q(s.emoji)},\n    words: [\n`;
  s.words.forEach((w, i) => {
    const [en, zh, emo, cat, e1, z1, e2, z2] = w;
    const id = s.id + '_' + String(i + 1).padStart(3, '0');
    const letters = en.toLowerCase().replace(/[^a-z]/g, '').split('');
    code += `      { id:${q(id)}, english:${q(en)}, chinese:${q(zh)}, emoji:${q(emo)}, category:${q(cat)},\n`;
    code += `        sentences:[{en:${q(e1)},zh:${q(z1)}},{en:${q(e2)},zh:${q(z2)}}], letters:${JSON.stringify(letters)} }${i < s.words.length - 1 ? ',' : ''}\n`;
  });
  code += '    ]\n  },\n';
}
const marker = '\n};\n\nconst ALL_WORDS = {};';
if (html.split(marker).length !== 2) { console.log('❌ 找不到唯一插入點'); process.exit(1); }
if (html.includes(`scene_L${lv}_`)) { console.log(`❌ 已經有 L${lv}，不重複插入`); process.exit(1); }
html = html.replace(marker, ',\n' + code.replace(/,\n$/, '\n') + '};\n\nconst ALL_WORDS = {};');
const list = scenes.map(s => `    ...SCENES.${s.key}.words.map(w => w.id),`).join('\n');
const prevEnd = new RegExp(`  \\], // (\\d+) words total — Level ${lv - 1}\\n\\};`);
const m = html.match(prevEnd);
if (!m) { console.log('❌ 找不到 LEVEL_WORD_IDS 結尾'); process.exit(1); }
html = html.replace(prevEnd, () => `${m[0].slice(0, -3)}\n  ${lv}: [\n${list}\n  ], // ${total} words total — Level ${lv}\n};`);
fs.writeFileSync(file, isCRLF ? html.replace(/\n/g, '\r\n') : html);
console.log('✅ 已寫入 index.html');
