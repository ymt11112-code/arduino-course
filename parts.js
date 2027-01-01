// 器材圖鑑：每種器材一張簡圖 + 「怎麼認」。window.PARTVIEW.render(ids, lessonId, partName, has, noteOf)
window.PARTVIEW = (function () {
const W = 120, H = 80;
const svg = body => `<svg viewBox="0 0 ${W} ${H}" role="img" aria-hidden="true" focusable="false">${body}</svg>`;
const metal = '#c9ccd1', dark = '#2a2f33';
const led = (c, x = 60, long = true) => `<path d="M${x - 12} 40 v-14 a12 12 0 0 1 24 0 v14z" fill="${c}"/><rect x="${x - 14}" y="40" width="28" height="5" rx="1" fill="${c}" opacity=".85"/><line x1="${x - 5}" y1="45" x2="${x - 5}" y2="${long ? 74 : 62}" stroke="${metal}" stroke-width="2.5"/><line x1="${x + 5}" y1="45" x2="${x + 5}" y2="${long ? 62 : 74}" stroke="${metal}" stroke-width="2.5"/>`;
const resistorAt = (y, body, bands, gap) => `<line x1="8" y1="${y}" x2="112" y2="${y}" stroke="${metal}" stroke-width="2.5"/><rect x="26" y="${y - 10}" width="68" height="20" rx="9" fill="${body}"/>${bands.map(([x, c]) => `<rect x="${x}" y="${y - 10}" width="5" height="20" fill="${c}"/>`).join('')}`;
const resistor = (b1, b2, b3, b4) => `<line x1="6" y1="40" x2="114" y2="40" stroke="${metal}" stroke-width="3"/><rect x="26" y="28" width="68" height="24" rx="11" fill="#e6c99a"/>${[[38, b1], [48, b2], [58, b3], [80, b4]].map(([x, c]) => `<rect x="${x}" y="28" width="6" height="24" fill="${c}"/>`).join('')}`;
const T4 = (t, x, y) => `<text x="${x}" y="${y}" font-size="8.5" fill="#555">${t}</text>`;
const pins = (n, x, y, gap = 8) => Array.from({ length: n }, (_, i) => `<rect x="${x + i * gap}" y="${y}" width="3.4" height="9" fill="#d9b84a"/>`).join('');

const ART = {
  uno: svg(`<rect x="8" y="10" width="104" height="62" rx="6" fill="#1b7f9e"/><rect x="2" y="18" width="26" height="20" fill="${metal}" stroke="#888"/><rect x="34" y="12" width="70" height="6" fill="${dark}"/><rect x="34" y="64" width="64" height="6" fill="${dark}"/><rect x="58" y="30" width="34" height="14" fill="${dark}"/><circle cx="20" cy="60" r="5" fill="#222"/><text x="64" y="55" font-size="9" fill="#fff" text-anchor="middle">UNO</text>`),
  usb: svg(`<rect x="2" y="30" width="22" height="20" rx="2" fill="${metal}" stroke="#888"/><path d="M24 40 C 50 40, 50 20, 70 20 S 86 60, 96 60" stroke="#2a6fd0" stroke-width="5" fill="none"/><rect x="96" y="50" width="22" height="20" rx="3" fill="${metal}" stroke="#888"/>`),
  bread: svg(`<rect x="8" y="8" width="104" height="64" rx="4" fill="#f3efe4" stroke="#bbb"/><line x1="14" y1="14" x2="106" y2="14" stroke="#d03b3b" stroke-width="2"/><line x1="14" y1="19" x2="106" y2="19" stroke="#2a78d6" stroke-width="2"/><rect x="14" y="37" width="92" height="6" fill="#d8d4c8"/>${Array.from({ length: 2 }, (_, r) => Array.from({ length: 18 }, (_, c) => `<circle cx="${17 + c * 5.2}" cy="${r ? 51 + 0 : 29}" r="1.4" fill="#666"/><circle cx="${17 + c * 5.2}" cy="${r ? 58 : 24 + 0}" r="1.4" fill="#666"/>`).join('')).join('')}<line x1="14" y1="66" x2="106" y2="66" stroke="#2a78d6" stroke-width="2"/>`),
  wires: svg(`<path d="M10 20 C 40 20, 40 60, 70 60 S 90 20, 110 20" stroke="#d03b3b" stroke-width="4" fill="none"/><path d="M10 34 C 40 34, 50 70, 80 66" stroke="#222" stroke-width="4" fill="none"/><path d="M10 48 C 30 48, 60 10, 110 40" stroke="#2fa05a" stroke-width="4" fill="none"/>${[[10, 20], [10, 34], [10, 48]].map(([x, y]) => `<rect x="${x - 6}" y="${y - 4}" width="8" height="8" fill="#1b1b1b"/><line x1="${x - 12}" y1="${y}" x2="${x - 6}" y2="${y}" stroke="#d9b84a" stroke-width="2"/>`).join('')}`),
  led: svg(led('#e5483d', 38) + led('#f2c230', 60) + led('#2fa05a', 82)),
  led4: svg(led('#e5483d', 26) + led('#f2c230', 49) + led('#2fa05a', 72) + led('#2a78d6', 95)),
  rgb: svg(`<path d="M46 40 v-14 a14 14 0 0 1 28 0 v14z" fill="#f4f4f4" stroke="#bbb"/><rect x="44" y="40" width="32" height="5" fill="#ddd"/><line x1="49" y1="45" x2="49" y2="66" stroke="${metal}" stroke-width="2.5"/><line x1="56" y1="45" x2="56" y2="62" stroke="${metal}" stroke-width="2.5"/><line x1="64" y1="45" x2="64" y2="76" stroke="${metal}" stroke-width="2.5"/><line x1="71" y1="45" x2="71" y2="62" stroke="${metal}" stroke-width="2.5"/><text x="49" y="76" font-size="7" fill="#d03b3b" text-anchor="middle">R</text><text x="56" y="73" font-size="7" fill="#2fa05a" text-anchor="middle">G</text><text x="71" y="73" font-size="7" fill="#2a78d6" text-anchor="middle">B</text>`),
  res: svg(resistorAt(24, '#e6c99a', [[38, '#d03b3b'], [48, '#d03b3b'], [58, '#7a4a1e'], [80, '#d4af37']]) + resistorAt(60, '#8fb8e8', [[36, '#d03b3b'], [45, '#d03b3b'], [54, '#111'], [63, '#111'], [82, '#7a4a1e']])),
  rset: svg(resistorAt(24, '#e6c99a', [[38, '#7a4a1e'], [48, '#111'], [58, '#d03b3b'], [80, '#d4af37']]) + resistorAt(60, '#8fb8e8', [[36, '#7a4a1e'], [45, '#111'], [54, '#111'], [63, '#7a4a1e'], [82, '#7a4a1e']])),
  btn: svg(`<rect x="34" y="14" width="52" height="52" rx="5" fill="#2b2f33"/><circle cx="60" cy="40" r="15" fill="#555" stroke="#888" stroke-width="2"/>${[[34, 20], [34, 56], [86, 20], [86, 56]].map(([x, y]) => `<rect x="${x < 60 ? x - 9 : x}" y="${y - 2}" width="9" height="4" fill="${metal}"/>`).join('')}`),
  buzz: svg(`<ellipse cx="60" cy="32" rx="30" ry="16" fill="#1c1c1c"/><rect x="30" y="32" width="60" height="22" fill="#1c1c1c"/><ellipse cx="60" cy="54" rx="30" ry="9" fill="#1c1c1c"/><ellipse cx="60" cy="32" rx="30" ry="12" fill="#333"/><circle cx="60" cy="32" r="4" fill="#111"/><line x1="48" y1="62" x2="48" y2="76" stroke="${metal}" stroke-width="2.5"/><line x1="72" y1="62" x2="72" y2="72" stroke="${metal}" stroke-width="2.5"/><text x="39" y="40" font-size="10" fill="#bbb">+</text>`),
  pot: svg(`<rect x="28" y="30" width="64" height="30" rx="3" fill="#2a6fd0"/><circle cx="60" cy="26" r="13" fill="#e8e8e8" stroke="#999"/><line x1="60" y1="26" x2="66" y2="18" stroke="#555" stroke-width="3"/>${[44, 60, 76].map(x => `<line x1="${x}" y1="60" x2="${x}" y2="76" stroke="${metal}" stroke-width="2.5"/>`).join('')}`),
  ldr: svg(`<circle cx="60" cy="34" r="22" fill="#b58a52" stroke="#8a6535"/><path d="M44 28 h32 M44 34 h32 M44 40 h32" stroke="#6b4a22" stroke-width="2" stroke-dasharray="3 2"/><line x1="52" y1="55" x2="52" y2="76" stroke="${metal}" stroke-width="2.5"/><line x1="68" y1="55" x2="68" y2="76" stroke="${metal}" stroke-width="2.5"/>`),
  sr04: svg(`<rect x="8" y="12" width="104" height="52" rx="3" fill="#2a78d6"/><circle cx="34" cy="36" r="17" fill="${metal}" stroke="#777" stroke-width="2"/><circle cx="34" cy="36" r="9" fill="#555"/><circle cx="86" cy="36" r="17" fill="${metal}" stroke="#777" stroke-width="2"/><circle cx="86" cy="36" r="9" fill="#555"/><rect x="54" y="28" width="12" height="10" fill="${dark}"/>${pins(4, 46, 64)}<text x="60" y="52" font-size="7" fill="#fff" text-anchor="middle">HC-SR04</text>`),
  dht: svg(`<rect x="36" y="8" width="48" height="52" rx="3" fill="#2a78d6"/>${Array.from({ length: 5 }, (_, i) => `<line x1="42" y1="${16 + i * 8}" x2="78" y2="${16 + i * 8}" stroke="#a9c9f5" stroke-width="3"/>`).join('')}${[46, 60, 74].map(x => `<line x1="${x}" y1="60" x2="${x}" y2="76" stroke="${metal}" stroke-width="2.5"/>`).join('')}<text x="46" y="79" font-size="7" fill="#444" text-anchor="middle">S</text><text x="74" y="79" font-size="7" fill="#444" text-anchor="middle">G</text>`),
  lcd: svg(`<rect x="6" y="10" width="108" height="50" rx="3" fill="#1d7a5a"/><rect x="14" y="16" width="92" height="30" fill="#1f4f7a" stroke="#0d2e4a" stroke-width="2"/>${Array.from({ length: 2 }, (_, r) => Array.from({ length: 8 }, (_, c) => `<rect x="${17 + c * 11}" y="${19 + r * 13}" width="9" height="11" fill="#7fb3ea" opacity=".55"/>`).join('')).join('')}<rect x="40" y="62" width="40" height="14" fill="${dark}"/>${pins(4, 46, 74, 8)}`),
  servo: svg(`<rect x="22" y="22" width="62" height="38" rx="3" fill="#2a6fd0"/><rect x="14" y="36" width="8" height="10" fill="#2a6fd0"/><rect x="84" y="36" width="8" height="10" fill="#2a6fd0"/><circle cx="72" cy="22" r="9" fill="#eee" stroke="#aaa"/><rect x="68" y="6" width="8" height="26" rx="3" fill="#eee" stroke="#aaa"/><path d="M22 52 C 8 52, 10 70, 2 70" stroke="#c0873a" stroke-width="3" fill="none"/><path d="M22 56 C 14 56, 16 74, 6 74" stroke="#d03b3b" stroke-width="3" fill="none"/><path d="M22 48 C 12 48, 14 66, 0 66" stroke="#f2a33a" stroke-width="3" fill="none"/>`),
  ir: svg(`<rect x="8" y="30" width="36" height="30" fill="#1d7a5a"/><path d="M16 30 a10 10 0 0 1 20 0z" fill="#222"/><rect x="14" y="26" width="16" height="6" fill="#222"/>${[14, 24, 34].map(x => `<line x1="${x}" y1="60" x2="${x}" y2="72" stroke="${metal}" stroke-width="2.5"/>`).join('')}<rect x="68" y="6" width="32" height="68" rx="8" fill="#2b2f33"/><circle cx="84" cy="20" r="5" fill="#d03b3b"/>${Array.from({ length: 6 }, (_, i) => `<circle cx="${77 + (i % 3) * 7}" cy="${36 + Math.floor(i / 3) * 12}" r="3" fill="#888"/>`).join('')}`),
  matrix: svg(`<rect x="22" y="6" width="76" height="68" rx="3" fill="#1d7a5a"/><rect x="30" y="12" width="48" height="48" fill="#111"/>${Array.from({ length: 8 }, (_, r) => Array.from({ length: 8 }, (_, c) => `<circle cx="${34 + c * 6}" cy="${16 + r * 6}" r="1.9" fill="${(r + c) % 3 ? '#e5483d' : '#661010'}"/>`).join('')).join('')}<rect x="82" y="18" width="12" height="40" fill="${dark}"/>`),
  rfid: svg(`<rect x="4" y="8" width="66" height="62" rx="3" fill="#2a6fd0"/><rect x="12" y="16" width="30" height="30" fill="none" stroke="#fff" stroke-width="2"/><rect x="48" y="22" width="14" height="14" fill="${dark}"/><rect x="70" y="20" width="44" height="30" rx="4" fill="#eee" stroke="#999"/><rect x="76" y="26" width="10" height="10" fill="#d9b84a"/>`),
  df: svg(`<rect x="22" y="12" width="76" height="52" rx="2" fill="#2b2f33"/><rect x="36" y="22" width="26" height="22" fill="#111"/><rect x="66" y="26" width="26" height="12" fill="${metal}"/>${pins(8, 30, 64, 8)}<text x="60" y="56" font-size="7" fill="#aaa" text-anchor="middle">DFPlayer</text>`),
  spk: svg(`<circle cx="60" cy="40" r="30" fill="#222"/><circle cx="60" cy="40" r="20" fill="#3a3a3a"/><circle cx="60" cy="40" r="7" fill="#151515"/><line x1="30" y1="40" x2="10" y2="46" stroke="#d03b3b" stroke-width="2.5"/><line x1="90" y1="40" x2="110" y2="46" stroke="#222" stroke-width="2.5"/>`),
  sd: svg(`<path d="M42 8 h30 l8 10 v54 h-38z" fill="#2b2f33"/><rect x="46" y="12" width="4" height="10" fill="#d9b84a"/><rect x="53" y="12" width="4" height="10" fill="#d9b84a"/><rect x="60" y="12" width="4" height="10" fill="#d9b84a"/><text x="60" y="50" font-size="9" fill="#bbb" text-anchor="middle">microSD</text>`),
  box: svg(`<path d="M20 30 L60 14 L100 30 L100 62 L60 76 L20 62z" fill="#d8b480" stroke="#a07a45"/><path d="M20 30 L60 46 L100 30" fill="none" stroke="#a07a45"/><line x1="60" y1="46" x2="60" y2="76" stroke="#a07a45"/>`),
  ruler: svg(`<rect x="6" y="26" width="108" height="26" fill="#f2d16b" stroke="#b38f1a"/>${Array.from({ length: 21 }, (_, i) => `<line x1="${12 + i * 5}" y1="26" x2="${12 + i * 5}" y2="${i % 5 === 0 ? 40 : 34}" stroke="#555"/>`).join('')}`),
  batt: svg(`<rect x="10" y="14" width="100" height="48" rx="4" fill="#2b2f33"/>${Array.from({ length: 4 }, (_, i) => `<rect x="16" y="${18 + i * 11}" width="88" height="8" rx="4" fill="#c9a43a"/>`).join('')}<path d="M110 20 C 116 20, 116 34, 118 40" stroke="#d03b3b" stroke-width="3" fill="none"/><path d="M110 28 C 114 28, 114 44, 118 48" stroke="#222" stroke-width="3" fill="none"/><text x="60" y="76" font-size="8" fill="#555" text-anchor="middle">4 × AA 3 號</text>`),
  cap: svg(`<rect x="44" y="8" width="32" height="44" rx="5" fill="#1f3b73"/><rect x="44" y="8" width="9" height="44" fill="#e8e8e8"/><text x="48" y="36" font-size="9" fill="#555" text-anchor="middle">−</text><line x1="52" y1="52" x2="52" y2="72" stroke="${metal}" stroke-width="2.5"/><line x1="68" y1="52" x2="68" y2="64" stroke="${metal}" stroke-width="2.5"/><text x="78" y="60" font-size="9" fill="#d03b3b">＋長腳</text>`),
  motor: svg(`<rect x="20" y="24" width="50" height="34" rx="6" fill="${metal}" stroke="#888"/><rect x="70" y="36" width="10" height="10" fill="#aaa"/><ellipse cx="94" cy="41" rx="6" ry="22" fill="#e5483d"/><ellipse cx="94" cy="41" rx="22" ry="6" fill="#2a78d6" opacity=".8"/>`),
  perf: svg(`<rect x="10" y="8" width="100" height="64" rx="3" fill="#b8884a"/>${Array.from({ length: 6 }, (_, r) => Array.from({ length: 12 }, (_, c) => `<circle cx="${20 + c * 7.6}" cy="${18 + r * 9.5}" r="2" fill="#e6c27a"/>`).join('')).join('')}`),
  npn: svg(`<path d="M42 44 v-16 a18 18 0 0 1 36 0 v16z" fill="#222"/><text x="60" y="38" font-size="8" fill="#ddd" text-anchor="middle">2N3904</text>${[48, 60, 72].map(x => `<line x1="${x}" y1="44" x2="${x}" y2="72" stroke="${metal}" stroke-width="2.5"/>`).join('')}<text x="48" y="79" font-size="7" fill="#444" text-anchor="middle">E</text><text x="60" y="79" font-size="7" fill="#444" text-anchor="middle">B</text><text x="72" y="79" font-size="7" fill="#444" text-anchor="middle">C</text>`),
  thermo: svg(`<rect x="52" y="6" width="16" height="50" rx="8" fill="#f4f4f4" stroke="#aaa"/><rect x="58" y="22" width="4" height="34" fill="#d03b3b"/><circle cx="60" cy="62" r="11" fill="#d03b3b"/>`),
  iron: svg(`<rect x="6" y="52" width="40" height="14" rx="6" fill="#d9822b"/><rect x="44" y="55" width="40" height="8" fill="#888"/><path d="M84 55 L112 59 L84 63z" fill="#c9ccd1"/>`),
  meter: svg(`<rect x="32" y="4" width="56" height="72" rx="7" fill="#f2c230" stroke="#b38f1a"/><rect x="38" y="10" width="44" height="18" fill="#cfe3d6" stroke="#555"/><text x="76" y="24" font-size="11" fill="#222" text-anchor="end">1.98</text><circle cx="60" cy="48" r="12" fill="#2b2f33"/><line x1="60" y1="48" x2="66" y2="42" stroke="#fff" stroke-width="2"/>${[40, 60, 80].map(x => `<circle cx="${x}" cy="68" r="3" fill="#222"/>`).join('')}`),
  grating: svg(`<circle cx="60" cy="40" r="32" fill="#d7dde3" stroke="#999"/><path d="M60 40 L88 22 A32 32 0 0 1 92 50z" fill="#e5483d" opacity=".5"/><path d="M60 40 L92 50 A32 32 0 0 1 72 70z" fill="#2fa05a" opacity=".5"/><path d="M60 40 L72 70 A32 32 0 0 1 40 68z" fill="#2a78d6" opacity=".5"/><circle cx="60" cy="40" r="8" fill="#fff" stroke="#999"/>`)
};

// 怎麼認
const TIP = {
  uno: '藍綠色的大板子，一端有一個銀色的方形 USB 孔，上下各有一排黑色母座。',
  usb: '一端是扁的長方形（接電腦），另一端是接近正方形（接 UNO）。',
  bread: '白色塑膠板，滿滿的小洞，中央有一條凹槽，兩側有紅線與藍線。',
  wires: '兩端是細針的彩色線（公對公）。顏色分開用：紅接電源、黑接 GND，其他顏色接訊號。',
  led: '透明的小圓頂燈泡，有兩支腳。<b>長腳是＋，短腳是－</b>。',
  led4: '同上，挑紅、黃、綠、藍各一顆。<b>長腳是＋</b>。',
  rgb: '圓頂燈泡，但有 <b>4 支腳</b>，其中一支特別長（共用腳）。',
  res: '小小的圓柱，身上有彩色環。<b>米色（四環）和藍色（五環）都是電阻</b>，顏色不同但用法一樣；看色環認阻值（見下）。',
  rset: '同上，各種阻值都要，用色環分辨。',
  btn: '黑色小方塊，頂端有一顆圓形按鍵，<b>四支腳</b>。',
  buzz: '黑色圓柱，頂面有一個小孔。<b>無源</b>的底部看得到電路板；通電會「喀」一聲的是有源，要換。',
  pot: '藍色小方塊、頂端有旋鈕，或是金屬轉軸、寬扁焊片腳的「面板型」，都是三支腳。面板型插不進麵包板，要用 3 條公對母杜邦線套在腳上。',
  ldr: '褐色圓片，表面有彎曲的蛇形線，兩支腳（沒有方向）。',
  sr04: '藍色長板，正面有兩個銀色圓筒（像兩隻眼睛），底下 4 支針：VCC、Trig、Echo、GND。',
  dht: '藍色（或白色）小方盒，側面有細孔格子，三支腳標 S、V（或＋）、G（或－）。',
  lcd: '綠或藍底的長方形螢幕，兩排各 16 格；背後焊著一塊小板（I2C 背板）和 4 支針。',
  servo: '藍色小方盒，頂上一個白色轉臂，一束三色線（棕＝GND、紅＝5V、橘＝訊號）。',
  ir: '小板上有一顆黑色圓頂（接收器），三支腳；旁邊是長條型遙控器。',
  matrix: '黑色方形，裡面是 8×8 的小紅點，側邊有一塊控制板（MAX7219）。',
  rfid: '藍色方形板，印著 RC522，附白色卡片和鑰匙圈；排針可能還沒焊。',
  df: '黑色小方板，一側有 microSD 卡槽，兩排針。',
  spk: '黑色圓形，中間凹陷像小碗，兩條線（紅＋、黑－）。',
  sd: '指甲大小的黑色小卡片，缺一個角。要用 FAT32 格式。',
  box: '你的雷切木盒或紙盒，做專題外殼用。',
  ruler: '一把直尺或捲尺，量距離用。',
  batt: '黑色電池盒，裝 4 顆 3 號電池，兩條線（紅＋、黑－）。',
  cap: '小圓桶，側面有白色條紋標示負極；<b>長腳是＋</b>。接反會壞。',
  motor: '銀色小圓桶馬達，附扇葉。',
  perf: '一塊滿佈小孔的板子，之後專題定型要焊接。',
  npn: '黑色半圓柱，平面朝自己時，腳由左至右是 E、B、C（型號不同腳位也不同）。',
  thermo: '家裡現成的室內溫度計，當作標準答案。',
  iron: '電烙鐵和焊錫。RC522 排針需要，可向學校借。',
  meter: '黃色電表，能量電壓（V）和電流（A）。',
  grating: '舊 CD 或光柵片，會把光分成彩虹。'
};

// 這一課要幾個
const QTY = {
  l0: { uno: '1 塊', usb: '1 條', bread: '1 塊（大小都可以）', wires: '2 條（綠色接訊號、黑色接 GND）', led: '1 顆（紅色）', res: '1 顆 220Ω' },
  l1: { uno: '1 塊', bread: '1 塊', wires: '約 10 條', led: '3 顆（紅、黃、綠各 1）', res: '3 顆 220Ω', btn: '1 顆', buzz: '1 顆' },
  l2: { uno: '1 塊', bread: '1 塊', wires: '約 6 條', led: '1 顆（紅）', res: '1 顆 220Ω', btn: '1 顆', buzz: '1 顆' },
  l3: { uno: '1 塊', bread: '1 塊', wires: '約 10 條', rgb: '1 顆', res: '3 顆 220Ω', pot: '1 顆', btn: '1 顆' }
};

const RES_TIP = '<details class="coloring"><summary>電阻怎麼看色環？（藍色五環也是同一個 220Ω）</summary><p>電阻的顏色只是製作方式不同：<b>米色多半是四環，藍色多半是五環</b>，只要色環顯示的阻值一樣，用起來就完全一樣。你的藍色「紅 紅 黑 黑 棕」＝ <b>220Ω</b>。</p><div class="tbl"><table><tr><th>阻值</th><th>四環（較常見）</th><th>五環</th></tr><tr><td>220Ω</td><td>紅 紅 棕 金</td><td>紅 紅 黑 黑 棕</td></tr><tr><td>1kΩ</td><td>棕 黑 紅 金</td><td>棕 黑 黑 棕 棕</td></tr><tr><td>10kΩ</td><td>棕 黑 橙 金</td><td>棕 黑 黑 紅 棕</td></tr></table></div><p><b>五環怎麼念：</b>前三環是數字（紅2、紅2、黑0 → 220），第四環是「後面補幾個 0」（黑＝補 0 個），最後一環（棕）只代表準確度，不用理它。所以紅紅黑黑棕 ＝ 220 × 1 ＝ 220Ω。</p><p><b>從哪頭開始念：</b>最後那一環（金色或棕色）離其他環比較遠，把它放在右邊，再由左往右念。</p><p class="src">看不清楚就用三用電表量；實在分不出來，先把 220Ω 找出來分開放。</p></details>';

return {
  render(ids, lessonId, partName, has, noteOf) {
    const q = QTY[lessonId] || {};
    const cards = ids.map(id => {
      const note = noteOf(id);
      return `<li class="pv${has(id) ? ' have' : ''}"><div class="pic">${ART[id] || ''}</div><div class="txt"><b>${partName(id)}</b>${q[id] ? `<span class="qty">本課要：${q[id]}</span>` : ''}<p>${TIP[id] || ''}</p>${note.status === 'check' ? `<p class="chk">⚠ 請確認：${note.text || '看一下是不是這個'}</p>` : note.status === 'no' ? `<p class="chk">🛒 器材盤點沒有這個${note.text ? '：' + note.text : ''}</p>` : ''}</div></li>`;
    }).join('');
    return `<ul class="pvlist">${cards}</ul>${ids.some(i => i === 'res' || i === 'rset') ? RES_TIP : ''}`;
  }
};
})();
