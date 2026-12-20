// 認識 UNO R3 板子：分區示意圖＋說明＋小測驗
(() => {
// [編號, x, y, w, h, 名稱, 說明, 新手注意]
const ZONES = [
  [1, 18, 112, 230, 174, 'USB 插座', '上傳程式、和電腦傳資料、供電。', '要用可傳資料的線。'],
  [2, 46, 498, 210, 118, 'DC 電源插座', '不接電腦時由外部供電，建議 7～12V。', '內正外負；不要超過建議範圍。'],
  [3, 162, 52, 100, 70, 'RESET 按鈕', '重新從 setup() 開始執行，程式不會消失。', '當機或想重看開機訊息時按。'],
  [4, 335, 18, 562, 140, '數位腳 D0～D13（含 GND、AREF）', '輸出或讀取 HIGH／LOW。標 ~ 的 3、5、6、9、10、11 可做 PWM。', 'D0、D1 是上傳用的序列腳，初學先別接。'],
  [5, 450, 500, 252, 126, '電源腳（5V、3.3V、GND、VIN）', '提供元件電源。GND 是所有電路的共同參考點。', '5V 和 GND 絕對不可直接相連（短路）。'],
  [6, 704, 500, 210, 122, '類比輸入 A0～A5', '把 0～5V 讀成 0～1023。A4、A5 同時是 I2C 的 SDA、SCL。', '也能當一般數位腳用。'],
  [7, 553, 278, 112, 110, '主控晶片 ATmega328P', '板子的大腦：16 MHz、32 KB 程式空間、2 KB 記憶體。', '貼片版外型較小，功能相同。'],
  [8, 274, 248, 114, 92, 'USB 轉序列晶片', '把 USB 訊號轉成晶片看得懂的序列訊號。原廠用 ATmega16U2，副廠多為 CH340。', 'CH340 可能要裝驅動程式。'],
  [9, 418, 158, 60, 228, '指示燈 ON／L／TX／RX', 'ON 電源燈；L 接在 D13；TX、RX 傳資料時閃。', '各廠排列不同：插上 USB，恆亮的是 ON，上傳時狂閃的是 TX、RX。'],
  [10, 158, 404, 86, 80, '穩壓晶片', '把 DC 插座的電壓降成穩定 5V。', '電流大時會發燙，馬達不要吃太多板上電源。'],
  [11, 702, 243, 62, 150, '石英振盪器', '提供時脈，delay() 和 millis() 的時間基準來自系統時脈。', '不用接任何東西。'],
  [12, 830, 254, 96, 100, 'ICSP 接腳', '用燒錄器直接燒晶片、SPI 訊號也在這裡。', '初學用不到。']
];
const BADGE = [[26,112],[48,498],[158,60],[916,96],[450,500],[916,500],[553,278],[274,248],[418,158],[158,404],[702,243],[920,254]];
// 腳位名稱和它在照片上的 x 座標
const PINS = {
  top: [['SCL', 353], ['SDA', 383], ['AREF', 413], ['GND', 443], ['13', 473], ['12', 503], ['~11', 533], ['~10', 563], ['~9', 593], ['8', 623],
    ['7', 673], ['~6', 703], ['~5', 731], ['4', 760], ['~3', 789], ['2', 818], ['TX1', 848], ['RX0', 879]],
  bottom: [['NC', 467], ['IOREF', 498], ['RST', 528], ['3V3', 559], ['5V', 590], ['GND', 621], ['GND', 652], ['VIN', 683],
    ['A0', 742], ['A1', 773], ['A2', 804], ['A3', 835], ['A4', 866], ['A5', 897]]
};
const QUIZ = [
  ['哪些腳位可以做 PWM 漸變？', ['標有 ~ 的數位腳', '類比輸入 A0～A5', 'GND 腳', 'VIN 腳'], 'UNO 為 3、5、6、9、10、11。'],
  ['按 RESET 之後，上傳過的程式？', ['還在，從頭執行', '被清除', '只剩一半', '要重新上傳'], '程式存在快閃記憶體。'],
  ['下列哪個接法會造成短路？', ['5V 直接接 GND', '5V 經電阻、LED 到 GND', 'D8 經電阻、LED 到 GND', '按鈕接 D2 與 GND'], '沒有任何負載限制電流。'],
  ['板上標示 L 的燈接在哪支腳？', ['D13', 'D0', 'A0', '5V'], '也就是 LED_BUILTIN。'],
  ['光敏電阻分壓的電壓要接到？', ['類比輸入腳', 'DC 插座', 'ICSP', 'RESET'], '要讀連續變化的電壓。']
];

function svg() {
  let s = '<image href="board.jpg" x="0" y="0" width="940" height="645"/>';
  PINS.top.forEach(([p, x]) => { const y = x > 650 ? 32 : 35; s += `<line class="lead-line" x1="${x}" y1="-6" x2="${x}" y2="${y}"/><text class="pinname" transform="translate(${x + 6} -10) rotate(-90)">${p}</text>`; });
  PINS.bottom.forEach(([p, x]) => { s += `<line class="lead-line" x1="${x}" y1="${x > 700 ? 604 : 609}" x2="${x}" y2="650"/><text class="pinname" text-anchor="end" transform="translate(${x + 6} 655) rotate(-90)">${p}</text>`; });
  ZONES.forEach(([n, x, y, w, h]) => {
    s += `<g class="zone" data-z="${n}" tabindex="0" role="button" aria-label="${ZONES[n - 1][5]}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/></g>`;
  });
  ZONES.forEach(([n]) => {
    const [cx, cy] = BADGE[n - 1];
    s += `<g class="badge" data-z="${n}"><circle cx="${cx}" cy="${cy}" r="17"/><text x="${cx}" y="${cy + 6}" text-anchor="middle">${n}</text></g>`;
  });
  return `<div class="scroll"><svg class="board" viewBox="0 -76 940 793" aria-label="Arduino UNO 實物照片與分區">${s}</svg></div>`;
}

window.BOARD = {
  quiz: QUIZ,
  render(view) {
    view.innerHTML = `<h2>認識板子：Arduino UNO R3</h2>
    <p class="lead">點照片上的框或數字看說明。先拿起你的板子，逐一找到這 12 個地方。</p>
    <p class="note">你的板子是副廠 UNO：主控晶片是中央的小方形貼片，USB 旁有 CH340 晶片，右下還多了幾排排針（RX／TX、SCL／SDA、3.3V／5V／GND），功能和對應的腳位相同。</p>
    <p class="warn">電源那一排<b>印了兩個「5V」</b>：左邊那個（左起第 2 孔）其實是 IOREF。接元件請用 <b>3.3V 和 GND 中間</b>的那個 5V。</p>
    ${svg()}<p class="src">照片是本課程使用的副廠 UNO。板上印的字很小，腳位名稱另外放大標在上下兩邊；其他廠牌的元件位置可能略有不同。</p>
    <div class="card" id="zinfo" role="status">請點一個區塊。</div>
    <div class="tbl"><table><tr><th>#</th><th>區塊</th><th>功能</th><th>新手注意</th></tr>${ZONES.map(z => `<tr><td>${z[0]}</td><td>${z[5]}</td><td>${z[6]}</td><td>${z[7]}</td></tr>`).join('')}</table></div>
    <h3>三個安全數字</h3><ul><li>單一腳位輸出電流建議 20 mA 以內（絕對上限 40 mA）。</li><li>所有腳位合計不要超過約 200 mA。</li><li>輸入腳電壓不要超過 5V。</li></ul>
    <h3>小測驗</h3><form id="quiz"></form><p class="pager"><span></span><a class="btn" href="#l0">第0課 讓板子動起來 →</a></p>`;
    const pick = n => {
      const z = ZONES[n - 1];
      document.getElementById('zinfo').innerHTML = `<b>${n}. ${z[5]}</b><p>${z[6]}</p><p class="src">注意：${z[7]}</p>`;
      view.querySelectorAll('.zone').forEach(g => g.classList.toggle('on', +g.dataset.z === n));
    };
    view.querySelectorAll('[data-z]').forEach(g => {
      g.onclick = () => pick(+g.dataset.z);
      g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(+g.dataset.z); } };
    });
  }
};
})();
