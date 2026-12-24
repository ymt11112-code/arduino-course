// 新手看得懂的接線圖：板子照片標孔位＋一條線一句話；第0課另有麵包板實體圖
window.WIRING = (() => {
// 腳位在 board.jpg（940×645）上的位置
const TOP = { GND: 443, D13: 473, D12: 503, D11: 533, D10: 563, D9: 593, D8: 623, D7: 673, D6: 703, D5: 731, D4: 760, D3: 789, D2: 818 };
const BOTTOM = { '3.3V': 559, '5V': 590, GND: 621, A0: 742, A1: 773, A2: 804, A3: 835, A4: 866, A5: 897 };
const FIXED = { '5V': ['紅', '#e53935'], '3.3V': ['粉紅', '#d81b60'], GND: ['黑', '#263238'] };
const SIGNAL = [['綠', '#2e7d32'], ['黃', '#f9a825'], ['藍', '#1e88e5'], ['紫', '#8e24aa'], ['橙', '#ef6c00'], ['棕', '#6d4c41'], ['灰', '#757575'], ['青', '#00acc1']];
const num = i => `<span class="wnum" style="background:${i.color}">${i.n}</span>`;

// 同一支腳要接多個地方時合成一組
function group(wiring) {
  const map = new Map();
  wiring.forEach(w => w.rows.forEach(([pin, term, res]) => {
    if (!map.has(pin)) map.set(pin, []);
    map.get(pin).push({ part: w.c, term, res });
  }));
  let s = 0;
  return [...map].map(([pin, ends], i) => {
    const [name, color] = FIXED[pin] || SIGNAL[s++ % SIGNAL.length];
    return { n: i + 1, pin, ends, name, color };
  });
}

function photo(wires) {
  const power = wires.some(w => w.pin === '5V' || w.pin === '3.3V');
  let s = '<image href="board.jpg" x="0" y="0" width="940" height="645"/>';
  wires.forEach(w => {
    const top = TOP[w.pin] !== undefined && !(w.pin === 'GND' && power);
    const x = top ? TOP[w.pin] : BOTTOM[w.pin];
    if (x === undefined) return;
    const sy = top ? (x > 650 ? 32 : 35) : (x > 700 ? 604 : 609), cy = top ? -24 : 675;
    s += `<line x1="${x}" y1="${top ? cy : sy}" x2="${x}" y2="${top ? sy : cy}" stroke="#fff" stroke-width="7"/><line x1="${x}" y1="${top ? cy : sy}" x2="${x}" y2="${top ? sy : cy}" stroke="${w.color}" stroke-width="4"/>`;
    s += `<circle cx="${x}" cy="${sy}" r="9" fill="${w.color}" stroke="#fff" stroke-width="3"/><circle cx="${x}" cy="${cy}" r="14" fill="${w.color}" stroke="#fff" stroke-width="2"/>`;
    s += `<text class="pnum" x="${x}" y="${cy + 6}" text-anchor="middle">${w.n}</text><text class="pinname" x="${x}" y="${top ? cy - 24 : cy + 40}" text-anchor="middle">${w.pin.replace(/^D/, '')}</text>`;
  });
  return `<div class="scroll"><svg class="pinphoto" viewBox="0 -72 940 797" role="img" aria-label="Arduino 照片，標出本課要插的孔">${s}</svg></div>`;
}

function sentence(w) {
  const end = e => `${e.part}${/[A-Za-z0-9]$/.test(e.part) ? ' ' : ''}的<b>${e.term}</b>${e.res ? `（中間串一顆 <b>${e.res}</b> 電阻）` : ''}`;
  const from = `用<b>${w.name}線</b>，一頭插板子的 <b class="pin">${w.pin.replace(/^D/, '')}</b>${w.pin === '5V' ? '（板上印了兩個 5V，插 3.3V 和 GND 中間那個）' : ''}`;
  if (w.ends.length === 1) return [`${from}，另一頭接 ${end(w.ends[0])}。`, ''];
  const hub = w.pin === 'GND' ? '麵包板的<b>藍色（−）長條</b>' : w.pin === '5V' || w.pin === '3.3V' ? '麵包板的<b>紅色（＋）長條</b>' : '麵包板的<b>一個空直排</b>';
  return [`${from}，另一頭插${hub}。再從那裡分別接到：`, `<ul>${w.ends.map(e => `<li>${end(e)}</li>`).join('')}</ul>`];
}

/* 第0課：麵包板實體圖。方向和實物一樣：數字 1 在左，a 在最下面，e 靠中間凹槽 */
function blink() {
  const X = c => 70 + (c - 1) * 34, Y = { g: 40, f: 68, e: 150, d: 178, c: 206, b: 234, a: 262 };
  const hole = (x, y) => `<rect x="${x - 5}" y="${y - 5}" width="10" height="10" rx="2" fill="#4a4a4a"/>`;
  let s = '<rect x="40" y="14" width="540" height="350" rx="12" fill="#f3f1ea" stroke="#b9b4a6" stroke-width="2"/><rect x="42" y="88" width="536" height="42" fill="#e2ded2"/>';
  [7, 9, 14].forEach(c => { s += `<rect x="${X(c) - 13}" y="136" width="26" height="140" rx="8" fill="#ffe08a"/>`; });
  for (let c = 1; c <= 15; c++) Object.values(Y).concat(318, 340).forEach(y => { s += hole(X(c), y); });
  Object.entries(Y).forEach(([k, y]) => { [52, 568].forEach(x => { s += `<text x="${x}" y="${y + 4}" text-anchor="middle" font-size="13" fill="#555">${k}</text>`; }); });
  s += '<line x1="62" y1="304" x2="556" y2="304" stroke="#e53935" stroke-width="3"/><line x1="62" y1="354" x2="556" y2="354" stroke="#1e88e5" stroke-width="3"/><text x="52" y="323" text-anchor="middle" font-size="16" fill="#e53935">＋</text><text x="52" y="345" text-anchor="middle" font-size="16" fill="#1e88e5">－</text>';
  // Arduino 放在麵包板下方，插孔朝上
  s += '<rect x="120" y="404" width="420" height="76" rx="10" fill="#14618f"/><text x="330" y="472" text-anchor="middle" fill="#fff" font-size="13">Arduino 板子上排插孔</text>';
  [['GND', 190], ['13', 236], ['12', 282], ['~11', 328], ['~10', 374], ['~9', 420], ['8', 466]].forEach(([p, x]) => { s += `<rect x="${x - 11}" y="410" width="22" height="18" fill="#111"/><text x="${x}" y="450" text-anchor="middle" fill="#fff" font-weight="700" font-size="${p === '8' || p === 'GND' ? 18 : 13}">${p}</text>`; });
  const wire = (d, c) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`;
  s += wire(`M190 418 C190 350 ${X(7)} 350 ${X(7)} ${Y.a}`, '#263238') + wire(`M466 418 C466 350 ${X(14)} 350 ${X(14)} ${Y.a}`, '#2e7d32');
  for (let c = 1; c <= 15; c++) s += `<text x="${X(c)}" y="289" text-anchor="middle" font-size="12" fill="#555" paint-order="stroke" stroke="#f3f1ea" stroke-width="4">${c}</text>`;
  // 220Ω 電阻（藍色五環）
  s += `<line x1="${X(9)}" y1="${Y.c}" x2="${X(14)}" y2="${Y.c}" stroke="#9a9a9a" stroke-width="4"/><rect x="${X(10) - 6}" y="${Y.c - 12}" width="114" height="24" rx="10" fill="#7fc4e8" stroke="#3b7fa6"/>`;
  ['#d32f2f', '#d32f2f', '#111', '#111', '#6d4c41'].forEach((c, i) => { s += `<rect x="${X(10) + 6 + i * 17 + (i === 4 ? 14 : 0)}" y="${Y.c - 12}" width="7" height="24" fill="${c}"/>`; });
  // LED：跨在凹槽上方，長腳在第 9 排、短腳在第 7 排
  s += `<path d="M296 98 L${X(7)} ${Y.e}" fill="none" stroke="#9a9a9a" stroke-width="4"/><path d="M320 98 L${X(9)} 122 V${Y.e}" fill="none" stroke="#9a9a9a" stroke-width="4"/>`;
  s += '<path d="M283 92 v-30 a25 25 0 0 1 50 0 v30 z" fill="#e53935"/><rect x="279" y="90" width="58" height="9" rx="3" fill="#c62828"/>';
  s += `<text x="${X(9) + 14}" y="118" font-size="15" font-weight="700">長腳＋</text><text x="${X(7) - 8}" y="118" text-anchor="end" font-size="15" font-weight="700">短腳－</text>`;
  const tag = (n, x, y) => `<circle cx="${x}" cy="${y}" r="13" fill="#0b6e69" stroke="#fff" stroke-width="2"/><text x="${x}" y="${y + 5}" text-anchor="middle" fill="#fff" font-size="14" font-weight="700">${n}</text>`;
  s += tag(1, 356, 52) + tag(2, X(11) + 17, Y.c - 28) + tag(3, 514, 385) + tag(4, 196, 372);
  return `<div class="scroll"><svg class="bread" viewBox="0 0 620 492" role="img" fill="#14302f" aria-label="第0課麵包板接法，步驟同下方文字">${s}</svg></div>
  <p class="src">擺法：麵包板的數字 1 在左邊、字母 a 在最下面；Arduino 放在麵包板下方。</p>
  <ol class="howto">
    <li><b>紅色 LED：</b>長腳插 <b>e9</b>，短腳插 <b>e7</b>。</li>
    <li><b>220Ω 電阻：</b>一腳插 <b>c9</b>，另一腳插 <b>c14</b>。電阻沒有方向。藍色五環是「紅紅黑黑棕」。</li>
    <li><b>綠線：</b>Arduino 的 <b>8 號腳</b> → 麵包板 <b>a14</b>。</li>
    <li><b>黑線：</b>Arduino 的 <b>GND</b> → 麵包板 <b>a7</b>。</li>
  </ol>
  <h4>電是怎麼走的？</h4>
  <p>先記兩條規則：</p>
  <ul>
    <li><b>同一直排是通的。</b>圖上黃色直條的底下藏著一片金屬夾，插在同一排的腳，等於綁在一起。</li>
    <li><b>不同直排不通。</b>第 7、9、14 排之間本來沒有連接，要靠<b>零件或電線搭橋</b>。所以電阻跨 9 和 14、LED 跨 7 和 9。</li>
  </ul>
  <p>電要從起點出發、走到終點，接成一條不中斷的路，燈才會亮：</p>
  <div class="flow">
    <div class="stop"><b>起點：Arduino 的 8 號腳</b>（板子上的腳，<u>不是</u>麵包板第 8 排）。程式寫 HIGH 時，它送出 5V，像電池的＋極。</div>
    <div class="go">↓ 沿著<b>綠線</b>走</div>
    <div class="stop strip"><b>麵包板第 14 排</b>：綠線插 a14、電阻插 c14。兩支腳碰到同一片金屬，電從綠線傳給電阻。</div>
    <div class="go">↓ 穿過<b>電阻</b>，從第 14 排走到第 9 排</div>
    <div class="stop strip"><b>第 9 排</b>：電阻另一腳插 c9、LED 長腳插 e9。電從電阻傳給 LED。</div>
    <div class="go">↓ 穿過 <b>LED</b>，從長腳走到短腳，<b>燈就亮了</b></div>
    <div class="stop strip"><b>第 7 排</b>：LED 短腳插 e7、黑線插 a7。電從 LED 傳給黑線。</div>
    <div class="go">↓ 沿著<b>黑線</b>走</div>
    <div class="stop"><b>終點：Arduino 的 GND</b>，像電池的－極。</div>
  </div>
  <div class="note"><b>用水來想：</b>8 號腳是抽水機，電線是水管，電阻是一段比較細的水管（讓水流不要太大），LED 是只能單向轉的水車，GND 是水流回去的水池。任何一處斷掉，整條就不流了。</div>
  <p><b>為什麼一定要電阻？</b>LED 自己不會限制電流，直接接 5V 會因電流太大而燒壞。紅色 LED 亮的時候自己分掉約 2V，剩下 3V 落在電阻上，電流是 3V ÷ 220Ω ≈ 14 mA，安全又夠亮。</p>
  <p><b>想一想（先猜答案，再點開）</b></p>
  <details><summary>黑線從 a7 改插 b7，燈還會亮嗎？</summary><p>會。a7 和 b7 在同一排，本來就相通。</p></details>
  <details><summary>黑線從 a7 改插 a8，燈還會亮嗎？</summary><p>不會。第 8 排沒有接到 LED，路斷了。</p></details>
  <details><summary>LED 插反（長腳插 e7、短腳插 e9）呢？</summary><p>不會亮。LED 只讓電從長腳走到短腳。換回來就好。</p></details>
  <details><summary>程式寫 LOW 的時候呢？</summary><p>不亮。8 號腳變成 0V，和 GND 一樣，沒有電壓差，電就不流。閃爍就是 HIGH、LOW 輪流。</p></details>
  <p class="src">你的排數不必和圖一樣，「哪些腳在同一排」一樣就好；電線顏色也可以隨意。中間凹槽另一邊的 f～j 是另外一組，紅藍長條這一課用不到。</p>`;
}


/* 接好之後的總覽：零件在上下兩邊，Arduino 要用到的孔在中間一條，線按顏色與號碼連起來 */
function overview(wiring, wires) {
  const W = 940, BH = 70, S = 48, LG = 13, PAD = 6;
  let TG = 92;
  const color = pin => (wires.find(w => w.pin === pin) || {}).color || '#555';
  const numOf = pin => (wires.find(w => w.pin === pin) || {}).n || '';
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const short = t => {
    if (/^[A-Za-z0-9 /]+(\([A-Za-z0-9]+\))?$/.test(t)) return t;
    const m = t.match(/^(.*?)[（(](.*)[）)]\s*$/);
    if (!m) return t;
    const out = m[1].trim(), inn = m[2].trim();
    if (/^[＋－+−-]$/.test(inn)) return out + inn;
    if (inn.length <= 3) return inn;
    return out || inn;
  };
  // 零件方塊
  const mk = () => wiring.map(w => {
    const terms = w.rows.map(([pin, term, res]) => ({ pin, label: short(term), res }));
    return { name: w.c.replace(/（.*）/, m => m), terms, w: Math.max(terms.length * TG + 2 * PAD, w.c.length * 15 + 28) };
  });
  let blocks = mk();
  if (blocks.reduce((a, b) => a + b.w + 16, 0) > 1600) { TG = 78; blocks = mk(); }
  const total = blocks.reduce((a, b) => a + b.w + 16, 0) - 16;
  let rowMax = Math.max(W - 40, 0), rows;
  if (total > rowMax) rowMax = Math.ceil(total / 2) + 90;
  for (;;) {
    rows = [[]]; let x = 0;
    blocks.forEach(b => { if (x && x + b.w > rowMax) { rows.push([]); x = 0; } rows[rows.length - 1].push(b); x += b.w + 16; });
    if (rows.length <= 2 || rowMax > 1800) break;
    rowMax += 100;
  }
  const rw = r => r.reduce((a, b) => a + b.w + 16, 0) - 16;
  let canvasW = Math.max(580, ...rows.map(rw)) + 60;
  rows.forEach((r, ri) => { let x = (canvasW - rw(r)) / 2; r.forEach(b => { b.x = x; b.row = ri; x += b.w + 16; b.terms.forEach((t, i) => { t.x = b.x + PAD + TG * (i + 0.5); t.row = ri; }); }); });
  const allTerms = blocks.flatMap(b => b.terms);
  // 板子上的孔：依「接的零件在左邊還是右邊」排序，線比較不會交叉
  const pins = [...new Set(allTerms.map(t => t.pin))];
  const mean = p => { const a = allTerms.filter(t => t.pin === p); return a.reduce((s, t) => s + t.x, 0) / a.length; };
  pins.sort((a, b) => mean(a) - mean(b));
  canvasW = Math.max(canvasW, pins.length * 78 + 80);
  const sp = Math.min(92, (canvasW - 80) / pins.length);
  const px = {}; pins.forEach((p, i) => { px[p] = canvasW / 2 + (i - (pins.length - 1) / 2) * sp; });
  const lanesTop = pins.filter(p => allTerms.some(t => t.pin === p && t.row === 0));
  const lanesBot = pins.filter(p => allTerms.some(t => t.pin === p && t.row === 1));
  const y0 = 8, yb1 = y0 + BH, laneTop0 = yb1 + S + 6, barTop = laneTop0 + lanesTop.length * LG + 12, BARH = 54;
  const laneBot0 = barTop + BARH + 12, yt2 = rows[1] ? laneBot0 + lanesBot.length * LG + 12 + S : 0;
  const H = rows[1] ? yt2 + BH + 10 : barTop + BARH + 12;
  const halo = d => '<path d="' + d + '" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>';
  let o = '<rect x="0" y="0" width="' + canvasW + '" height="' + H + '" rx="14" fill="#f4f9f7"/>';
  // 板子條
  const bx0 = Math.min(...Object.values(px)) - 84, bx1 = Math.max(...Object.values(px)) + 46;
  o += '<rect x="' + bx0 + '" y="' + barTop + '" width="' + (bx1 - bx0) + '" height="' + BARH + '" rx="10" fill="#14618f"/><text x="' + (bx0 + 12) + '" y="' + (barTop + BARH / 2 + 5) + '" font-size="12" font-weight="700" fill="#cfe8f5">Arduino</text>';
  // 線
  const wireD = (t, p, side) => {
    const ly = side === 0 ? laneTop0 + lanesTop.indexOf(t.pin) * LG : laneBot0 + lanesBot.indexOf(t.pin) * LG;
    const ty = side === 0 ? yb1 : yt2, py = side === 0 ? barTop + 11 : barTop + BARH - 11;
    return 'M' + t.x + ' ' + ty + ' V' + ly + ' H' + px[p] + ' V' + py;
  };
  allTerms.forEach(t => { o += halo(wireD(t, t.pin, t.row)); });
  allTerms.forEach(t => { o += '<path d="' + wireD(t, t.pin, t.row) + '" fill="none" stroke="' + color(t.pin) + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'; });
  // 電阻符號
  allTerms.forEach(t => {
    if (!t.res) return;
    const cy = t.row === 0 ? yb1 + 22 : yt2 - 22;
    o += '<rect x="' + (t.x - 7) + '" y="' + (cy - 14) + '" width="14" height="28" rx="6" fill="#e6c99a" stroke="#a88"/><text x="' + (t.x + 11) + '" y="' + (cy + 4) + '" font-size="12" font-weight="700" fill="#5a3b00" paint-order="stroke" stroke="#f4f9f7" stroke-width="3">' + esc(t.res) + '</text>';
  });
  // 零件方塊
  blocks.forEach(b => {
    const top = b.row === 0 ? y0 : yt2;
    o += '<rect x="' + b.x + '" y="' + top + '" width="' + b.w + '" height="' + BH + '" rx="10" fill="#fff" stroke="#9db3b0" stroke-width="1.5"/>';
    o += '<text x="' + (b.x + b.w / 2) + '" y="' + (b.row === 0 ? top + 22 : top + BH - 13) + '" text-anchor="middle" font-size="15" font-weight="700" fill="#14302f">' + esc(b.name) + '</text>';
    b.terms.forEach(t => {
      const ey = b.row === 0 ? top + BH : top;
      o += '<text x="' + t.x + '" y="' + (b.row === 0 ? ey - 11 : ey + 19) + '" text-anchor="middle" font-size="12" fill="#334">' + esc(t.label) + '</text><circle cx="' + t.x + '" cy="' + ey + '" r="5.5" fill="' + color(t.pin) + '" stroke="#fff" stroke-width="2"/>';
    });
  });
  // 板子上的孔
  pins.forEach(p => {
    const name = p.replace(/^D/, '');
    o += '<text x="' + px[p] + '" y="' + (barTop + 31) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">' + esc(name) + '</text>';
    [[0, barTop + 11], [1, barTop + BARH - 11]].forEach(([side, cy]) => {
      if (!allTerms.some(t => t.pin === p && t.row === side)) return;
      o += '<circle cx="' + px[p] + '" cy="' + cy + '" r="9" fill="' + color(p) + '" stroke="#fff" stroke-width="2"/><text x="' + px[p] + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">' + numOf(p) + '</text>';
    });
  });
  return '<div class="scroll"><svg class="ovw" style="min-width:' + Math.max(620, Math.round(canvasW * 0.78)) + 'px" viewBox="0 0 ' + canvasW + ' ' + H + '" role="img" aria-label="接好之後的總覽圖：零件、Arduino 的孔與每一條線">' + o + '</svg></div>';
}

return {
  render(wiring, id) {
    const wires = group(wiring);
    const shared = wires.some(w => w.ends.length > 1);
    return `${id === 'l0' ? '<p><b>照這張圖插就可以：</b></p>' + blink() + '<p><b>板子上的孔在哪裡：</b></p>' : '<p><b>先看板子要插哪幾個孔</b>（圓圈裡的號碼對應下面的說明）：</p>'}
    ${id === 'l0' ? '' : '<h4>🔭 全部接好之後，大概長這樣</h4><p class="src">簡化示意圖：上下是零件，中間藍條是 Arduino 本課用到的孔。<b>同顏色、同號碼的圓點，是同一條線的兩端</b>，對應下面的步驟。先看整體，再一條一條接。</p>' + overview(wiring, wires)}
    ${photo(wires)}
    <ol class="wires">${wires.map(w => { const [main, list] = sentence(w); return `<li>${num(w)}<div><label class="inline"><input type="checkbox"><span>${main}</span></label>${list}</div></li>`; }).join('')}</ol>
    <p class="src">接好一條就打勾（打勾只是幫你記，重新整理會清掉）。線的顏色是建議，用別的顏色也能動。${shared ? '麵包板長邊的紅、藍長條是整條相通的。' : ''}</p>`;
  }
};
})();
