// 挑戰題的分層提示：怎麼想 → 新寫法 → 參考寫法（先自己試再點開）
// 每課的順序要和 lessons.js 的 challenge 一致
window.HINTS = (() => {
const back = (key, lesson, from, text) => `<a href="#${lesson}" data-code="code-${key}" data-from="${from}">${text}</a>`;

const DATA = {
l0: [
  {
    think: '<p>SOS 是「短短短、長長長、短短短」。每一下都是：開燈 → 等一下 → 關燈 → 等一下，只有「亮多久」不同。同樣的事做很多次，就不要一行一行複製貼上。</p>',
    learn: `<p><b>① 自己做一個指令（函式）</b></p>
      <p><code>void flash(int ms) { … }</code>：取名叫 <code>flash</code>，小括號裡的 <code>ms</code> 是「使用時才告訴它的數字」。寫 <code>flash(200);</code> 就是亮 200 毫秒，寫 <code>flash(600);</code> 就是亮 600 毫秒。</p>
      <p><b>② 重複固定次數（for 迴圈）</b></p>
      <p><code>for (int i = 0; i &lt; 3; i++) flash(200);</code> 就是「做 3 次」：<code>i</code> 從 0 開始，小於 3 就做，做完加 1。</p>`,
    where: '整支換掉（接線不用改）',
    code: `const int LED = 8;
const int SHORT_MS = 200, LONG_MS = 600;   // 短、長各亮多久

void flash(int ms) {        // 自己做的指令：亮 ms 毫秒，再暗 200 毫秒
  digitalWrite(LED, HIGH);
  delay(ms);
  digitalWrite(LED, LOW);
  delay(200);
}

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {
  for (int i = 0; i < 3; i++) flash(SHORT_MS);   // S：短 3 下
  for (int i = 0; i < 3; i++) flash(LONG_MS);    // O：長 3 下
  for (int i = 0; i < 3; i++) flash(SHORT_MS);   // S：短 3 下
  delay(1500);                                   // 停久一點再重來
}`
  },
  {
    think: `<p>第二顆燈和第一顆接法一樣，只是換一支腳和幾個空的直排：</p>
      <ol><li>LED 長腳插 <b>e19</b>、短腳插 <b>e17</b>。</li><li>220Ω 電阻插 <b>c19</b> 和 <b>c24</b>。</li><li>一條線從 Arduino 的 <b>9 號腳</b>接到 <b>a24</b>。</li><li>再拿一條短線接 <b>b7</b> 和 <b>a17</b>，讓兩顆燈共用 GND。</li></ol>
      <p>程式上：一顆亮的時候，另一顆要暗。</p>`,
    learn: '<p>不需要新指令，只要多取一個名字、多設定一支腳。兩個名字可以寫在同一行：<code>const int LED1 = 8, LED2 = 9;</code></p>',
    where: '整支換掉',
    code: `const int LED1 = 8, LED2 = 9;

void setup() {
  pinMode(LED1, OUTPUT);
  pinMode(LED2, OUTPUT);
}

void loop() {
  digitalWrite(LED1, HIGH);   // 第一顆亮、第二顆暗
  digitalWrite(LED2, LOW);
  delay(500);
  digitalWrite(LED1, LOW);    // 換過來
  digitalWrite(LED2, HIGH);
  delay(500);
}`
  }
],
l1: [
  {
    think: '<p>「閃 3 下」就是「熄一下、亮一下」重複 3 次，位置要放在綠燈 5 秒之後、黃燈之前。想想看：如果用 <code>delay</code> 等，閃的時候按按鈕會怎樣？</p>',
    learn: `<p>用學過的 ${back('for', 'l1', 'l1', 'for 迴圈')}重複 3 次。等待時用本課自己做的 <code>waitAndWatch()</code> 代替 <code>delay()</code>，閃燈時按按鈕也不會漏掉。</p>`,
    where: '加在 loop() 裡，waitAndWatch(5000); 的下一行',
    code: `  for (int i = 0; i < 3; i++) {
    light(LOW, LOW, LOW);     // 全暗
    waitAndWatch(300);
    light(LOW, LOW, HIGH);    // 綠燈亮
    waitAndWatch(300);
  }`
  },
  {
    think: '<p>兩組燈共 6 顆。最重要的安全規則：<b>兩邊不能同時綠燈</b>。先在紙上列出四個階段：南北綠／東西紅 → 南北黃／東西紅 → 南北紅／東西綠 → 南北紅／東西黃。需要 6 顆 LED 和 6 顆 220Ω，東西向接 5（紅）、4（黃）、3（綠）號腳。</p>',
    learn: `<p><b>陣列：一個名字裝一排數字</b></p>
      <p><code>const int PINS[6] = {10, 9, 8, 5, 4, 3};</code> 一次記下 6 支腳。用 <code>PINS[0]</code> 取第一個（是 10），<b>編號從 0 開始</b>。</p>
      <p><code>PHASE[4][6]</code> 是「表格」：4 列（4 個階段）、每列 6 格（6 顆燈），1 亮 0 暗。<code>PHASE[p][i]</code> 就是第 p 階段的第 i 顆燈。要改燈號只改表格，不用改下面的程式。</p>`,
    where: '整支換掉（這個參考版先不含行人按鈕，行有餘力再加回去）',
    code: `const int PINS[6] = {10, 9, 8, 5, 4, 3};   // 南北紅黃綠、東西紅黃綠
const int PHASE[4][6] = {
  {0, 0, 1,  1, 0, 0},    // 南北綠、東西紅
  {0, 1, 0,  1, 0, 0},    // 南北黃、東西紅
  {1, 0, 0,  0, 0, 1},    // 南北紅、東西綠
  {1, 0, 0,  0, 1, 0}     // 南北紅、東西黃
};
const int SECONDS[4] = {5, 2, 5, 2};        // 每個階段幾秒

void setup() {
  for (int i = 0; i < 6; i++) pinMode(PINS[i], OUTPUT);
}

void loop() {
  for (int p = 0; p < 4; p++) {             // 四個階段輪流
    for (int i = 0; i < 6; i++) digitalWrite(PINS[i], PHASE[p][i]);
    delay(SECONDS[p] * 1000);
  }
}`
  },
  {
    think: '<p>要分辨「按一下」和「按住 2 秒」：按下的那一刻記下時間，之後一直檢查「已經按多久了」。再用一個 <code>bool</code> 記住現在是不是夜間模式。</p>',
    learn: `<p><b>記下「開始時間」，再看過了多久</b>（用 ${back('millis', 'l1', 'l1', 'millis()')}）：<code>millis() - pressedAt &gt;= 2000</code> 就是按住滿 2 秒。</p>
      <p><code>static</code> 讓變數離開函式後仍記得上次的值。<code>!nightMode</code> 是「相反」：true 變 false。<code>&amp;&amp;</code> 是「而且」。</p>`,
    where: '① 在上面加一行 bool nightMode = false;　② 整個換掉 waitAndWatch　③ 在 loop() 最前面加那段 if',
    code: `bool nightMode = false;

void waitAndWatch(unsigned long ms) {
  unsigned long start = millis();
  static unsigned long pressedAt = 0;   // 開始按下的時間，0 代表沒按
  static bool done = false;             // 這次長按處理過了沒
  while (millis() - start < ms) {
    if (digitalRead(BTN) == LOW) {
      if (pressedAt == 0) pressedAt = millis();
      if (!done && millis() - pressedAt >= 2000) {
        nightMode = !nightMode;         // 切換夜間模式
        done = true;
      }
      if (!done) walkRequest = true;
    } else {
      pressedAt = 0;
      done = false;
    }
  }
}

// ↓ 這段放在 loop() 的最前面
  if (nightMode) {
    light(LOW, HIGH, LOW);  waitAndWatch(500);   // 閃黃燈
    light(LOW, LOW, LOW);   waitAndWatch(500);
    walkRequest = false;
    return;
  }`,
    after: '<p class="src">按住之後，要等目前這一輪燈號跑完才會進入夜間模式（最多約 10 秒）。</p>'
  }
],
l2: [
  {
    think: '<p>把「燈亮」換成「聲音響」當作開始訊號，其他計時方法完全一樣。要公平比較：同一個人、兩種各做 10 次，再比平均。</p>',
    learn: '<p><code>tone(BUZZ, 1500);</code> 不寫第三個數字，就會一直響；要停下來用新指令 <code>noTone(BUZZ);</code>。</p>',
    where: '取代 digitalWrite(LED, HIGH); 到 tone(BUZZ, 1500, 100); 這一段',
    code: `  tone(BUZZ, 1500);                  // 聲音開始＝起跑訊號
  unsigned long start = micros();
  while (digitalRead(BTN) == HIGH) {}
  float ms = (micros() - start) / 1000.0;
  noTone(BUZZ);                      // 停止聲音`
  },
  {
    think: '<p>標準差是「每次成績離平均有多遠」。要等 5 次做完、知道平均後才能算，所以<b>每次的成績要先存起來</b>。公式：s = √[ Σ(xᵢ − 平均)² ÷ (n − 1) ]。</p>',
    learn: `<p><b>陣列存資料</b>：<code>float data[ROUNDS];</code> 開 5 個空格，<code>data[count] = ms;</code> 存進第 count 格（從第 0 格開始）。</p>
      <p><code>for</code> 迴圈把每一格拿出來加總；<code>sqrt()</code> 是開根號；<code>sq += …</code> 是累加。</p>`,
    where: '① 在 int count = 0; 下面加 float data[ROUNDS];　② 在 count++; 前面加 data[count] = ms;　③ 下面這段加在印出平均的下一行',
    code: `    float mean = total / ROUNDS;
    float sq = 0;
    for (int i = 0; i < ROUNDS; i++) {
      sq += (data[i] - mean) * (data[i] - mean);   // 差的平方，累加
    }
    float sd = sqrt(sq / (ROUNDS - 1));
    Serial.print(">>> 標準差："); Serial.print(sd, 1); Serial.println(" ms");`
  }
],
l3: [
  {
    think: '<p>需要一個「知道環境多亮」的輸入。光敏電阻接法：<b>5V → 光敏電阻 → A1</b>，再從 <b>A1 → 10kΩ → GND</b>（A0 已經給旋鈕用了）。越亮，A1 讀到的數字越大。</p>',
    learn: `<p>用 ${back('aread', 'l2', 'l3', 'analogRead()')} 讀亮度，再用 <code>if</code> 和「門檻值」判斷。門檻值要自己量：先把數字印出來，看開燈、關燈各是多少，取中間。</p>`,
    where: '① 在上面加兩行 const　② 其餘放在 loop() 裡 last = now; 的下一行',
    code: `const int LDR = A1;
const int DARK = 300;           // 門檻：依你房間的讀值調整

// ↓ 這段放在 loop() 裡 last = now; 的下一行
  int bright = analogRead(LDR);
  Serial.println(bright);       // 看數值用，調好後可刪掉
  if (bright > DARK) {          // 環境夠亮：關燈
    color(0, 0, 0);
    delay(100);
    return;
  }`,
    after: '<p class="src">如果燈一亮一滅閃個不停，是 RGB 燈照到光敏電阻了，把兩者分開一點。</p>'
  },
  {
    think: '<p><code>delay</code> 是整個停住。改成：<b>一直繞圈檢查「時間到了沒」</b>，到了才換下一個顏色，沒到就繼續做別的事。就像看時鐘煮麵，而不是盯著鍋子什麼都不做。</p>',
    learn: `<p>固定句型：<code>if (millis() - lastStep &gt;= 間隔) { lastStep = millis(); …做事… }</code></p>
      <p>拿掉 delay 後程式跑得非常快，按鈕抖動會被當成按很多次，所以要加「30 毫秒內不理會第二次變化」。</p>`,
    where: '① 在上面加 unsigned long lastStep = 0;　② 整個換掉 loop()',
    code: `unsigned long lastStep = 0;

void loop() {
  static bool last = HIGH;
  static unsigned long changedAt = 0;
  bool now = digitalRead(BTN);
  if (now != last && millis() - changedAt > 30) {   // 防彈跳
    changedAt = millis();
    if (now == LOW) autoMode = !autoMode;
    last = now;
  }

  int knob = analogRead(POT);
  if (autoMode) {
    static int p = 0;
    if (millis() - lastStep >= 2 + knob / 50) {     // 時間到才換色
      lastStep = millis();
      p = (p + 1) % 768;
      wheel(p);
    }
  } else {
    wheel(map(knob, 0, 1023, 0, 767));
  }
}`
  }
]
};

return {
  DATA,
  render(id, list, esc) {
    const data = DATA[id];
    if (!data) return `<ul>${list.map(x => `<li>${x}</li>`).join('')}</ul>`;
    return list.map((title, i) => {
      const h = data[i];
      if (!h) return `<div class="card quest"><b>${title}</b></div>`;
      const key = `hint_${id}_${i + 1}`;
      SKETCHES[key] = h.code;   // 讓「複製」按鈕找得到
      return `<div class="card quest"><b>挑戰 ${i + 1}：${title}</b>
        <details><summary>💡 提示：怎麼想</summary>${h.think}</details>
        <details><summary>📘 會用到的寫法</summary>${h.learn}</details>
        <details><summary>👀 參考寫法（先自己試過再看）</summary><p class="src">放哪裡：${h.where}</p>
        <div class="code"><div><span>參考寫法</span><button type="button" data-copy="${key}">複製</button></div><pre><code>${esc(h.code)}</code></pre></div>${h.after || ''}</details></div>`;
    }).join('');
  }
};
})();
