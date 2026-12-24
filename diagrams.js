// 概念卡片用的示意圖（純 SVG）。window.DIAG.xxx 是現成的 HTML 字串。
window.DIAG = (function () {
const fig = (svg, cap) => `<figure class="dg">${svg}<figcaption>${cap}</figcaption></figure>`;
const T = (x, y, t, o = '') => `<text x="${x}" y="${y}" font-size="11" ${o}>${t}</text>`;
const metal = '#888';

// PWM：三種亮度的開關波形
const pwmRow = (y, label, sub, duty, tag) => {
  const P = 44, x0 = 120; let d = '';
  if (duty >= 1) d = `M${x0},${y} L${x0 + 4 * P},${y}`; else {
  for (let i = 0; i < 4; i++) {
    const x = x0 + i * P, w = P * duty;
    d += i === 0 ? `M${x},${y + 18} ` : `L${x},${y + 18} `;
    d += `L${x},${y} L${x + w},${y} L${x + w},${y + 18} `;
  }
  d += `L${x0 + 4 * P},${y + 18}`; }
  return T(6, y + 9, label, 'font-weight="700"') + T(6, y + 24, sub, 'fill="#555"') + `<path d="${d}" fill="none" stroke="#2a78d6" stroke-width="2.5"/>` + T(x0 + 4 * P + 6, y + 13, tag, 'fill="#b36200" font-weight="700"');
};
const pwm = fig(`<svg viewBox="0 0 380 142" role="img" aria-label="三種 analogWrite 數字對應的開關時間比例">
${T(120, 12, '線在上面＝通電（開）　在下面＝斷電（關）', 'fill="#555"')}
${pwmRow(24, '數字 64', '開的時間約 1/4', 0.25, '偏暗')}${pwmRow(68, '數字 128', '開的時間一半', 0.5, '一半亮')}${pwmRow(112, '數字 255', '一直開著', 1, '全亮')}
</svg>`, '燈不是變成「小一點的電」，而是開關得很快，開的時間越長，眼睛看起來越亮。');

// ADC：電壓翻成數字
const adc = fig(`<svg viewBox="0 0 320 120" role="img" aria-label="電壓 0 到 5 伏對應讀值 0 到 1023">
<defs><linearGradient id="adcg" x1="0" x2="1"><stop offset="0" stop-color="#dbe9f9"/><stop offset="1" stop-color="#2a78d6"/></linearGradient></defs>
<rect x="20" y="40" width="280" height="22" rx="6" fill="url(#adcg)" stroke="#6a8fbf"/>
${[0, .5, 1].map(f => `<line x1="${20 + f * 280}" y1="34" x2="${20 + f * 280}" y2="70" stroke="#333"/>`).join('')}
${T(20, 28, '0 V', 'text-anchor="middle"')}${T(160, 28, '2.5 V', 'text-anchor="middle"')}${T(300, 28, '5 V', 'text-anchor="middle"')}
${T(20, 88, '0', 'text-anchor="middle" font-weight="700" fill="#b36200"')}${T(160, 88, '約 512', 'text-anchor="middle" font-weight="700" fill="#b36200"')}${T(300, 88, '1023', 'text-anchor="middle" font-weight="700" fill="#b36200"')}
${T(160, 108, '↑ analogRead 讀到的數字', 'text-anchor="middle" fill="#555"')}
</svg>`, '上排是旋鈕輸出的電壓，下排是板子讀到的數字：像把「水龍頭開多大」翻成 0～1023 的刻度。');

// I2C：兩條線接好幾個裝置
const i2c = fig(`<svg viewBox="0 0 320 150" role="img" aria-label="I2C 兩條線連接多個裝置">
<rect x="8" y="38" width="62" height="56" rx="6" fill="#1b7f9e"/>${T(39, 70, 'UNO', 'fill="#fff" text-anchor="middle" font-weight="700"')}
<line x1="70" y1="52" x2="312" y2="52" stroke="#2a78d6" stroke-width="3"/><line x1="70" y1="80" x2="312" y2="80" stroke="#d9822b" stroke-width="3"/>
${T(76, 46, 'SDA（A4）：傳資料', 'fill="#2a78d6"')}${T(76, 75, 'SCL：節拍', 'fill="#d9822b" font-size="10"')}
${[['LCD 螢幕', '門牌 0x27', 150], ['感測器', '門牌 0x76', 214], ['別的裝置', '門牌 0x3C', 278]].map(([n, a, x]) => `<line x1="${x - 4}" y1="52" x2="${x - 4}" y2="112" stroke="#2a78d6" stroke-width="2"/><line x1="${x + 4}" y1="80" x2="${x + 4}" y2="112" stroke="#d9822b" stroke-width="2"/><rect x="${x - 28}" y="112" width="64" height="32" rx="5" fill="#eef4f1" stroke="#7a9"/>${T(x + 4, 126, n, 'text-anchor="middle" font-weight="700"')}${T(x + 4, 139, a, 'text-anchor="middle" fill="#555" font-size="10"')}`).join('')}
</svg>`, '同樣 2 條線，接了好幾個裝置；每個裝置有自己的門牌，板子喊哪個門牌，哪個裝置才回應。');

// 光敏電阻分壓
const divider = fig(`<svg viewBox="0 0 320 170" role="img" aria-label="光敏電阻與 10 千歐姆電阻串聯，中間接 A0">
<line x1="80" y1="14" x2="80" y2="30" stroke="#333" stroke-width="2"/>${T(40, 16, '5V', 'fill="#d03b3b" font-weight="700"')}
<rect x="62" y="30" width="36" height="34" rx="4" fill="#b58a52" stroke="#8a6535"/>${T(110, 52, '光敏電阻（越亮越小）', 'fill="#555"')}
<line x1="80" y1="64" x2="80" y2="90" stroke="#333" stroke-width="2"/><circle cx="80" cy="90" r="4" fill="#d03b3b"/><line x1="84" y1="90" x2="130" y2="90" stroke="#d03b3b" stroke-width="2"/>${T(136, 94, '← A0 讀這裡', 'fill="#d03b3b" font-weight="700"')}
<line x1="80" y1="90" x2="80" y2="104" stroke="#333" stroke-width="2"/><rect x="62" y="104" width="36" height="34" rx="4" fill="#e6c99a" stroke="#a88"/>${T(110, 126, '固定電阻 10 kΩ', 'fill="#555"')}
<line x1="80" y1="138" x2="80" y2="154" stroke="#333" stroke-width="2"/><line x1="66" y1="154" x2="94" y2="154" stroke="#333" stroke-width="3"/>${T(100, 158, 'GND', 'font-weight="700"')}
</svg>`, '兩個電阻像兩個人分一塊蛋糕：光敏電阻變小，A0 分到的電壓就變大，讀值變大。');

// 超音波：去 + 回
const echo = fig(`<svg viewBox="0 0 320 116" role="img" aria-label="超音波送出聲波碰到物體再彈回來">
<rect x="6" y="36" width="44" height="48" rx="5" fill="#2a78d6"/><circle cx="20" cy="60" r="8" fill="#ccc"/><circle cx="38" cy="60" r="8" fill="#ccc"/>${T(28, 100, '感測器', 'text-anchor="middle"')}
<rect x="262" y="26" width="30" height="68" rx="4" fill="#d8b480" stroke="#a07a45"/>${T(277, 110, '物體', 'text-anchor="middle"')}
<line x1="56" y1="48" x2="252" y2="48" stroke="#2fa05a" stroke-width="3"/><path d="M256 48 l-10 -6 v12z" fill="#2fa05a"/>${T(150, 40, '去：喊一聲（Trig）', 'text-anchor="middle" fill="#2fa05a"')}
<line x1="252" y1="72" x2="56" y2="72" stroke="#d9822b" stroke-width="3"/><path d="M52 72 l10 -6 v12z" fill="#d9822b"/>${T(150, 90, '回：聽到回音（Echo 變低）', 'text-anchor="middle" fill="#b36200"')}
</svg>`, '聲音跑「去」又跑「回」，所以量到的時間是來回兩趟，算距離要除以 2。');

return { pwm, adc, i2c, divider, echo };
})();
