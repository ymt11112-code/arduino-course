// 程式逐行說明：滑鼠移到哪一行（手機點一下），旁邊就說明那一行
window.CODEHELP = (() => {
// [代號, 首次教的課, 顯示名稱, 偵測樣式]
const TERMS = [
  ['comment', 'l0', '// 備註', /\/\//],
  ['punct', 'l0', '; { } ( )', /;/],
  ['var', 'l0', 'const int LED = 8;', /\bconst int\b/],
  ['setup', 'l0', 'void setup() { }', /void\s+setup\s*\(/],
  ['loop', 'l0', 'void loop() { }', /void\s+loop\s*\(/],
  ['pinmode', 'l0', 'pinMode(LED, OUTPUT)', /\bpinMode\s*\(/],
  ['dwrite', 'l0', 'digitalWrite(LED, HIGH)', /\bdigitalWrite\s*\(/],
  ['delay', 'l0', 'delay(500)', /\bdelay\s*\(/],
  ['builtin', 'l0', 'LED_BUILTIN', /LED_BUILTIN/],
  ['sbegin', 'l0', 'Serial.begin(9600)', /Serial\.begin/],
  ['println', 'l0', 'Serial.println("板子啟動了！")', /Serial\.println/],

  ['multi', 'l1', 'const int RED = 10, YELLOW = 9;', /\bint \w+ = \w+, /],
  ['bool', 'l1', 'bool walkRequest = false;', /\bbool\b/],
  ['func', 'l1', 'void light(int r, int y, int g) { }', /^(?:void|int|float|bool)\s+(?!setup\b|loop\b)\w+\s*\(/m],
  ['dread', 'l1', 'digitalRead(BTN)', /digitalRead/],
  ['pullup', 'l1', 'pinMode(BTN, INPUT_PULLUP)', /INPUT_PULLUP/],
  ['if', 'l1', 'if (條件) { } else { }', /\bif\s*\(/],
  ['compare', 'l1', '== < =', /==|<=|>=|!=| < /],
  ['millis', 'l1', 'unsigned long start = millis();', /\bmillis\s*\(/],
  ['while', 'l1', 'while (條件) { }', /\bwhile\s*\(/],
  ['for', 'l1', 'for (int i = 0; i < 8; i++)', /\bfor\s*\(/],
  ['tone', 'l1', 'tone(BUZZ, 1000, 200)', /\btone\s*\(/],

  ['float', 'l2', 'float total = 0;', /\bfloat\b/],
  ['math', 'l2', 'count++　total += ms', /\w\+\+;|\+=/],
  ['aread', 'l2', 'analogRead(A5)', /analogRead/],
  ['random', 'l2', 'random(2000, 6000)', /\brandom\s*\(/],
  ['micros', 'l2', 'micros()', /\bmicros\s*\(/],
  ['return', 'l2', 'return;', /\breturn\b/],
  ['print', 'l2', 'Serial.print(ms, 1)', /Serial\.print\s*\(/],
  ['bounce', 'l2', 'waitRelease() 與 delay(30)', /waitRelease/],

  ['awrite', 'l3', 'analogWrite(R, r)', /analogWrite/],
  ['elseif', 'l3', 'if … else if … else', /else if/],
  ['logic', 'l3', '&&　!', /&&|\|\||=\s*!\w/],
  ['static', 'l3', 'static bool last = HIGH;', /\bstatic\b/],
  ['mod', 'l3', 'p = (p + 1) % 768;', /%\s*\d/],
  ['map', 'l3', 'map(knob, 0, 1023, 0, 767)', /\bmap\s*\(/]
];

const NOTES = {"l0_blink":{
  "1":"<code>//</code> 後面是寫給人看的備註，電腦會略過。改備註不會改變燈的行為。",
  "2":"幫數字取名字：以後寫 <code>LED</code> 就代表 8 號腳。<code>int</code> 是整數，<code>const</code> 是固定不變，<code>;</code> 表示這句結束。",
  "4":"<code>setup</code>：通電或按 RESET 後<b>只做一次</b>，用來做準備。<code>{</code> 是這一組的開頭。",
  "5":"把 8 號腳設成 <code>OUTPUT</code>（往外送電）。大小寫要一樣，寫成 <code>pinmode</code> 會出錯。",
  "6":"<code>LED_BUILTIN</code> 是板子上標 <b>L</b> 的小燈（13 號腳），也設成輸出。",
  "7":"打開和電腦的通訊，速度 9600。",
  "8":"傳一句話給電腦並換行。按 IDE 右上角的放大鏡圖示可以看到。",
  "9":"<code>}</code>：<code>setup</code> 到這裡結束。",
  "11":"<code>loop</code>：裡面的指令做完就<b>從頭再來</b>，直到斷電。",
  "12":"8 號腳送出 5V，外接的燈<b>亮</b>。",
  "13":"板上的 L 燈也亮。外接燈沒亮但 L 燈有閃，代表問題在接線。",
  "14":"停 500 毫秒（0.5 秒），這段時間燈一直亮著。",
  "15":"8 號腳變成 0V，燈<b>暗</b>。",
  "16":"L 燈也暗。",
  "17":"暗 0.5 秒。拿掉這行，燈一關馬上又開，看起來像一直亮。",
  "18":"<code>}</code>：<code>loop</code> 結束，回到第 11 行再做一次。"},
"l1_traffic":{
  "1":"備註：這支程式的名稱。",
  "2":"一行取三個名字：紅燈接 10、黃燈接 9、綠燈接 8。",
  "3":"按鈕接 2 號腳，蜂鳴器接 6 號腳。",
  "4":"<code>bool</code> 只有 <code>true</code>、<code>false</code> 兩種值。像一面旗子：「有人按過嗎？」一開始沒有。",
  "6":"自己做一個指令 <code>light(紅, 黃, 綠)</code>。<code>r</code>、<code>y</code>、<code>g</code> 是使用時才給的值。",
  "7":"紅燈照 <code>r</code> 亮或暗。",
  "8":"黃燈照 <code>y</code>。",
  "9":"綠燈照 <code>g</code>。",
  "10":"<code>light</code> 到這裡結束。",
  "12":"備註：為什麼不用 <code>delay</code>——停住的時候沒人看按鈕。",
  "13":"自己做的「邊等邊看按鈕」，<code>ms</code> 是要等幾毫秒。<code>unsigned long</code> 能放很大的正整數。",
  "14":"<code>millis()</code> 是開機到現在的毫秒數，先記下開始時刻。",
  "15":"經過的時間還不到 <code>ms</code>，就一直重複大括號裡的事。",
  "16":"按鈕讀到 <code>LOW</code>（按下）就舉旗。<code>==</code> 是比較，<code>=</code> 是放進去。",
  "17":"<code>while</code> 結束。",
  "18":"<code>waitAndWatch</code> 結束。",
  "20":"準備區，只做一次。",
  "21":"紅燈腳設成輸出。",
  "22":"黃燈腳設成輸出。",
  "23":"綠燈腳設成輸出。",
  "24":"蜂鳴器腳設成輸出。",
  "25":"按鈕用內建的上拉電阻：<b>沒按是 HIGH，按下是 LOW</b>。",
  "26":"<code>setup</code> 結束。",
  "28":"主程式，一直重複。",
  "29":"只亮綠燈（紅暗、黃暗、綠亮）。",
  "30":"等 5 秒，同時看按鈕。",
  "31":"只亮黃燈。",
  "32":"等 2 秒。",
  "33":"只亮紅燈，行人可以走。",
  "34":"<b>如果</b>有人按過按鈕。",
  "35":"重複 8 次：<code>i</code> 從 0 數到 7，<code>i++</code> 是加 1。",
  "36":"蜂鳴器發聲：1000 Hz，持續 0.2 秒。",
  "37":"等 0.5 秒，嗶聲之間才分得開。",
  "38":"<code>for</code> 結束。",
  "39":"把旗子放下，下一輪才不會又嗶。",
  "40":"<b>否則</b>（沒人按）。",
  "41":"紅燈再停 3 秒。",
  "42":"<code>if</code> 結束。",
  "43":"<code>loop</code> 結束，回到開頭。"},
"l2_reaction":{
  "1":"備註：這支程式的名稱。",
  "2":"LED 接 8、按鈕接 2、蜂鳴器接 6。",
  "3":"一輪測 5 次。",
  "4":"<code>float</code> 可以存小數，用來累加每次的反應時間。",
  "5":"記錄做了幾次。",
  "7":"準備區，只做一次。",
  "8":"LED 腳設成輸出。",
  "9":"按鈕：沒按是 HIGH，按下是 LOW。",
  "10":"打開和電腦的通訊。",
  "11":"讀沒接東西的 A5 會得到雜訊，拿來當亂數起點，每次開機才不一樣。",
  "12":"在電腦上印出玩法。",
  "13":"<code>setup</code> 結束。",
  "15":"自己做的指令：等手放開。",
  "16":"還按著（LOW）就一直等。<code>{}</code> 是空的，代表什麼都不做。",
  "17":"再停 30 毫秒讓按鈕的抖動過去，免得按一次算兩次。",
  "18":"<code>waitRelease</code> 結束。",
  "20":"主程式，一直重複。",
  "21":"還沒按按鈕，就用 <code>return</code> 結束這一輪，回開頭再看。",
  "22":"按下了，先等手放開。",
  "23":"印出「準備……」。",
  "25":"抽一個 2000～5999 的隨機等待時間（毫秒）。",
  "26":"記下開始等的時刻。",
  "27":"時間還沒到，就一直檢查按鈕。",
  "28":"燈還沒亮就按了 ＝ 偷跑。",
  "29":"印出提醒。",
  "30":"發出低音（200 Hz，0.4 秒）。",
  "31":"等手放開。",
  "32":"這次不算，回 <code>loop</code> 開頭。",
  "33":"<code>if</code> 結束。",
  "34":"<code>while</code> 結束。",
  "36":"亮燈，這就是起跑訊號。",
  "37":"<code>micros()</code> 是微秒碼錶（百萬分之一秒），記下起點。",
  "38":"一直等到按鈕按下。",
  "39":"經過的微秒 ÷ 1000.0 ＝ 毫秒。寫 <code>1000.0</code> 才會算出小數。",
  "40":"關燈。",
  "41":"嗶一聲表示收到。",
  "43":"次數加 1（等於 <code>count = count + 1</code>）。",
  "44":"把這次時間加進總和（等於 <code>total = total + ms</code>）。",
  "45":"<code>print</code> 印完不換行。",
  "46":"接著印時間（小數 1 位），最後的 <code>println</code> 才換行。",
  "48":"做滿 5 次了嗎？",
  "49":"平均 ＝ 總和 ÷ 次數。",
  "50":"總和歸零，準備下一輪。",
  "51":"次數歸零。",
  "52":"<code>if</code> 結束。",
  "53":"等手放開，避免直接開始下一回合。",
  "54":"<code>loop</code> 結束。"},
"l3_rgb":{
  "1":"備註：這支程式的名稱。",
  "2":"紅接 9、綠接 10、藍接 11，都是有 <b>~</b> 記號、能調亮度的腳。",
  "3":"旋鈕接 A0，按鈕接 2。",
  "4":"你的 RGB 燈如果亮暗相反，把 <code>false</code> 改成 <code>true</code>。",
  "5":"記住是不是自動模式，一開始不是。",
  "7":"自己做的指令：給紅、綠、藍亮度（0～255）。",
  "8":"亮暗相反的模組，用 255 去減就反過來了。",
  "9":"<code>analogWrite</code> 設亮度：0 全暗、255 全亮。",
  "10":"設綠色亮度。",
  "11":"設藍色亮度。",
  "12":"<code>color</code> 結束。",
  "14":"備註：下面這個指令做什麼。",
  "15":"把位置 <code>p</code>（0～767）換成一種彩虹顏色。",
  "16":"<code>p</code> 小於 256：紅漸少、綠漸多。",
  "17":"否則小於 512：綠變藍。",
  "18":"其餘：藍變回紅。",
  "19":"<code>wheel</code> 結束。",
  "21":"準備區，只做一次。",
  "22":"三支燈腳設成輸出。一行可以寫好幾句，用 <code>;</code> 分開。",
  "23":"按鈕：沒按是 HIGH，按下是 LOW。",
  "24":"打開和電腦的通訊。",
  "25":"<code>setup</code> 結束。",
  "27":"主程式，一直重複。",
  "28":"<code>last</code> 記上一次的按鈕狀態。<code>static</code> 讓它下一輪還記得。",
  "29":"讀這一次的狀態。",
  "30":"上次沒按、這次按著 ＝ <b>剛按下</b>，模式反過來。<code>&amp;&amp;</code> 是而且，<code>!</code> 是相反。",
  "31":"這次的狀態留給下一輪當「上次」。",
  "33":"讀旋鈕，得到 0～1023。",
  "34":"現在是自動模式嗎？",
  "35":"顏色位置 <code>p</code>，<code>static</code> 讓它記住。",
  "36":"<code>p</code> 加 1；<code>%</code> 取餘數，到 768 就回到 0。",
  "37":"顯示這個顏色。",
  "38":"停一下。旋鈕數字越大停越久，變色越慢。",
  "39":"否則是手動模式。",
  "40":"<code>map</code> 把旋鈕的 0～1023 換成 0～767。",
  "41":"顯示這個顏色。",
  "42":"停 20 毫秒。",
  "43":"<code>if</code> 結束。",
  "44":"<code>loop</code> 結束。"}};
const SUMMARY = {
  l0: '整支在做：開燈 → 等 0.5 秒 → 關燈 → 等 0.5 秒，一直重複。',
  l1: '整支在做：綠燈 → 黃燈 → 紅燈一直輪；有人按過按鈕，紅燈時會嗶。',
  l2: '整支在做：按一下開始 → 隨機等待 → 燈亮計時 → 滿 5 次印平均。',
  l3: '整支在做：按鈕切換模式；手動時旋鈕選顏色，自動時旋鈕控制變色快慢。'
};
const TRY = {
  l0: '改改看：把兩個 <code>delay(500)</code> 改成 100 和 900，先猜燈會怎麼閃，再上傳。',
  l1: '改改看：把 <code>waitAndWatch(5000)</code> 改成 2000，哪個燈號變短了？',
  l2: '改改看：把 <code>ROUNDS = 5</code> 改成 3。',
  l3: '改改看：把 <code>map</code> 最後兩個數字改成 0、255，旋鈕能轉出哪些顏色？'
};

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// 全站共用的程式上色（顏色跟 Arduino IDE 類似）：填空、排順序、寫程式框、範例程式、課文小段程式都用這一套
const CTRL = new Set(['if', 'else', 'for', 'while', 'do', 'return', 'break', 'continue', 'switch', 'case', 'default']);
const TYPES = new Set(['void', 'int', 'long', 'unsigned', 'float', 'double', 'bool', 'boolean', 'byte', 'char', 'const', 'static', 'String', 'word']);
const CONSTS = new Set(['HIGH', 'LOW', 'OUTPUT', 'INPUT', 'INPUT_PULLUP', 'true', 'false', 'LED_BUILTIN', 'A0', 'A1', 'A2', 'A3', 'A4', 'A5', 'Serial']);
const HL = /(#\w+)|(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?)|\b(\d+(?:\.\d+)?[UL]*)\b|([A-Za-z_]\w*)/g;
function highlight(code, marks = []) {
  let out = '', last = 0, m;
  const gap = (a, b) => { let s = ''; for (let p = a; p < b; p++) { const ch = esc(code[p]); s += marks.includes(p) ? `<b class="br">${ch}</b>` : ch; } return s; };
  HL.lastIndex = 0;
  while ((m = HL.exec(code))) {
    out += gap(last, m.index);
    const w = m[0], e = esc(w);
    if (m[1]) out += `<i class="c-kw">${e}</i>`;
    else if (m[2]) out += `<i class="c-cm">${e}</i>`;
    else if (m[3]) out += `<i class="c-st">${e}</i>`;
    else if (m[4]) out += `<i class="c-nu">${e}</i>`;
    else if (CTRL.has(w)) out += `<i class="c-kw">${e}</i>`;
    else if (TYPES.has(w)) out += `<i class="c-ty">${e}</i>`;
    else if (CONSTS.has(w)) out += `<i class="c-co">${e}</i>`;
    else if (/^\s*\(/.test(code.slice(HL.lastIndex, HL.lastIndex + 8))) out += `<i class="c-fn">${e}</i>`;
    else out += e;
    last = HL.lastIndex;
  }
  return out + gap(last, code.length) + (code.endsWith('\n') || !code ? ' ' : '');
}
// 把頁面裡還沒上色的 <pre><code> 純文字程式上色
function paintAll(root) {
  (root || document).querySelectorAll('pre:not(.hl) > code:not(.hlc)').forEach(c => {
    c.classList.add('hlc');
    if (c.children.length) return;
    c.innerHTML = highlight(c.textContent).replace(/ $/, '');
  });
}
window.CODECOLOR = { highlight, HL, paintAll };
// 頁面換內容（切換課程、打開提示）時，自動把新出現的程式上色
let paintQueued = false;
new MutationObserver(() => {
  if (paintQueued) return;
  paintQueued = true;
  requestAnimationFrame(() => { paintQueued = false; paintAll(); });
}).observe(document.documentElement, { childList: true, subtree: true });

const no = id => id.replace(/^l/, '');
const rank = id => LESSONS.findIndex(l => l.id === id);
const hits = (text, full) => TERMS.filter(t => t[0] !== 'comment' && t[0] !== 'punct' && t[3].test(full ? text : text.replace(/\/\/.*$/gm, '')));
let pending = null;

// 有逐行說明的程式
function viewer(id, key) {
  const seen = new Set();
  const lines = SKETCHES[key].replace(/\r/g, '').replace(/\n+$/, '').split('\n').map((line, i) => {
    let marks = '', fresh = false;
    hits(line).forEach(t => {
      if (t[1] === id && !seen.has(t[0])) { seen.add(t[0]); fresh = true; marks += `<i id="code-${t[0]}"></i>`; }
    });
    const has = NOTES[key][i + 1];
    return `<span class="ln${fresh ? ' new' : ''}"${has ? ` tabindex="0" data-key="${key}" data-n="${i + 1}"` : ''}>${marks}${line ? highlight(line).replace(/ $/, '') : ' '}</span>`;
  }).join('');
  return `<div class="viewer" data-lesson="${id}">
    <div class="code"><div><span>${key}.ino</span><button type="button" data-copy="${key}">複製</button></div><pre><code>${lines}</code></pre></div>
    <aside class="side"><div class="tip" role="status">👈 滑鼠移到哪一行（手機點一下），這裡就說明那一行。<br><span class="dot"></span> 這一課的新寫法</div></aside></div>`;
}

function show(line) {
  const box = line.closest('.viewer'), tip = box.querySelector('.tip');
  const id = box.dataset.lesson, key = line.dataset.key, n = +line.dataset.n;
  box.querySelectorAll('.ln.on').forEach(x => x.classList.remove('on'));
  line.classList.add('on');
  // 這一行用到、前面課教過的寫法，給複習連結
  const src = SKETCHES[key].replace(/\r/g, '').split('\n')[n - 1];
  const old = hits(src).filter(t => rank(t[1]) < rank(id));
  tip.innerHTML = `<b>第 ${n} 行</b><p>${NOTES[key][n]}</p>${old.length ? `<p class="back">複習：${old.map(t => `<a href="#${t[1]}" data-code="code-${t[0]}" data-from="${id}">${esc(t[2])}（第${no(t[1])}課）</a>`).join('、')}</p>` : ''}`;
  const side = box.querySelector('.side');
  if (matchMedia('(min-width: 1000px)').matches) {
    side.appendChild(tip);
    tip.style.marginTop = Math.max(0, line.getBoundingClientRect().top - side.getBoundingClientRect().top - 12) + 'px';
  } else {
    tip.style.marginTop = '';
    line.after(tip);
  }
}

['mouseover', 'focusin', 'click'].forEach(type => document.addEventListener(type, e => {
  const line = e.target.closest && e.target.closest('.ln[data-key]');
  if (line && !line.classList.contains('on')) show(line);
}));

return {
  render(id, sketches, explain, codeBlock) {
    if (SUMMARY[id]) {
      return `<p>${SUMMARY[id]}</p>${sketches.map(k => viewer(id, k)).join('')}<p class="note">${TRY[id]}</p>`;
    }
    const src = sketches.map(k => SKETCHES[k] || '').join('\n');
    const old = hits(src).filter(t => rank(t[1]) < rank(id));
    return `${sketches.map(codeBlock).join('')}<div class="tbl"><table><tr><th>關鍵寫法</th><th>白話意思</th></tr>${explain.map(([c, d]) => `<tr><td><code>${esc(c)}</code></td><td>${d}</td></tr>`).join('')}</table></div>${old.length ? `<details><summary>🔁 前面學過的寫法（忘了就點回去看）</summary><p class="review">${old.map(t => `<a href="#${t[1]}" data-code="code-${t[0]}" data-from="${id}"><code>${esc(t[2])}</code><small>第${no(t[1])}課</small></a>`).join('')}</p></details>` : ''}`;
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
    for (let d = el.closest('details'); d; d = d.parentElement.closest('details')) d.open = true;   // 收起來的完整範例先打開
    const line = el.closest('.ln');
    if (!line) {
      el.scrollIntoView({ block: 'start' });
      if (/^con-/.test(target)) {                      // 概念卡片：閃一下並給「回到本課」
        el.classList.add('flash');
        if (from) el.insertAdjacentHTML('beforeend', `<p><a class="btn primary" href="#${from}" data-code="s2">← 回到第${no(from)}課</a></p>`);
      }
      return;
    }
    line.scrollIntoView({ block: 'center' });
    line.classList.remove('on');
    show(line);
    if (from && from !== line.closest('.viewer').dataset.lesson) {
      line.closest('.viewer').querySelector('.tip').insertAdjacentHTML('beforeend', `<p><a class="btn primary" href="#${from}" data-code="s5">← 回到第${no(from)}課</a></p>`);
    }
  }
};
})();
