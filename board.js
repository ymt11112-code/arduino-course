// 認識 UNO R3 板子：分區示意圖＋說明＋小測驗
(() => {
// [編號, x, y, w, h, 名稱, 說明, 新手注意]
const ZONES = [
  [1, 6, 52, 86, 74, 'USB 插座', '上傳程式、和電腦傳資料、供電。', '要用可傳資料的線。'],
  [2, 6, 290, 92, 58, 'DC 電源插座', '不接電腦時由外部供電，建議 7～12V。', '內正外負；不要超過建議範圍。'],
  [3, 108, 24, 46, 36, 'RESET 按鈕', '重新從 setup() 開始執行，程式不會消失。', '當機或想重看開機訊息時按。'],
  [4, 208, 24, 362, 52, '數位腳 D0～D13（含 GND、AREF）', '輸出或讀取 HIGH／LOW。標 ~ 的 3、5、6、9、10、11 可做 PWM。', 'D0、D1 是上傳用的序列腳，初學先別接。'],
  [5, 250, 316, 160, 58, '電源腳（5V、3.3V、GND、VIN）', '提供元件電源。GND 是所有電路的共同參考點。', '5V 和 GND 絕對不可直接相連（短路）。'],
  [6, 430, 316, 140, 58, '類比輸入 A0～A5', '把 0～5V 讀成 0～1023。A4、A5 同時是 I2C 的 SDA、SCL。', '也能當一般數位腳用。'],
  [7, 270, 230, 250, 56, '主控晶片 ATmega328P', '板子的大腦：16 MHz、32 KB 程式空間、2 KB 記憶體。', '貼片版外型較小，功能相同。'],
  [8, 108, 76, 78, 66, 'USB 轉序列晶片', '把 USB 訊號轉成晶片看得懂的序列訊號。原廠用 ATmega16U2，副廠多為 CH340。', 'CH340 可能要裝驅動程式。'],
  [9, 208, 90, 118, 100, '指示燈 ON／L／TX／RX', 'ON 電源燈；L 接在 D13；TX、RX 傳資料時閃。', '上傳時 TX、RX 狂閃是正常的。'],
  [10, 108, 290, 92, 40, '穩壓晶片', '把 DC 插座的電壓降成穩定 5V。', '電流大時會發燙，馬達不要吃太多板上電源。'],
  [11, 208, 210, 46, 46, '石英振盪器', '提供時脈，delay() 和 millis() 的時間基準來自系統時脈。', '不用接任何東西。'],
  [12, 522, 160, 50, 56, 'ICSP 接腳', '用燒錄器直接燒晶片、SPI 訊號也在這裡。', '初學用不到。']
];
const PINS = { top: ['AREF', 'GND', '13', '12', '~11', '~10', '~9', '8', '7', '~6', '~5', '4', '~3', '2', '1', '0'], power: ['RST', '3V3', '5V', 'GND', 'GND', 'VIN'], analog: ['A0', 'A1', 'A2', 'A3', 'A4', 'A5'] };
const QUIZ = [
  ['哪些腳位可以做 PWM 漸變？', ['標有 ~ 的數位腳', '類比輸入 A0～A5', 'GND 腳', 'VIN 腳'], 'UNO 為 3、5、6、9、10、11。'],
  ['按 RESET 之後，上傳過的程式？', ['還在，從頭執行', '被清除', '只剩一半', '要重新上傳'], '程式存在快閃記憶體。'],
  ['下列哪個接法會造成短路？', ['5V 直接接 GND', '5V 經電阻、LED 到 GND', 'D8 經電阻、LED 到 GND', '按鈕接 D2 與 GND'], '沒有任何負載限制電流。'],
  ['板上標示 L 的燈接在哪支腳？', ['D13', 'D0', 'A0', '5V'], '也就是 LED_BUILTIN。'],
  ['光敏電阻分壓的電壓要接到？', ['類比輸入腳', 'DC 插座', 'ICSP', 'RESET'], '要讀連續變化的電壓。']
];

function svg() {
  let s = '<path class="pcb" d="M40 12h520l40 40v320l-22 22H40z"/>';
  const row = (arr, x, y, gap) => arr.map((p, i) => `<rect class="hole" x="${x + i * gap}" y="${y}" width="12" height="12"/><text class="pinname" transform="translate(${x + i * gap + 9} ${y < 100 ? y + 40 : y - 6}) rotate(-90)">${p}</text>`).join('');
  ZONES.forEach(([n, x, y, w, h]) => {
    s += `<g class="zone" data-z="${n}" tabindex="0" role="button" aria-label="${ZONES[n - 1][5]}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/></g>`;
  });
  s += row(PINS.top, 214, 30, 22) + row(PINS.power, 258, 352, 25) + row(PINS.analog, 438, 352, 22);
  ZONES.forEach(([n, x, y, w, h]) => {
    const big = [4, 5, 6].includes(n);
    const cx = n === 4 ? 548 : big ? x + 6 : x + w / 2, cy = n === 4 ? y + h + 20 : big ? y - 14 : y + h / 2;
    s += `<g class="badge" data-z="${n}"><circle cx="${cx}" cy="${cy}" r="12"/><text x="${cx}" y="${cy + 5}" text-anchor="middle">${n}</text></g>`;
  });
  return `<div class="scroll"><svg class="board" viewBox="0 0 606 406" aria-label="Arduino UNO R3 分區示意圖">${s}</svg></div>`;
}

window.BOARD = {
  quiz: QUIZ,
  render(view) {
    view.innerHTML = `<h2>認識板子：Arduino UNO R3</h2>
    <p class="lead">點圖上的區塊看說明。先拿起你的板子，逐一找到這 12 個地方。</p>
    <p class="note">你的板子是副廠 UNO：主控晶片是中央的小方形貼片，USB 旁有 CH340 晶片，右下還多了幾排排針（RX／TX、SCL／SDA、3.3V／5V／GND），功能和對應的腳位相同。</p>
    ${svg()}<p class="src">示意圖，位置為簡化表示；副廠板的晶片與元件位置可能略有不同。</p>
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
