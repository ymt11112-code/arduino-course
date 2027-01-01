// 自己寫程式：一關一關把程式拼出來（填空 → 排順序 → 照中文步驟自己寫）
// 每關：先用中文想 → 動手 → 檢查 → 複製貼到 IDE 上傳 → 看板子。提示一次給一點。
window.PRACTICE = (() => {
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const KIND = { blank: ['填空', '★'], order: ['排順序', '★★'], write: ['自己寫', '★★★'] };

/* ---------- 各課關卡 ---------- */
const DATA = {
l0: {
  habits: true,
  levels: [
    {
      kind: 'blank', title: '讓燈一直亮',
      goal: '外接的 LED 一直亮著。',
      think: ['告訴板子：LED 接在 8 號孔', '開機時說一次：8 號孔是用來「送電出去」的', '然後一直做：送電給 8 號孔'],
      learn: () => [pill('l0', 'code-var', '幫腳位取名字', 'l0'), pill('l0', 'code-pinmode', 'pinMode', 'l0'), pill('l0', 'code-dwrite', 'digitalWrite', 'l0')],
      code: `const int LED = {{8}};       // LED 接在幾號孔？

void setup() {
  pinMode(LED, {{OUTPUT}});  // 這支腳要「輸出」電
}

void loop() {
  digitalWrite(LED, {{HIGH}}); // 送 5V 出去
}`,
      hints: ['看接線圖：LED 那條線接在 Arduino 的哪個數字？', '「輸出」的英文是 OUTPUT，要全部大寫。Arduino 會分大小寫。', '送電（5V）叫 HIGH，不送電叫 LOW。'],
      see: ['外接 LED 一直亮，不會閃。'],
      play: ['把 HIGH 改成 LOW，再上傳一次。燈會怎樣？']
    },
    {
      kind: 'order', title: '讓燈閃',
      goal: 'LED 亮 0.5 秒、暗 0.5 秒，一直重複。',
      think: ['亮', '等一下', '暗', '等一下', '（loop 做完會自己從頭再來）'],
      learn: () => [pill('l0', 'code-delay', 'delay', 'l0'), pill('l0', 'code-loop', 'loop 會一直重複', 'l0')],
      head: `const int LED = 8;

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {`,
      lines: ['  digitalWrite(LED, HIGH);', '  delay(500);', '  digitalWrite(LED, LOW);', '  delay(500);'],
      alts: [['  digitalWrite(LED, LOW);', '  delay(500);', '  digitalWrite(LED, HIGH);', '  delay(500);']],
      tail: '}',
      hints: ['loop 裡的東西做完，會馬上從第一行再做一次。', '如果「暗」之後沒有等，下一瞬間又亮了，眼睛來不及看到暗。', '順序是：亮 → 等 → 暗 → 等。'],
      see: ['LED 一秒閃一次（亮半秒、暗半秒）。'],
      play: ['把最後一個 delay(500) 刪掉再上傳，燈看起來會怎樣？想想為什麼。', '把兩個 500 改成 100，會變快還是變慢？']
    },
    {
      kind: 'write', title: '心跳燈：撲通、撲通、休息',
      goal: '燈像心跳一樣：快閃兩下，休息 1 秒，再快閃兩下……',
      think: ['亮 0.1 秒', '暗 0.1 秒', '再亮 0.1 秒', '暗 1 秒（休息）'],
      fade: false,
      learn: () => [pill('l0', 'code-delay', 'delay 的單位是毫秒', 'l0')],
      starter: `const int LED = 8;

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {
  // 1. 亮 0.1 秒

  // 2. 暗 0.1 秒

  // 3. 再亮 0.1 秒

  // 4. 暗 1 秒（休息）

}`,
      tests: [
        [/digitalWrite\s*\(\s*LED\s*,\s*HIGH\s*\)/g, 2, '有亮兩次', '要亮兩次：需要兩行 digitalWrite(LED, HIGH);'],
        [/digitalWrite\s*\(\s*LED\s*,\s*LOW\s*\)/g, 2, '有暗兩次', '要暗兩次：需要兩行 digitalWrite(LED, LOW);'],
        [/delay\s*\(\s*100\s*\)/g, 3, '0.1 秒寫成 delay(100)', '0.1 秒要寫 delay(100)，前三步都要等 0.1 秒'],
        [/delay\s*\(\s*1000\s*\)/g, 1, '休息 1 秒寫成 delay(1000)', '最後休息 1 秒：delay(1000);']
      ],
      hints: ['每一句中文，都變成兩行程式：一行 digitalWrite、一行 delay。', '0.1 秒＝100 毫秒，所以寫 delay(100)。1 秒寫 delay(1000)。', '第 1 句就是：\ndigitalWrite(LED, HIGH);\ndelay(100);\n其他三句照樣改。'],
      answer: `const int LED = 8;

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {
  digitalWrite(LED, HIGH);   // 1. 亮 0.1 秒
  delay(100);
  digitalWrite(LED, LOW);    // 2. 暗 0.1 秒
  delay(100);
  digitalWrite(LED, HIGH);   // 3. 再亮 0.1 秒
  delay(100);
  digitalWrite(LED, LOW);    // 4. 暗 1 秒
  delay(1000);
}`,
      see: ['燈「撲通、撲通」快閃兩下，然後停 1 秒。'],
      play: ['改成你自己的節奏，例如摩斯密碼 SOS（短短短、長長長、短短短）。']
    },
    {
      kind: 'write', title: '讓板子對電腦說話',
      goal: '序列埠監控視窗出現「開始囉」，之後燈每亮一次印「亮」、每暗一次印「暗」。',
      think: ['setup 裡：打開序列埠（速度 9600）', 'setup 裡：印出「開始囉」', '燈亮之後：印「亮」', '燈暗之後：印「暗」'],
      learn: () => [pill('l0', 'code-sbegin', 'Serial.begin', 'l0'), pill('l0', 'code-println', 'Serial.println', 'l0')],
      starter: `const int LED = 8;

void setup() {
  pinMode(LED, OUTPUT);
  // 1. 打開序列埠，速度 9600

  // 2. 印出一行字：開始囉

}

void loop() {
  digitalWrite(LED, HIGH);
  // 3. 印出：亮

  delay(500);
  digitalWrite(LED, LOW);
  // 4. 印出：暗

  delay(500);
}`,
      tests: [
        [/Serial\.begin\s*\(\s*9600\s*\)/g, 1, '有打開序列埠', '要先 Serial.begin(9600); 才能印字'],
        [/Serial\.println\s*\(\s*"[^"]*"\s*\)/g, 3, '有印出三種字', '要用 Serial.println("文字"); 印三次（開始囉、亮、暗），文字要用英文雙引號 " " 包起來']
      ],
      hints: ['打開序列埠：Serial.begin(9600);（S 大寫）', '印一行字：Serial.println("開始囉");，引號要用英文的 " "。', '第 3 步：Serial.println("亮");，第 4 步照樣寫「暗」。'],
      answer: `const int LED = 8;

void setup() {
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
  Serial.println("開始囉");
}

void loop() {
  digitalWrite(LED, HIGH);
  Serial.println("亮");
  delay(500);
  digitalWrite(LED, LOW);
  Serial.println("暗");
  delay(500);
}`,
      see: ['按 IDE 右上角的放大鏡打開「序列埠監控視窗」，右下角選 9600。', '先看到「開始囉」，接著「亮」「暗」交替出現，和燈同步。'],
      play: ['把 println 改成 print，畫面會變成什麼樣？（提示：差在「換不換行」）']
    }
  ]
},

l1: {
  levels: [
    {
      kind: 'write', title: '紅綠燈（先用 delay 做）',
      goal: '綠燈 5 秒 → 黃燈 2 秒 → 紅燈 3 秒，一直循環。',
      think: ['綠燈亮、黃紅關，等 5 秒', '黃燈亮、其他關，等 2 秒', '紅燈亮、其他關，等 3 秒'],
      learn: () => [pill('l0', 'code-dwrite', 'digitalWrite', 'l1'), pill('l0', 'code-delay', 'delay', 'l1')],
      starter: `const int RED = 10, YELLOW = 9, GREEN = 8;

void setup() {
  pinMode(RED, OUTPUT);
  pinMode(YELLOW, OUTPUT);
  pinMode(GREEN, OUTPUT);
}

void loop() {
  // 1. 綠燈亮、黃燈和紅燈關，等 5 秒

  // 2. 黃燈亮、其他關，等 2 秒

  // 3. 紅燈亮、其他關，等 3 秒

}`,
      tests: [
        [/digitalWrite\s*\(\s*GREEN\s*,\s*HIGH\s*\)/g, 1, '綠燈有亮', '少了讓綠燈亮的 digitalWrite(GREEN, HIGH);'],
        [/digitalWrite\s*\(\s*YELLOW\s*,\s*HIGH\s*\)/g, 1, '黃燈有亮', '少了讓黃燈亮的 digitalWrite(YELLOW, HIGH);'],
        [/digitalWrite\s*\(\s*RED\s*,\s*HIGH\s*\)/g, 1, '紅燈有亮', '少了讓紅燈亮的 digitalWrite(RED, HIGH);'],
        [/digitalWrite\s*\(\s*(RED|YELLOW|GREEN)\s*,\s*LOW\s*\)/g, 6, '每一步都有關掉另外兩顆', '每一步都要把另外兩顆關掉，三步共 6 個 LOW'],
        [/delay\s*\(\s*5000\s*\)/g, 1, '綠燈等 5 秒', '綠燈等 5 秒：delay(5000);'],
        [/delay\s*\(\s*2000\s*\)/g, 1, '黃燈等 2 秒', '黃燈等 2 秒：delay(2000);'],
        [/delay\s*\(\s*3000\s*\)/g, 1, '紅燈等 3 秒', '紅燈等 3 秒：delay(3000);']
      ],
      hints: ['每一步寫 4 行：3 行 digitalWrite 決定三顆燈，1 行 delay。', '第 1 步：\ndigitalWrite(GREEN, HIGH);\ndigitalWrite(YELLOW, LOW);\ndigitalWrite(RED, LOW);\ndelay(5000);', '第 2、3 步：把第 1 步複製兩份，只改「哪一顆是 HIGH」和等幾秒。'],
      answer: `const int RED = 10, YELLOW = 9, GREEN = 8;

void setup() {
  pinMode(RED, OUTPUT);
  pinMode(YELLOW, OUTPUT);
  pinMode(GREEN, OUTPUT);
}

void loop() {
  digitalWrite(GREEN, HIGH);   // 1. 綠燈 5 秒
  digitalWrite(YELLOW, LOW);
  digitalWrite(RED, LOW);
  delay(5000);
  digitalWrite(GREEN, LOW);    // 2. 黃燈 2 秒
  digitalWrite(YELLOW, HIGH);
  digitalWrite(RED, LOW);
  delay(2000);
  digitalWrite(GREEN, LOW);    // 3. 紅燈 3 秒
  digitalWrite(YELLOW, LOW);
  digitalWrite(RED, HIGH);
  delay(3000);
}`,
      see: ['綠 → 黃 → 紅輪流亮，同一時間只亮一顆。'],
      play: ['只寫 HIGH、不寫 LOW 會怎樣？上傳看看（燈會越亮越多）。']
    },
    {
      kind: 'blank', title: '自己做一個指令：light()',
      goal: '燈號和上一關一樣，但 loop 變得很短。',
      think: ['三行 digitalWrite 一直重複出現 → 打包成一個新指令', '新指令收三個值：紅、黃、綠各要不要亮', 'loop 裡一行就能設定三顆燈'],
      learn: () => [pill('l1', 'con-l1-2', '函式＝自己做的指令', 'l1'), pill('l1', 'code-func', '函式寫法', 'l1')],
      code: `const int RED = 10, YELLOW = 9, GREEN = 8;

void {{light}}(int r, int y, int g) {   // 新指令的名字
  digitalWrite(RED, {{r}});
  digitalWrite(YELLOW, {{y}});
  digitalWrite(GREEN, {{g}});
}

void setup() {
  pinMode(RED, OUTPUT);
  pinMode(YELLOW, OUTPUT);
  pinMode(GREEN, OUTPUT);
}

void loop() {
  light(LOW, LOW, {{HIGH}});            // 綠燈
  delay(5000);
  light(LOW, {{HIGH}}, LOW);            // 黃燈
  delay(2000);
  light({{HIGH}}, {{LOW}}, {{LOW}});    // 紅燈
  delay(3000);
}`,
      hints: ['第一個空格是新指令的名字：往下看，loop 裡用的是什麼名字？', 'r、y、g 是「收進來的值」。紅燈（RED）那行就填 r。', 'light(紅, 黃, 綠)：要綠燈亮，就是 light(LOW, LOW, HIGH)。'],
      see: ['燈號和第 1 關一模一樣。程式變短，但做的事一樣。'],
      play: ['加一個「全部熄滅 1 秒」的步驟：light(LOW, LOW, LOW); delay(1000);']
    },
    {
      kind: 'blank', title: '按鈕按下，就嗶一聲',
      goal: '按住按鈕時，蜂鳴器嗶嗶叫；放開就安靜。',
      think: ['開機時：按鈕那支腳用「內建彈簧」模式', '一直檢查：按鈕被按下了嗎？', '有按 → 嗶一聲'],
      learn: () => [pill('l1', 'con-l1-3', '按鈕和彈簧', 'l1'), pill('l1', 'code-if', 'if', 'l1'), pill('l1', 'code-tone', 'tone', 'l1')],
      code: `const int BTN = 2, BUZZ = 6;

void setup() {
  pinMode(BUZZ, OUTPUT);
  pinMode(BTN, {{INPUT_PULLUP}});       // 按鈕：用內建的彈簧（上拉）
}

void loop() {
  if (digitalRead(BTN) == {{LOW}}) {    // 按下去時讀到什麼？
    tone(BUZZ, {{re:^[1-9][0-9][0-9][0-9]?$||1000}}, 200);   // 頻率（Hz），試 1000
    delay(300);
  }
}`,
      hints: ['按鈕一腳接 2 號、一腳接 GND，要用內建彈簧：INPUT_PULLUP。', '彈簧比喻：沒按＝被拉到天花板（HIGH）；按下＝碰到地板（LOW）。', 'tone(腳位, 頻率, 時間)：頻率填 1000 就是每秒振動 1000 次。'],
      see: ['按住按鈕：嗶、嗶、嗶。放開：安靜。'],
      play: ['把頻率改成 500 和 2000，聲音有什麼不同？', '把 == LOW 改成 == HIGH，會變成什麼情況？']
    },
    {
      kind: 'write', title: '紅燈時，有人按過就嗶 8 下',
      goal: '綠燈或黃燈時按一下按鈕，等到紅燈會嗶 8 聲提醒行人；沒人按就照常。',
      think: ['問題：用 delay(5000) 的 5 秒裡，板子完全不看按鈕 → 改用 waitAndWatch(5000)，邊等邊看', '按過的事要「記住」：walkRequest 從 false 變成 true（工具已經幫你做好）', '到紅燈才問：剛剛有人按嗎？有 → 嗶 8 下並忘掉；沒有 → 照常等 3 秒'],
      fade: true,
      learn: () => [pill('l1', 'con-l1-4', '邊等邊看（millis）', 'l1'), pill('l1', 'code-bool', '用 true/false 記住', 'l1'), pill('l1', 'code-for', 'for 重複幾次', 'l1')],
      starter: `const int RED = 10, YELLOW = 9, GREEN = 8;
const int BTN = 2, BUZZ = 6;
bool walkRequest = false;      // 有沒有人按過？一開始：沒有

void light(int r, int y, int g) {
  digitalWrite(RED, r);
  digitalWrite(YELLOW, y);
  digitalWrite(GREEN, g);
}

// 這個工具已經寫好：等 ms 毫秒，等的時候一直看按鈕，按過就記住
void waitAndWatch(unsigned long ms) {
  unsigned long start = millis();
  while (millis() - start < ms) {
    if (digitalRead(BTN) == LOW) walkRequest = true;
  }
}

void setup() {
  pinMode(RED, OUTPUT);
  pinMode(YELLOW, OUTPUT);
  pinMode(GREEN, OUTPUT);
  pinMode(BUZZ, OUTPUT);
  pinMode(BTN, INPUT_PULLUP);
}

void loop() {
  // 1. 綠燈，邊等 5 秒邊看按鈕

  // 2. 黃燈，邊等 2 秒邊看按鈕

  // 3. 紅燈

  // 4. 如果有人按過：
  //      用 for 重複 8 次，每一次：tone(BUZZ, 1000, 200) 響 0.2 秒，再 delay(500)
  //      8 下都嗶完（for 的 } 後面），把 walkRequest 改回 false
  //    否則（沒人按過）：邊等 3 秒邊看按鈕

}`,
      tests: [
        [/waitAndWatch\s*\(\s*5000\s*\)/g, 1, '綠燈用 waitAndWatch(5000)', '綠燈要用 waitAndWatch(5000);（不是 delay）'],
        [/waitAndWatch\s*\(\s*2000\s*\)/g, 1, '黃燈用 waitAndWatch(2000)', '黃燈要用 waitAndWatch(2000);'],
        [/light\s*\(\s*HIGH\s*,\s*LOW\s*,\s*LOW\s*\)/g, 1, '有切到紅燈', '紅燈：light(HIGH, LOW, LOW);'],
        [/if\s*\(\s*walkRequest(\s*==\s*true)?\s*\)/g, 1, '有問「剛剛有人按嗎」', '用 if (walkRequest) { … } 問有沒有人按過'],
        [c => /for\s*\(\s*int\s+(\w+)\s*=\s*0\s*;\s*\1\s*<\s*8\s*;|for\s*\(\s*int\s+(\w+)\s*=\s*1\s*;\s*\2\s*<=\s*8\s*;/.test(inside(c, WALK_IF)), 0, 'if 裡面用 for 重複 8 次', '嗶 8 下的 for 要寫在 if (walkRequest) { } 的大括號裡面，寫成 for (int i = 0; i < 8; i++) { … }（i 前面要有 int）'],
        [c => /tone\s*\(\s*BUZZ\s*,\s*\d+\s*,\s*200\s*\)/.test(inside(inside(c, WALK_IF), /for\s*\(/)), 0, 'for 裡面每次響 0.2 秒', 'for 的 { } 裡面要有 tone(BUZZ, 1000, 200);。tone(腳位, 音高, 響多久)：第 2 個數字是音高（1000），第 3 個才是響幾毫秒（200）'],
        [c => /delay\s*\(\s*500\s*\)/.test(inside(inside(c, WALK_IF), /for\s*\(/)), 0, 'for 裡面每響一下有停 0.5 秒', 'for 的 { } 裡面，tone 後面要加 delay(500);。tone 不會停下來等，沒有 delay 的話 8 聲會黏成一聲'],
        [c => /walkRequest\s*=\s*false/.test(inside(c, WALK_IF)), 0, '嗶完有「忘掉」', '在 if 的大括號裡、for 的 } 後面加 walkRequest = false;，不然之後每次紅燈都會嗶'],
        [c => !/\belse\b/.test(inside(c, WALK_IF)) && /waitAndWatch\s*\(\s*3000\s*\)/.test(inside(c, /\}\s*else\b/)), 0, '沒人按時有照常等 3 秒', '先用 } 把 if 那段關起來，再寫 else { waitAndWatch(3000); }']
      ],
      hints: ['第 1 步只要兩行：\nlight(LOW, LOW, HIGH);\nwaitAndWatch(5000);', '第 4 步的骨架：\nif (walkRequest) {\n  ……嗶 8 下……\n  walkRequest = false;\n} else {\n  waitAndWatch(3000);\n}', '嗶 8 下：\nfor (int i = 0; i < 8; i++) {\n  tone(BUZZ, 1000, 200);\n  delay(500);\n}'],
      answer: `const int RED = 10, YELLOW = 9, GREEN = 8;
const int BTN = 2, BUZZ = 6;
bool walkRequest = false;

void light(int r, int y, int g) {
  digitalWrite(RED, r);
  digitalWrite(YELLOW, y);
  digitalWrite(GREEN, g);
}

void waitAndWatch(unsigned long ms) {
  unsigned long start = millis();
  while (millis() - start < ms) {
    if (digitalRead(BTN) == LOW) walkRequest = true;
  }
}

void setup() {
  pinMode(RED, OUTPUT);
  pinMode(YELLOW, OUTPUT);
  pinMode(GREEN, OUTPUT);
  pinMode(BUZZ, OUTPUT);
  pinMode(BTN, INPUT_PULLUP);
}

void loop() {
  light(LOW, LOW, HIGH);          // 1. 綠燈
  waitAndWatch(5000);
  light(LOW, HIGH, LOW);          // 2. 黃燈
  waitAndWatch(2000);
  light(HIGH, LOW, LOW);          // 3. 紅燈
  if (walkRequest) {              // 4. 有人按過
    for (int i = 0; i < 8; i++) {
      tone(BUZZ, 1000, 200);
      delay(500);
    }
    walkRequest = false;
  } else {
    waitAndWatch(3000);
  }
}`,
      see: ['不按：綠 5 秒 → 黃 2 秒 → 紅 3 秒。', '綠燈時按一下：到紅燈會嗶 8 聲，下一輪沒按就不再嗶。'],
      play: ['故意把 waitAndWatch(5000) 換回 delay(5000)，綠燈時按按鈕，到紅燈有嗶嗎？這就是需要「邊等邊看」的原因，記進學習歷程。']
    },
    {
      kind: 'write', title: '綠燈要結束前，閃 3 下',
      goal: '綠燈亮完 5 秒後，先閃 3 下（暗 0.3 秒、亮 0.3 秒），再變黃燈。',
      think: ['重複 3 次：', '　綠燈暗，等 0.3 秒', '　綠燈亮，等 0.3 秒'],
      fade: true,
      intro: '如果你之前已經做過這一題，這次試著<b>不看任何地方</b>，自己從頭寫一遍。能自己寫出來，才是真的會了。',
      learn: () => [pill('l1', 'code-for', 'for 重複幾次', 'l1')],
      starter: `const int RED = 10, YELLOW = 9, GREEN = 8;

void light(int r, int y, int g) {
  digitalWrite(RED, r);
  digitalWrite(YELLOW, y);
  digitalWrite(GREEN, g);
}

void setup() {
  pinMode(RED, OUTPUT);
  pinMode(YELLOW, OUTPUT);
  pinMode(GREEN, OUTPUT);
}

void loop() {
  light(LOW, LOW, HIGH);
  delay(5000);
  // 綠燈要結束了：閃 3 下（暗 0.3 秒、亮 0.3 秒）

  light(LOW, HIGH, LOW);
  delay(2000);
  light(HIGH, LOW, LOW);
  delay(3000);
}`,
      tests: [
        [/for\s*\(\s*int\s+\w+\s*=\s*0\s*;\s*\w+\s*<\s*3\s*;/g, 1, '用 for 重複 3 次', '用 for (int i = 0; i < 3; i++) 重複 3 次'],
        [c => /digitalWrite\s*\(\s*GREEN\s*,\s*LOW\s*\)|light\s*\(\s*LOW\s*,\s*LOW\s*,\s*LOW\s*\)/.test(inside(c, /for\s*\(/)), 0, '迴圈裡有讓綠燈暗', 'for 的 { } 裡面要讓綠燈暗：digitalWrite(GREEN, LOW); 或 light(LOW, LOW, LOW);'],
        [c => /digitalWrite\s*\(\s*GREEN\s*,\s*HIGH\s*\)|light\s*\(\s*LOW\s*,\s*LOW\s*,\s*HIGH\s*\)/.test(inside(c, /for\s*\(/)), 0, '迴圈裡有讓綠燈亮', 'for 的 { } 裡面要讓綠燈再亮：digitalWrite(GREEN, HIGH); 或 light(LOW, LOW, HIGH);'],
        [c => (inside(c, /for\s*\(/).match(/delay\s*\(\s*300\s*\)/g) || []).length >= 2, 0, '暗、亮各等 0.3 秒', 'for 的 { } 裡面，暗和亮之後都要 delay(300);（共 2 個）']
      ],
      hints: ['「重複 3 次」就是 for (int i = 0; i < 3; i++) { … }', '大括號裡放 4 行：暗、等、亮、等。', 'for (int i = 0; i < 3; i++) {\n  light(LOW, LOW, LOW);\n  delay(300);\n  light(LOW, LOW, HIGH);\n  delay(300);\n}'],
      answer: `const int RED = 10, YELLOW = 9, GREEN = 8;

void light(int r, int y, int g) {
  digitalWrite(RED, r);
  digitalWrite(YELLOW, y);
  digitalWrite(GREEN, g);
}

void setup() {
  pinMode(RED, OUTPUT);
  pinMode(YELLOW, OUTPUT);
  pinMode(GREEN, OUTPUT);
}

void loop() {
  light(LOW, LOW, HIGH);
  delay(5000);
  for (int i = 0; i < 3; i++) {   // 閃 3 下
    light(LOW, LOW, LOW);
    delay(300);
    light(LOW, LOW, HIGH);
    delay(300);
  }
  light(LOW, HIGH, LOW);
  delay(2000);
  light(HIGH, LOW, LOW);
  delay(3000);
}`,
      see: ['綠燈亮 5 秒，閃 3 下，再變黃燈。'],
      play: ['把這段閃燈放進第 4 關有按鈕的版本裡（提示：閃燈時用 waitAndWatch(300) 取代 delay(300)，按鈕才不會漏掉）。']
    }
  ]
},

l2: {
  levels: [
    {
      kind: 'blank', title: '等你按按鈕',
      goal: '燈亮後，板子原地等你按；一按就熄燈，序列埠印出「按到了！」。',
      think: ['燈亮，印「快按！」', '還沒按（HIGH）就一直原地等', '按到了：燈熄、印「按到了！」', '休息 2 秒再來'],
      learn: () => [pill('l1', 'code-while', 'while 一直等', 'l2'), pill('l1', 'con-l1-3', '按下是 LOW', 'l2')],
      code: `const int LED = 8, BTN = 2;

void setup() {
  pinMode(LED, OUTPUT);
  pinMode(BTN, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  digitalWrite(LED, HIGH);
  Serial.println("燈亮了，快按！");
  while (digitalRead(BTN) == {{HIGH}}) {}   // 還沒按，就原地等
  digitalWrite(LED, {{LOW}});
  Serial.println("按到了！");
  delay({{2000}});                         // 休息 2 秒
}`,
      hints: ['沒按的時候，INPUT_PULLUP 讀到的是 HIGH。所以「還沒按就等」＝ while (讀到 HIGH)。', '按到了要熄燈：LOW。', '2 秒＝2000 毫秒。'],
      see: ['開監控視窗（9600）：燈亮 → 你按 → 燈熄、印「按到了！」→ 2 秒後再亮。'],
      play: ['while 後面的 {} 是「什麼都不做」。想一想：板子在這行等的時候，CPU 在忙什麼？']
    },
    {
      kind: 'blank', title: '量出你多快按到',
      goal: '燈亮的那一刻開始計時，按到時印出「反應時間：??? ms」。',
      think: ['燈亮，記下「現在幾點」', '原地等你按', '按到時：現在時間 減掉 剛才記的時間 ＝ 花了多久', '印出來'],
      learn: () => [pill('l1', 'con-l1-4', 'millis 像看時鐘', 'l2'), pill('l1', 'code-millis', 'millis', 'l2')],
      code: `const int LED = 8, BTN = 2;

void setup() {
  pinMode(LED, OUTPUT);
  pinMode(BTN, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  delay(2000);
  digitalWrite(LED, HIGH);
  unsigned long start = {{millis}}();        // 記下燈亮的時刻
  while (digitalRead(BTN) == HIGH) {}
  unsigned long t = millis() - {{start}};    // 現在 減 剛才 ＝ 花了多久
  digitalWrite(LED, LOW);
  Serial.print("反應時間：");
  Serial.print({{t}});
  Serial.println(" ms");
}`,
      hints: ['讀「板子開機到現在幾毫秒」的指令是 millis()。', '剛才記下的時間存在哪個變數？往上看一行。', '要印的是算出來的反應時間，它叫什麼名字？'],
      see: ['每次燈亮你去按，監控視窗印出 200～400 ms 左右的數字。'],
      play: ['你會發現：每次都等剛好 2 秒，可以「算準時間」偷按。下一關來解決。']
    },
    {
      kind: 'write', title: '不讓人猜到：隨機等 2～6 秒',
      goal: '燈亮前等待的時間每次都不一樣。',
      think: ['把「固定等 2 秒」改成「等一個 2～6 秒的隨機時間」', '（加分）開機時撒一把「亂數種子」，每次開機順序都不同'],
      fade: true,
      learn: () => [pill('l2', 'code-random', 'random', 'l2')],
      starter: `const int LED = 8, BTN = 2;

void setup() {
  pinMode(LED, OUTPUT);
  pinMode(BTN, INPUT_PULLUP);
  Serial.begin(9600);
  // （加分）讓每次開機的亂數都不一樣

}

void loop() {
  // 把固定的等 2 秒，改成隨機等 2～6 秒
  delay(2000);
  digitalWrite(LED, HIGH);
  unsigned long start = millis();
  while (digitalRead(BTN) == HIGH) {}
  unsigned long t = millis() - start;
  digitalWrite(LED, LOW);
  Serial.print("反應時間：");
  Serial.print(t);
  Serial.println(" ms");
}`,
      tests: [
        [/random\s*\(\s*2000\s*,\s*600[01]\s*\)/g, 1, '有用 random(2000, 6000)', '用 random(2000, 6000) 產生 2～6 秒的隨機數'],
        [/delay\s*\(\s*2000\s*\)/g, -1, '固定的 delay(2000) 已經換掉', '原本的 delay(2000); 要換掉（或刪掉）']
      ],
      hints: ['random(2000, 6000) 會給你 2000～5999 之間的一個整數。', '直接放進 delay 的括號：delay(random(2000, 6000));', '加分：setup 裡加 randomSeed(analogRead(A5));（A5 空著，讀到的雜訊每次都不同）'],
      answer: `const int LED = 8, BTN = 2;

void setup() {
  pinMode(LED, OUTPUT);
  pinMode(BTN, INPUT_PULLUP);
  Serial.begin(9600);
  randomSeed(analogRead(A5));
}

void loop() {
  delay(random(2000, 6000));      // 隨機等 2～6 秒
  digitalWrite(LED, HIGH);
  unsigned long start = millis();
  while (digitalRead(BTN) == HIGH) {}
  unsigned long t = millis() - start;
  digitalWrite(LED, LOW);
  Serial.print("反應時間：");
  Serial.print(t);
  Serial.println(" ms");
}`,
      see: ['每次燈亮前等的時間不一樣，猜不到。'],
      play: ['不加 randomSeed，拔掉 USB 重插幾次，記下前三次等待的感覺：是不是每次開機都一樣？']
    },
    {
      kind: 'write', title: '算 5 次的平均',
      goal: '每做完 5 次，印出「平均：??? ms」，然後重新算。',
      think: ['準備兩個「盒子」：count 記第幾次、total 記加總', '每量到一次：count 加 1，total 加上這次的時間', '如果 count 到 5 了：印出 total ÷ 5，兩個盒子歸零'],
      fade: true,
      learn: () => [pill('l2', 'code-float', 'float 小數', 'l2'), pill('l1', 'code-compare', '== 是「比較」', 'l2'), pill('l2', 'code-math', '+= 和 ++', 'l2')],
      starter: `const int LED = 8, BTN = 2;
// 1. 在這裡準備兩個盒子：count（整數，從 0 開始）、total（小數 float，從 0 開始）


void setup() {
  pinMode(LED, OUTPUT);
  pinMode(BTN, INPUT_PULLUP);
  Serial.begin(9600);
  randomSeed(analogRead(A5));
}

void loop() {
  delay(random(2000, 6000));
  digitalWrite(LED, HIGH);
  unsigned long start = millis();
  while (digitalRead(BTN) == HIGH) {}
  unsigned long t = millis() - start;
  digitalWrite(LED, LOW);
  Serial.print("反應時間：");
  Serial.print(t);
  Serial.println(" ms");
  // 2. count 加 1；total 加上這次的 t

  // 3. 如果 count 等於 5：印出平均（total / 5），再把 count 和 total 歸零

}`,
      tests: [
        [/int\s+count\s*=\s*0/g, 1, '有 count 盒子', '在最上面宣告：int count = 0;'],
        [/float\s+total\s*=\s*0/g, 1, '有 total 盒子（float）', '在最上面宣告：float total = 0;（用 float 才算得出小數）'],
        [c => !/\b(int|float|long)\s+(count|total)\b/.test(inside(c, /void\s+loop\s*\(\s*\)/)), 0, '盒子放在 loop 外面（最上面）', 'count 和 total 要在程式最上面、loop 外面宣告。寫在 loop 裡面的話，每一輪都會重新做一個新盒子、又從 0 開始，count 永遠到不了 5，平均就永遠不會印出來'],
        [/(count\s*\+\+|\+\+\s*count|count\s*\+=\s*1|count\s*=\s*count\s*\+\s*1)/g, 1, 'count 有加 1', 'count 要加 1：count++;'],
        [/(total\s*\+=\s*t\b|total\s*=\s*total\s*\+\s*t\b)/g, 1, 'total 有加上 t', 'total 要加上這次的時間：total += t;'],
        [/if\s*\(\s*count\s*==\s*5\s*\)/g, 1, '有判斷是不是第 5 次', '用 if (count == 5) 判斷（比較要用兩個等號 ==）'],
        [c => /\btotal\s*\/\s*5/.test(inside(c, COUNT_IF)), 0, '有印出 total / 5', '在 if (count == 5) { } 的大括號裡印出 total / 5'],
        [c => /(^|[^\w])count\s*=\s*0\s*;/.test(inside(c, COUNT_IF)), 0, 'count 有歸零', '在 if (count == 5) { } 的大括號裡、印完之後加 count = 0;'],
        [c => /(^|[^\w])total\s*=\s*0\s*;/.test(inside(c, COUNT_IF)), 0, 'total 有歸零', '在 if (count == 5) { } 的大括號裡、印完之後加 total = 0;'],
        [c => /count\s*\+\+|\+\+\s*count|count\s*\+=/.test(c) && !/count\s*\+\+|\+\+\s*count|count\s*\+=|total\s*\+=/.test(inside(c, COUNT_IF)), 0, '加 1、加總寫在 if 外面', 'count++; 和 total += t; 要寫在 if 的外面（每次都要做），不是只有第 5 次才做']
      ],
      hints: ['第 1 步兩行，寫在程式最上面（loop 外面），只寫這一次：\nint count = 0;\nfloat total = 0;', '第 2 步兩行，寫在 loop 裡面。盒子已經有了，這裡只要「用」，前面不要再加 int：\ncount++;\ntotal += t;', '第 3 步：\nif (count == 5) {\n  Serial.print("平均：");\n  Serial.print(total / 5);\n  Serial.println(" ms");\n  count = 0;\n  total = 0;\n}'],
      answer: `const int LED = 8, BTN = 2;
int count = 0;
float total = 0;

void setup() {
  pinMode(LED, OUTPUT);
  pinMode(BTN, INPUT_PULLUP);
  Serial.begin(9600);
  randomSeed(analogRead(A5));
}

void loop() {
  delay(random(2000, 6000));
  digitalWrite(LED, HIGH);
  unsigned long start = millis();
  while (digitalRead(BTN) == HIGH) {}
  unsigned long t = millis() - start;
  digitalWrite(LED, LOW);
  Serial.print("反應時間：");
  Serial.print(t);
  Serial.println(" ms");
  count++;
  total += t;
  if (count == 5) {
    Serial.print("平均：");
    Serial.print(total / 5);
    Serial.println(" ms");
    count = 0;
    total = 0;
  }
}`,
      see: ['做 5 次後印出平均，例如「平均：256.40 ms」。'],
      play: ['把 float 改成 int 再上傳，平均的小數點跑去哪了？']
    },
    {
      kind: 'order', title: '抓偷跑',
      goal: '燈還沒亮就按，印出「太早了！這次不算。」，這一回合重來。',
      think: ['在等待的時間裡，一直看時間有沒有到', '　等待中，如果按鈕被按了：', '　　印「太早了」', '　　等手放開', '　　這回合不算，直接回到 loop 開頭（return）'],
      fade: true,
      learn: () => [pill('l2', 'code-return', 'return 提早結束', 'l2'), pill('l1', 'code-millis', 'millis 計時', 'l2')],
      head: `const int LED = 8, BTN = 2;

void setup() {
  pinMode(LED, OUTPUT);
  pinMode(BTN, INPUT_PULLUP);
  Serial.begin(9600);
  randomSeed(analogRead(A5));
}

void loop() {
  unsigned long wait = random(2000, 6000);
  unsigned long t0 = millis();`,
      lines: ['  while (millis() - t0 < wait) {', '    if (digitalRead(BTN) == LOW) {', '      Serial.println("太早了！這次不算。");', '      while (digitalRead(BTN) == LOW) {}', '      return;', '    }', '  }'],
      alts: [['  while (millis() - t0 < wait) {', '    if (digitalRead(BTN) == LOW) {', '      while (digitalRead(BTN) == LOW) {}', '      Serial.println("太早了！這次不算。");', '      return;', '    }', '  }']],
      tail: `  digitalWrite(LED, HIGH);
  unsigned long start = millis();
  while (digitalRead(BTN) == HIGH) {}
  unsigned long t = millis() - start;
  digitalWrite(LED, LOW);
  Serial.print("反應時間：");
  Serial.print(t);
  Serial.println(" ms");
  delay(1000);
}`,
      hints: ['最外層是「時間還沒到就一直做」：while (millis() - t0 < wait) {', '在 while 裡面問：按鈕被按了嗎？if (digitalRead(BTN) == LOW) {', 'return 要放在 if 裡面的最後一行；兩個 } 分別關掉 if 和 while。'],
      see: ['燈沒亮就按：印「太早了！這次不算。」，放手後重新等。', '燈亮才按：照常印出反應時間。'],
      play: ['把「等手放開」那一行拿掉，偷跑時按住不放，會發生什麼事？']
    }
  ]
},

l3: {
  common: '如果你的 RGB 燈顏色「亮暗相反」（設 255 反而暗），代表是共陽極的燈。先照做，看完整範例裡的 COMMON_ANODE 怎麼處理。',
  levels: [
    {
      kind: 'blank', title: '調出紫色',
      goal: 'RGB 燈發出紫色（紅＋藍，不要綠）。',
      think: ['紅色：開很亮', '綠色：關掉', '藍色：開很亮'],
      learn: () => [pill('l3', 'con-l3-3', 'PWM：快速開關調亮度', 'l3'), pill('l3', 'con-l3-4', '三原色', 'l3'), pill('l3', 'code-awrite', 'analogWrite', 'l3')],
      code: `const int R = 9, G = 10, B = 11;

void setup() {
  pinMode(R, OUTPUT);
  pinMode(G, OUTPUT);
  pinMode(B, OUTPUT);
}

void loop() {
  {{analogWrite}}(R, {{re:^(1[5-9][0-9]|2[0-4][0-9]|25[0-5])$||255}});   // 紅：很亮（150～255）
  analogWrite(G, {{re:^([0-9]|[1-4][0-9]|50)$||0}});     // 綠：關掉（0～50）
  analogWrite(B, {{re:^(1[5-9][0-9]|2[0-4][0-9]|25[0-5])$||255}});   // 藍：很亮（150～255）
}`,
      hints: ['可以調 0～255 亮度的指令叫 analogWrite（不是 digitalWrite）。', '0 是全暗、255 是全亮。紫色＝紅和藍都亮，綠色關掉。', '紅填 255、綠填 0、藍填 255 就會是紫色；也可以自己微調。'],
      see: ['燈變成紫色。'],
      play: ['調出黃色（紅＋綠）、白色（三個都 255）、你最喜歡的顏色，把數字記下來。']
    },
    {
      kind: 'write', title: '呼吸燈：慢慢亮、慢慢暗',
      goal: '藍色從全暗慢慢變全亮，再慢慢變暗，像在呼吸。',
      think: ['亮度從 0 數到 255，每數一次：設定藍色亮度、等 5 毫秒', '再從 255 數回 0，每數一次：設定藍色亮度、等 5 毫秒'],
      learn: () => [pill('l1', 'code-for', 'for 從幾數到幾', 'l3'), pill('l3', 'code-awrite', 'analogWrite', 'l3')],
      starter: `const int R = 9, G = 10, B = 11;

void setup() {
  pinMode(R, OUTPUT);
  pinMode(G, OUTPUT);
  pinMode(B, OUTPUT);
}

void loop() {
  // 1. 用 for 讓 i 從 0 數到 255：每次 analogWrite(B, i)，再等 5 毫秒

  // 2. 用 for 讓 i 從 255 數回 0：每次 analogWrite(B, i)，再等 5 毫秒

}`,
      tests: [
        [/for\s*\(\s*int\s+i\s*=\s*0\s*;\s*i\s*(<=\s*255|<\s*256)\s*;\s*(i\s*\+\+|\+\+\s*i|i\s*\+=\s*1)\s*\)/g, 1, '有從 0 數到 255', '往上數：for (int i = 0; i <= 255; i++)'],
        [/for\s*\(\s*int\s+i\s*=\s*255\s*;\s*i\s*(>=\s*0|>\s*-1)\s*;\s*(i\s*--|--\s*i|i\s*-=\s*1)\s*\)/g, 1, '有從 255 數回 0', '往下數：for (int i = 255; i >= 0; i--)'],
        [c => [0, 1].every(k => /analogWrite\s*\(\s*B\s*,\s*i\s*\)/.test(inside(c, /for\s*\(/, k))), 0, '兩個迴圈都有設定藍色亮度', '兩個 for 的 { } 裡面都要有 analogWrite(B, i);'],
        [c => [0, 1].every(k => /delay\s*\(\s*\d+\s*\)/.test(inside(c, /for\s*\(/, k))), 0, '兩個迴圈都有等一下', '兩個 for 的 { } 裡面都要有 delay(5);，不然一下就跑完看不到']
      ],
      hints: ['for 的三個部分：從哪開始；做到什麼時候；每次怎麼變。往上數：for (int i = 0; i <= 255; i++)', '往下數：for (int i = 255; i >= 0; i--)，i-- 是每次減 1。', 'for (int i = 0; i <= 255; i++) {\n  analogWrite(B, i);\n  delay(5);\n}\n第二個迴圈照樣寫，只改 for 那一行。'],
      answer: `const int R = 9, G = 10, B = 11;

void setup() {
  pinMode(R, OUTPUT);
  pinMode(G, OUTPUT);
  pinMode(B, OUTPUT);
}

void loop() {
  for (int i = 0; i <= 255; i++) {   // 慢慢亮
    analogWrite(B, i);
    delay(5);
  }
  for (int i = 255; i >= 0; i--) {   // 慢慢暗
    analogWrite(B, i);
    delay(5);
  }
}`,
      see: ['藍色大約 1.3 秒亮起、1.3 秒暗下，一直重複。'],
      play: ['把 delay(5) 改成 delay(2) 和 delay(15)，呼吸變快還是變慢？算算看一次呼吸要幾秒。']
    },
    {
      kind: 'blank', title: '旋鈕控制亮度',
      goal: '轉電位器，藍色跟著變亮變暗；監控視窗看到 0～1023 的數字。',
      think: ['讀旋鈕的位置（0～1023）', '把 0～1023 換算成亮度 0～255', '用這個亮度點亮藍色'],
      learn: () => [pill('l3', 'con-l3-2', '類比讀取', 'l3'), pill('l2', 'code-aread', 'analogRead', 'l3'), pill('l3', 'con-l3-5', 'map 換算', 'l3')],
      code: `const int B = 11, POT = A0;

void setup() {
  pinMode(B, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int knob = {{analogRead}}(POT);                      // 讀旋鈕：0～1023
  int level = {{map}}(knob, 0, {{1023}}, 0, {{255}});    // 換算成 0～255
  analogWrite(B, {{level}});
  Serial.println(knob);
  delay(20);
}`,
      hints: ['讀 A0 這種類比腳（0～1023）的指令是 analogRead。', '把一個範圍換成另一個範圍的指令是 map(值, 原本最小, 原本最大, 新的最小, 新的最大)。', '原本範圍是 0～1023，新範圍是 0～255；換算好的值叫 level。'],
      see: ['旋鈕轉到底：最亮；轉到另一頭：全暗。監控視窗的數字跟著 0～1023 變。'],
      play: ['把 map 的最後兩個數字對調成 255, 0，轉旋鈕時會怎樣？']
    },
    {
      kind: 'order', title: '按一下切換顏色（只算「剛按下」那一刻）',
      goal: '每按一下按鈕，燈就在藍色和紅色之間切換；按住不放也只切一次。',
      think: ['讀現在按鈕的狀態', '比較：上次是沒按（HIGH），這次是按下（LOW）→ 這才是「剛按下」', '剛按下：切換模式（true ↔ false）', '把這次的狀態記成「上次」，給下一輪比較'],
      fade: true,
      learn: () => [pill('l3', 'code-logic', '&& 兩個都要成立', 'l3'), pill('l2', 'code-bounce', '按鈕會彈跳', 'l3')],
      head: `const int R = 9, G = 10, B = 11, BTN = 2;
bool redMode = false;
bool last = HIGH;

void setup() {
  pinMode(R, OUTPUT);
  pinMode(G, OUTPUT);
  pinMode(B, OUTPUT);
  pinMode(BTN, INPUT_PULLUP);
}

void loop() {`,
      lines: ['  bool now = digitalRead(BTN);', '  if (last == HIGH && now == LOW) {', '    redMode = !redMode;', '  }', '  last = now;'],
      tail: `  if (redMode) {
    analogWrite(R, 255);
    analogWrite(B, 0);
  } else {
    analogWrite(R, 0);
    analogWrite(B, 255);
  }
  delay(10);
}`,
      hints: ['要先「讀」才能「比較」：第一行是 bool now = digitalRead(BTN);', '!redMode 的意思是「相反」：true 變 false、false 變 true。它要放在 if 的大括號裡。', '最後一行才把 now 存進 last，這樣下一輪才能拿「上次」來比。'],
      see: ['按一下：藍 → 紅。再按一下：紅 → 藍。按住不放不會一直閃。'],
      play: ['把 if 改成 if (now == LOW)，按住不放時會怎樣？這就是為什麼要比「上次」和「這次」。']
    }
  ]
},
l4: {
  levels: [
    {
      kind: 'blank', title: '讓超音波量出距離',
      goal: '打開序列埠監控視窗，手在感測器前面前後移動，數字跟著變。',
      think: ['Trig 腳先送一個很短的「喊一聲」（HIGH 10 微秒）', 'Echo 腳等回音，量回音花了幾微秒', '時間 × 音速 ÷ 2（來回）＝ 距離'],
      learn: () => [pill('l4', 'con-l4-2', '像蝙蝠聽回音', 'l4'), pill('l4', 'con-l4-3', 'Trig 與 Echo', 'l4')],
      code: `const int TRIG = 9, ECHO = 10;

float readCm() {
  digitalWrite(TRIG, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG, {{HIGH}}); delayMicroseconds(10);   // 喊一聲：10 微秒
  digitalWrite(TRIG, LOW);
  unsigned long us = {{pulseIn}}(ECHO, HIGH, 30000);      // 等回音，量幾微秒
  return us * 0.0343 / {{re:^2([.]0)?$||2.0}};            // 來回，所以除以幾？
}

void setup() {
  pinMode(TRIG, {{OUTPUT}});    // Trig 負責「送出」
  pinMode(ECHO, {{INPUT}});     // Echo 負責「聽」
  Serial.begin(9600);
}

void loop() {
  Serial.print("距離 ");
  Serial.print(readCm());
  Serial.println(" cm");
  delay(200);
}`,
      hints: ['「喊一聲」就是讓 Trig 送電：HIGH。', '等回音並量時間的指令叫 pulseIn（p 小寫、I 大寫）。Trig 送出去用 OUTPUT，Echo 收進來用 INPUT。', '聲音跑過去又跑回來，走了兩倍的路，所以除以 2。'],
      see: ['手離感測器 10 公分，監控視窗大約印出「距離 10 cm」。'],
      play: ['拿尺量實際距離，和讀數差幾公分？離很近（2 公分內）會怎樣？']
    },
    {
      kind: 'write', title: '三段燈號：綠、黃、紅',
      goal: '遠（超過 30 cm）亮綠燈，中間（10～30 cm）亮黃燈，很近（10 cm 以內）亮紅燈。',
      think: ['量距離 d', '如果 d > 30：只亮綠', '否則如果 d > 10：只亮黃', '否則（剩下的就是很近）：只亮紅'],
      learn: () => [pill('l4', 'con-l4-4', '距離變燈號', 'l4'), pill('l3', 'code-elseif', 'else if 多選一', 'l4')],
      starter: `const int TRIG = 9, ECHO = 10;
const int GREEN = 3, YELLOW = 4, RED = 5;

float readCm() {
  digitalWrite(TRIG, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  unsigned long us = pulseIn(ECHO, HIGH, 30000);
  return us * 0.0343 / 2.0;
}

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(GREEN, OUTPUT);
  pinMode(YELLOW, OUTPUT);
  pinMode(RED, OUTPUT);
}

void loop() {
  float d = readCm();
  // 1. 如果 d 大於 30：綠亮，黃、紅關

  // 2. 否則如果 d 大於 10：黃亮，綠、紅關

  // 3. 否則：紅亮，綠、黃關

  delay(100);
}`,
      tests: [
        [/if\s*\(\s*d\s*>\s*30\s*\)/g, 1, '有問「比 30 遠嗎」', '第 1 步：if (d > 30) { … }'],
        [c => /digitalWrite\s*\(\s*GREEN\s*,\s*HIGH\s*\)/.test(inside(c, /if\s*\(\s*d\s*>\s*30\s*\)/)), 0, '遠的時候綠燈亮', '在 if (d > 30) 的大括號裡寫 digitalWrite(GREEN, HIGH);'],
        [/else\s+if\s*\(\s*d\s*>\s*10\s*\)/g, 1, '有接「否則如果比 10 遠」', '第 2 步：} else if (d > 10) { … }'],
        [c => /digitalWrite\s*\(\s*YELLOW\s*,\s*HIGH\s*\)/.test(inside(c, /else\s+if\s*\(\s*d\s*>\s*10\s*\)/)), 0, '中間距離黃燈亮', '在 else if (d > 10) 的大括號裡寫 digitalWrite(YELLOW, HIGH);'],
        [c => /digitalWrite\s*\(\s*RED\s*,\s*HIGH\s*\)/.test(inside(c, /else\s*(?=\{)/)), 0, '很近時紅燈亮', '最後 } else { digitalWrite(RED, HIGH); … }'],
        [/digitalWrite\s*\(\s*(GREEN|YELLOW|RED)\s*,\s*LOW\s*\)/g, 6, '每一段都有關掉另外兩顆', '每一段都要把另外兩顆關掉，三段共 6 個 LOW']
      ],
      hints: ['骨架：\nif (d > 30) {\n  …\n} else if (d > 10) {\n  …\n} else {\n  …\n}', '「否則如果」的好處：前面成立了，後面就不會再問。所以第 2 段不用再寫 d <= 30。', '第 1 段的三行：\ndigitalWrite(GREEN, HIGH);\ndigitalWrite(YELLOW, LOW);\ndigitalWrite(RED, LOW);'],
      answer: `const int TRIG = 9, ECHO = 10;
const int GREEN = 3, YELLOW = 4, RED = 5;

float readCm() {
  digitalWrite(TRIG, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  unsigned long us = pulseIn(ECHO, HIGH, 30000);
  return us * 0.0343 / 2.0;
}

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(GREEN, OUTPUT);
  pinMode(YELLOW, OUTPUT);
  pinMode(RED, OUTPUT);
}

void loop() {
  float d = readCm();
  if (d > 30) {
    digitalWrite(GREEN, HIGH);
    digitalWrite(YELLOW, LOW);
    digitalWrite(RED, LOW);
  } else if (d > 10) {
    digitalWrite(GREEN, LOW);
    digitalWrite(YELLOW, HIGH);
    digitalWrite(RED, LOW);
  } else {
    digitalWrite(GREEN, LOW);
    digitalWrite(YELLOW, LOW);
    digitalWrite(RED, HIGH);
  }
  delay(100);
}`,
      see: ['手慢慢靠近：綠 → 黃 → 紅。'],
      play: ['把 30 改成 50，綠燈的範圍變大還是變小？']
    },
    {
      kind: 'order', title: '越近，嗶得越快',
      goal: '50 cm 內開始嗶，越近嗶聲間隔越短；超過 50 cm 安靜。',
      think: ['如果在 50 cm 內：', '　把距離換算成「等多久」（近 → 短、遠 → 長）', '　嗶一下，再等那麼久', '否則：安靜地等一下'],
      fade: true,
      learn: () => [pill('l3', 'code-map', 'map 換算', 'l4'), pill('l1', 'code-tone', 'tone 發聲', 'l4')],
      head: `const int TRIG = 9, ECHO = 10, BUZZ = 6;

float readCm() {
  digitalWrite(TRIG, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  unsigned long us = pulseIn(ECHO, HIGH, 30000);
  return us * 0.0343 / 2.0;
}

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
}

void loop() {
  float d = readCm();`,
      lines: ['  if (d <= 50) {', '    int gap = map((int)d, 0, 50, 40, 500);', '    tone(BUZZ, 1800, 30);', '    delay(gap);', '  } else {', '    delay(200);', '  }'],
      tail: '}',
      hints: ['最外層是「如果在 50 cm 內」：if (d <= 50) {', '要先算出 gap，才能 delay(gap)。', '} else { 後面接 delay(200);，最後一個 } 關掉 else。'],
      see: ['手從 50 cm 慢慢靠近：嗶……嗶…嗶.嗶嗶嗶。'],
      play: ['把 map 最後的 40 改成 10，靠很近時會怎樣？']
    },
    {
      kind: 'write', title: '量不到的時候怎麼辦',
      goal: '前面太遠、沒收到回音時，印出「超出範圍」，三顆燈都關掉。',
      think: ['readCm 收不到回音時會回傳 -1', '所以：如果 d < 0 → 印「超出範圍」、三顆燈關、等 0.2 秒', '然後直接結束這一輪（下面的燈號不要做）'],
      fade: true,
      learn: () => [pill('l4', 'con-l4-5', '什麼時候會量錯', 'l4'), pill('l2', 'code-return', 'return 提早結束', 'l4')],
      starter: `const int TRIG = 9, ECHO = 10;
const int GREEN = 3, YELLOW = 4, RED = 5;

float readCm() {
  digitalWrite(TRIG, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  unsigned long us = pulseIn(ECHO, HIGH, 30000);
  if (us == 0) return -1;            // 沒收到回音
  return us * 0.0343 / 2.0;
}

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(GREEN, OUTPUT);
  pinMode(YELLOW, OUTPUT);
  pinMode(RED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  float d = readCm();
  // 如果 d 小於 0（沒收到回音）：
  //   印「超出範圍」、三顆燈都關、等 0.2 秒，然後 return

  Serial.println(d);
  digitalWrite(GREEN,  d > 30);
  digitalWrite(YELLOW, d > 10 && d <= 30);
  digitalWrite(RED,    d <= 10);
  delay(100);
}`,
      tests: [
        [/if\s*\(\s*d\s*<\s*0\s*\)/g, 1, '有問「是不是量不到」', '用 if (d < 0) { … } 判斷'],
        [c => /Serial\.println\s*\(\s*"[^"]+"\s*\)/.test(inside(c, /if\s*\(\s*d\s*<\s*0\s*\)/)), 0, '有印出提示文字', '在 if 裡面寫 Serial.println("超出範圍");'],
        [c => (inside(c, /if\s*\(\s*d\s*<\s*0\s*\)/).match(/digitalWrite\s*\(\s*\w+\s*,\s*LOW\s*\)/g) || []).length >= 3, 0, '三顆燈都關', '在 if 裡面把 GREEN、YELLOW、RED 都設成 LOW'],
        [c => /return\s*;/.test(inside(c, /if\s*\(\s*d\s*<\s*0\s*\)/)), 0, '有提早結束這一輪', 'if 裡面最後要 return;，下面的燈號才不會亂亮']
      ],
      hints: ['骨架：\nif (d < 0) {\n  ……\n  return;\n}', '印字：Serial.println("超出範圍");', 'return 之前先 delay(200);，不然會一直狂印。'],
      answer: `const int TRIG = 9, ECHO = 10;
const int GREEN = 3, YELLOW = 4, RED = 5;

float readCm() {
  digitalWrite(TRIG, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  unsigned long us = pulseIn(ECHO, HIGH, 30000);
  if (us == 0) return -1;
  return us * 0.0343 / 2.0;
}

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(GREEN, OUTPUT);
  pinMode(YELLOW, OUTPUT);
  pinMode(RED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  float d = readCm();
  if (d < 0) {
    Serial.println("超出範圍");
    digitalWrite(GREEN, LOW);
    digitalWrite(YELLOW, LOW);
    digitalWrite(RED, LOW);
    delay(200);
    return;
  }
  Serial.println(d);
  digitalWrite(GREEN,  d > 30);
  digitalWrite(YELLOW, d > 10 && d <= 30);
  digitalWrite(RED,    d <= 10);
  delay(100);
}`,
      see: ['對著天花板或很遠的地方：印出「超出範圍」，燈全暗。'],
      play: ['拿掉 return，量不到時紅燈會不會亂亮？想想為什麼（-1 比 10 小）。']
    }
  ]
},
l5: {
  levels: [
    {
      kind: 'blank', title: '借工具箱：讀溫度',
      goal: '監控視窗每 2 秒印出一次溫度（例如 25.00）。',
      think: ['借進 DHT 工具箱（函式庫）', '告訴它感測器接在幾號腳、是哪一型', '開機時啟動它，之後就能讀溫度'],
      intro: '這一課要先安裝函式庫：Arduino IDE 左邊的「書本」圖示 → 搜尋 DHT sensor library 和 LiquidCrystal I2C → 安裝。',
      learn: () => [pill('l5', 'con-l5-2', '函式庫＝工具箱', 'l5'), pill('l5', 'con-l5-3', 'DHT11 也會讀不到', 'l5')],
      code: `#include <{{DHT.h}}>          // 借進 DHT 工具箱

DHT dht({{7}}, DHT11);          // 感測器接在幾號腳？

void setup() {
  Serial.begin(9600);
  dht.{{begin}}();              // 啟動感測器
}

void loop() {
  float t = dht.{{readTemperature}}();   // 讀溫度
  Serial.println(t);
  delay(2000);                  // DHT11 不能讀太快
}`,
      hints: ['工具箱的檔名是 DHT.h（大寫 DHT，點 h 小寫）。看接線圖，DATA 腳接在 7 號。', '「開始」的英文是 begin，前面接 dht. 表示是這個感測器的指令。', '讀溫度：read（讀）+ Temperature（溫度），T 大寫：readTemperature。'],
      see: ['每 2 秒印出一個溫度，用手握住感測器，數字慢慢變大。'],
      play: ['把 delay(2000) 改成 delay(100)，會不會常常讀到 nan（讀取失敗）？']
    },
    {
      kind: 'write', title: '溫度、濕度一起印，讀不到要說',
      goal: '印出「溫度 25.0 C  濕度 60 %」；感測器沒接好時印出「讀不到 DHT11」。',
      think: ['讀濕度 h、讀溫度 t', '如果任何一個讀取失敗（isnan）：印「讀不到」、等 2 秒、結束這一輪', '否則印出兩個數字', '等 2 秒'],
      fade: true,
      learn: () => [pill('l5', 'con-l5-3', '讀不到怎麼辦', 'l5'), pill('l3', 'code-logic', '|| 其中一個成立', 'l5'), pill('l2', 'code-return', 'return', 'l5')],
      starter: `#include <DHT.h>
DHT dht(7, DHT11);

void setup() {
  Serial.begin(9600);
  dht.begin();
}

void loop() {
  // 1. 讀濕度存進 h、讀溫度存進 t（兩個都是 float）

  // 2. 如果 h 或 t 讀取失敗（isnan）：印「讀不到 DHT11」、等 2 秒、return

  // 3. 印出：溫度 t C  濕度 h %

  delay(2000);
}`,
      tests: [
        [/float\s+h\s*=\s*dht\.readHumidity\s*\(\s*\)/g, 1, '有讀濕度', '第 1 步：float h = dht.readHumidity();'],
        [/float\s+t\s*=\s*dht\.readTemperature\s*\(\s*\)/g, 1, '有讀溫度', '第 1 步：float t = dht.readTemperature();'],
        [/if\s*\(\s*isnan\s*\(\s*[ht]\s*\)\s*\|\|\s*isnan\s*\(\s*[ht]\s*\)\s*\)/g, 1, '有檢查讀取失敗', '用 if (isnan(h) || isnan(t)) 檢查，|| 是「或」'],
        [c => /return\s*;/.test(inside(c, /if\s*\(\s*isnan/)), 0, '讀不到就提早結束', '在 if (isnan…) 的大括號裡，最後寫 return;'],
        [c => /Serial\.print(ln)?\s*\(\s*t\b/.test(c) && /Serial\.print(ln)?\s*\(\s*h\b/.test(c), 0, '有印出溫度和濕度', '用 Serial.print(t); 和 Serial.print(h); 印出數字']
      ],
      hints: ['第 1 步：\nfloat h = dht.readHumidity();\nfloat t = dht.readTemperature();', '第 2 步：\nif (isnan(h) || isnan(t)) {\n  Serial.println("讀不到 DHT11");\n  delay(2000);\n  return;\n}', '第 3 步用 print 拼成一行：\nSerial.print("溫度 "); Serial.print(t, 1);\nSerial.print(" C  濕度 "); Serial.print(h, 0);\nSerial.println(" %");'],
      answer: `#include <DHT.h>
DHT dht(7, DHT11);

void setup() {
  Serial.begin(9600);
  dht.begin();
}

void loop() {
  float h = dht.readHumidity();
  float t = dht.readTemperature();
  if (isnan(h) || isnan(t)) {
    Serial.println("讀不到 DHT11");
    delay(2000);
    return;
  }
  Serial.print("溫度 ");
  Serial.print(t, 1);
  Serial.print(" C  濕度 ");
  Serial.print(h, 0);
  Serial.println(" %");
  delay(2000);
}`,
      see: ['每 2 秒一行「溫度 25.0 C  濕度 60 %」。', '拔掉 DATA 線：印出「讀不到 DHT11」。'],
      play: ['對感測器哈一口氣，濕度跳多少？幾秒後回來？']
    },
    {
      kind: 'order', title: '把溫濕度放上螢幕',
      goal: 'LCD 第一行顯示「T: 25.0 C」，第二行顯示「H: 60 %」。',
      think: ['先清掉整個畫面', '游標移到第 1 行開頭，印溫度', '游標移到第 2 行開頭，印濕度'],
      fade: true,
      intro: 'LCD 背面的藍色小旋鈕是對比度：上傳後如果只看到一排方塊或全空白，用螺絲起子慢慢轉它。',
      learn: () => [pill('l5', 'con-l5-5', 'LCD 座標', 'l5'), pill('l5', 'con-l5-4', 'I2C 兩條線', 'l5')],
      head: `#include <Wire.h>
#include <LiquidCrystal_I2C.h>
#include <DHT.h>

LiquidCrystal_I2C lcd(0x27, 16, 2);   // 畫面空白的話，0x27 改成 0x3F
DHT dht(7, DHT11);

void setup() {
  dht.begin();
  lcd.init();
  lcd.backlight();
}

void loop() {
  float h = dht.readHumidity();
  float t = dht.readTemperature();`,
      lines: ['  lcd.clear();', '  lcd.setCursor(0, 0);', '  lcd.print("T: ");', '  lcd.print(t, 1);', '  lcd.print(" C");', '  lcd.setCursor(0, 1);', '  lcd.print("H: ");', '  lcd.print(h, 0);', '  lcd.print(" %");'],
      tail: `  delay(2000);
}`,
      hints: ['第一件事是把舊的字清掉：lcd.clear();', 'setCursor(第幾格, 第幾行)：都從 0 開始數。第 1 行是 (0, 0)，第 2 行是 (0, 1)。', '每一行都是：先移游標 → 印名稱 → 印數字 → 印單位。'],
      see: ['LCD 上兩行：T: 25.0 C ／ H: 60 %，每 2 秒更新。'],
      play: ['把 setCursor(0, 1) 改成 setCursor(5, 1)，第二行會往哪裡跑？']
    },
    {
      kind: 'write', title: '太熱了要提醒',
      goal: '溫度到 28 度以上時，LCD 第二行改成顯示「Too hot!」；沒那麼熱就照常顯示濕度。',
      think: ['第一行照常顯示溫度', '第二行：如果 t ≥ 28 → 印 Too hot!', '否則 → 印濕度'],
      fade: true,
      learn: () => [pill('l1', 'code-if', 'if / else', 'l5'), pill('l1', 'code-compare', '>= 大於等於', 'l5')],
      starter: `#include <Wire.h>
#include <LiquidCrystal_I2C.h>
#include <DHT.h>

LiquidCrystal_I2C lcd(0x27, 16, 2);
DHT dht(7, DHT11);

void setup() {
  dht.begin();
  lcd.init();
  lcd.backlight();
}

void loop() {
  float h = dht.readHumidity();
  float t = dht.readTemperature();
  lcd.clear();
  lcd.setCursor(0, 0);
  lcd.print("T: ");
  lcd.print(t, 1);
  lcd.print(" C");
  lcd.setCursor(0, 1);
  // 如果 t 大於等於 28：印 Too hot!
  // 否則：印 H: 濕度 %

  delay(2000);
}`,
      tests: [
        [/if\s*\(\s*t\s*>=?\s*2[78]\s*\)/g, 1, '有問「是不是太熱」', '用 if (t >= 28) { … } 判斷'],
        [c => /lcd\.print\s*\(\s*"[^"]*"\s*\)/.test(inside(c, /if\s*\(\s*t\s*>=?\s*2[78]\s*\)/)), 0, '太熱時印出警告', '在 if 的大括號裡寫 lcd.print("Too hot!");'],
        [c => /lcd\.print\s*\(\s*h\b/.test(inside(c, /else\s*(?=\{)/)), 0, '不熱時照常印濕度', '} else { lcd.print("H: "); lcd.print(h, 0); lcd.print(" %"); }']
      ],
      hints: ['骨架：\nif (t >= 28) {\n  …\n} else {\n  …\n}', '太熱那一段只要一行：lcd.print("Too hot!");', 'else 那段放原本印濕度的三行。'],
      answer: `#include <Wire.h>
#include <LiquidCrystal_I2C.h>
#include <DHT.h>

LiquidCrystal_I2C lcd(0x27, 16, 2);
DHT dht(7, DHT11);

void setup() {
  dht.begin();
  lcd.init();
  lcd.backlight();
}

void loop() {
  float h = dht.readHumidity();
  float t = dht.readTemperature();
  lcd.clear();
  lcd.setCursor(0, 0);
  lcd.print("T: ");
  lcd.print(t, 1);
  lcd.print(" C");
  lcd.setCursor(0, 1);
  if (t >= 28) {
    lcd.print("Too hot!");
  } else {
    lcd.print("H: ");
    lcd.print(h, 0);
    lcd.print(" %");
  }
  delay(2000);
}`,
      see: ['平常第二行是濕度；用手握住感測器讓它變熱，第二行變成 Too hot!'],
      play: ['為了方便測試，先把 28 改成「現在溫度 + 1」，握一下就能看到效果。']
    }
  ]
},
l6: {
  levels: [
    {
      kind: 'blank', title: '讓伺服馬達轉到指定角度',
      goal: '馬達在「關蓋」和「開蓋」兩個角度之間，每 2 秒來回轉一次。',
      think: ['借進 Servo 工具箱', '告訴它馬達的訊號線接幾號腳', '叫它轉到某個角度，等一下，再轉回來'],
      learn: () => [pill('l6', 'con-l6-3', '伺服馬達', 'l6'), pill('l5', 'con-l5-2', '函式庫', 'l6')],
      code: `#include <{{Servo.h}}>
Servo lid;                  // 幫馬達取名字叫 lid（蓋子）

void setup() {
  lid.{{attach}}(6);        // 訊號線接 6 號
}

void loop() {
  lid.{{write}}(10);        // 轉到 10 度：關蓋
  delay(2000);
  lid.write({{re:^(9[0-9]|1[01][0-9]|120)$||100}});   // 開蓋：填 90～120 之間的角度
  delay(2000);
}`,
      hints: ['工具箱的名字是 Servo.h（S 大寫）。', '「接上」的英文是 attach；「轉到幾度」用 write。', '開蓋角度填 90～120 之間都可以，例如 100。'],
      see: ['馬達每 2 秒在兩個角度間來回轉。'],
      play: ['把 10 改成 0、100 改成 180，馬達會不會卡住或抖？記下你的紙盒最適合的兩個角度。']
    },
    {
      kind: 'write', title: '手靠近就開蓋',
      goal: '手在 20 cm 內，蓋子打開；手拿走，蓋子關上。',
      think: ['量距離 d', '如果 d < 20：轉到開蓋角度', '否則：轉到關蓋角度'],
      learn: () => [pill('l6', 'con-l6-2', '整個作品怎麼運作', 'l6'), pill('l1', 'code-if', 'if / else', 'l6')],
      starter: `#include <Servo.h>
const int TRIG = 9, ECHO = 10, SERVO_PIN = 6;
const int CLOSED = 10, OPENED = 100;
Servo lid;

float readCm() {
  digitalWrite(TRIG, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  unsigned long us = pulseIn(ECHO, HIGH, 30000);
  return us == 0 ? 999 : us * 0.0343 / 2.0;
}

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  lid.attach(SERVO_PIN);
  lid.write(CLOSED);
}

void loop() {
  // 1. 量距離存進 d

  // 2. 如果 d 小於 20：開蓋；否則：關蓋

  delay(100);
}`,
      tests: [
        [/float\s+d\s*=\s*readCm\s*\(\s*\)/g, 1, '有量距離', '第 1 步：float d = readCm();'],
        [/if\s*\(\s*d\s*<=?\s*20\s*\)/g, 1, '有問「手在 20 cm 內嗎」', '用 if (d < 20) { … } 判斷'],
        [c => /lid\.write\s*\(\s*OPENED\s*\)/.test(inside(c, /if\s*\(\s*d\s*<=?\s*20\s*\)/)), 0, '靠近時開蓋', '在 if 的大括號裡寫 lid.write(OPENED);'],
        [c => /lid\.write\s*\(\s*CLOSED\s*\)/.test(inside(c, /else\s*(?=\{)/)), 0, '離開時關蓋', '} else { lid.write(CLOSED); }']
      ],
      hints: ['第 1 步一行：float d = readCm();', '骨架：\nif (d < 20) {\n  …\n} else {\n  …\n}', '角度已經取好名字了：OPENED 和 CLOSED，直接用 lid.write(OPENED);'],
      answer: `#include <Servo.h>
const int TRIG = 9, ECHO = 10, SERVO_PIN = 6;
const int CLOSED = 10, OPENED = 100;
Servo lid;

float readCm() {
  digitalWrite(TRIG, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  unsigned long us = pulseIn(ECHO, HIGH, 30000);
  return us == 0 ? 999 : us * 0.0343 / 2.0;
}

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  lid.attach(SERVO_PIN);
  lid.write(CLOSED);
}

void loop() {
  float d = readCm();
  if (d < 20) {
    lid.write(OPENED);
  } else {
    lid.write(CLOSED);
  }
  delay(100);
}`,
      see: ['手靠近：蓋子打開；手拿開：馬上關上。'],
      play: ['手放在剛好 20 cm 左右，蓋子會不會一直抖？這就是下一關要解決的問題。']
    },
    {
      kind: 'order', title: '量三次取中間值（濾掉亂跳）',
      goal: '偶爾量錯一次（例如突然跳成 999），蓋子也不會亂開亂關。',
      think: ['連續量三次：a、b、c（中間各等一下）', '三個數字裡，取排在中間的那一個'],
      fade: true,
      learn: () => [pill('l6', 'con-l6-4', '為什麼取中位數', 'l6')],
      head: `#include <Servo.h>
const int TRIG = 9, ECHO = 10, SERVO_PIN = 6;
const int CLOSED = 10, OPENED = 100;
Servo lid;

float readCm() {
  digitalWrite(TRIG, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  unsigned long us = pulseIn(ECHO, HIGH, 30000);
  return us == 0 ? 999 : us * 0.0343 / 2.0;
}

float median3() {`,
      lines: ['  float a = readCm();', '  delay(20);', '  float b = readCm();', '  delay(20);', '  float c = readCm();', '  return max(min(a, b), min(max(a, b), c));'],
      tail: `}

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  lid.attach(SERVO_PIN);
  lid.write(CLOSED);
}

void loop() {
  float d = median3();
  if (d < 20) lid.write(OPENED);
  else lid.write(CLOSED);
  delay(100);
}`,
      hints: ['先量 a，等一下，再量 b，等一下，再量 c。', '兩次量之間要 delay(20)，讓上一次的回音散掉。', 'return 一定在最後：算出中間值交回去。'],
      see: ['和上一關比：蓋子不會突然自己跳開。'],
      play: ['在 median3 裡加 Serial.println(a); 等三行，看看偶爾會不會有一個特別怪的數字？']
    },
    {
      kind: 'write', title: '離開 3 秒才關蓋',
      goal: '手拿開後，蓋子等 3 秒才關；這 3 秒內手又回來，就重新計時。',
      think: ['手在附近：記下「最後一次看到手的時間」；蓋子還沒開就打開', '否則如果蓋子開著，而且距離上次看到手已經超過 3 秒：關蓋'],
      fade: true,
      learn: () => [pill('l1', 'code-millis', 'millis 看時鐘', 'l6'), pill('l1', 'code-bool', 'bool 記住開著沒', 'l6'), pill('l3', 'code-logic', '&& 兩個都要成立', 'l6')],
      starter: `#include <Servo.h>
const int TRIG = 9, ECHO = 10, SERVO_PIN = 6;
const int CLOSED = 10, OPENED = 100;
const float NEAR_CM = 20;
const unsigned long HOLD_MS = 3000;

Servo lid;
bool isOpen = false;             // 蓋子現在開著嗎？
unsigned long lastSeen = 0;      // 最後一次看到手的時間

float readCm() {
  digitalWrite(TRIG, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  unsigned long us = pulseIn(ECHO, HIGH, 30000);
  return us == 0 ? 999 : us * 0.0343 / 2.0;
}

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  lid.attach(SERVO_PIN);
  lid.write(CLOSED);
}

void loop() {
  float d = readCm();
  // 1. 如果 d 小於 NEAR_CM：
  //      lastSeen 記成現在的時間
  //      如果蓋子還沒開（!isOpen）：開蓋，isOpen 改成 true
  // 2. 否則如果（蓋子開著，而且 millis() - lastSeen 大於 HOLD_MS）：
  //      關蓋，isOpen 改成 false

  delay(100);
}`,
      tests: [
        [/if\s*\(\s*d\s*<\s*NEAR_CM\s*\)/g, 1, '有問「手在附近嗎」', '第 1 步：if (d < NEAR_CM) { … }'],
        [c => /lastSeen\s*=\s*millis\s*\(\s*\)/.test(inside(c, /if\s*\(\s*d\s*<\s*NEAR_CM\s*\)/)), 0, '看到手就記下時間', '在 if 裡面寫 lastSeen = millis();'],
        [c => /lid\.write\s*\(\s*OPENED\s*\)/.test(inside(c, /if\s*\(\s*d\s*<\s*NEAR_CM\s*\)/)) && /isOpen\s*=\s*true/.test(c), 0, '還沒開就打開', 'if (!isOpen) { lid.write(OPENED); isOpen = true; }'],
        [/else\s+if\s*\(\s*isOpen\s*&&\s*millis\s*\(\s*\)\s*-\s*lastSeen\s*>=?\s*HOLD_MS\s*\)/g, 1, '有判斷「開著而且超過 3 秒」', '第 2 步：} else if (isOpen && millis() - lastSeen > HOLD_MS) {'],
        [c => /lid\.write\s*\(\s*CLOSED\s*\)/.test(inside(c, /else\s+if\s*\(\s*isOpen/)) && /isOpen\s*=\s*false/.test(inside(c, /else\s+if\s*\(\s*isOpen/)), 0, '時間到就關蓋', '在 else if 裡面：lid.write(CLOSED); isOpen = false;']
      ],
      hints: ['第 1 步骨架：\nif (d < NEAR_CM) {\n  lastSeen = millis();\n  if (!isOpen) {\n    …\n  }\n}', '!isOpen 念作「蓋子不是開著」。開蓋後要記得 isOpen = true;，不然會一直重複開。', '第 2 步接在第 1 步的 } 後面：\n} else if (isOpen && millis() - lastSeen > HOLD_MS) {\n  lid.write(CLOSED);\n  isOpen = false;\n}'],
      answer: `#include <Servo.h>
const int TRIG = 9, ECHO = 10, SERVO_PIN = 6;
const int CLOSED = 10, OPENED = 100;
const float NEAR_CM = 20;
const unsigned long HOLD_MS = 3000;

Servo lid;
bool isOpen = false;
unsigned long lastSeen = 0;

float readCm() {
  digitalWrite(TRIG, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  unsigned long us = pulseIn(ECHO, HIGH, 30000);
  return us == 0 ? 999 : us * 0.0343 / 2.0;
}

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  lid.attach(SERVO_PIN);
  lid.write(CLOSED);
}

void loop() {
  float d = readCm();
  if (d < NEAR_CM) {
    lastSeen = millis();
    if (!isOpen) {
      lid.write(OPENED);
      isOpen = true;
    }
  } else if (isOpen && millis() - lastSeen > HOLD_MS) {
    lid.write(CLOSED);
    isOpen = false;
  }
  delay(100);
}`,
      see: ['手拿開：蓋子等 3 秒才關。3 秒內手又回來：繼續開著，重新計時。'],
      play: ['把 HOLD_MS 改成 1000 和 8000，哪一個用起來最順手？寫進學習歷程，說明你的選擇理由。']
    }
  ]
},
l7: {
  levels: [
    {
      kind: 'blank', title: '讀出遙控器每個按鍵的代碼',
      goal: '對著接收器按遙控器，監控視窗印出每個按鍵的代碼（例如 0x45）。',
      think: ['開機時啟動紅外線接收器', '一直問：收到訊號了嗎？', '收到了就印出代碼（用 16 進位），然後準備收下一個'],
      intro: '這一課要先安裝函式庫：左邊書本圖示 → 搜尋 IRremote → 安裝。先把每個按鍵的代碼抄下來，第 4 關會用到。',
      learn: () => [pill('l7', 'con-l7-2', '看不見的閃光', 'l7'), pill('l5', 'con-l5-2', '函式庫', 'l7')],
      code: `#include <IRremote.hpp>
const int IR_PIN = 11;

void setup() {
  Serial.begin(9600);
  IrReceiver.{{begin}}(IR_PIN, ENABLE_LED_FEEDBACK);   // 啟動接收器
}

void loop() {
  if (IrReceiver.{{decode}}()) {                       // 收到而且解讀成功了嗎？
    Serial.print("按鍵代碼 0x");
    Serial.println(IrReceiver.decodedIRData.command, {{HEX}});   // 用 16 進位印
    IrReceiver.{{resume}}();                           // 準備收下一個
  }
}`,
      hints: ['啟動一樣用 begin。', '「解讀」的英文是 decode。', '16 進位的英文縮寫是 HEX（全大寫）；「繼續」的英文是 resume。'],
      see: ['按遙控器的 1、2、3：各印出一個不同的代碼。按住不放會一直印。'],
      play: ['拿家裡的電視遙控器試試，代碼一樣嗎？']
    },
    {
      kind: 'blank', title: '用 0 和 1 畫一個方框',
      goal: '8×8 點矩陣亮出一個方框：最上、最下一列全亮，中間只亮左右兩邊。',
      think: ['一列有 8 顆燈，用 8 個 0 或 1 表示（1＝亮）', '全亮就是 8 個 1', '只亮左右兩顆：頭尾是 1，中間 6 個 0'],
      learn: () => [pill('l7', 'con-l7-3', '二進位：1 是亮燈', 'l7'), pill('l7', 'con-l7-4', '3 條線控制 64 顆燈', 'l7')],
      code: `const int DIN = 5, CS = 4, CLK = 3;

const byte BOX[8] = {
  B{{11111111}},
  B{{10000001}},
  B10000001,
  B10000001,
  B10000001,
  B10000001,
  B10000001,
  B11111111
};

void send(byte reg, byte val) {          // 傳給 MAX7219（不用改）
  digitalWrite(CS, LOW);
  shiftOut(DIN, CLK, MSBFIRST, reg);
  shiftOut(DIN, CLK, MSBFIRST, val);
  digitalWrite(CS, HIGH);
}

void show(const byte img[8]) {
  for (int row = 0; row < 8; row++) send(row + 1, img[row]);
}

void setup() {
  pinMode(DIN, OUTPUT); pinMode(CS, OUTPUT); pinMode(CLK, OUTPUT);
  send(0x0F, 0); send(0x09, 0); send(0x0B, 7); send(0x0A, 2); send(0x0C, 1);
  show(BOX);
}

void loop() {}`,
      hints: ['B 後面剛好要 8 個數字。', '第一列全亮：8 個 1。', '第二列只亮頭尾：1，6 個 0，1。'],
      see: ['點矩陣亮出一個方框。'],
      play: ['把第 4、5 列改成 B10011001，方框中間多出什麼？']
    },
    {
      kind: 'order', title: '按不同的鍵，換不同的表情',
      goal: '按 1 顯示笑臉，按 2 顯示哭臉。',
      think: ['收到遙控器訊號了嗎？', '　把代碼存起來', '　是 1 號鍵 → 笑臉；否則如果是 2 號鍵 → 哭臉', '　準備收下一個'],
      fade: true,
      intro: '先把 KEY_1、KEY_2 改成你在第 1 關抄下的代碼。',
      learn: () => [pill('l3', 'code-elseif', 'else if', 'l7')],
      head: `#include <IRremote.hpp>
const int IR_PIN = 11, DIN = 5, CS = 4, CLK = 3;
const byte KEY_1 = 0x0C, KEY_2 = 0x18;          // 換成你的代碼

const byte SMILE[8] = {B00111100,B01000010,B10100101,B10000001,B10100101,B10011001,B01000010,B00111100};
const byte SAD[8]   = {B00111100,B01000010,B10100101,B10000001,B10011001,B10100101,B01000010,B00111100};

void send(byte reg, byte val) {
  digitalWrite(CS, LOW);
  shiftOut(DIN, CLK, MSBFIRST, reg);
  shiftOut(DIN, CLK, MSBFIRST, val);
  digitalWrite(CS, HIGH);
}

void show(const byte img[8]) {
  for (int row = 0; row < 8; row++) send(row + 1, img[row]);
}

void setup() {
  pinMode(DIN, OUTPUT); pinMode(CS, OUTPUT); pinMode(CLK, OUTPUT);
  send(0x0F, 0); send(0x09, 0); send(0x0B, 7); send(0x0A, 2); send(0x0C, 1);
  show(SMILE);
  IrReceiver.begin(IR_PIN, ENABLE_LED_FEEDBACK);
}

void loop() {`,
      lines: ['  if (IrReceiver.decode()) {', '    byte cmd = IrReceiver.decodedIRData.command;', '    if (cmd == KEY_1) show(SMILE);', '    else if (cmd == KEY_2) show(SAD);', '    IrReceiver.resume();', '  }'],
      tail: '}',
      hints: ['最外層：收到訊號才做事：if (IrReceiver.decode()) {', '先把代碼存進 cmd，才能拿 cmd 去比。', '比完才 resume（準備收下一個），最後 } 關掉外層的 if。'],
      see: ['按 1：笑臉；按 2：哭臉。'],
      play: ['把 else if 改成 if，效果一樣嗎？想想什麼時候會不一樣。']
    },
    {
      kind: 'write', title: '設計第三個表情',
      goal: '自己畫一個表情叫 WOW（或任何圖案），按 3 號鍵就顯示它。',
      think: ['在方格紙上畫 8×8，亮的格子寫 1', '每一列寫成 B 加 8 個數字，放進 WOW[8]', '在 loop 裡多一個「否則如果是 3 號鍵 → 顯示 WOW」'],
      fade: true,
      learn: () => [pill('l7', 'con-l7-3', '二進位', 'l7')],
      starter: `#include <IRremote.hpp>
const int IR_PIN = 11, DIN = 5, CS = 4, CLK = 3;
const byte KEY_1 = 0x0C, KEY_2 = 0x18, KEY_3 = 0x5E;   // 換成你的代碼

const byte SMILE[8] = {B00111100,B01000010,B10100101,B10000001,B10100101,B10011001,B01000010,B00111100};
const byte SAD[8]   = {B00111100,B01000010,B10100101,B10000001,B10011001,B10100101,B01000010,B00111100};
// 1. 在這裡設計 WOW[8]：8 列，每列 B 加 8 個 0 或 1


void send(byte reg, byte val) {
  digitalWrite(CS, LOW);
  shiftOut(DIN, CLK, MSBFIRST, reg);
  shiftOut(DIN, CLK, MSBFIRST, val);
  digitalWrite(CS, HIGH);
}

void show(const byte img[8]) {
  for (int row = 0; row < 8; row++) send(row + 1, img[row]);
}

void setup() {
  pinMode(DIN, OUTPUT); pinMode(CS, OUTPUT); pinMode(CLK, OUTPUT);
  send(0x0F, 0); send(0x09, 0); send(0x0B, 7); send(0x0A, 2); send(0x0C, 1);
  show(SMILE);
  IrReceiver.begin(IR_PIN, ENABLE_LED_FEEDBACK);
}

void loop() {
  if (IrReceiver.decode()) {
    byte cmd = IrReceiver.decodedIRData.command;
    if (cmd == KEY_1) show(SMILE);
    else if (cmd == KEY_2) show(SAD);
    // 2. 否則如果是 3 號鍵：顯示 WOW

    IrReceiver.resume();
  }
}`,
      tests: [
        [/const\s+byte\s+WOW\s*\[\s*8\s*\]\s*=\s*\{/g, 1, '有做 WOW 圖案', '第 1 步：const byte WOW[8] = { … };'],
        [c => ((inside(c, /const\s+byte\s+WOW\s*\[\s*8\s*\]\s*=/).match(/B[01]{8}\b/g)) || []).length === 8, 0, 'WOW 剛好 8 列、每列 8 個數字', 'WOW 裡要剛好 8 個 B________，每個 B 後面剛好 8 個 0 或 1，用逗號隔開'],
        [/else\s+if\s*\(\s*cmd\s*==\s*KEY_3\s*\)\s*show\s*\(\s*WOW\s*\)/g, 1, '按 3 號鍵顯示 WOW', '第 2 步：else if (cmd == KEY_3) show(WOW);']
      ],
      hints: ['先在紙上畫，例如「張大嘴」：嘴巴那兩列寫 B00011000、B00011000。', '格式照 SMILE 抄：\nconst byte WOW[8] = {B00111100,B01000010,…};\n總共 8 個，最後一個後面不用逗號。', '第 2 步一行，放在 else if (cmd == KEY_2) 那行的下面：\nelse if (cmd == KEY_3) show(WOW);'],
      answer: `#include <IRremote.hpp>
const int IR_PIN = 11, DIN = 5, CS = 4, CLK = 3;
const byte KEY_1 = 0x0C, KEY_2 = 0x18, KEY_3 = 0x5E;

const byte SMILE[8] = {B00111100,B01000010,B10100101,B10000001,B10100101,B10011001,B01000010,B00111100};
const byte SAD[8]   = {B00111100,B01000010,B10100101,B10000001,B10011001,B10100101,B01000010,B00111100};
const byte WOW[8]   = {B00111100,B01000010,B10100101,B10000001,B10011001,B10011001,B01000010,B00111100};

void send(byte reg, byte val) {
  digitalWrite(CS, LOW);
  shiftOut(DIN, CLK, MSBFIRST, reg);
  shiftOut(DIN, CLK, MSBFIRST, val);
  digitalWrite(CS, HIGH);
}

void show(const byte img[8]) {
  for (int row = 0; row < 8; row++) send(row + 1, img[row]);
}

void setup() {
  pinMode(DIN, OUTPUT); pinMode(CS, OUTPUT); pinMode(CLK, OUTPUT);
  send(0x0F, 0); send(0x09, 0); send(0x0B, 7); send(0x0A, 2); send(0x0C, 1);
  show(SMILE);
  IrReceiver.begin(IR_PIN, ENABLE_LED_FEEDBACK);
}

void loop() {
  if (IrReceiver.decode()) {
    byte cmd = IrReceiver.decodedIRData.command;
    if (cmd == KEY_1) show(SMILE);
    else if (cmd == KEY_2) show(SAD);
    else if (cmd == KEY_3) show(WOW);
    IrReceiver.resume();
  }
}`,
      see: ['按 3：出現你設計的圖案。'],
      play: ['再加一個按鍵，讓畫面全暗（8 列都是 B00000000）。']
    }
  ]
},
l8: {
  levels: [
    {
      kind: 'blank', title: '刷卡，讀出卡號',
      goal: '把卡片靠近讀卡機，監控視窗印出「有卡片！」。',
      think: ['開機時啟動 SPI 通訊和讀卡機', '一直問：有新卡片靠近嗎？讀得到卡號嗎？', '兩個都成功才往下做；否則這一輪先結束'],
      intro: '這一課要先安裝函式庫：左邊書本圖示 → 搜尋 MFRC522 → 安裝。讀卡機要接 3.3V，不要接 5V。',
      learn: () => [pill('l8', 'con-l8-2', '卡片沒電池也能讀', 'l8'), pill('l8', 'con-l8-3', 'SPI 點名答話', 'l8')],
      code: `#include <SPI.h>
#include <MFRC522.h>
MFRC522 rfid(10, 9);                 // SS 接 10、RST 接 9

void setup() {
  Serial.begin(9600);
  SPI.{{begin}}();                   // 啟動 SPI 通訊
  rfid.{{PCD_Init}}();               // 啟動讀卡機
  Serial.println("請刷卡");
}

void loop() {
  if (!rfid.{{PICC_IsNewCardPresent}}() || !rfid.PICC_ReadCardSerial()) {{return}};
  Serial.println("有卡片！");
  rfid.PICC_HaltA();                 // 讓這張卡休息，避免一直重複讀
}`,
      hints: ['SPI 啟動一樣用 begin。', '讀卡機的啟動叫 PCD_Init（PCD＝讀卡機）。', '問「有新卡片靠近嗎」：PICC_IsNewCardPresent（PICC＝卡片）。都不成立時，用 return 先結束這一輪。'],
      see: ['卡片一靠近，印出「有卡片！」。'],
      play: ['拿悠遊卡、學生證試試，哪些讀得到？']
    },
    {
      kind: 'order', title: '把卡號一格一格印出來',
      goal: '刷卡後印出「UID: 0xDE 0xAD 0xBE 0xEF」這樣的卡號。',
      think: ['先印「UID:」', '卡號有好幾格，一格一格印：', '　每格前面印 0x；不到 16 的補一個 0；再用 16 進位印出', '最後換行'],
      fade: true,
      learn: () => [pill('l8', 'con-l8-4', '是不是我的卡', 'l8'), pill('l1', 'code-for', 'for 重複', 'l8')],
      head: `#include <SPI.h>
#include <MFRC522.h>
MFRC522 rfid(10, 9);

void setup() {
  Serial.begin(9600);
  SPI.begin();
  rfid.PCD_Init();
}

void loop() {
  if (!rfid.PICC_IsNewCardPresent() || !rfid.PICC_ReadCardSerial()) return;`,
      lines: ['  Serial.print("UID:");', '  for (byte i = 0; i < rfid.uid.size; i++) {', '    Serial.print(" 0x");', '    if (rfid.uid.uidByte[i] < 16) Serial.print("0");', '    Serial.print(rfid.uid.uidByte[i], HEX);', '  }', '  Serial.println();'],
      tail: `  rfid.PICC_HaltA();
}`,
      hints: ['開頭的「UID:」只印一次，所以在 for 外面、最前面。', 'for 裡面三行：先印 0x → 不夠兩位數補 0 → 印那一格。', 'for 的 } 之後才換行：Serial.println();'],
      see: ['刷卡後印出一行卡號。把它抄下來，下一關要用。'],
      play: ['拿掉補 0 那一行，卡號裡如果有 0x05，會印成什麼？']
    },
    {
      kind: 'write', title: '對的卡開門，錯的卡嗶',
      goal: '刷對的卡：綠燈亮、嗶一聲、門打開 3 秒再關上。刷錯的卡：紅燈亮、低音嗶 1 秒。',
      think: ['比對卡號，結果存在 ok（程式已經幫你寫好）', '如果 ok：綠燈亮、嗶、開門、等 3 秒、關門、綠燈關', '否則：紅燈亮、低音嗶、等 1 秒、紅燈關'],
      fade: true,
      intro: '先把 ALLOWED 裡的 4 個數字，改成你在上一關抄下的卡號。',
      learn: () => [pill('l8', 'con-l8-4', '比對卡號', 'l8'), pill('l6', 'con-l6-3', '伺服馬達', 'l8')],
      starter: `#include <SPI.h>
#include <MFRC522.h>
#include <Servo.h>

const int SERVO_PIN = 6, GREEN = 4, RED = 5, BUZZ = 7;
const byte ALLOWED[4] = {0xDE, 0xAD, 0xBE, 0xEF};   // 換成你的卡號

MFRC522 rfid(10, 9);
Servo door;

void setup() {
  SPI.begin();
  rfid.PCD_Init();
  door.attach(SERVO_PIN);
  door.write(0);
  pinMode(GREEN, OUTPUT);
  pinMode(RED, OUTPUT);
}

void loop() {
  if (!rfid.PICC_IsNewCardPresent() || !rfid.PICC_ReadCardSerial()) return;
  bool ok = rfid.uid.size == 4 && memcmp(rfid.uid.uidByte, ALLOWED, 4) == 0;
  // 1. 如果 ok：綠燈亮、tone(BUZZ, 1500, 200)、門轉到 90 度、等 3 秒、門轉回 0 度、綠燈關
  // 2. 否則：紅燈亮、tone(BUZZ, 200, 500)、等 1 秒、紅燈關

  rfid.PICC_HaltA();
}`,
      tests: [
        [/if\s*\(\s*ok\s*\)/g, 1, '有問「是不是對的卡」', '第 1 步：if (ok) { … }'],
        [c => /digitalWrite\s*\(\s*GREEN\s*,\s*HIGH\s*\)/.test(inside(c, /if\s*\(\s*ok\s*\)/)) && /door\.write\s*\(\s*90\s*\)/.test(inside(c, /if\s*\(\s*ok\s*\)/)), 0, '對的卡：綠燈亮、開門', '在 if (ok) 裡：digitalWrite(GREEN, HIGH); … door.write(90);'],
        [c => /delay\s*\(\s*3000\s*\)/.test(inside(c, /if\s*\(\s*ok\s*\)/)) && /door\.write\s*\(\s*0\s*\)/.test(inside(c, /if\s*\(\s*ok\s*\)/)), 0, '開 3 秒後關門', '開門後 delay(3000); 再 door.write(0);'],
        [c => /digitalWrite\s*\(\s*RED\s*,\s*HIGH\s*\)/.test(inside(c, /else\s*(?=\{)/)) && /tone\s*\(\s*BUZZ\s*,\s*200/.test(inside(c, /else\s*(?=\{)/)), 0, '錯的卡：紅燈、低音', '} else { digitalWrite(RED, HIGH); tone(BUZZ, 200, 500); … }']
      ],
      hints: ['骨架：\nif (ok) {\n  …\n} else {\n  …\n}', '對的卡那段 6 行：\ndigitalWrite(GREEN, HIGH);\ntone(BUZZ, 1500, 200);\ndoor.write(90);\ndelay(3000);\ndoor.write(0);\ndigitalWrite(GREEN, LOW);', '錯的卡那段 4 行：\ndigitalWrite(RED, HIGH);\ntone(BUZZ, 200, 500);\ndelay(1000);\ndigitalWrite(RED, LOW);'],
      answer: `#include <SPI.h>
#include <MFRC522.h>
#include <Servo.h>

const int SERVO_PIN = 6, GREEN = 4, RED = 5, BUZZ = 7;
const byte ALLOWED[4] = {0xDE, 0xAD, 0xBE, 0xEF};

MFRC522 rfid(10, 9);
Servo door;

void setup() {
  SPI.begin();
  rfid.PCD_Init();
  door.attach(SERVO_PIN);
  door.write(0);
  pinMode(GREEN, OUTPUT);
  pinMode(RED, OUTPUT);
}

void loop() {
  if (!rfid.PICC_IsNewCardPresent() || !rfid.PICC_ReadCardSerial()) return;
  bool ok = rfid.uid.size == 4 && memcmp(rfid.uid.uidByte, ALLOWED, 4) == 0;
  if (ok) {
    digitalWrite(GREEN, HIGH);
    tone(BUZZ, 1500, 200);
    door.write(90);
    delay(3000);
    door.write(0);
    digitalWrite(GREEN, LOW);
  } else {
    digitalWrite(RED, HIGH);
    tone(BUZZ, 200, 500);
    delay(1000);
    digitalWrite(RED, LOW);
  }
  rfid.PICC_HaltA();
}`,
      see: ['你的卡：綠燈、嗶、門開 3 秒。別的卡：紅燈、低沉的嗶。'],
      play: ['把 ALLOWED 改錯一個數字，你的卡還能開門嗎？']
    },
    {
      kind: 'write', title: '連錯三次就鎖住',
      goal: '連續刷錯 3 次，嗶 10 秒鎖定；中間只要刷對一次，次數就歸零。',
      think: ['準備一個盒子 fails 記「連錯幾次」', '刷對：fails 歸零', '刷錯：fails 加 1；如果到 3 次 → 嗶 10 下（每秒一下），然後 fails 歸零'],
      fade: true,
      learn: () => [pill('l8', 'con-l8-5', '計數器', 'l8'), pill('l2', 'code-math', '++ 加 1', 'l8')],
      starter: `#include <SPI.h>
#include <MFRC522.h>
#include <Servo.h>

const int SERVO_PIN = 6, GREEN = 4, RED = 5, BUZZ = 7;
const byte ALLOWED[4] = {0xDE, 0xAD, 0xBE, 0xEF};   // 換成你的卡號

MFRC522 rfid(10, 9);
Servo door;
// 1. 在這裡準備盒子 fails（整數，從 0 開始）


void setup() {
  SPI.begin();
  rfid.PCD_Init();
  door.attach(SERVO_PIN);
  door.write(0);
  pinMode(GREEN, OUTPUT);
  pinMode(RED, OUTPUT);
}

void loop() {
  if (!rfid.PICC_IsNewCardPresent() || !rfid.PICC_ReadCardSerial()) return;
  bool ok = rfid.uid.size == 4 && memcmp(rfid.uid.uidByte, ALLOWED, 4) == 0;
  if (ok) {
    // 2. fails 歸零
    digitalWrite(GREEN, HIGH);
    tone(BUZZ, 1500, 200);
    door.write(90);
    delay(3000);
    door.write(0);
    digitalWrite(GREEN, LOW);
  } else {
    // 3. fails 加 1
    digitalWrite(RED, HIGH);
    tone(BUZZ, 200, 500);
    delay(1000);
    digitalWrite(RED, LOW);
    // 4. 如果 fails 大於等於 3：重複 10 次（嗶一下、等 1 秒），然後 fails 歸零

  }
  rfid.PICC_HaltA();
}`,
      tests: [
        [/int\s+fails\s*=\s*0/g, 1, '有 fails 盒子', '第 1 步：在最上面寫 int fails = 0;'],
        [c => /int\s+fails/.test(c) && !/\bint\s+fails\b/.test(inside(c, /void\s+loop\s*\(\s*\)/)), 0, '盒子放在 loop 外面', 'int fails = 0; 要寫在 loop 外面（最上面），寫在 loop 裡每次都會變回 0'],
        [c => /fails\s*=\s*0\s*;/.test(inside(c, /if\s*\(\s*ok\s*\)/)), 0, '刷對就歸零', '在 if (ok) 裡寫 fails = 0;'],
        [c => /fails\s*\+\+|fails\s*\+=\s*1/.test(inside(c, /else\s*(?=\{)/)), 0, '刷錯就加 1', '在 else 裡寫 fails++;'],
        [c => /if\s*\(\s*fails\s*>=\s*3\s*\)/.test(inside(c, /else\s*(?=\{)/)), 0, '錯的那段裡問「到 3 次了嗎」', '在 else 裡寫 if (fails >= 3) { … }'],
        [c => /for\s*\(/.test(inside(c, /if\s*\(\s*fails\s*>=\s*3\s*\)/)) && /fails\s*=\s*0\s*;/.test(inside(c, /if\s*\(\s*fails\s*>=\s*3\s*\)/)), 0, '鎖定：重複嗶，再歸零', 'if (fails >= 3) 裡：for 重複 10 次嗶，最後 fails = 0;']
      ],
      hints: ['第 1 步：int fails = 0;（寫在 Servo door; 下面）', '第 2 步 fails = 0;、第 3 步 fails++;', '第 4 步：\nif (fails >= 3) {\n  for (int i = 0; i < 10; i++) {\n    tone(BUZZ, 800, 300);\n    delay(1000);\n  }\n  fails = 0;\n}'],
      answer: `#include <SPI.h>
#include <MFRC522.h>
#include <Servo.h>

const int SERVO_PIN = 6, GREEN = 4, RED = 5, BUZZ = 7;
const byte ALLOWED[4] = {0xDE, 0xAD, 0xBE, 0xEF};

MFRC522 rfid(10, 9);
Servo door;
int fails = 0;

void setup() {
  SPI.begin();
  rfid.PCD_Init();
  door.attach(SERVO_PIN);
  door.write(0);
  pinMode(GREEN, OUTPUT);
  pinMode(RED, OUTPUT);
}

void loop() {
  if (!rfid.PICC_IsNewCardPresent() || !rfid.PICC_ReadCardSerial()) return;
  bool ok = rfid.uid.size == 4 && memcmp(rfid.uid.uidByte, ALLOWED, 4) == 0;
  if (ok) {
    fails = 0;
    digitalWrite(GREEN, HIGH);
    tone(BUZZ, 1500, 200);
    door.write(90);
    delay(3000);
    door.write(0);
    digitalWrite(GREEN, LOW);
  } else {
    fails++;
    digitalWrite(RED, HIGH);
    tone(BUZZ, 200, 500);
    delay(1000);
    digitalWrite(RED, LOW);
    if (fails >= 3) {
      for (int i = 0; i < 10; i++) {
        tone(BUZZ, 800, 300);
        delay(1000);
      }
      fails = 0;
    }
  }
  rfid.PICC_HaltA();
}`,
      see: ['錯卡連刷 3 次：嗶 10 秒，這段時間刷什麼都沒反應。', '錯 2 次後刷對的卡：次數歸零，要再錯 3 次才會鎖。'],
      play: ['想一想：真正的門禁為什麼要「鎖定」？寫進學習歷程（防止一直亂試）。']
    }
  ]
},
l9: {
  levels: [
    {
      kind: 'blank', title: '板子傳一句話給網頁唸出來',
      goal: '按一下按鈕，監控視窗印出「SAY:記得喝水，休息一下」。接上本站的「會說話」頁，網頁就會唸出來。',
      think: ['做一個 say 指令：先印「SAY:」，再印那句話並換行', '按鈕「剛按下」那一刻，說一句話'],
      learn: () => [pill('l9', 'con-l9-4', '通訊協定：約好格式', 'l9'), pill('l3', 'code-static', '記住上一次', 'l9')],
      code: `const int BTN = 2;
bool last = HIGH;

void say(const char *text) {
  Serial.{{print}}("SAY:");        // 先印暗號，不換行
  Serial.{{println}}(text);        // 再印要說的話，換行
}

void setup() {
  Serial.begin(9600);
  pinMode(BTN, INPUT_PULLUP);
}

void loop() {
  bool now = digitalRead(BTN);
  if (last == {{HIGH}} && now == {{LOW}}) say("記得喝水，休息一下");
  last = now;
  delay(20);
}`,
      hints: ['暗號和話要印在同一行，所以第一個用 print（不換行）。', '第二個印完要換行：println。', '「剛按下」：上一次是沒按（HIGH），這一次是按下（LOW）。'],
      see: ['每按一下印一行 SAY:記得喝水，休息一下；按住不放只印一次。'],
      play: ['把「SAY:」改成「說:」，網頁還認得出來嗎？這就是為什麼要「事先約好格式」。']
    },
    {
      kind: 'write', title: '聽網頁的指令開關燈',
      goal: '網頁（或監控視窗）傳 LED:1，板子的內建燈亮，並回話「燈打開了」；傳 LED:0 就關燈。',
      think: ['有收到電腦傳來的字嗎？', '　有：讀一整行，去掉前後空白', '　如果是 LED:1 → 開燈、回話；如果是 LED:0 → 關燈、回話'],
      fade: true,
      learn: () => [pill('l9', 'con-l9-3', '序列通訊', 'l9'), pill('l9', 'con-l9-4', '通訊協定', 'l9')],
      starter: `void say(const char *text) { Serial.print("SAY:"); Serial.println(text); }

void setup() {
  Serial.begin(9600);
  Serial.setTimeout(50);
  pinMode(LED_BUILTIN, OUTPUT);
}

void loop() {
  // 1. 如果 Serial.available()（有收到字）：
  //      String cmd = Serial.readStringUntil('\\n');   讀到換行為止
  //      cmd.trim();                                  去掉前後空白
  //      如果 cmd == "LED:1"：開燈，say("燈打開了")
  //      如果 cmd == "LED:0"：關燈，say("燈關掉了")

}`,
      tests: [
        [/if\s*\(\s*Serial\.available\s*\(\s*\)\s*\)/g, 1, '有問「收到字了嗎」', '用 if (Serial.available()) { … } 包起來'],
        [c => /readStringUntil/.test(inside(c, /if\s*\(\s*Serial\.available/)), 0, '有讀一整行', '在 if 裡寫 String cmd = Serial.readStringUntil(\'\\n\');'],
        [/cmd\.trim\s*\(\s*\)/g, 1, '有去掉前後空白', 'cmd.trim(); 把換行和空白去掉，才比得對'],
        [c => /digitalWrite\s*\(\s*LED_BUILTIN\s*,\s*HIGH\s*\)/.test(inside(c, /if\s*\(\s*cmd\s*==\s*"LED:1"\s*\)/)), 0, 'LED:1 開燈', 'if (cmd == "LED:1") { digitalWrite(LED_BUILTIN, HIGH); say("燈打開了"); }'],
        [c => /digitalWrite\s*\(\s*LED_BUILTIN\s*,\s*LOW\s*\)/.test(inside(c, /if\s*\(\s*cmd\s*==\s*"LED:0"\s*\)/)), 0, 'LED:0 關燈', 'if (cmd == "LED:0") { digitalWrite(LED_BUILTIN, LOW); say("燈關掉了"); }']
      ],
      hints: ['外層：\nif (Serial.available()) {\n  …\n}', '裡面前兩行照著註解抄：\nString cmd = Serial.readStringUntil(\'\\n\');\ncmd.trim();', '比較文字一樣用 ==，文字要加雙引號：\nif (cmd == "LED:1") {\n  digitalWrite(LED_BUILTIN, HIGH);\n  say("燈打開了");\n}'],
      answer: `void say(const char *text) { Serial.print("SAY:"); Serial.println(text); }

void setup() {
  Serial.begin(9600);
  Serial.setTimeout(50);
  pinMode(LED_BUILTIN, OUTPUT);
}

void loop() {
  if (Serial.available()) {
    String cmd = Serial.readStringUntil('\\n');
    cmd.trim();
    if (cmd == "LED:1") {
      digitalWrite(LED_BUILTIN, HIGH);
      say("燈打開了");
    }
    if (cmd == "LED:0") {
      digitalWrite(LED_BUILTIN, LOW);
      say("燈關掉了");
    }
  }
}`,
      see: ['監控視窗輸入 LED:1 按 Enter：板子上 L 燈亮，印出 SAY:燈打開了。'],
      play: ['輸入 led:1（小寫）會怎樣？為什麼？']
    },
    {
      kind: 'order', title: '只在「剛靠近」那一刻打招呼',
      goal: '有人走近（30 cm 內）說一次「你好」，站著不動不會一直說；走遠（50 cm 外）再回來才會再說。',
      think: ['量距離', '如果 很近、而且之前「沒有人」、而且離上次說話超過 5 秒：', '　說你好、記住「現在有人」、記下說話時間', '如果 走遠了：記住「沒有人」'],
      fade: true,
      learn: () => [pill('l9', 'con-l9-5', '剛靠近那一刻', 'l9'), pill('l3', 'code-logic', '&& 三個都要成立', 'l9')],
      head: `const int TRIG = 9, ECHO = 10;
bool someone = false;
unsigned long lastSay = 0;

float readCm() {
  digitalWrite(TRIG, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  unsigned long us = pulseIn(ECHO, HIGH, 30000);
  return us == 0 ? 999 : us * 0.0343 / 2.0;
}

void say(const char *text) { Serial.print("SAY:"); Serial.println(text); }

void setup() {
  Serial.begin(9600);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
}

void loop() {`,
      lines: ['  float d = readCm();', '  if (d < 30 && !someone && millis() - lastSay > 5000) {', '    say("你好，歡迎回來");', '    someone = true;', '    lastSay = millis();', '  }', '  if (d > 50) someone = false;'],
      tail: `  delay(50);
}`,
      hints: ['先量距離，才能拿 d 去比。', '說完話之後，要記兩件事：someone = true; 和 lastSay = millis();', '「走遠了」那一行放在最後，在 if 的 } 之後。'],
      see: ['走近：說一次你好。站著不動：不再說。走遠再回來：又說一次。'],
      play: ['為什麼用 30 和 50 兩個不同的數字，不都用 40？（想想站在 40 cm 附近晃動會怎樣）']
    },
    {
      kind: 'blank', title: '（有語音模組再做）播放自己錄的聲音',
      goal: '按第 1 個按鈕，喇叭播放 microSD 卡裡的 0001.mp3。',
      think: ['開機時啟動語音模組，設定音量', '按鈕剛按下 → 叫模組播第 1 首'],
      intro: '這一關需要 DFPlayer Mini 語音模組和喇叭。沒有的話可以跳過，網頁唸字的版本已經能完成作品。要先安裝函式庫 DFRobotDFPlayerMini。',
      learn: () => [pill('l9', 'con-l9-2', '語音模組只負責下指令', 'l9')],
      code: `#include <SoftwareSerial.h>
#include <DFRobotDFPlayerMini.h>

SoftwareSerial dfSerial(7, 8);       // D7 接模組 TX；D8 經 1kΩ 接模組 RX
DFRobotDFPlayerMini df;
const int BTN = 2;
bool last = HIGH;

void setup() {
  dfSerial.begin(9600);
  pinMode(BTN, INPUT_PULLUP);
  delay(1000);                       // 等模組開機
  df.begin(dfSerial, false);
  delay(500);
  df.{{volume}}({{re:^([0-9]|[12][0-9]|30)$||18}});   // 音量 0～30
}

void loop() {
  bool now = digitalRead(BTN);
  if (last == HIGH && now == LOW) df.{{playMp3Folder}}(1);   // 播 mp3/0001.mp3
  last = now;
  delay(20);
}`,
      hints: ['音量的英文是 volume，後面填 0～30。', '從 mp3 資料夾播放：playMp3Folder（P、M、F 大寫）。', '卡片裡要有一個 mp3 資料夾，檔名是 0001.mp3。'],
      see: ['按按鈕：喇叭播出你錄的聲音。'],
      play: ['音量從 18 改成 25，會不會有雜音？']
    }
  ]
},
e1: {
  levels: [
    {
      kind: 'blank', title: '在監控視窗輸入距離',
      goal: '在監控視窗輸入 20 按 Enter，板子回答「收到 20.0 cm，回音 1166 us」。',
      think: ['沒收到字就先不做事', '讀出輸入的數字（可以有小數）', '清掉後面剩下的字，數字不合理就不做', '量一次回音時間並印出來'],
      intro: '監控視窗右下角要選「換行」（New Line），按 Enter 才會送出。',
      learn: () => [pill('e1', 'con-e1-2', '為什麼不只量一個距離', 'e1'), pill('l4', 'con-l4-3', 'Trig 與 Echo', 'e1')],
      code: `const int TRIG = 9, ECHO = 10;

unsigned long echoUs() {
  digitalWrite(TRIG, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  return {{pulseIn}}(ECHO, HIGH, 30000);
}

void setup() {
  Serial.begin(9600);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  Serial.println("輸入實際距離(cm)後按 Enter");
}

void loop() {
  if (!Serial.{{available}}()) return;           // 沒收到字，這一輪先結束
  float cm = Serial.{{parseFloat}}();             // 讀出一個數字（可有小數）
  while (Serial.available()) Serial.read();       // 清掉剩下的換行
  if (cm <= {{0}}) return;                        // 不合理的距離不做
  Serial.print("收到 "); Serial.print(cm, 1);
  Serial.print(" cm，回音 "); Serial.print(echoUs());
  Serial.println(" us");
}`,
      hints: ['量回音時間的指令和第 4 課一樣：pulseIn。', '「有收到東西嗎」用 available；把文字讀成小數用 parseFloat（F 大寫）。', '距離不可能是 0 或負的，所以 cm <= 0 就不做。'],
      see: ['輸入 20：印出收到 20.0 cm，回音約 1166 us。'],
      play: ['同一個距離輸入 5 次，回音時間每次一樣嗎？差多少？']
    },
    {
      kind: 'write', title: '量 50 次取平均',
      goal: '每輸入一次距離，板子連量 50 次，印出平均回音時間和有效次數。',
      think: ['準備 sum（加總）、n（有效次數），都從 0 開始', '重複 50 次：量一次；有收到回音（> 0）才加進 sum、n 加 1；等 60 毫秒', '平均 ＝ sum ÷ n'],
      fade: true,
      learn: () => [pill('e1', 'con-e1-4', '重複量的散布', 'e1'), pill('l2', 'code-math', '+= 和 ++', 'e1'), pill('l1', 'code-for', 'for 重複', 'e1')],
      starter: `const int TRIG = 9, ECHO = 10;
const int N = 50;

unsigned long echoUs() {
  digitalWrite(TRIG, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  return pulseIn(ECHO, HIGH, 30000);
}

void setup() {
  Serial.begin(9600);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
}

void loop() {
  if (!Serial.available()) return;
  float cm = Serial.parseFloat();
  while (Serial.available()) Serial.read();
  if (cm <= 0) return;

  // 1. 準備 float sum = 0; 和 int n = 0;

  // 2. 重複 N 次：
  //      unsigned long us = echoUs();
  //      如果 us > 0：sum 加上 us，n 加 1
  //      等 60 毫秒

  // 3. 如果 n 是 0：印「沒有收到回音」，return

  // 4. 算平均 mean = sum / n，印出 cm、mean、n

}`,
      tests: [
        [/float\s+sum\s*=\s*0/g, 1, '有 sum 盒子', '第 1 步：float sum = 0;'],
        [/int\s+n\s*=\s*0/g, 1, '有 n 盒子', '第 1 步：int n = 0;'],
        [/for\s*\(\s*int\s+(\w+)\s*=\s*0\s*;\s*\1\s*<\s*N\s*;/g, 1, '用 for 重複 N 次', '第 2 步：for (int i = 0; i < N; i++) { … }'],
        [c => /if\s*\(\s*us\s*>\s*0\s*\)/.test(inside(c, /for\s*\(/)), 0, '有回音才算', '在 for 裡面：if (us > 0) { … }'],
        [c => /sum\s*\+=\s*us/.test(inside(c, /if\s*\(\s*us\s*>\s*0\s*\)/)) && /n\s*\+\+|n\s*\+=\s*1/.test(inside(c, /if\s*\(\s*us\s*>\s*0\s*\)/)), 0, '有加總和計數', '在 if (us > 0) 裡：sum += us; n++;'],
        [c => /delay\s*\(\s*60\s*\)/.test(inside(c, /for\s*\(/)), 0, '每次之間等一下', 'for 裡面要 delay(60);，等上一次的回音消失'],
        [/sum\s*\/\s*n/g, 1, '有算平均', '平均：float mean = sum / n;']
      ],
      hints: ['第 2 步骨架：\nfor (int i = 0; i < N; i++) {\n  unsigned long us = echoUs();\n  if (us > 0) {\n    …\n  }\n  delay(60);\n}', 'if 裡面兩行：sum += us; 和 n++;', '第 3、4 步：\nif (n == 0) { Serial.println("沒有收到回音"); return; }\nfloat mean = sum / n;\nSerial.print(cm, 1); Serial.print(" cm, 平均 ");\nSerial.print(mean, 1); Serial.print(" us, 有效 ");\nSerial.println(n);'],
      answer: `const int TRIG = 9, ECHO = 10;
const int N = 50;

unsigned long echoUs() {
  digitalWrite(TRIG, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  return pulseIn(ECHO, HIGH, 30000);
}

void setup() {
  Serial.begin(9600);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
}

void loop() {
  if (!Serial.available()) return;
  float cm = Serial.parseFloat();
  while (Serial.available()) Serial.read();
  if (cm <= 0) return;

  float sum = 0;
  int n = 0;
  for (int i = 0; i < N; i++) {
    unsigned long us = echoUs();
    if (us > 0) {
      sum += us;
      n++;
    }
    delay(60);
  }
  if (n == 0) {
    Serial.println("沒有收到回音");
    return;
  }
  float mean = sum / n;
  Serial.print(cm, 1);
  Serial.print(" cm, 平均 ");
  Serial.print(mean, 1);
  Serial.print(" us, 有效 ");
  Serial.println(n);
}`,
      see: ['輸入 20，約 3 秒後印出「20.0 cm, 平均 1166.4 us, 有效 50」。'],
      play: ['把 delay(60) 改成 delay(5)，有效次數和平均會不會變怪？為什麼？']
    },
    {
      kind: 'order', title: '算出標準差（數字有多分散）',
      goal: '除了平均，再印出標準差：數字越集中，標準差越小。',
      think: ['平均 ＝ 加總 ÷ 次數', '變異數 ＝（平方和 － 次數 × 平均²）÷（次數 － 1）', '標準差 ＝ 變異數開根號（變異數不是正的就當 0）', '印出平均和標準差'],
      fade: true,
      learn: () => [pill('e1', 'con-e1-4', '不確定度', 'e1')],
      head: `const int TRIG = 9, ECHO = 10;
const int N = 50;

unsigned long echoUs() {
  digitalWrite(TRIG, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  return pulseIn(ECHO, HIGH, 30000);
}

void setup() {
  Serial.begin(9600);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
}

void loop() {
  if (!Serial.available()) return;
  float cm = Serial.parseFloat();
  while (Serial.available()) Serial.read();
  if (cm <= 0) return;
  float sum = 0, sumSq = 0;
  int n = 0;
  for (int i = 0; i < N; i++) {
    unsigned long us = echoUs();
    if (us > 0) { sum += us; sumSq += (float)us * us; n++; }
    delay(60);
  }
  if (n < 2) return;`,
      lines: ['  float mean = sum / n;', '  float var = (sumSq - n * mean * mean) / (n - 1);', '  float sd = var > 0 ? sqrt(var) : 0;', '  Serial.print(mean, 1);', '  Serial.print(" us ± ");', '  Serial.println(sd, 1);'],
      tail: '}',
      hints: ['要先有平均，才能算變異數（公式裡用到 mean）。', '有變異數才能開根號得到標準差 sd。', '印的順序：平均 → 「 us ± 」→ 標準差（最後一個用 println 換行）。'],
      see: ['輸入 20：印出「1166.4 us ± 3.2」這樣的結果。'],
      play: ['對著平整的牆、和對著一件衣服各量一次，標準差差多少？']
    },
    {
      kind: 'write', title: '直接算出音速',
      goal: '量完後多印一行「音速 ≈ 343 m/s」。',
      think: ['聲音來回走了 2 × 距離（公分）', '時間是 mean 微秒', '音速（公尺/秒）＝ 2 × cm ÷ 100 ÷（mean ÷ 1000000）＝ 2 × cm × 10000 ÷ mean'],
      fade: true,
      learn: () => [pill('e1', 'con-e1-3', '理論值 343 m/s', 'e1')],
      starter: `const int TRIG = 9, ECHO = 10;
const int N = 50;

unsigned long echoUs() {
  digitalWrite(TRIG, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  return pulseIn(ECHO, HIGH, 30000);
}

void setup() {
  Serial.begin(9600);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
}

void loop() {
  if (!Serial.available()) return;
  float cm = Serial.parseFloat();
  while (Serial.available()) Serial.read();
  if (cm <= 0) return;
  float sum = 0;
  int n = 0;
  for (int i = 0; i < N; i++) {
    unsigned long us = echoUs();
    if (us > 0) { sum += us; n++; }
    delay(60);
  }
  if (n == 0) return;
  float mean = sum / n;
  // 1. 算音速 v（公尺/秒）：2 × cm × 10000 ÷ mean

  // 2. 印出：音速 ≈ v m/s

}`,
      tests: [
        [/float\s+v\s*=/g, 1, '有 v 盒子', '第 1 步：float v = …;'],
        [c => { const m = c.match(/float\s+v\s*=([^;]*);/); return !!m && /cm/.test(m[1]) && /mean/.test(m[1]) && /2/.test(m[1]) && /(10000|1e4|1000000|1e6)/.test(m[1]); }, 0, '公式有用到距離、時間和單位換算', 'v = 2 * cm * 10000 / mean;（2 是來回、10000 是單位換算）'],
        [/Serial\.print(ln)?\s*\(\s*v\b/g, 1, '有印出 v', '用 Serial.print(v, 1); 印出來']
      ],
      hints: ['單位換算：公分 → 公尺要 ÷ 100；微秒 → 秒要 ÷ 1000000。兩個合起來就是 × 10000。', '第 1 步一行：float v = 2 * cm * 10000 / mean;', '第 2 步：\nSerial.print("音速 ≈ ");\nSerial.print(v, 1);\nSerial.println(" m/s");'],
      answer: `const int TRIG = 9, ECHO = 10;
const int N = 50;

unsigned long echoUs() {
  digitalWrite(TRIG, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  return pulseIn(ECHO, HIGH, 30000);
}

void setup() {
  Serial.begin(9600);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
}

void loop() {
  if (!Serial.available()) return;
  float cm = Serial.parseFloat();
  while (Serial.available()) Serial.read();
  if (cm <= 0) return;
  float sum = 0;
  int n = 0;
  for (int i = 0; i < N; i++) {
    unsigned long us = echoUs();
    if (us > 0) { sum += us; n++; }
    delay(60);
  }
  if (n == 0) return;
  float mean = sum / n;
  float v = 2 * cm * 10000 / mean;
  Serial.print("音速 ≈ ");
  Serial.print(v, 1);
  Serial.println(" m/s");
}`,
      see: ['輸入 20：印出「音速 ≈ 343.0 m/s」左右。'],
      play: ['只用一個距離算出來的音速，和用很多距離畫直線求斜率，哪個比較可信？（觀念 ①）']
    }
  ]
},
e2: {
  levels: [
    {
      kind: 'blank', title: '把讀數換成電壓',
      goal: '監控視窗每秒印出 A0 的電壓（0.000～5.000 V），轉電位器數字會變。',
      think: ['第一次讀的丟掉，等一下讓它穩定', '讀 200 次加起來', '平均 ÷ 1023 × 5V ＝ 電壓'],
      learn: () => [pill('e2', 'con-e2-3', '只能量電壓', 'e2'), pill('e2', 'con-e2-5', '200 次平均', 'e2')],
      code: `const float VREF = 5.00;     // 用三用電表量 5V 腳的實際電壓，填在這裡

float readV(int pin) {
  analogRead(pin);           // 第一次丟掉
  delayMicroseconds(200);
  long sum = 0;
  for (int i = 0; i < {{200}}; i++) sum += {{analogRead}}(pin);
  return sum / 200.0 * VREF / {{re:^1023([.]0)?$||1023.0}};
}

void setup() {
  Serial.begin(9600);
}

void loop() {
  Serial.println(readV(A0), 3);
  delay(1000);
}`,
      hints: ['重複次數和下面除的 200.0 一樣。', '讀類比腳：analogRead。', '讀數最大是 1023（代表 5V），所以除以 1023.0。'],
      see: ['電位器轉到底：約 5.000；轉到另一頭：約 0.000。'],
      play: ['把 200 改成 1，數字跳動會不會變大？']
    },
    {
      kind: 'write', title: '算出流過 LED 的電流',
      goal: '每秒印出一行「LED 電壓, 電流(mA)」，例如 1.852, 2.140。',
      think: ['A0 是電阻上面那端的電壓 vs，A1 是 LED 長腳的電壓 vd', '電阻兩端的電壓差 ＝ vs － vd', '電流 ＝ 電壓差 ÷ 電阻，再 × 1000 變成 mA'],
      fade: true,
      learn: () => [pill('e2', 'con-e2-3', '用電阻算電流', 'e2'), pill('e2', 'con-e2-2', 'I-V 曲線', 'e2')],
      starter: `const float VREF = 5.00;
const float R = 1000.0;      // 串聯電阻實際值（歐姆）

float readV(int pin) {
  analogRead(pin);
  delayMicroseconds(200);
  long sum = 0;
  for (int i = 0; i < 200; i++) sum += analogRead(pin);
  return sum / 200.0 * VREF / 1023.0;
}

void setup() {
  Serial.begin(9600);
  Serial.println("V_LED(V), I(mA)");
}

void loop() {
  // 1. 讀 A0 的電壓存進 vs，讀 A1 的電壓存進 vd

  // 2. 算電流 mA ＝（vs － vd）÷ R × 1000

  // 3. 印出 vd（3 位小數）、逗號、mA（3 位小數）

  delay(1000);
}`,
      tests: [
        [/float\s+vs\s*=\s*readV\s*\(\s*A0\s*\)/g, 1, '有讀 A0', 'float vs = readV(A0);'],
        [/float\s+vd\s*=\s*readV\s*\(\s*A1\s*\)/g, 1, '有讀 A1', 'float vd = readV(A1);'],
        [/\(\s*vs\s*-\s*vd\s*\)\s*\/\s*R/g, 1, '用電壓差 ÷ 電阻', '電流：(vs - vd) / R'],
        [/\*\s*1000/g, 1, '有換成毫安培', '最後 × 1000.0 變成 mA'],
        [/Serial\.print(ln)?\s*\(\s*vd\b/g, 1, '有印 LED 電壓', 'Serial.print(vd, 3);']
      ],
      hints: ['第 1 步兩行：\nfloat vs = readV(A0);\nfloat vd = readV(A1);', '第 2 步：float mA = (vs - vd) / R * 1000.0;', '第 3 步：\nSerial.print(vd, 3);\nSerial.print(", ");\nSerial.println(mA, 3);'],
      answer: `const float VREF = 5.00;
const float R = 1000.0;

float readV(int pin) {
  analogRead(pin);
  delayMicroseconds(200);
  long sum = 0;
  for (int i = 0; i < 200; i++) sum += analogRead(pin);
  return sum / 200.0 * VREF / 1023.0;
}

void setup() {
  Serial.begin(9600);
  Serial.println("V_LED(V), I(mA)");
}

void loop() {
  float vs = readV(A0);
  float vd = readV(A1);
  float mA = (vs - vd) / R * 1000.0;
  Serial.print(vd, 3);
  Serial.print(", ");
  Serial.println(mA, 3);
  delay(1000);
}`,
      see: ['慢慢轉電位器：LED 電壓到某個值（紅光約 1.8 V）之後，電流突然變大，燈也亮起來。'],
      play: ['換藍色 LED 再做一次，電流開始變大的電壓是多少？比紅色高還是低？（觀念 ③）']
    },
    {
      kind: 'order', title: '排出「讀電壓」的步驟',
      goal: '把 readV 的步驟排好，讀出來的電壓穩定、不亂跳。',
      think: ['先讀一次丟掉', '等 200 微秒讓它穩定', '準備加總的盒子', '讀 200 次加起來', '算平均並換成電壓'],
      fade: true,
      learn: () => [pill('e2', 'con-e2-5', '為什麼丟掉第一次', 'e2')],
      head: `const float VREF = 5.00;

float readV(int pin) {`,
      lines: ['  analogRead(pin);', '  delayMicroseconds(200);', '  long sum = 0;', '  for (int i = 0; i < 200; i++) sum += analogRead(pin);', '  return sum / 200.0 * VREF / 1023.0;'],
      tail: `}

void setup() {
  Serial.begin(9600);
}

void loop() {
  Serial.println(readV(A0), 3);
  delay(1000);
}`,
      hints: ['丟掉的那一次一定最先做。', '盒子 sum 要在 for 之前準備好。', 'return 一定是最後一行。'],
      see: ['和第 1 關一樣：穩定印出電壓。'],
      play: ['把 long sum 改成 int sum，200 次加起來會不會裝不下？（int 最大 32767）']
    },
    {
      kind: 'write', title: '順便算出 LED 的功率',
      goal: '每一行多印一個數字：LED 消耗的功率（mW）＝ 電壓 × 電流。',
      think: ['已經有 vd（V）和 mA（mA）', '功率 mW ＝ vd × mA', '多印一個逗號和功率'],
      fade: true,
      learn: () => [pill('e2', 'con-e2-2', 'I-V 曲線', 'e2')],
      starter: `const float VREF = 5.00;
const float R = 1000.0;

float readV(int pin) {
  analogRead(pin);
  delayMicroseconds(200);
  long sum = 0;
  for (int i = 0; i < 200; i++) sum += analogRead(pin);
  return sum / 200.0 * VREF / 1023.0;
}

void setup() {
  Serial.begin(9600);
  Serial.println("V_LED(V), I(mA), P(mW)");
}

void loop() {
  float vs = readV(A0);
  float vd = readV(A1);
  float mA = (vs - vd) / R * 1000.0;
  // 1. 算功率 mW ＝ vd × mA

  // 2. 印出 vd, mA, mW（三個數字用逗號隔開，最後換行）

  delay(1000);
}`,
      tests: [
        [/float\s+mW\s*=\s*(vd\s*\*\s*mA|mA\s*\*\s*vd)/g, 1, '有算功率', 'float mW = vd * mA;'],
        [/Serial\.println\s*\(\s*mW\b/g, 1, '最後印功率並換行', '最後一個：Serial.println(mW, 3);'],
        [/Serial\.print\s*\(\s*mA\b/g, 1, '中間印電流（不換行）', '中間的電流要用 print（不換行）：Serial.print(mA, 3);']
      ],
      hints: ['第 1 步一行：float mW = vd * mA;', '三個數字中間各印一個 ", "。', '只有最後一個用 println。'],
      answer: `const float VREF = 5.00;
const float R = 1000.0;

float readV(int pin) {
  analogRead(pin);
  delayMicroseconds(200);
  long sum = 0;
  for (int i = 0; i < 200; i++) sum += analogRead(pin);
  return sum / 200.0 * VREF / 1023.0;
}

void setup() {
  Serial.begin(9600);
  Serial.println("V_LED(V), I(mA), P(mW)");
}

void loop() {
  float vs = readV(A0);
  float vd = readV(A1);
  float mA = (vs - vd) / R * 1000.0;
  float mW = vd * mA;
  Serial.print(vd, 3);
  Serial.print(", ");
  Serial.print(mA, 3);
  Serial.print(", ");
  Serial.println(mW, 3);
  delay(1000);
}`,
      see: ['每行三個數字，例如 1.852, 2.140, 3.963。'],
      play: ['LED 的規格通常最大 20 mA，你的電路離上限還有多遠？']
    }
  ]
},
c1: {
  levels: [
    {
      kind: 'blank', title: '不用 delay，兩件事同時做',
      goal: '綠燈每 0.5 秒閃一次，同時每 2 秒印一次光線讀數，兩件事互不干擾。',
      think: ['看一眼時鐘 now', '距離上次閃燈滿 0.5 秒了嗎？滿了 → 記下時間、切換燈', '距離上次印字滿 2 秒了嗎？滿了 → 記下時間、印光線'],
      learn: () => [pill('c1', 'con-c1-3', '非阻塞排程', 'c1'), pill('l1', 'code-millis', 'millis 看時鐘', 'c1')],
      code: `const int GREEN = 3, LDR = A0;
unsigned long tBlink = 0, tPrint = 0;   // 每件事各自記「上次做的時間」

void setup() {
  pinMode(GREEN, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  unsigned long now = {{millis}}();
  if (now - tBlink >= {{500}}) {          // 滿 0.5 秒了嗎？
    tBlink = {{now}};                     // 記下這次的時間
    digitalWrite(GREEN, !digitalRead(GREEN));   // 亮變暗、暗變亮
  }
  if (now - tPrint >= {{2000}}) {         // 滿 2 秒了嗎？
    tPrint = now;
    Serial.println(analogRead(LDR));
  }
}`,
      hints: ['看時鐘：millis。', '0.5 秒＝500 毫秒，2 秒＝2000 毫秒。', '做完要把「上次的時間」更新成現在：tBlink = now;'],
      see: ['綠燈穩定地每 0.5 秒閃，監控視窗每 2 秒一個數字，用手遮光敏電阻數字會變小。'],
      play: ['在 loop 最後加 delay(1000);，閃燈還準嗎？這就是為什麼總整專題不用 delay。']
    },
    {
      kind: 'order', title: '排出「每 0.2 秒量一次」',
      goal: '每 0.2 秒讀一次距離和光線，其他時間不卡住。',
      think: ['看時鐘', '滿 0.2 秒了嗎？', '　記下時間', '　量距離、讀光線'],
      fade: true,
      learn: () => [pill('c1', 'con-c1-3', '非阻塞排程', 'c1'), pill('c1', 'con-c1-4', '光敏電阻分壓', 'c1')],
      head: `const int TRIG = 9, ECHO = 10, LDR = A0;
unsigned long tSense = 0;
float dist = 999;
int light = 0;

float readCm() {
  digitalWrite(TRIG, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  unsigned long us = pulseIn(ECHO, HIGH, 30000);
  return us == 0 ? 999 : us * 0.0343 / 2.0;
}

void setup() {
  Serial.begin(9600);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
}

void loop() {`,
      lines: ['  unsigned long now = millis();', '  if (now - tSense >= 200) {', '    tSense = now;', '    dist = readCm();', '    light = analogRead(LDR);', '  }'],
      alts: [['  unsigned long now = millis();', '  if (now - tSense >= 200) {', '    tSense = now;', '    light = analogRead(LDR);', '    dist = readCm();', '  }']],
      tail: `  Serial.print(dist); Serial.print("  "); Serial.println(light);
}`,
      hints: ['第一行一定是看時鐘：unsigned long now = millis();', '接著問：滿 200 毫秒了嗎？if (now - tSense >= 200) {', '進去後先更新時間，再量。最後 } 關掉 if。'],
      see: ['監控視窗不停印出距離和光線，數字每 0.2 秒更新一次。'],
      play: ['把 200 改成 1000，數字更新變慢，但印字的速度有變嗎？為什麼？']
    },
    {
      kind: 'write', title: '連續太近 2 秒才警告（避免誤報）',
      goal: '頭靠太近（35 cm 內）連續約 2 秒，紅燈才亮；只是晃一下不會亮。',
      think: ['每 0.2 秒量一次', '太近：次數加 1（最多加到 10）', '不近：次數歸零', '次數到 10（＝連續 2 秒）才算真的太近 → 紅燈亮'],
      fade: true,
      learn: () => [pill('c1', 'con-c1-5', '誤報和漏報', 'c1'), pill('l8', 'con-l8-5', '計數器', 'c1')],
      starter: `const int TRIG = 9, ECHO = 10, RED = 5;
const float TOO_CLOSE_CM = 35;
unsigned long tSense = 0;
float dist = 999;
byte closeCount = 0;              // 連續太近的次數

float readCm() {
  digitalWrite(TRIG, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  unsigned long us = pulseIn(ECHO, HIGH, 30000);
  return us == 0 ? 999 : us * 0.0343 / 2.0;
}

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(RED, OUTPUT);
}

void loop() {
  unsigned long now = millis();
  if (now - tSense >= 200) {
    tSense = now;
    dist = readCm();
    // 1. 如果 dist 小於 TOO_CLOSE_CM：closeCount 還不到 10 就加 1
    //    否則：closeCount 歸零

  }
  // 2. bool tooClose ＝ closeCount 大於等於 10

  // 3. 紅燈照 tooClose 亮或暗

}`,
      tests: [
        [c => /if\s*\(\s*dist\s*<\s*TOO_CLOSE_CM\s*\)/.test(inside(c, /if\s*\(\s*now\s*-\s*tSense/)), 0, '每次量完就判斷太近', '在 0.2 秒那段裡：if (dist < TOO_CLOSE_CM) { … }'],
        [c => /closeCount\s*\+\+|closeCount\s*\+=\s*1/.test(inside(c, /if\s*\(\s*dist\s*<\s*TOO_CLOSE_CM\s*\)/)) && /if\s*\(\s*closeCount\s*<\s*10\s*\)/.test(c), 0, '太近就加 1（最多到 10）', 'if (closeCount < 10) closeCount++;'],
        [/else\s*(\{\s*)?closeCount\s*=\s*0/g, 1, '不近就歸零', '} else { closeCount = 0; }'],
        [/bool\s+tooClose\s*=\s*closeCount\s*>=\s*10/g, 1, '連續 10 次才算太近', 'bool tooClose = closeCount >= 10;'],
        [/digitalWrite\s*\(\s*RED\s*,\s*tooClose\s*\)/g, 1, '紅燈跟著 tooClose', 'digitalWrite(RED, tooClose);']
      ],
      hints: ['第 1 步：\nif (dist < TOO_CLOSE_CM) {\n  if (closeCount < 10) closeCount++;\n} else {\n  closeCount = 0;\n}', '為什麼最多到 10？byte 最大 255，一直加會繞回 0；而且 10 就夠判斷了。', '第 2、3 步寫在 0.2 秒那段的外面：\nbool tooClose = closeCount >= 10;\ndigitalWrite(RED, tooClose);'],
      answer: `const int TRIG = 9, ECHO = 10, RED = 5;
const float TOO_CLOSE_CM = 35;
unsigned long tSense = 0;
float dist = 999;
byte closeCount = 0;

float readCm() {
  digitalWrite(TRIG, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  unsigned long us = pulseIn(ECHO, HIGH, 30000);
  return us == 0 ? 999 : us * 0.0343 / 2.0;
}

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(RED, OUTPUT);
}

void loop() {
  unsigned long now = millis();
  if (now - tSense >= 200) {
    tSense = now;
    dist = readCm();
    if (dist < TOO_CLOSE_CM) {
      if (closeCount < 10) closeCount++;
    } else {
      closeCount = 0;
    }
  }
  bool tooClose = closeCount >= 10;
  digitalWrite(RED, tooClose);
}`,
      see: ['手在 35 cm 內停 2 秒：紅燈亮。手快速揮過：紅燈不亮。'],
      play: ['把 10 改成 3 和 25，誤報和反應速度怎麼取捨？把你的選擇寫進歷程（觀念 ④）。']
    },
    {
      kind: 'write', title: '按一下，安靜 5 分鐘',
      goal: '警告時每秒嗶一聲；按下按鈕後 5 分鐘內不嗶（燈照常亮）。',
      think: ['按鈕被按：把「安靜到幾點」設成 現在 ＋ 5 分鐘', '要嗶之前多問一句：現在已經超過「安靜到的時間」了嗎？'],
      fade: true,
      learn: () => [pill('c1', 'con-c1-3', '非阻塞排程', 'c1'), pill('c1', 'con-c1-2', '需求先於零件', 'c1')],
      starter: `const int BTN = 2, BUZZ = 6, RED = 5;
unsigned long tBeep = 0, muteUntil = 0;
bool alarm = true;                 // 先假裝一直在警告，方便測試

void setup() {
  pinMode(BTN, INPUT_PULLUP);
  pinMode(RED, OUTPUT);
}

void loop() {
  unsigned long now = millis();
  // 1. 如果按鈕被按下（LOW）：muteUntil ＝ now ＋ 5 分鐘（5UL * 60UL * 1000UL）

  digitalWrite(RED, alarm);
  // 2. 如果（警告中 而且 現在超過 muteUntil 而且 距離上次嗶滿 1 秒）：
  //      tBeep ＝ now，嗶一聲

}`,
      tests: [
        [c => /muteUntil\s*=\s*now\s*\+/.test(inside(c, /if\s*\(\s*digitalRead\s*\(\s*BTN\s*\)\s*==\s*LOW\s*\)/)) || /if\s*\(\s*digitalRead\s*\(\s*BTN\s*\)\s*==\s*LOW\s*\)\s*muteUntil\s*=\s*now\s*\+/.test(c), 0, '按鈕設定安靜時間', 'if (digitalRead(BTN) == LOW) muteUntil = now + 5UL * 60UL * 1000UL;'],
        [/5UL\s*\*\s*60UL\s*\*\s*1000UL|300000/g, 1, '5 分鐘換成毫秒', '5 分鐘 ＝ 5UL * 60UL * 1000UL（或 300000）毫秒'],
        [/if\s*\(\s*alarm\s*&&\s*now\s*>\s*muteUntil\s*&&\s*now\s*-\s*tBeep\s*>=\s*1000\s*\)/g, 1, '三個條件都成立才嗶', 'if (alarm && now > muteUntil && now - tBeep >= 1000) { … }'],
        [c => /tBeep\s*=\s*now/.test(inside(c, /if\s*\(\s*alarm/)) && /tone\s*\(/.test(inside(c, /if\s*\(\s*alarm/)), 0, '嗶完記下時間', '在 if 裡：tBeep = now; tone(BUZZ, 900, 150);']
      ],
      hints: ['第 1 步一行：\nif (digitalRead(BTN) == LOW) muteUntil = now + 5UL * 60UL * 1000UL;', 'UL 是告訴板子「這是很大的正整數」，不加的話 5×60×1000 會算錯（int 裝不下）。', '第 2 步：\nif (alarm && now > muteUntil && now - tBeep >= 1000) {\n  tBeep = now;\n  tone(BUZZ, 900, 150);\n}'],
      answer: `const int BTN = 2, BUZZ = 6, RED = 5;
unsigned long tBeep = 0, muteUntil = 0;
bool alarm = true;

void setup() {
  pinMode(BTN, INPUT_PULLUP);
  pinMode(RED, OUTPUT);
}

void loop() {
  unsigned long now = millis();
  if (digitalRead(BTN) == LOW) muteUntil = now + 5UL * 60UL * 1000UL;
  digitalWrite(RED, alarm);
  if (alarm && now > muteUntil && now - tBeep >= 1000) {
    tBeep = now;
    tone(BUZZ, 900, 150);
  }
}`,
      see: ['一上傳就每秒嗶一聲、紅燈亮。按一下按鈕：不嗶了，紅燈還亮著。'],
      play: ['測試時把 5UL 改成 0UL 加 10 秒（10000UL），確認時間到會恢復嗶聲。']
    }
  ]
}
};

/* ---------- 共用工具 ---------- */
const parseBlank = spec => {
  if (spec.startsWith('re:')) { const [re, show] = spec.slice(3).split('||'); return { re: new RegExp(re), show }; }
  const alts = spec.split('|'); return { alts, show: alts[0] };
};
const MARK = /\{\{(.+?)\}\}/g;
const blanksOf = code => { const out = []; code.replace(MARK, (m, s) => { out.push(parseBlank(s)); return m; }); return out; };
const fill = (code, vals) => { let k = 0; return code.replace(MARK, (m, s) => { const v = vals ? (vals[k] || '').trim() : parseBlank(s).show; k++; return v || '___'; }); };
const answerOf = lv => lv.kind === 'blank' ? fill(lv.code) : lv.kind === 'order' ? [lv.head, ...lv.lines, lv.tail].join('\n') : lv.answer;
const strip = code => code.replace(/\/\*[\s\S]*?\*\//g, m => m.replace(/[^\n]/g, '')).replace(/\/\/.*$/gm, '');
// 找到 head 後面那一對 { } 裡面的內容（找不到就回傳 ''）；用來檢查「這行有沒有寫在對的 { } 裡」
const inside = (c, head, nth = 0) => {
  const re = new RegExp(head.source, 'g'); let m;
  for (let k = 0; (m = re.exec(c)); k++) {
    if (k < nth) continue;
    let p = m.index, par = 0;
    for (; p < c.length; p++) {
      const ch = c[p];
      if (ch === '(') par++;
      else if (ch === ')') par--;
      else if (par <= 0 && ch === '{') break;
      else if (par <= 0 && ch === ';') return '';
    }
    let depth = 0;
    for (let q = p; q < c.length; q++) {
      if (c[q] === '{') depth++;
      else if (c[q] === '}' && --depth === 0) return c.slice(p + 1, q);
    }
    return c.slice(p + 1);
  }
  return '';
};
const WALK_IF = /if\s*\(\s*walkRequest(\s*==\s*true)?\s*\)/;
const COUNT_IF = /if\s*\(\s*count\s*(==\s*5|>=\s*5)\s*\)/;
const noStr = code => strip(code).replace(/"(\\.|[^"\\])*"/g, '""').replace(/'(\\.|[^'\\])*'/g, "''");

// 新手最常犯的錯：大小寫、全形符號、少分號、括號沒成對
const WORDS = ['pinMode', 'digitalWrite', 'digitalRead', 'analogWrite', 'analogRead', 'delay', 'millis', 'micros', 'HIGH', 'LOW', 'OUTPUT', 'INPUT', 'INPUT_PULLUP', 'Serial', 'println', 'print', 'begin', 'tone', 'random', 'randomSeed', 'map', 'void', 'setup', 'loop', 'int', 'float', 'bool', 'true', 'false', 'if', 'else', 'for', 'while', 'return', 'const', 'unsigned', 'long'];
// 程式上色用全站共用的 CODECOLOR（在 codehelp.js）
const { highlight, HL } = window.CODECOLOR;
// 游標旁邊如果是括號，找出它的另一半（略過註解、字串）
function pairAt(code, pos) {
  const mask = code.replace(HL, (w, pp, cm, st) => (cm || st) ? w.replace(/[^\n]/g, ' ') : w);
  const OPEN = '({[', CLOSE = ')}]';
  for (const p of [pos - 1, pos]) {
    const ch = mask[p]; if (!ch) continue;
    let k = OPEN.indexOf(ch), dir = 1;
    if (k < 0) { k = CLOSE.indexOf(ch); dir = -1; }
    if (k < 0) continue;
    const me = dir > 0 ? OPEN[k] : CLOSE[k], other = dir > 0 ? CLOSE[k] : OPEN[k];
    for (let q = p + dir, d = 0; q >= 0 && q < mask.length; q += dir) {
      if (mask[q] === me) d++;
      else if (mask[q] === other && d-- === 0) return [p, q];
    }
    return [p];
  }
  return [];
}
const lineNums = code => Array.from({ length: code.split('\n').length }, (_, k) => k + 1).join('\n');
function sync(t) {
  const ed = t.closest('.ed'); if (!ed) return;
  const hl = ed.querySelector('.hl'), gut = ed.querySelector('.gut');
  hl.scrollTop = t.scrollTop; hl.scrollLeft = t.scrollLeft; gut.scrollTop = t.scrollTop;
}
function paint(t, noMarks) {
  const ed = t.closest('.ed'); if (!ed) return;
  const v = t.value, focused = !noMarks && document.activeElement === t && t.selectionStart === t.selectionEnd;
  ed.querySelector('.hl code').innerHTML = highlight(v, focused ? pairAt(v, t.selectionStart) : []);
  t.style.height = 'auto'; if (t.scrollHeight) t.style.height = t.scrollHeight + 'px';   // 框跟著程式長高，不用上下捲
  const gut = ed.querySelector('.gut'), n = lineNums(v);
  if (gut.textContent !== n) gut.textContent = n;
  sync(t);
}

// 追蹤每一對 { } 是誰的（if、else、for、while、函式），像編譯器一樣找出放錯位置的 }
const KINDNAME = { if: 'if', else: 'else', for: 'for 迴圈', while: 'while 迴圈', fn: '函式', other: '一段' };
function blocks(code) {
  const out = [];
  // 註解、字串換成空白，但保留換行，行號才對得上
  const c = code.replace(/\/\*[\s\S]*?\*\//g, m => m.replace(/[^\n]/g, ' ')).replace(/\/\/.*$/gm, '')
    .replace(/"(\\.|[^"\\\n])*"/g, '""').replace(/'(\\.|[^'\\\n])*'/g, "''");
  const toks = []; let line = 1;
  const re = /\n|[A-Za-z_]\w*|[{}();]/g; let m;
  while ((m = re.exec(c))) { if (m[0] === '\n') line++; else toks.push({ t: m[0], line }); }
  const stack = []; let start = 0, par = 0, lastClosed = null;
  toks.forEach((k, i) => {
    if (k.t === '(') par++;
    else if (k.t === ')') par--;
    else if (k.t === '{') {
      const h = toks.slice(start, i).map(x => x.t);
      const kind = h[0] === 'if' ? 'if' : h[0] === 'else' ? (h[1] === 'if' ? 'if' : 'else') : h[0] === 'for' ? 'for' : h[0] === 'while' ? 'while' : h.includes('(') ? 'fn' : 'other';
      stack.push({ kind, line: k.line }); start = i + 1; par = 0;
    } else if (k.t === '}') {
      const b = stack.pop();
      if (!b) { out.push(`第 ${k.line} 行多了一個 }：它前面沒有可以關的 {。`); lastClosed = null; }
      else lastClosed = b;
      start = i + 1; par = 0;
    } else if (k.t === ';' && par <= 0) { start = i + 1; }
    if (k.t === 'else') {
      const prev = toks[i - 1];
      if (prev && prev.t === '}' && lastClosed && lastClosed.kind !== 'if')
        out.push(`第 ${k.line} 行的 else 找不到它的 if：else 前面那個 } 關掉的是第 ${lastClosed.line} 行的 ${KINDNAME[lastClosed.kind]}，不是 if。通常是上面少了一個 }：先用一個 } 把 ${KINDNAME[lastClosed.kind]} 關起來，再用「} else {」接在 if 後面。（IDE 會說 expected '}' before 'else'）`);
      else if (prev && prev.t !== '}' && prev.t !== ';') out.push(`第 ${k.line} 行的 else 前面要先用 } 把 if 那段關起來，寫成「} else {」。`);
    }
  });
  stack.forEach(b => out.push(`第 ${b.line} 行的 ${KINDNAME[b.kind]} 打開了 {，但一直沒有關起來（也可能是它裡面某一段少了 }）。`));
  return out;
}

function lint(code) {
  const out = [], c = noStr(code);
  const fw = c.match(/[；，（）＂“”＝＋｛｝]/);
  if (fw) out.push(`程式裡有全形符號「${fw[0]}」：符號要用英文輸入法打（半形）。中文只能放在 "引號" 裡或 // 註解後面。`);
  const seen = new Set();
  (c.match(/[A-Za-z_]\w*/g) || []).forEach(w => {
    if (WORDS.includes(w) || seen.has(w)) return;
    const right = WORDS.find(x => x.toLowerCase() === w.toLowerCase());
    if (right) { seen.add(w); out.push(`「${w}」大小寫不對，要寫成「${right}」。Arduino 會分大小寫。`); }
  });
  out.push(...blocks(code));
  // for (i = 0 …) 的 i 沒宣告
  (c.match(/for\s*\(\s*([A-Za-z_]\w*)\s*=/g) || []).forEach(m => {
    const v = m.match(/\(\s*(\w+)/)[1];
    if (!new RegExp(`\\b(int|long|byte)\\s+${v}\\b`).test(c)) out.push(`for 裡的 ${v} 沒有先宣告：要寫成 for (int ${v} = 0; …)，前面加 int。`);
  });
  // 拼字打錯（例如 ramdom → random）：只看「後面有括號」、而且程式裡沒有自己定義的名字
  const dist = (a, b) => { const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; };
  const FN = ['pinMode', 'digitalWrite', 'digitalRead', 'analogWrite', 'analogRead', 'delay', 'millis', 'micros', 'println', 'print', 'begin', 'tone', 'noTone', 'random', 'randomSeed', 'map', 'setup', 'loop'];
  (c.match(/[A-Za-z_]\w*(?=\s*\()/g) || []).forEach(w => {
    if (FN.includes(w) || seen.has(w) || w.length < 4 || new RegExp(`\\b(void|int|long|bool|float|byte|unsigned)\\s+${w}\\s*\\(`).test(c)) return;
    const right = FN.find(x => x.toLowerCase() !== w.toLowerCase() && dist(x.toLowerCase(), w.toLowerCase()) <= (x.length >= 7 ? 2 : 1));
    if (right) { seen.add(w); out.push(`「${w}」是不是打錯了？應該是「${right}」。拼錯的話 IDE 會說 '${w}' was not declared in this scope。`); }
  });
  const cnt = (s, ch) => s.split(ch).length - 1;
  if (cnt(c, '(') !== cnt(c, ')')) out.push(`小括號沒有成對：( 有 ${cnt(c, '(')} 個、) 有 ${cnt(c, ')')} 個。`);
  c.split('\n').forEach((ln, i) => {
    const t = ln.trim();
    if (/\)$/.test(t) && !/^(if|for|while|else|void|int|bool|float|unsigned|long|switch|\}|#)/.test(t)) out.push(`第 ${i + 1} 行「${t.slice(0, 40)}」最後好像少了分號 ;`);
  });
  return out;
}

const SEED = s => { let h = 7; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) % 2147483647; return () => (h = (h * 48271) % 2147483647) / 2147483647; };
function shuffled(lv, key) {
  const n = lv.lines.length, rnd = SEED(key), okSets = [lv.lines, ...(lv.alts || [])].map(a => a.map(s => s.trim()).join('\n'));
  for (let tries = 0; tries < 50; tries++) {
    const p = [...Array(n).keys()];
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; }
    if (!okSets.includes(p.map(k => lv.lines[k].trim()).join('\n'))) return p;
  }
  return [...Array(n).keys()].reverse();
}

/* ---------- 畫面 ---------- */
function levelHTML(id, lv, i, st) {
  const [kname, star] = KIND[lv.kind];
  const done = (st.done || [])[i];
  const learn = lv.learn ? lv.learn() : [];
  const think = `<ol>${lv.think.map(t => `<li>${terms(t)}</li>`).join('')}</ol>`;
  let body = '';
  if (lv.kind === 'blank') {
    const vals = (st.vals || {})[i] || [];
    let k = 0;
    // 空格先換成記號再上色，上色後再把記號換成輸入框
    const specs = blanksOf(lv.code);
    const html = highlight(lv.code.replace(MARK, '\uE000')).replace(/ $/, '').replace(/\uE000/g, () => {
      const b = specs[k], w = Math.max(3, b.show.length + 1);
      return `<input class="bl" data-k="${k}" value="${esc(vals[k++] || '')}" size="${w}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="空格 ${k}">`;
    });
    body = `<p class="src">把空格填好（點空格就能打字）。填完按「檢查」。</p><pre class="pcode">${html}</pre>`;
  } else if (lv.kind === 'order') {
    const ord = ((st.ord || {})[i] && st.ord[i].length === lv.lines.length) ? st.ord[i] : shuffled(lv, id + i);
    body = `<p class="src">中間這幾行被打亂了。用 ↑ ↓ 把它們排回正確順序，再按「檢查」。</p>
      <pre class="pcode fixed">${highlight(lv.head).replace(/ $/, "")}</pre>
      <ol class="ord">${ord.map(k => `<li data-k="${k}"><code>${highlight(lv.lines[k]).replace(/ $/, "")}</code><span><button type="button" data-mv="-1" aria-label="往上">↑</button><button type="button" data-mv="1" aria-label="往下">↓</button></span></li>`).join('')}</ol>
      <pre class="pcode fixed">${highlight(lv.tail).replace(/ $/, "")}</pre>`;
  } else {
    const txt = (st.text || {})[i], src = txt || lv.starter;
    const rows = Math.min(30, src.split('\n').length + 2);
    body = `<p class="src">在 <code>//</code> 中文步驟的下面，一句中文寫成一兩行程式。寫完按「檢查」。<br>小幫手：游標停在 <code>{</code> 或 <code>}</code> 旁邊，它的另一半會亮起來，用來確認每個 { 被哪個 } 關掉。</p>
      <div class="ed"><pre class="gut" aria-hidden="true">${lineNums(src)}</pre><div class="edw"><pre class="hl" aria-hidden="true"><code>${highlight(src)}</code></pre><textarea class="wcode" rows="${rows}" spellcheck="false" autocapitalize="off" autocomplete="off" wrap="off" aria-label="在這裡寫程式">${esc(src)}</textarea></div></div>`;
  }
  return `<div class="lv${done ? ' done' : ''}" id="lv-${id}-${i + 1}" data-i="${i}">
    <div class="lvh"><span class="lvn">第 ${i + 1} 關</span><b>${lv.title}</b><span class="lvk">${kname} ${star}</span><span class="lvok">✓ 過關</span></div>
    ${lv.intro ? `<p class="note">${lv.intro}</p>` : ''}
    <p class="goal">🎯 <b>做完會看到：</b>${lv.goal}</p>
    ${lv.fade ? `<details class="think"><summary>🧠 先自己想：要分成哪幾步？想好再點開對照</summary>${think}</details>` : `<div class="think"><b>🧠 先用中文想：</b>${think}</div>`}
    ${learn.length ? `<p class="learn">📘 會用到（忘了就點）：${learn.join('')}</p>` : ''}
    ${body}
    <div class="lvbar">
      <button type="button" class="btn primary" data-act="check">✅ 檢查</button>
      <button type="button" class="btn" data-act="copy">📋 複製我的程式</button>
      <button type="button" class="btn" data-act="hint">💡 給我提示（0/${lv.hints.length}）</button>
      ${lv.kind === 'write' ? '<button type="button" class="btn" data-act="reset">↺ 重來</button>' : ''}
      <button type="button" class="btn" data-act="ans" hidden>👀 看參考答案</button>
    </div>
    <div class="fb" role="status" aria-live="polite"></div>
    <ol class="hints"></ol>
    <div class="ans" hidden><p class="src">這只是其中一種寫法。你的寫法不一樣，只要板子動作對就算過關。</p><pre class="pcode">${highlight(answerOf(lv)).replace(/ $/, "")}</pre></div>
    <div class="after"><b>📤 貼到 Arduino IDE 上傳，看看：</b><ul>${lv.see.map(t => `<li>${t}</li>`).join('')}</ul>
      ${lv.play ? `<p><b>🔬 再玩一下（改一個地方，先猜再上傳）：</b></p><ul>${lv.play.map(t => `<li>${terms(t)}</li>`).join('')}</ul>` : ''}
      <label class="inline"><input type="checkbox" data-act="done"${done ? ' checked' : ''}> 我上傳了，板子真的照這樣動 → 過關！</label></div>
  </div>`;
}

/* ---------- 名詞小視窗：提示裡的指令點一下，就跳出白話說明 ---------- */
// t：標題；d：白話說明；ex：例子；at：[第幾課, 複習的錨點]；first：第一次教的課（之前的課點到會標「新東西」）
const GLOSS = {
  'randomSeed': { t: 'randomSeed(…)：把亂數「洗牌」', d: 'random 其實是照一張固定的表在出數字，所以每次開機出的順序都一樣。randomSeed 就像開始前先洗牌：給它一個每次都不一樣的數字，亂數順序就每次都不同。只要在 setup 裡寫一次。', ex: 'randomSeed(analogRead(A5));   // 用 A5 的雜訊來洗牌', first: 'l2', at: ['l2', 'code-random'] },
  'analogRead': { t: 'analogRead(腳位)：讀出 0～1023 的數字', d: '讀 A0～A5 這種「類比腳」上的電壓，變成 0（0V）到 1023（5V）之間的數字。digitalRead 只分「有電、沒電」兩種，analogRead 可以分成 1024 級。', ex: 'int v = analogRead(A0);   // 旋鈕轉到一半，大約讀到 512', first: 'l2', at: ['l2', 'code-aread'] },
  'A5': { t: 'A5：板子下排的類比腳', d: 'Arduino 下排右邊有 A0～A5 六個類比腳。A5 如果什麼都沒接（空著），讀到的數字會因為空氣中的電磁雜訊一直亂跳，每次開機都不一樣，正好拿來給 randomSeed 洗牌。', ex: 'analogRead(A5)   // 空著的腳：每次讀都不太一樣', first: 'l2' },
  'A0': { t: 'A0：板子下排的類比腳', d: 'A0～A5 可以用 analogRead 讀出 0～1023 的數字，用來接旋鈕、光敏電阻這種「不是只有開和關」的零件。', ex: 'int knob = analogRead(A0);', first: 'l3', at: ['l2', 'code-aread'] },
  'random': { t: 'random(最小, 最大)：抽一個隨機數', d: '從「最小」到「最大減 1」之間隨便抽一個整數。注意最大那個數抽不到：random(2000, 6000) 會抽到 2000～5999。', ex: 'delay(random(2000, 6000));   // 隨機等 2～6 秒', first: 'l2', at: ['l2', 'code-random'] },
  'millis': { t: 'millis()：板子開機到現在幾毫秒', d: '像看一眼時鐘。它自己一直在走，不會讓板子停下來。要算「過了多久」：現在再看一次時鐘，減掉剛才記下的時間。', ex: 'unsigned long start = millis();\n// ……\nunsigned long t = millis() - start;   // 過了多久', first: 'l1', at: ['l1', 'code-millis'] },
  'unsigned long': { t: 'unsigned long：很大的「正整數盒子」', d: 'int 最大只裝得下 32767，但 millis() 幾秒就超過了。unsigned long 可以裝到 40 多億，而且沒有負數（unsigned＝沒有正負號），專門拿來裝時間。', ex: 'unsigned long start = millis();', first: 'l1', at: ['l1', 'code-millis'] },
  'delay': { t: 'delay(毫秒)：原地等', d: '讓板子停下來等，等的時候什麼都不做（連按鈕都不看）。1000 毫秒＝1 秒。', ex: 'delay(500);   // 等 0.5 秒', first: 'l0', at: ['l0', 'code-delay'] },
  'digitalWrite': { t: 'digitalWrite(腳位, HIGH/LOW)：送電或斷電', d: '讓某一支腳送出 5V（HIGH）或 0V（LOW），就像開關燈。', ex: 'digitalWrite(LED, HIGH);   // 亮', first: 'l0', at: ['l0', 'code-dwrite'] },
  'digitalRead': { t: 'digitalRead(腳位)：讀有沒有電', d: '讀某一支腳現在是 HIGH 還是 LOW。接按鈕時用它看「有沒有被按」。', ex: 'if (digitalRead(BTN) == LOW) { … }   // 按下去了', first: 'l1', at: ['l1', 'code-dread'] },
  'pinMode': { t: 'pinMode(腳位, 模式)：先決定這支腳的工作', d: '每支腳用之前要先說好：要「輸出」（OUTPUT，控制燈、蜂鳴器）還是「輸入」（INPUT_PULLUP，讀按鈕）。寫在 setup 裡。', ex: 'pinMode(LED, OUTPUT);', first: 'l0', at: ['l0', 'code-pinmode'] },
  'OUTPUT': { t: 'OUTPUT：這支腳負責「送出去」', d: '接 LED、蜂鳴器這種要「被控制」的零件時用。要全部大寫。', ex: 'pinMode(LED, OUTPUT);', first: 'l0', at: ['l0', 'code-pinmode'] },
  'INPUT_PULLUP': { t: 'INPUT_PULLUP：讀按鈕，打開內建彈簧', d: '板子裡面有一個像彈簧的電阻，平常把腳拉到 HIGH。按鈕按下去接到 GND，就變成 LOW。所以：沒按＝HIGH，按下＝LOW（跟直覺相反）。', ex: 'pinMode(BTN, INPUT_PULLUP);', first: 'l1', at: ['l1', 'code-pullup'] },
  'HIGH': { t: 'HIGH：有電（5V）', d: '寫出去時代表「送電」，讀進來時代表「這支腳有電」。', ex: 'digitalWrite(LED, HIGH);', first: 'l0', at: ['l0', 'code-dwrite'] },
  'LOW': { t: 'LOW：沒電（0V）', d: '寫出去時代表「斷電」，讀進來時代表「這支腳沒電」。用 INPUT_PULLUP 接按鈕時，按下去就讀到 LOW。', ex: 'digitalWrite(LED, LOW);', first: 'l0', at: ['l0', 'code-dwrite'] },
  'Serial.begin': { t: 'Serial.begin(9600)：打開跟電腦說話的通道', d: '寫在 setup 裡一次。9600 是說話速度，序列埠監控視窗右下角也要選 9600，兩邊才聽得懂。', ex: 'Serial.begin(9600);', first: 'l0', at: ['l0', 'code-sbegin'] },
  'Serial.println': { t: 'Serial.println(…)：印一行字，然後換行', d: '把文字或數字印到電腦的序列埠監控視窗。文字要用英文雙引號 " " 包起來；印完會換到下一行。', ex: 'Serial.println("開始囉");', first: 'l0', at: ['l0', 'code-println'] },
  'Serial.print': { t: 'Serial.print(…)：印字，但不換行', d: '跟 println 一樣會印，但印完不換行，下一個 print 會接在同一行後面。用來拼出「反應時間：235 ms」這種一整行。', ex: 'Serial.print("反應時間：");\nSerial.print(t);\nSerial.println(" ms");', first: 'l2', at: ['l2', 'code-print'] },
  'tone': { t: 'tone(腳位, 音高, 響多久)：讓蜂鳴器發聲', d: '第 2 個數字是音高（每秒振動幾次，越大越尖），第 3 個是響幾毫秒。tone 不會停下來等聲音響完，所以連續嗶要自己加 delay。', ex: 'tone(BUZZ, 1000, 200);   // 1000 的音高響 0.2 秒\ndelay(500);', first: 'l1', at: ['l1', 'code-tone'] },
  'for': { t: 'for：重複做幾次', d: '括號裡分三段：從幾開始；做到什麼時候；每次怎麼變。大括號裡的東西就會被重複做。', ex: 'for (int i = 0; i < 3; i++) {\n  // 這裡會做 3 次（i = 0、1、2）\n}', first: 'l1', at: ['l1', 'code-for'] },
  'while': { t: 'while (條件)：條件成立就一直做', d: '跟 if 很像，但 if 只問一次，while 會一直問、一直做，直到條件不成立才離開。大括號空的 {} 代表「什麼都不做，原地等」。', ex: 'while (digitalRead(BTN) == HIGH) {}   // 還沒按就一直等', first: 'l1', at: ['l1', 'code-while'] },
  'if': { t: 'if (條件)：如果……就……', d: '括號裡的條件成立，才做大括號裡的事。不成立可以接 else（否則）。', ex: 'if (walkRequest) {\n  // 有人按過\n} else {\n  // 沒人按\n}', first: 'l1', at: ['l1', 'code-if'] },
  'return': { t: 'return：馬上結束這一輪', d: '寫在 loop 裡時，代表「這一輪到此為止」，下面的程式都不做，直接從 loop 最上面重新開始。', ex: 'if (太早按) {\n  return;   // 這一回合作廢，重來\n}', first: 'l2', at: ['l2', 'code-return'] },
  'bool': { t: 'bool：只裝 true 或 false 的盒子', d: '用來「記住一件事有沒有發生」，例如有沒有人按過按鈕。true＝是，false＝不是。', ex: 'bool walkRequest = false;   // 一開始：沒有人按', first: 'l1', at: ['l1', 'code-bool'] },
  'float': { t: 'float：可以裝小數的盒子', d: 'int 只能裝整數，1234 ÷ 5 會變成 246（小數被丟掉）。用 float 才算得出 246.8。', ex: 'float total = 0;', first: 'l2', at: ['l2', 'code-float'] },
  'analogWrite': { t: 'analogWrite(腳位, 0～255)：調亮度', d: '不是只有開和關，可以調成 256 級：0 全暗、255 全亮、128 大約一半。只有腳位旁邊有 ~ 符號的腳（3、5、6、9、10、11）可以用。', ex: 'analogWrite(B, 128);   // 藍色半亮', first: 'l3', at: ['l3', 'code-awrite'] },
  'map': { t: 'map(值, 原最小, 原最大, 新最小, 新最大)：換算範圍', d: '像換匯率：把 0～1023 的數字，等比例換成 0～255。轉到一半（512）就會換成大約 127。', ex: 'int level = map(knob, 0, 1023, 0, 255);', first: 'l3', at: ['l3', 'code-map'] },
  'true': { t: 'true / false：是 / 不是', d: 'bool 盒子只裝這兩種值。', ex: 'walkRequest = true;', first: 'l1', at: ['l1', 'code-bool'] },
  'false': { t: 'true / false：是 / 不是', d: 'bool 盒子只裝這兩種值。', ex: 'walkRequest = false;', first: 'l1', at: ['l1', 'code-bool'] },
  '++': { t: '++：加 1', d: 'count++ 就是 count = count + 1 的簡寫。', ex: 'count++;   // 5 變成 6', first: 'l2', at: ['l2', 'code-math'] },
  '+=': { t: '+=：加上去', d: 'total += t 就是 total = total + t 的簡寫：把 t 加到 total 裡。', ex: 'total += t;', first: 'l2', at: ['l2', 'code-math'] },
  '==': { t: '==：比較「是不是一樣」', d: '兩個等號是「問問題」：左右一樣嗎？一個等號 = 是「放進盒子」，兩個意思完全不同，寫錯是新手最常見的錯誤。', ex: 'if (count == 5) { … }   // count 是 5 嗎？', first: 'l1', at: ['l1', 'code-compare'] },
  'pulseIn': { t: 'pulseIn(腳位, HIGH, 最久等幾微秒)：量一段電的時間', d: '等這支腳變成 HIGH，開始計時，等它變回 LOW 就停，告訴你中間經過幾微秒。超音波模組收到回音的時間，就用它量。等太久（超過第 3 個數字）還沒等到，就回傳 0。', ex: 'unsigned long us = pulseIn(ECHO, HIGH, 30000);', first: 'l4', at: ['l4', 'con-l4-3'] },
  'delayMicroseconds': { t: 'delayMicroseconds(微秒)：等非常短的時間', d: '跟 delay 一樣是原地等，但單位是微秒（百萬分之一秒）。delay(1) 是 1 毫秒＝1000 微秒。超音波的「喊一聲」只要 10 微秒，所以要用它。', ex: 'digitalWrite(TRIG, HIGH);\ndelayMicroseconds(10);\ndigitalWrite(TRIG, LOW);', first: 'l4', at: ['l4', 'con-l4-3'] },
  '#include': { t: '#include <工具箱.h>：借進別人寫好的工具箱', d: '寫在程式最上面，把函式庫（工具箱）借進來，才能用裡面的指令。工具箱要先在 Arduino IDE 左邊的「書本」圖示裡安裝。', ex: '#include <DHT.h>\n#include <Servo.h>', first: 'l5', at: ['l5', 'con-l5-2'] },
  'isnan': { t: 'isnan(數字)：這是「讀取失敗」嗎？', d: 'nan 是 not a number（不是數字）。DHT11 沒接好或讀太快時，會給你一個 nan。isnan 問：「這個是 nan 嗎？」是的話就代表讀取失敗。', ex: 'if (isnan(t)) {\n  Serial.println("讀不到");\n}', first: 'l5', at: ['l5', 'con-l5-3'] },
  'readTemperature': { t: 'dht.readTemperature()：讀溫度（°C）', d: '向 DHT11 要一次溫度，單位是攝氏度。讀濕度是 dht.readHumidity()。DHT11 每次讀要間隔 1～2 秒。', ex: 'float t = dht.readTemperature();', first: 'l5', at: ['l5', 'con-l5-3'] },
  'lcd.setCursor': { t: 'lcd.setCursor(第幾格, 第幾行)：移動游標', d: 'LCD 有 2 行、每行 16 格，都從 0 開始數。setCursor(0, 0) 是第 1 行第 1 格，setCursor(0, 1) 是第 2 行第 1 格。之後 lcd.print 就從那裡開始寫。', ex: 'lcd.setCursor(0, 1);\nlcd.print("H: 60 %");', first: 'l5', at: ['l5', 'con-l5-5'] },
  'lcd.clear': { t: 'lcd.clear()：清空畫面', d: '把 LCD 上的字全部擦掉，游標回到左上角。不先清，新的字會疊在舊的字上面。', ex: 'lcd.clear();', first: 'l5', at: ['l5', 'con-l5-5'] },
  'Servo': { t: 'Servo：伺服馬達工具箱', d: '伺服馬達可以轉到「指定角度」（0～180 度）。先 #include <Servo.h>，幫馬達取個名字（例如 Servo lid;），再 attach 接腳、write 轉角度。', ex: 'Servo lid;\nlid.attach(6);\nlid.write(90);', first: 'l6', at: ['l6', 'con-l6-3'] },
  'attach': { t: 'attach(腳位)：告訴馬達訊號線接在哪', d: '在 setup 裡寫一次，之後 write 才知道要從哪支腳送指令給馬達。', ex: 'lid.attach(6);', first: 'l6', at: ['l6', 'con-l6-3'] },
  'max': { t: 'max(a, b)、min(a, b)：取比較大 / 比較小的', d: 'max 給你兩個裡面比較大的，min 給你比較小的。median3 裡用它們組合出「三個數排在中間的那個」。', ex: 'max(3, 8)   // 8\nmin(3, 8)   // 3', first: 'l6', at: ['l6', 'con-l6-4'] },
  'HEX': { t: 'HEX：用 16 進位印', d: '16 進位用 0～9 和 A～F 表示數字（A＝10、F＝15）。遙控器代碼、卡號習慣用 16 進位寫，前面加 0x，例如 0x45。', ex: 'Serial.println(69, HEX);   // 印出 45', first: 'l7', at: ['l7', 'con-l7-3'] },
  'byte': { t: 'byte：0～255 的小盒子', d: '剛好裝 8 個 0 或 1（8 位元），最大 255。點矩陣的一列有 8 顆燈，剛好用一個 byte 表示。', ex: 'byte row = B00111100;', first: 'l7', at: ['l7', 'con-l7-3'] },
  'SPI': { t: 'SPI：板子和模組的快速通訊', d: '用 4 條線（SCK、MOSI、MISO、SS）和模組說話，像老師點名、學生答話。RFID 讀卡機就是用 SPI。setup 裡要先 SPI.begin()。', ex: 'SPI.begin();', first: 'l8', at: ['l8', 'con-l8-3'] },
  'memcmp': { t: 'memcmp(A, B, 幾格)：比對兩串數字', d: '一格一格比較 A 和 B 前面幾格是不是完全一樣。一樣會回傳 0，所以寫成 == 0 表示「完全相同」。用來比對卡號。', ex: 'memcmp(rfid.uid.uidByte, ALLOWED, 4) == 0', first: 'l8', at: ['l8', 'con-l8-4'] },
  'Serial.available': { t: 'Serial.available()：電腦傳字來了嗎？', d: '回傳「還有幾個字沒讀」。大於 0（有東西）就代表電腦傳字過來了，可以開始讀。', ex: 'if (Serial.available()) {\n  // 讀字\n}', first: 'l9', at: ['l9', 'con-l9-3'] },
  'readStringUntil': { t: "Serial.readStringUntil('\\n')：讀一整行", d: '一直讀，讀到換行（\\n）為止，把讀到的字變成一個 String（文字盒子）。', ex: "String cmd = Serial.readStringUntil('\\n');", first: 'l9', at: ['l9', 'con-l9-3'] },
  'String': { t: 'String：裝文字的盒子', d: '可以裝一串文字，也能用 == 比較兩段文字一不一樣。trim() 會把前後的空白和換行去掉。', ex: 'String cmd = "LED:1";\nif (cmd == "LED:1") { … }', first: 'l9', at: ['l9', 'con-l9-4'] },
  'parseFloat': { t: 'Serial.parseFloat()：把收到的字讀成小數', d: '電腦傳來的是文字「20.5」，parseFloat 把它變成可以計算的數字 20.5。', ex: 'float cm = Serial.parseFloat();', first: 'e1', at: ['e1', 'con-e1-2'] },
  'sqrt': { t: 'sqrt(數字)：開根號', d: 'square root 的縮寫。sqrt(9) 是 3。標準差＝變異數開根號。', ex: 'float sd = sqrt(var);', first: 'e1', at: ['e1', 'con-e1-4'] }
};
const GKEYS = Object.keys(GLOSS).sort((a, b) => b.length - a.length);
const reEsc = k => k.split('').map(ch => '.+*?^$()|[]\\'.includes(ch) ? '\\' + ch : ch).join('').replace(' ', '\\s+');
const GRE = new RegExp(GKEYS.map(k => /^\w/.test(k) ? `(?<![\\w.])${reEsc(k)}(?!\\w)` : reEsc(k)).join('|'), 'g');
// 把一段（已經是 HTML 的）文字裡的名詞包成可以點的按鈕；每個名詞只包第一次出現
function terms(html) {
  const seen = new Set();
  return html.split(/(<[^>]+>)/).map(part => part.startsWith('<') ? part : part.replace(GRE, m => {
    const key = GLOSS[m] ? m : m.replace(/\s+/g, ' ');
    if (!GLOSS[key] || seen.has(key)) return m;
    seen.add(key);
    return `<button type="button" class="term" data-term="${esc(key)}" aria-haspopup="dialog">${m}</button>`;
  })).join('');
}
const LORDER = ['l0', 'l1', 'l2', 'l3', 'l4', 'l5', 'l6', 'l7', 'l8', 'l9', 'e1', 'e2', 'c1'];
function openTerm(btn, lessonId) {
  closeTerm();
  const g = GLOSS[btn.dataset.term]; if (!g) return;
  const isNew = g.first && LORDER.indexOf(g.first) >= LORDER.indexOf(lessonId);
  const pop = document.createElement('div');
  pop.className = 'gpop'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', g.t);
  pop.innerHTML = `<button type="button" class="gx" aria-label="關閉">✕</button>
    <b>${isNew ? '<span class="gnew">🆕 新東西</span> ' : ''}${esc(g.t)}</b>
    <p>${g.d}</p>${g.ex ? `<pre><code>${highlight(g.ex).replace(/ $/, '')}</code></pre>` : ''}
    ${g.at && typeof pill === 'function' ? `<p class="gmore">想看更多：${pill(g.at[0], g.at[1], '到課程裡複習', lessonId)}</p>` : ''}`;
  document.body.appendChild(pop);
  const r = btn.getBoundingClientRect(), w = Math.min(360, innerWidth - 16);
  pop.style.width = w + 'px';
  pop.style.left = (scrollX + Math.max(8, Math.min(r.left, innerWidth - w - 8))) + 'px';
  const below = r.bottom + 8, h = pop.offsetHeight;   // 下面放得下就放下面，不然放上面；跟著頁面一起捲
  pop.style.top = (scrollY + (below + h < innerHeight - 8 ? below : Math.max(8, r.top - h - 8))) + 'px';
  btn.setAttribute('aria-expanded', 'true');
  pop._btn = btn;
  pop.querySelector('.gx').focus();
}
function closeTerm() {
  const p = document.querySelector('.gpop'); if (!p) return;
  if (p._btn) p._btn.setAttribute('aria-expanded', 'false');
  p.remove();
}
document.addEventListener('click', e => {
  const b = e.target.closest('button.term');
  if (b) { e.preventDefault(); const l = b.closest('[data-lesson]'); openTerm(b, l ? l.dataset.lesson : ''); return; }
  if (e.target.closest('.gx') || (!e.target.closest('.gpop') && document.querySelector('.gpop'))) closeTerm();
  if (e.target.closest('.gpop a')) closeTerm();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.querySelector('.gpop')) { const b = document.querySelector('.gpop')._btn; closeTerm(); if (b) b.focus(); } });
addEventListener('hashchange', closeTerm);

const HABITS = `<div class="card habits"><b>✍️ 寫程式的 4 個好習慣（每一課都用得到）</b>
  <ol><li><b>先用中文寫步驟</b>：寫成 <code>// 註解</code>，一句一件事。</li>
  <li><b>一句中文 → 一兩行程式</b>：不會寫的那句，先查「會用到」的連結。</li>
  <li><b>寫一小段就上傳一次</b>：不要一次寫完才測，出錯才知道是哪一段。</li>
  <li><b>出錯先看紅字的第一行</b>：最常見是少了分號 <code>;</code>、大小寫打錯、用了全形符號。行號常常指到「下一行」。</li></ol></div>`;

function render(id) {
  const d = DATA[id];
  if (!d) return '';
  return `<div class="prac" data-lesson="${id}">
    ${d.habits ? HABITS : ''}
    <p class="note">🧭 <b>這一段怎麼用：</b>每一關先用中文想 → 動手填、排或寫 → 按「檢查」→「複製我的程式」貼到 Arduino IDE 上傳 → 看板子有沒有照預期動。卡住就按「提示」，一次給一點，真的不會再看答案。<b>全部過關後</b>，再打開下面的完整範例對照。</p>
    ${d.common ? `<p class="warn">${d.common}</p>` : ''}
    <p class="pracbar"><progress max="${d.levels.length}" value="0"></progress> <span class="pracn"></span></p>
    ${d.levels.map((lv, i) => levelHTML(id, lv, i, {})).join('')}
  </div>`;
}

function copyText(t, done) {
  const fallback = () => { const a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); done(true); } catch (e) { done(false); } a.remove(); };
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(() => done(true), fallback); else fallback();
}

function bind(id, get, set) {
  const d = DATA[id], root = document.querySelector(`.prac[data-lesson="${id}"]`);
  if (!d || !root) return;
  // 還原先前填過的內容
  const st0 = get();
  root.querySelectorAll('.lv').forEach(card => { const i = +card.dataset.i; card.outerHTML = levelHTML(id, d.levels[i], i, st0); });
  const st = () => { const s = get(); ['done', 'text', 'vals', 'ord'].forEach(k => { s[k] = s[k] || (k === 'done' ? [] : {}); }); return s; };
  const progress = () => {
    const n = (get().done || []).filter(Boolean).length;
    root.querySelector('.pracbar progress').value = n;
    root.querySelector('.pracn').textContent = n === d.levels.length ? `🎉 ${n} 關全部過關！打開下面的完整範例，比比看哪裡寫法不同。` : `已過關 ${n} / ${d.levels.length}`;
  };
  progress();
  root.querySelectorAll('.wcode').forEach(t => paint(t, true));
  const used = {};
  const mine = (card, lv) => {
    if (lv.kind === 'blank') return fill(lv.code, [...card.querySelectorAll('.bl')].map(x => x.value));
    if (lv.kind === 'order') return [lv.head, ...[...card.querySelectorAll('.ord li')].map(li => lv.lines[+li.dataset.k]), lv.tail].join('\n');
    return card.querySelector('.wcode').value;
  };
  const say = (card, items, good) => {
    card.querySelector('.fb').innerHTML = `<ul class="${good ? 'good' : 'bad'}">${items.map(([ok, t]) => `<li class="${ok ? 'y' : 'n'}">${ok ? '✓' : '✗'} ${t}</li>`).join('')}</ul>`;
  };
  function check(card, lv, i) {
    if (lv.kind === 'blank') {
      const bs = blanksOf(lv.code), ins = [...card.querySelectorAll('.bl')];
      let wrong = 0, caseHint = false, empty = 0;
      ins.forEach((x, k) => {
        const v = x.value.trim(), b = bs[k];
        const ok = b.re ? b.re.test(v) : b.alts.some(a => a.replace(/\s/g, '') === v.replace(/\s/g, ''));
        if (!v) empty++;
        if (!ok && v && b.alts && b.alts.some(a => a.toLowerCase() === v.toLowerCase())) caseHint = true;
        x.classList.toggle('ok', ok); x.classList.toggle('no', !ok);
        if (!ok) wrong++;
      });
      if (!wrong) return say(card, [[true, '全部填對了！按「複製我的程式」，貼到 IDE 上傳看看。']], true);
      const msg = [[false, `還有 ${wrong} 個空格不對（紅框）${empty ? `，其中 ${empty} 個還沒填` : ''}。`]];
      if (caseHint) msg.push([false, '有空格只差在大小寫。Arduino 會分大小寫，HIGH 不能寫成 high。']);
      msg.push([false, '想不出來？按「給我提示」。']);
      return say(card, msg, false);
    }
    if (lv.kind === 'order') {
      const now = [...card.querySelectorAll('.ord li')].map(li => lv.lines[+li.dataset.k].trim());
      const sets = [lv.lines, ...(lv.alts || [])].map(a => a.map(s => s.trim()));
      if (sets.some(a => a.join('\n') === now.join('\n'))) { card.querySelectorAll('.ord li').forEach(li => li.className = 'ok'); return say(card, [[true, '順序正確！按「複製我的程式」，貼到 IDE 上傳看看。']], true); }
      const right = now.filter((t, k) => t === lv.lines[k].trim()).length;
      card.querySelectorAll('.ord li').forEach((li, k) => { li.className = now[k] === lv.lines[k].trim() ? 'ok' : ''; });
      return say(card, [[false, `有 ${right} 行已經在對的位置（綠色），其他還要調。`], [false, '小技巧：先想「最外層」是哪一行，再想它裡面要放什麼。']], false);
    }
    const code = card.querySelector('.wcode').value, c = strip(code);
    const items = lint(code).map(t => [false, t]);
    lv.tests.forEach(([re, min, ok, no]) => {
      if (typeof re === 'function') { const pass = !!re(c); items.push([pass, pass ? ok : no]); return; }
      const n = (c.match(new RegExp(re.source, 'g')) || []).length;
      const pass = min < 0 ? n === 0 : n >= min;
      items.push([pass, pass ? ok : no]);
    });
    const good = items.every(x => x[0]);
    if (good) items.push([true, '看起來都寫對了！按「複製我的程式」，貼到 IDE 上傳，以板子的動作為準。']);
    say(card, items, good);
  }
  root.addEventListener('click', e => {
    const card = e.target.closest('.lv'); if (!card) return;
    const i = +card.dataset.i, lv = d.levels[i];
    const mv = e.target.closest('[data-mv]');
    if (mv) {
      const li = mv.closest('li'), dir = +mv.dataset.mv;
      if (dir < 0 && li.previousElementSibling) li.parentNode.insertBefore(li, li.previousElementSibling);
      if (dir > 0 && li.nextElementSibling) li.parentNode.insertBefore(li.nextElementSibling, li);
      mv.focus();
      const s = st(); s.ord[i] = [...card.querySelectorAll('.ord li')].map(x => +x.dataset.k); set(s);
      return;
    }
    if (e.target.closest('button.term')) return;
    const act = e.target.closest('[data-act]'); if (!act) return;
    const a = act.dataset.act;
    if (a === 'check') check(card, lv, i);
    if (a === 'copy') copyText(mine(card, lv), ok => say(card, [[ok, ok ? '已複製！到 Arduino IDE：全選（Ctrl+A）→ 貼上（Ctrl+V）→ 按「→ 上傳」。' : '複製失敗，請手動選取程式再複製。']], ok));
    if (a === 'hint') {
      const k = used[i] = Math.min((used[i] || 0) + 1, lv.hints.length);
      card.querySelector('.hints').innerHTML = lv.hints.slice(0, k).map(h => `<li>${terms(esc(h)).replace(/\n/g, '<br>')}</li>`).join('');
      const hl = card.querySelector('.hints'); if (hl.querySelector('.term')) hl.insertAdjacentHTML('beforeend', '<li class="tip">👆 有虛線的字可以點，會跳出白話說明。</li>');
      act.textContent = `💡 給我提示（${k}/${lv.hints.length}）`;
      if (k === lv.hints.length) { card.querySelector('[data-act="ans"]').hidden = false; act.disabled = true; }
    }
    if (a === 'ans') { const box = card.querySelector('.ans'); box.hidden = !box.hidden; act.textContent = box.hidden ? '👀 看參考答案' : '🙈 收起答案'; }
    if (a === 'reset' && confirm('回到一開始的程式？你寫的內容會清掉。')) {
      card.querySelector('.wcode').value = lv.starter; const s = st(); delete s.text[i]; set(s); card.querySelector('.fb').innerHTML = '';
      paint(card.querySelector('.wcode'));
    }
  });
  root.addEventListener('change', e => {
    const card = e.target.closest('.lv'); if (!card) return;
    if (e.target.dataset.act === 'done') {
      const i = +card.dataset.i, s = st(); s.done[i] = e.target.checked; set(s);
      card.classList.toggle('done', e.target.checked); progress();
    }
  });
  let timer;
  root.addEventListener('input', e => {
    const card = e.target.closest('.lv'); if (!card) return;
    const i = +card.dataset.i;
    if (e.target.classList.contains('bl')) e.target.classList.remove('ok', 'no');
    if (e.target.classList.contains('wcode')) paint(e.target);
    clearTimeout(timer);
    timer = setTimeout(() => {
      const s = st();
      if (e.target.classList.contains('bl')) s.vals[i] = [...card.querySelectorAll('.bl')].map(x => x.value);
      if (e.target.classList.contains('wcode')) s.text[i] = e.target.value;
      set(s);
    }, 400);
  });
  // 上色層跟著捲動；游標移動時重畫成對括號
  root.addEventListener('scroll', e => { if (e.target.classList && e.target.classList.contains('wcode')) sync(e.target); }, true);
  const onCaret = e => { if (e.target.classList && e.target.classList.contains('wcode')) paint(e.target); };
  ['keyup', 'click', 'focusin'].forEach(ev => root.addEventListener(ev, onCaret));
  root.addEventListener('focusout', e => { if (e.target.classList && e.target.classList.contains('wcode')) paint(e.target, true); });
  root.addEventListener('keydown', e => {                    // 在寫程式的框裡按 Tab 插入兩個空白
    if (e.key !== 'Tab' || !e.target.classList.contains('wcode') || e.shiftKey) return;
    e.preventDefault();
    const t = e.target, a = t.selectionStart;
    t.setRangeText('  ', a, t.selectionEnd, 'end');
    t.dispatchEvent(new Event('input', { bubbles: true }));
  });
}

return { has: id => !!DATA[id], render, bind, _data: DATA, _answer: answerOf, _lint: lint };
})();
