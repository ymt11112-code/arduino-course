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
  '==': { t: '==：比較「是不是一樣」', d: '兩個等號是「問問題」：左右一樣嗎？一個等號 = 是「放進盒子」，兩個意思完全不同，寫錯是新手最常見的錯誤。', ex: 'if (count == 5) { … }   // count 是 5 嗎？', first: 'l1', at: ['l1', 'code-compare'] }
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
const LORDER = ['l0', 'l1', 'l2', 'l3', 'l4', 'l5', 'l6', 'l7', 'l8', 'l9'];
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
