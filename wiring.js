// 新手看得懂的接線圖：板子照片標孔位＋一條線一句話；第0課另有麵包板實體圖
window.WIRING = (() => {
// 腳位在 board.jpg（940×645）上的位置
const TOP = { GND: 441, D13: 468, D12: 496, D11: 523, D10: 550, D9: 578, D8: 605, D7: 648, D6: 675, D5: 702, D4: 729, D3: 757, D2: 784, D1: 811, D0: 838 };
const BOTTOM = { '3.3V': 547, '5V': 575, GND: 602, A0: 715, A1: 742, A2: 770, A3: 797, A4: 825, A5: 852 };
// 照實體板子由左到右的順序：上排 GND、13…0，再來下排 3.3V、5V、GND、A0…A5
const REAL = [...Object.keys(TOP), ...Object.keys(BOTTOM).filter(k => k !== 'GND')];
const realKey = p => { const i = REAL.indexOf(p); return i < 0 ? 99 : i; };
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
  // 板子上的孔：照實體板子由左到右的順序排（GND、13…0、3.3V、5V、A0…A5）
  const pins = [...new Set(allTerms.map(t => t.pin))];
  pins.sort((a, b) => realKey(a) - realKey(b));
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

/* 麵包板接法：零件插在麵包板上，a 排在最下面，Arduino 在最下方。每個零件自動排欄位並產生插孔對照表 */
function breadboard(wiring, wires) {
  if (wiring.some(w => /電晶體/.test(w.c))) return '';
  const P = 26, X0 = 64;
  const RY = { j: 74, i: 96, h: 118, g: 140, f: 162, e: 204, d: 226, c: 248, b: 270, a: 292 };
  const RAIL = { '5V': 332, GND: 354 };
  const colX = c => X0 + (c - 1) * P;
  const colorOf = pin => (wires.find(w => w.pin === pin) || {}).color || '#555';
  const numOf = pin => (wires.find(w => w.pin === pin) || {}).n || '';
  const nameOf = pin => (wires.find(w => w.pin === pin) || {}).name || '';
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const hole = (c, r) => [colX(c), RY[r]];
  let next = 3, bodies = '', labels = '', resSvg = '', how = [];
  const taps = [];                                 // 要接線的孔 {col, pin}
  const tap = (col, pin) => taps.push({ col, pin });
  const ledColor = n => /紅/.test(n) ? '#e53935' : /黃/.test(n) ? '#f9a825' : /綠/.test(n) ? '#43a047' : /藍/.test(n) ? '#1e88e5' : /白/.test(n) ? '#eceff1' : '#e53935';
  const label = (x, y, t, o = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-size="13" font-weight="700" fill="#14302f" paint-order="stroke" stroke="#f3f1ea" stroke-width="4" ${o}>${esc(t)}</text>`;
  const leg = (c, r1, y1) => `<line x1="${colX(c)}" y1="${y1}" x2="${colX(c)}" y2="${RY[r1]}" stroke="#9a9a9a" stroke-width="3"/>`;
  const resistor = (c1, c2, row, res) => {
    const x1 = colX(c1), x2 = colX(c2), y = RY[row], mid = (x1 + x2) / 2, w = Math.min(60, Math.abs(x2 - x1) - 14);
    let s = `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="#9a9a9a" stroke-width="3"/><rect x="${mid - w / 2}" y="${y - 9}" width="${w}" height="18" rx="8" fill="#7fc4e8" stroke="#3b7fa6"/>`;
    [0.22, 0.36, 0.5, 0.64].forEach((f, i) => { s += `<rect x="${mid - w / 2 + w * f}" y="${y - 9}" width="4" height="18" fill="${i < 2 ? '#d32f2f' : '#111'}"/>`; });
    s += `<text x="${mid}" y="${row === 'b' ? y + 25 : y - 13}" text-anchor="middle" font-size="11" font-weight="700" fill="#14302f" paint-order="stroke" stroke="#f3f1ea" stroke-width="3">${esc(res)}</text>`;
    return s;
  };
  const place = (n) => { const c = next; next += n + 1; return c; };

  const rowsOf = w => w.rows.map(([pin, term, res]) => ({ pin, term, res }));
  const isLong = t => /長腳|＋|最長/.test(t), isShort = t => /短腳|－/.test(t);

  wiring.forEach(w => {
    const rs = rowsOf(w), name = w.c;
    if (/光敏電阻分壓/.test(name)) {                       // 光敏電阻 + 10kΩ
      const x = place(6);
      bodies += leg(x, 'e', RY.f - 14) + leg(x + 2, 'e', RY.f - 14) + `<circle cx="${(colX(x) + colX(x + 2)) / 2}" cy="${RY.g}" r="19" fill="#b58a52" stroke="#8a6535"/><path d="M${colX(x) + 6} ${RY.g - 6} h${2 * P - 12} M${colX(x) + 6} ${RY.g} h${2 * P - 12} M${colX(x) + 6} ${RY.g + 6} h${2 * P - 12}" stroke="#6b4a22" stroke-width="2"/>`;
      resSvg += resistor(x + 2, x + 5, 'c', '10kΩ');
      labels += label((colX(x) + colX(x + 2)) / 2, RY.i - 4, '光敏電阻');
      tap(x, '5V'); tap(x + 2, 'A0'); tap(x + 5, 'GND');
      how.push(`<li><b>光敏電阻：</b>兩腳插 <b>e${x}</b>、<b>e${x + 2}</b>（沒有方向）。<b>10kΩ 電阻：</b>插 <b>c${x + 2}</b> 和 <b>c${x + 5}</b>。第 ${x + 2} 排就是「分壓點」，接 A0。</li>`);
    } else if (/RGB/.test(name)) {                          // 4 腳：紅、共用長腳、綠、藍
      const x = place(10) + 3;                              // 左邊要留 3 排給紅色電阻
      const R = rs.find(r => /紅/.test(r.term)), G = rs.find(r => /綠/.test(r.term)), B = rs.find(r => /藍/.test(r.term)), C = rs.find(r => /最長|共/.test(r.term));
      next = x + 8;
      const cols = [x, x + 1, x + 2, x + 3];
      bodies += cols.map(c => leg(c, 'e', RY.f - 20)).join('') + `<path d="M${colX(x) - 10} ${RY.f - 20} v-28 a${(3 * P + 20) / 2} 26 0 0 1 ${3 * P + 20} 0 v28z" fill="#f4f4f4" stroke="#bbb"/>`;
      labels += label((colX(x) + colX(x + 3)) / 2, RY.i - 14, 'RGB LED');
      [['紅', x], ['共用長腳', x + 1], ['綠', x + 2], ['藍', x + 3]].forEach(([t, c]) => { labels += `<text x="${colX(c)}" y="${RY.f - 4}" text-anchor="middle" font-size="10" fill="#444">${t === '共用長腳' ? '長' : t}</text>`; });
      resSvg += resistor(x, x - 3, 'c', R.res) + resistor(x + 2, x + 5, 'c', G.res) + resistor(x + 3, x + 6, 'b', B.res);
      tap(x - 3, R.pin); tap(x + 5, G.pin); tap(x + 6, B.pin); tap(x + 1, C.pin);
      how.push(`<li><b>RGB LED：</b>4 隻腳插 <b>e${x}～e${x + 3}</b>（由左到右：紅、最長腳、綠、藍）。三顆 ${R.res} 電阻：紅腳 <b>c${x}</b>→<b>c${x - 3}</b>、綠腳 <b>c${x + 2}</b>→<b>c${x + 5}</b>、藍腳 <b>b${x + 3}</b>→<b>b${x + 6}</b>。最長腳（第 ${x + 1} 排）接 GND。</li>`);
      next = x + 8;
    } else if (/燈|LED/.test(name)) {                       // 一般 LED，可能串電阻
      const longs = rs.filter(r => isLong(r.term)), shorts = rs.filter(r => isShort(r.term));
      const nres = longs.filter(r => r.res).length;
      const s = place(5 + (nres > 1 ? 1 : 0)), l = s + 2, cx = (colX(s) + colX(l)) / 2, col = ledColor(name);
      bodies += leg(s, 'e', RY.f - 18) + leg(l, 'e', RY.f - 18) + `<path d="M${cx - 22} ${RY.f - 18} v-26 a22 22 0 0 1 44 0 v26z" fill="${col}" stroke="#999"/><rect x="${cx - 26}" y="${RY.f - 20}" width="52" height="8" rx="3" fill="${col}" stroke="#999"/>`;
      labels += label(cx, RY.i - 22, name.replace(/（.*）/, ''));
      labels += `<text x="${colX(s)}" y="${RY.f - 2}" text-anchor="middle" font-size="12" font-weight="700" fill="#333">－</text><text x="${colX(l)}" y="${RY.f - 2}" text-anchor="middle" font-size="12" font-weight="700" fill="#333">＋</text>`;
      let ex = l + 3, k = 0; const rowsR = ['c', 'd', 'b'], exInfo = [];
      longs.forEach(r => {
        if (r.res) { const row = rowsR[k++]; resSvg += resistor(l, ex, row, r.res); tap(ex, r.pin); exInfo.push(`${r.res} 電阻插 <b>${row}${l}</b> 和 <b>${row}${ex}</b>`); ex += 1; }
        else tap(l, r.pin);
      });
      shorts.forEach(r => tap(s, r.pin));
      how.push(`<li><b>${esc(name)}：</b>短腳（－）插 <b>e${s}</b>，長腳（＋）插 <b>e${l}</b>。${exInfo.length ? exInfo.join('；') + '。' : ''}</li>`);
    } else if (/按鈕\s*1/.test(name)) {                      // 三顆按鈕
      const gnd = rs.find(r => r.pin === 'GND'), pinsB = rs.filter(r => r !== gnd);
      pinsB.forEach((r, i) => {
        const x = place(2);
        bodies += [x, x + 2].map(c => `<line x1="${colX(c)}" y1="${RY.f}" x2="${colX(c)}" y2="${RY.e}" stroke="#9a9a9a" stroke-width="3"/>`).join('') + `<rect x="${colX(x) - 12}" y="${RY.f - 16}" width="${2 * P + 24}" height="${RY.e - RY.f + 32}" rx="6" fill="#2b2f33"/><circle cx="${(colX(x) + colX(x + 2)) / 2}" cy="${(RY.e + RY.f) / 2}" r="12" fill="#666" stroke="#999" stroke-width="2"/>`;
        labels += label((colX(x) + colX(x + 2)) / 2, RY.i + 6, `按鈕${i + 1}`);
        tap(x, r.pin); tap(x + 2, 'GND');
        how.push(`<li><b>按鈕${i + 1}：</b>跨在中間凹槽上，左邊兩腳插第 <b>${x}</b> 排（e、f），右邊兩腳插第 <b>${x + 2}</b> 排。</li>`);
      });
    } else if (/按鈕/.test(name)) {
      const x = place(2), a = rs[0], b = rs[1];
      bodies += [x, x + 2].map(c => `<line x1="${colX(c)}" y1="${RY.f}" x2="${colX(c)}" y2="${RY.e}" stroke="#9a9a9a" stroke-width="3"/>`).join('') + `<rect x="${colX(x) - 12}" y="${RY.f - 16}" width="${2 * P + 24}" height="${RY.e - RY.f + 32}" rx="6" fill="#2b2f33"/><circle cx="${(colX(x) + colX(x + 2)) / 2}" cy="${(RY.e + RY.f) / 2}" r="12" fill="#666" stroke="#999" stroke-width="2"/>`;
      labels += label((colX(x) + colX(x + 2)) / 2, RY.i + 6, '按鈕');
      tap(x, a.pin); tap(x + 2, b.pin);
      how.push(`<li><b>按鈕：</b>跨在中間凹槽上，左邊兩腳插第 <b>${x}</b> 排（e、f），右邊兩腳插第 <b>${x + 2}</b> 排。</li>`);
    } else if (/蜂鳴器/.test(name)) {
      const x = place(2), plus = rs.find(r => /＋|\+/.test(r.term)), minus = rs.find(r => r !== plus);
      const cx = (colX(x) + colX(x + 2)) / 2;
      bodies += leg(x, 'e', RY.g) + leg(x + 2, 'e', RY.g) + `<circle cx="${cx}" cy="${RY.g}" r="26" fill="#1c1c1c"/><circle cx="${cx}" cy="${RY.g}" r="6" fill="#444"/><text x="${colX(x) - 2}" y="${RY.g - 12}" font-size="13" fill="#ddd" font-weight="700">＋</text>`;
      labels += label(cx, RY.i - 10, '蜂鳴器');
      tap(x, plus.pin); tap(x + 2, minus.pin);
      how.push(`<li><b>無源蜂鳴器：</b>＋腳插 <b>e${x}</b>，－腳插 <b>e${x + 2}</b>。</li>`);
    } else if (/電位器/.test(name)) {
      const x = place(3);
      bodies += [x, x + 1, x + 2].map(c => leg(c, 'e', RY.g)).join('') + `<rect x="${colX(x) - 14}" y="${RY.i + 4}" width="${2 * P + 28}" height="${RY.g - RY.i + 14}" rx="4" fill="#2a6fd0"/><circle cx="${colX(x + 1)}" cy="${RY.i + 4}" r="14" fill="#e8e8e8" stroke="#999"/><line x1="${colX(x + 1)}" y1="${RY.i + 4}" x2="${colX(x + 1) + 8}" y2="${RY.i - 6}" stroke="#555" stroke-width="3"/>`;
      labels += label(colX(x + 1), RY.j - 6, '電位器');
      rs.forEach((r, i) => tap(x + i, r.pin));
      how.push(`<li><b>電位器：</b>三隻腳插 <b>e${x}、e${x + 1}、e${x + 2}</b>（左、中、右）。</li>`);
    } else {                                                // 模組：排針插在麵包板
      const MOD = [
        [/HC-SR04/, [['VCC', ['VCC']], ['Trig', ['Trig']], ['Echo', ['Echo']], ['GND', ['GND']]]],
        [/DHT11/, [['VCC', ['VCC']], ['DATA', ['DATA']], ['GND', ['GND']]]],
        [/LCD/, [['GND', ['GND']], ['VCC', ['VCC']], ['SDA', ['SDA']], ['SCL', ['SCL']]]],
        [/紅外線/, [['OUT', ['OUT', 'S /']], ['VCC', ['VCC']], ['GND', ['GND']]]],
        [/MAX7219/, [['VCC', ['VCC']], ['GND', ['GND']], ['DIN', ['DIN']], ['CS', ['CS']], ['CLK', ['CLK']]]],
        [/RC522/, [['SDA', ['SDA']], ['SCK', ['SCK']], ['MOSI', ['MOSI']], ['MISO', ['MISO']], ['IRQ', []], ['GND', ['GND']], ['RST', ['RST']], ['3.3V', ['3.3V']]]],
        [/伺服|SG90/, [['棕', ['棕']], ['紅', ['紅']], ['訊號', ['橘', '黃', '訊號']]]],
        [/DFPlayer/, [['VCC', ['VCC']], ['RX', ['RX']], ['TX', ['TX']], ['GND', ['GND']]]]
      ];
      const spec = (MOD.find(([re]) => re.test(name)) || [])[1];
      let pinsM = [];
      if (spec) {
        const used = new Set();
        pinsM = spec.map(([lab, keys]) => { const r = rs.find(r => !used.has(r) && keys.some(k => r.term.includes(k))); if (r) used.add(r); return { lab, r }; });
        if (used.size !== rs.length) pinsM = rs.map(r => ({ lab: r.term.replace(/（.*）/, ''), r }));
      } else pinsM = rs.map(r => ({ lab: r.term.replace(/（.*）/, ''), r }));
      const n = pinsM.length, x = place(n + pinsM.filter(p => p.r && p.r.res).length);
      const x1 = colX(x) - 14, x2 = colX(x + n - 1) + 14;
      bodies += `<rect x="${x1}" y="${RY.j - 18}" width="${x2 - x1}" height="${RY.f - RY.j + 36}" rx="6" fill="#2a78d6" stroke="#174f91"/>` + pinsM.map((p, i) => leg(x + i, 'e', RY.f + 16)).join('');
      pinsM.forEach((p, i) => { labels += `<text transform="translate(${colX(x + i) + 4} ${RY.f + 6}) rotate(-90)" font-size="12" font-weight="700" fill="${p.r ? '#fff' : '#9fc0ea'}">${esc(p.lab)}${p.r ? '' : '（空著）'}</text>`; });
      labels += label((x1 + x2) / 2, RY.j - 26, name.replace(/（.*）/, ''));
      let ex = x + n; const exInfo = [];
      pinsM.forEach((p, i) => {
        if (!p.r) return;
        if (p.r.res) { resSvg += resistor(x + i, ex, 'c', p.r.res); tap(ex, p.r.pin); exInfo.push(`${p.lab} 腳串 ${p.r.res}：電阻插 c${x + i} 和 c${ex}`); ex++; }
        else tap(x + i, p.r.pin);
      });
      how.push(`<li><b>${esc(name)}：</b>排針插 <b>e${x}～e${x + n - 1}</b>，由左到右：${pinsM.map(p => esc(p.lab)).join('、')}。${exInfo.length ? exInfo.join('；') + '。' : ''}<span class="src">（排針順序以你的模組上印的字為準）</span></li>`);
    }
  });

  const cols = Math.max(30, next - 1), tooWide = next - 1 > 30;
  const boardW = cols * P + 40, canvasW = Math.max(boardW + X0 - 30, 620);
  // 整理腳位 / 軌道
  const railPins = ['5V', 'GND'];
  const sigPins = [...new Set(taps.map(t => t.pin).filter(p => !railPins.includes(p)))];
  const usesRail = p => taps.some(t => t.pin === p);
  const mean = p => { const a = taps.filter(t => t.pin === p); return a.reduce((s, t) => s + colX(t.col), 0) / a.length; };
  // 線走的高度（lane）照麵包板那端左右排，比較少交叉；Arduino 那端照實體板子的真實位置畫
  const order = [...railPins.filter(usesRail), ...sigPins.sort((a, b) => mean(a) - mean(b))];
  const LG = 13, laneY0 = RAIL.GND + 34, barTop = laneY0 + order.length * LG + 16, BARH = 86, H = barTop + BARH + 14;
  const bx0 = 70, bx1 = canvasW - 30, HX0 = 405, HX1 = 870, k = (bx1 - bx0 - 40) / (HX1 - HX0);
  const realX = x => bx0 + 20 + (x - HX0) * k;
  const isTop = p => p in TOP;                                // GND 用上排 13 旁邊那一個
  const pinX = p => realX(isTop(p) ? TOP[p] : BOTTOM[p] != null ? BOTTOM[p] : HX1);
  const TOPY = barTop + 13, BOTY = barTop + BARH - 13;
  const px = {}, py = {};
  order.forEach(p => { px[p] = pinX(p); py[p] = isTop(p) || BOTTOM[p] == null ? TOPY : BOTY; });
  // 接到下排的線：從上排兩個孔中間的空隙穿過去，不壓到上排的孔（例如 5V 就在 9 號正下方）
  const topXs = Object.values(TOP).sort((a, b) => a - b), gaps = topXs.slice(1).map((x, i) => (x + topXs[i]) / 2);
  const tail = p => {
    if (py[p] === TOPY) return `H${px[p]} V${py[p]}`;
    const g = realX(gaps.reduce((b, x) => Math.abs(x - BOTTOM[p]) < Math.abs(b - BOTTOM[p]) ? x : b));
    return `H${g} V${barTop + BARH / 2} H${px[p]} V${py[p]}`;
  };
  // 軌道：25 個孔、每 5 個一組，位置和上面 1～30 排不對齊（和實體麵包板一樣）
  const RG = 12, rSpan = 24 * P + 4 * RG, rx0 = (colX(1) + colX(cols)) / 2 - rSpan / 2;
  const railX = i => rx0 + i * P + Math.floor(i / 5) * RG;
  const usedR = new Set([0, 1]);
  const feederX = { '5V': railX(0), GND: railX(1) };
  const railIdx = new Map(), BEND = [308, 314, 320];
  taps.filter(t => railPins.includes(t.pin)).forEach(t => {
    let best = -1, bd = 1e9;
    for (let i = 0; i < 25; i++) if (!usedR.has(i) && Math.abs(railX(i) - colX(t.col)) < bd) { bd = Math.abs(railX(i) - colX(t.col)); best = i; }
    usedR.add(best); railIdx.set(t, best);
  });
  let o = `<rect x="0" y="0" width="${canvasW}" height="${H}" rx="14" fill="#fff"/>`;
  o += `<rect x="30" y="52" width="${boardW}" height="${RAIL.GND + 24 - 52}" rx="12" fill="#f3f1ea" stroke="#b9b4a6" stroke-width="2"/><rect x="32" y="${(RY.f + RY.e) / 2 - 12}" width="${boardW - 4}" height="24" fill="#e2ded2"/>`;
  for (let c = 1; c <= cols; c++) {
    Object.keys(RY).forEach(r => { o += `<rect x="${colX(c) - 4}" y="${RY[r] - 4}" width="8" height="8" rx="2" fill="#4a4a4a"/>`; });
    o += `<text x="${colX(c)}" y="${(RY.f + RY.e) / 2 + 3.5}" text-anchor="middle" font-size="10" fill="#777">${c}</text>`;
  }
  Object.entries(RAIL).forEach(([k, y]) => { for (let i = 0; i < 25; i++) o += `<rect x="${railX(i) - 4}" y="${y - 4}" width="8" height="8" rx="2" fill="#4a4a4a"/>`; });
  o += `<line x1="${rx0 - 14}" y1="${RAIL['5V'] - 12}" x2="${rx0 + rSpan + 14}" y2="${RAIL['5V'] - 12}" stroke="#e53935" stroke-width="2.5"/><line x1="${rx0 - 14}" y1="${RAIL.GND + 12}" x2="${rx0 + rSpan + 14}" y2="${RAIL.GND + 12}" stroke="#1e88e5" stroke-width="2.5"/><text x="${rx0 - 24}" y="${RAIL['5V'] + 4}" font-size="11" fill="#e53935" font-weight="700">＋</text><text x="${rx0 - 24}" y="${RAIL.GND + 4}" font-size="11" fill="#1e88e5" font-weight="700">－</text>`;
  Object.entries(RY).forEach(([k, y]) => { o += `<text x="44" y="${y + 4}" text-anchor="middle" font-size="11" fill="#666">${k}</text>`; });
  o += bodies + resSvg + labels;
  // Arduino：上下兩排插孔，位置和間隔照實體板子（8 和 7 中間有一段空隙）
  o += `<rect x="${bx0}" y="${barTop}" width="${bx1 - bx0}" height="${BARH}" rx="10" fill="#14618f"/>`;
  o += `<text x="${bx0 + 12}" y="${barTop + BARH / 2 + 4}" font-size="12" font-weight="700" fill="#cfe8f5">Arduino（USB 在左邊）</text>`;
  const aHole = (x, y, t, up) => `<rect x="${x - 4}" y="${y - 4}" width="8" height="8" rx="1.5" fill="#0b2f45" stroke="#7fb3d1" stroke-width="1"/><text x="${x}" y="${up ? y + 18 : y - 10}" text-anchor="middle" font-size="9" fill="#a9cde3">${t}</text>`;
  Object.entries(TOP).forEach(([p, x]) => { if (!order.includes(p)) o += aHole(realX(x), TOPY, p.replace(/^D/, ''), true); });
  Object.entries(BOTTOM).forEach(([p, x]) => { if (!(order.includes(p) && !isTop(p))) o += aHole(realX(x), BOTY, p, false); });
  o += `<text x="${realX(TOP.D0) + 14}" y="${TOPY + 4}" font-size="10" fill="#cfe8f5">上排</text><text x="${realX(BOTTOM.A5) + 14}" y="${BOTY + 4}" font-size="10" fill="#cfe8f5">下排</text>`;
  const halo = d => `<path d="${d}" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`;
  const line = (d, c) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  const badge = (x, y, p) => `<circle cx="${x}" cy="${y}" r="9" fill="${colorOf(p)}" stroke="#fff" stroke-width="2"/><text x="${x}" y="${y + 4}" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">${numOf(p)}</text>`;
  let wd = '', wb = '';
  taps.forEach(t => {
    const x = colX(t.col), y0 = RY.a;
    let d;
    if (railPins.includes(t.pin)) { const rx = railX(railIdx.get(t)), yb = BEND[(t.col) % 3]; d = `M${x} ${y0} V${yb} H${rx} V${RAIL[t.pin]}`; t.rx = rx; }
    else d = `M${x} ${y0} V${laneY0 + order.indexOf(t.pin) * LG} ${tail(t.pin)}`;
    wd += halo(d); wb += line(d, colorOf(t.pin));
  });
  railPins.filter(usesRail).forEach(p => {                  // Arduino 的 5V / GND → 軌道
    const d = `M${feederX[p]} ${RAIL[p]} V${laneY0 + order.indexOf(p) * LG} ${tail(p)}`;
    wd += halo(d); wb += line(d, colorOf(p));
  });
  o += wd + wb;
  taps.forEach(t => { o += railPins.includes(t.pin) ? badge(t.rx, RAIL[t.pin], t.pin) + badge(colX(t.col), RY.a, t.pin) : badge(colX(t.col), RY.a, t.pin); });
  railPins.filter(usesRail).forEach(p => { o += badge(feederX[p], RAIL[p], p); });
  order.forEach(p => { const top = py[p] === TOPY; o += badge(px[p], py[p], p) + `<text x="${top ? px[p] : px[p] + 12}" y="${top ? py[p] + 24 : py[p] + 4}" text-anchor="${top ? "middle" : "start"}" font-size="12" font-weight="700" fill="#fff" paint-order="stroke" stroke="#14618f" stroke-width="3">${esc(p.replace(/^D/, ""))}</text>`; });

  // 線的插孔對照
  const wireHow = [];
  order.forEach(p => {
    const hs = taps.filter(t => t.pin === p).map(t => (railPins.includes(p) ? (p === '5V' ? '紅色（＋）長條' : '藍色（－）長條') : `a${t.col}`));
    if (railPins.includes(p)) {
      const cs = taps.filter(t => t.pin === p).map(t => `a${t.col}`);
      wireHow.push(`<li>${'<span class="wnum" style="background:' + colorOf(p) + '">' + numOf(p) + '</span>'} <span><b>${nameOf(p)}線：</b>Arduino 的 <b>${p}</b> → 麵包板<b>${p === '5V' ? '紅色（＋）' : '藍色（－）'}長條</b>最左邊的孔。再用短線，把 <b>${cs.join('、')}</b> 各接到同一條長條上<b>任何一個空孔</b>（長條整條相通，孔不用和上面的數字對齊）。</span></li>`);
    } else {
      wireHow.push(`<li>${'<span class="wnum" style="background:' + colorOf(p) + '">' + numOf(p) + '</span>'} <span><b>${nameOf(p)}線：</b>Arduino 的 <b>${p.replace(/^D/, '')}</b> → 麵包板 <b>${hs.join('、')}</b>。</span></li>`);
    }
  });
  const svg = `<div class="scroll"><svg class="bb" style="min-width:${Math.max(620, Math.round(canvasW * 0.78))}px" viewBox="0 0 ${canvasW} ${H}" role="img" aria-label="麵包板接法：零件插的位置與每條線">${o}</svg></div>`;
  return svg + `<p class="src">擺法：麵包板數字 1 在左邊、字母 a 在最下面，Arduino 放在麵包板下方。同一直排（同一個數字）的 5 個孔是通的。下方紅、藍長條每條 25 個孔（5 個一組），整條都相通，<b>孔位和上面的 1～30 排不是一一對齊</b>，短線接到長條上任何一個空孔就行，圖上只是示意。${tooWide ? '<br><b>⚠ 這一課零件比較多，超過 30 排，需要再加一塊麵包板並排，或把零件分兩塊板子擺。</b>' : ''}</p><h4>插孔對照表</h4><ol class="howto">${how.join('')}</ol><h4>線要插哪裡</h4><ol class="howto wh">${wireHow.join('')}</ol>`;
}

return {
  render(wiring, id) {
    const wires = group(wiring);
    const shared = wires.some(w => w.ends.length > 1);
    return `${id === 'l0' ? '<p><b>照這張圖插就可以：</b></p>' + blink() + '<p><b>板子上的孔在哪裡：</b></p>' : '<p><b>先看板子要插哪幾個孔</b>（圓圈裡的號碼對應下面的說明）：</p>'}
    ${id === 'l0' ? '' : (bb => bb ? '<h4>🍞 放到麵包板上，長這樣</h4><p class="src"><b>同顏色、同號碼的圓點，是同一條線的兩端</b>，號碼和下面的步驟一樣。零件的位置照圖放，每個零件和線插哪個孔，下面的對照表都有寫。</p>' + bb : '')(breadboard(wiring, wires))}
    ${id === 'l0' ? '' : '<details><summary>🔭 看「簡化的連線總覽」（只看誰接誰，不管麵包板）</summary><p class="src">上下是零件，中間藍條是 Arduino 本課用到的孔。</p>' + overview(wiring, wires) + '</details>'}
    ${photo(wires)}
    <ol class="wires">${wires.map(w => { const [main, list] = sentence(w); return `<li>${num(w)}<div><label class="inline"><input type="checkbox"><span>${main}</span></label>${list}</div></li>`; }).join('')}</ol>
    <p class="src">接好一條就打勾（打勾只是幫你記，重新整理會清掉）。線的顏色是建議，用別的顏色也能動。${shared ? '麵包板長邊的紅、藍長條是整條相通的。' : ''}</p>`;
  }
};
})();
