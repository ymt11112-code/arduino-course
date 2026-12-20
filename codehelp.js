// 程式寫法解說：每個寫法只在「第一次出現的課」詳細講，之後的課給連結回去複習
window.CODEHELP = (() => {
// [代號, 首次解說的課, 寫法, 偵測樣式, 解說]
const TERMS = [
  ['comment', 'l0', '// 備註', /\/\//, '兩條斜線後面是寫給<b>人</b>看的備註，電腦會整段略過（到行尾為止）。改備註不會改變燈的行為；例如把 <code>delay(500)</code> 改成 100、備註沒跟著改，程式仍照 100 跑。'],
  ['punct', 'l0', '; { } ( )', /;/, '<code>;</code> 像句號，每個指令結束都要加。<code>{ }</code> 把好幾個指令包成一組。<code>( )</code> 裡放交給指令的資料（叫「參數」），多個用逗號分開。大小寫有差別：<code>pinMode</code> 寫成 <code>pinmode</code> 就錯了。上傳出現紅字時，先檢查錯誤那一行和它的上一行。'],
  ['var', 'l0', 'const int LED = 8;', /\bconst int\b/, '幫數字取名字。<code>int</code>＝整數；<code>const</code>＝固定不變；<code>LED</code> 是自己取的名字；<code>=</code> 是「把右邊的值放進去」。整句意思：以後寫 <code>LED</code> 就代表 8。改接別支腳時，只要改這一行。沒寫 <code>const</code> 的（如 <code>int knob</code>），裡面的值之後可以改。'],
  ['setup', 'l0', 'void setup() { }', /void\s+setup\s*\(/, '通電、按 RESET 或上傳完成時，大括號裡的指令<b>只做一次</b>，用來做準備。<code>void</code> 表示這個區塊做完事情，不用交回任何答案。'],
  ['loop', 'l0', 'void loop() { }', /void\s+loop\s*\(/, '<code>setup</code> 做完後，這裡的指令由上到下執行，做完<b>再從頭開始</b>，直到斷電。燈會一直閃就是因為這樣：亮 → 等 → 暗 → 等 → 回到亮。'],
  ['pinmode', 'l0', 'pinMode(LED, OUTPUT)', /\bpinMode\s*\(/, '設定一支腳的角色。前面是哪支腳，後面是角色：<code>OUTPUT</code> 往外送電（接燈、蜂鳴器），<code>INPUT</code> 讀外面的電。設一次就好，所以放在 <code>setup</code>。'],
  ['dwrite', 'l0', 'digitalWrite(LED, HIGH)', /\bdigitalWrite\s*\(/, '控制那支腳的輸出：<code>HIGH</code>＝5V（開），<code>LOW</code>＝0V（關）。要先用 <code>pinMode</code> 設成 <code>OUTPUT</code>。digital（數位）表示只有開、關兩種狀態。'],
  ['delay', 'l0', 'delay(500)', /\bdelay\s*\(/, '停住 500 毫秒（1000 毫秒＝1 秒）。<code>HIGH</code> 後面的 delay 決定亮多久，<code>LOW</code> 後面的決定暗多久。如果拿掉第二個 delay，燈一關馬上又開，看起來像一直亮。停住的時候 Arduino 什麼都不能做。'],
  ['builtin', 'l0', 'LED_BUILTIN', /LED_BUILTIN/, 'Arduino 事先取好的名字，代表板子上標 <b>L</b> 的小燈（接在 13 號腳）。外接的燈不亮時看它：L 燈有閃，代表程式上傳成功，問題在接線。'],
  ['sbegin', 'l0', 'Serial.begin(9600)', /Serial\.begin/, '打開 Arduino 和電腦之間的「對話管道」（走 USB 線）。9600 是傳送速度，電腦端的序列埠視窗也要選 9600，否則會看到亂碼。'],
  ['println', 'l0', 'Serial.println("板子啟動了！")', /Serial\.println/, '把文字傳到電腦，然後換行。雙引號裡的字原樣印出；沒加引號的名字，印出的是它代表的值。在 Arduino IDE 按右上角的放大鏡圖示就能看到。'],

  ['multi', 'l1', 'const int RED = 10, YELLOW = 9;', /\bint \w+ = \w+, /, '和第0課取名字一樣，用逗號就能在一行取好幾個名字。'],
  ['bool', 'l1', 'bool walkRequest = false;', /\bbool\b/, '<code>bool</code> 只有 <code>true</code>（是）和 <code>false</code>（否）兩種值，像一面小旗子。前面沒有 <code>const</code> 的，之後可以改：有人按按鈕就舉旗（<code>true</code>），嗶完放下（<code>false</code>）。程式就是這樣「記住」事情。'],
  ['func', 'l1', 'void light(int r, int y, int g) { }', /^(?:void|int|float|bool)\s+(?!setup\b|loop\b)\w+\s*\(/m, '把常重複的幾行打包，自己取名字（叫「函式」）。小括號裡寫它需要的資料。之後寫 <code>light(LOW, LOW, HIGH);</code>，就是讓 r＝LOW、y＝LOW、g＝HIGH，再執行裡面三行。順序是紅、黃、綠，所以這一行是「只亮綠燈」。'],
  ['dread', 'l1', 'digitalRead(BTN)', /digitalRead/, '讀那支腳現在是 <code>HIGH</code> 還是 <code>LOW</code>。<code>digitalWrite</code> 是送出去，<code>digitalRead</code> 是讀進來。'],
  ['pullup', 'l1', 'pinMode(BTN, INPUT_PULLUP)', /INPUT_PULLUP/, '接按鈕用的模式。晶片裡的電阻平常把這支腳拉到 <code>HIGH</code>；按鈕另一邊接 GND，按下時腳直接通到 GND，變成 <code>LOW</code>。所以<b>沒按＝HIGH，按下＝LOW</b>，和直覺相反。好處是不用另外接電阻。'],
  ['if', 'l1', 'if (條件) { } else { }', /\bif\s*\(/, '「如果……否則……」。條件成立做第一組大括號，不成立做 <code>else</code> 那組（<code>else</code> 可以不寫）。只有一行指令時可以省略大括號，例如 <code>if (…) walkRequest = true;</code>。'],
  ['compare', 'l1', '== < =', /==|<=|>=|!=| < /, '<code>==</code> 是在<b>問</b>「兩邊相等嗎」；<code>=</code> 是<b>把值放進去</b>。在 <code>if</code> 裡把 <code>==</code> 寫成 <code>=</code> 是新手最常見的錯。<code>&lt;</code> 小於、<code>&gt;</code> 大於、<code>!=</code> 不相等。'],
  ['millis', 'l1', 'unsigned long start = millis();', /\bmillis\s*\(/, '<code>millis()</code> 回答「開機到現在幾毫秒」，像一支一直在跑的碼錶。先記下 <code>start</code>，之後 <code>millis() - start</code> 就是過了多久。<code>unsigned long</code> 是能放很大正整數的型態；<code>int</code> 只到 32767，約 32 秒就裝不下。'],
  ['while', 'l1', 'while (條件) { }', /\bwhile\s*\(/, '條件成立就一直重複大括號裡的事。<code>while (millis() - start &lt; ms)</code>：時間還沒到，就一直檢查按鈕。用 <code>delay</code> 傻等的話，期間按按鈕不會有人看到。'],
  ['for', 'l1', 'for (int i = 0; i < 8; i++)', /\bfor\s*\(/, '重複固定次數。三段依序是：從 <code>i = 0</code> 開始；<code>i &lt; 8</code> 成立才做；每做完一次 <code>i++</code>（i 加 1）。i 是 0 到 7，共 8 次。'],
  ['tone', 'l1', 'tone(BUZZ, 1000, 200)', /\btone\s*\(/, '讓蜂鳴器發聲，依序是：腳位、頻率（1000 Hz，數字越大音越高）、持續 200 毫秒。<code>tone</code> 不會讓程式停下來，所以後面要接 <code>delay</code>，嗶聲才會分開。'],

  ['float', 'l2', 'float total = 0;', /\bfloat\b/, '<code>float</code> 可以存小數。反應時間要算平均，需要小數點。'],
  ['math', 'l2', 'count++　total += ms', /\w\+\+;|\+=/, '<code>count++</code> 等於 <code>count = count + 1</code>；<code>total += ms</code> 等於 <code>total = total + ms</code>。最後 <code>total / ROUNDS</code> 就是平均。'],
  ['aread', 'l2', 'analogRead(A5)', /analogRead/, 'A0～A5 可以讀電壓大小：0～5V 會變成 0～1023 的整數（<code>digitalRead</code> 只分得出兩種）。第2課故意讀沒接東西的 A5，拿到飄忽不定的雜訊。'],
  ['random', 'l2', 'random(2000, 6000)', /\brandom\s*\(/, '隨機給一個 2000～5999 的整數。電腦的亂數其實照固定順序算出來，<code>randomSeed(…)</code> 給它不同的起點，每次開機才不會一樣。'],
  ['micros', 'l2', 'micros()', /\bmicros\s*\(/, '和 <code>millis()</code> 一樣是碼錶，單位是微秒（百萬分之一秒）。除以 <code>1000.0</code> 換成毫秒；有寫小數點，才會算出小數。'],
  ['return', 'l2', 'return;', /\breturn\b/, '立刻離開目前的函式。在 <code>loop</code> 裡 <code>return</code>，等於這一輪到此為止，從 <code>loop</code> 開頭再來。本課用在「還沒按按鈕」和「偷跑」。'],
  ['print', 'l2', 'Serial.print(ms, 1)', /Serial\.print\s*\(/, '<code>print</code> 印完不換行，<code>println</code> 印完換行，所以好幾個 <code>print</code> 可以接成一句。<code>ms, 1</code> 的 1 表示小數點後印 1 位。'],
  ['bounce', 'l2', 'waitRelease() 與 delay(30)', /waitRelease/, '按鈕裡的金屬片接觸瞬間會抖動，幾毫秒內通、斷好幾次。<code>waitRelease()</code> 先用空的 <code>while (…) {}</code> 等手放開（大括號裡沒事做，就是單純等），再停 30 毫秒讓抖動過去，避免按一次被算成兩次。'],

  ['awrite', 'l3', 'analogWrite(R, r)', /analogWrite/, '控制亮度：0 全暗、255 全亮。實際上是很快地開、關（叫 PWM），開的時間比例越高，看起來越亮。只有標 <b>~</b> 的腳能用：3、5、6、9、10、11。'],
  ['elseif', 'l3', 'if … else if … else', /else if/, '由上到下檢查好幾個條件，只會走其中一條。<code>wheel(p)</code> 就是：p 小於 256 做紅→綠；否則小於 512 做綠→藍；其餘做藍→紅。'],
  ['logic', 'l3', '&&　!', /&&|\|\||=\s*!\w/, '<code>&amp;&amp;</code> 是「而且」，兩邊都成立才算。<code>!</code> 是「相反」，<code>autoMode = !autoMode</code> 讓開變關、關變開。<code>last == HIGH &amp;&amp; now == LOW</code> 代表「剛剛沒按、現在按著」，也就是按下的那一瞬間，所以按住不會一直切換。'],
  ['static', 'l3', 'static bool last = HIGH;', /\bstatic\b/, '<code>loop</code> 裡一般的變數，每一輪都重新建立；加上 <code>static</code> 就只建立一次，上一輪的值會留著。所以才能比較「上次」和「這次」的按鈕狀態。'],
  ['mod', 'l3', 'p = (p + 1) % 768;', /%\s*\d/, '<code>%</code> 是取餘數。p 一直加 1，到 768 時，768 除以 768 餘 0，就回到起點，顏色因此一圈圈循環。'],
  ['map', 'l3', 'map(knob, 0, 1023, 0, 767)', /\bmap\s*\(/, '把一個範圍等比例換成另一個範圍：旋鈕讀到的 0～1023，換成彩虹位置 0～767。']
];

const OVERVIEW = {
  l0: ['取名字：<code>LED</code> 就是 8 號腳。', '準備（只做一次）：把腳設成輸出、打開和電腦的通訊、印一句話。', '一直重複：開燈 → 等 0.5 秒 → 關燈 → 等 0.5 秒。'],
  l1: ['取名字，設定三顆燈、蜂鳴器和按鈕。', '自己做兩個小工具：<code>light()</code> 換燈號、<code>waitAndWatch()</code> 邊等邊看按鈕。', '一直重複：綠燈 5 秒 → 黃燈 2 秒 → 紅燈。有人按過就嗶 8 聲，沒有就等 3 秒。'],
  l2: ['等你按一下開始。', '隨機等 2～6 秒，偷跑就不算。', 'LED 亮起開始計時，按下按鈕停止。', '滿 5 次印出平均。'],
  l3: ['兩個小工具：<code>color()</code> 設定紅綠藍亮度、<code>wheel()</code> 把一個數字換成彩虹色。', '按按鈕切換模式。', '自動模式：顏色自己繞彩虹，旋鈕控制快慢。', '手動模式：旋鈕決定顏色。']
};
const TRY = {
  l0: '改改看：把兩個 <code>delay(500)</code> 改成 100 和 900，先猜燈會怎麼閃，再上傳。',
  l1: '改改看：把 <code>waitAndWatch(5000)</code> 改成 2000，哪個燈號變短了？',
  l2: '改改看：把 <code>ROUNDS = 5</code> 改成 3。',
  l3: '改改看：把手動模式的 <code>map</code> 最後兩個數字改成 0、255，旋鈕能轉出哪些顏色？'
};

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const no = id => id.replace(/^l/, '');
let pending = null;

function used(sketches) {
  const src = sketches.map(k => SKETCHES[k] || '').join('\n');
  const code = src.replace(/\/\/.*$/gm, '');
  return TERMS.filter(t => t[3].test(t[0] === 'comment' ? src : code));
}

return {
  render(id, sketches, explain) {
    const order = LESSONS.map(l => l.id), at = order.indexOf(id);
    const terms = used(sketches);
    const fresh = terms.filter(t => t[1] === id);
    const old = terms.filter(t => order.indexOf(t[1]) < at && t[0] !== 'comment' && t[0] !== 'punct');
    const review = old.length ? `<details${OVERVIEW[id] ? ' open' : ''}><summary>🔁 前面學過的寫法（忘了就點回去看）</summary>
      <p class="review">${old.map(t => `<a href="#${t[1]}" data-code="code-${t[0]}" data-from="${id}"><code>${esc(t[2])}</code><small>第${no(t[1])}課</small></a>`).join('')}</p></details>` : '';
    if (!OVERVIEW[id]) {
      return `<div class="tbl"><table><tr><th>關鍵寫法</th><th>白話意思</th></tr>${explain.map(([c, d]) => `<tr><td><code>${esc(c)}</code></td><td>${d}</td></tr>`).join('')}</table></div>${review}`;
    }
    return `<h4>這支程式在做什麼</h4><ol>${OVERVIEW[id].map(x => `<li>${x}</li>`).join('')}</ol>
      ${review}
      <h4>✨ 這一課新出現的寫法</h4>
      ${fresh.map(t => `<div class="card term" id="code-${t[0]}"><code class="head">${esc(t[2])}</code><p>${t[4]}</p></div>`).join('')}
      <p class="note">${TRY[id]}</p>`;
  },
  // 點複習連結：記住要捲到哪裡
  go(target, from) { pending = { target, from }; },
  // 換頁完成後呼叫
  arrive() {
    if (!pending) return;
    const { target, from } = pending;
    pending = null;
    const el = document.getElementById(target);
    if (!el) return;
    if (from) {
      el.classList.add('flash');
      el.insertAdjacentHTML('beforeend', `<p><a class="btn primary" href="#${from}" data-code="s5">← 看完了，回到第${no(from)}課</a></p>`);
    }
    el.scrollIntoView();
  }
};
})();
