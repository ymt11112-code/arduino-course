// 第1課：紅綠燈 + 行人按鈕
const int RED = 10, YELLOW = 9, GREEN = 8;
const int BTN = 2, BUZZ = 6;
bool walkRequest = false;

void light(int r, int y, int g) {      // 自訂函式：一次設定三顆燈
  digitalWrite(RED, r);
  digitalWrite(YELLOW, y);
  digitalWrite(GREEN, g);
}

// 邊等待邊檢查按鈕，避免 delay 時按了沒反應
void waitAndWatch(unsigned long ms) {
  unsigned long start = millis();
  while (millis() - start < ms) {
    if (digitalRead(BTN) == LOW) walkRequest = true;   // INPUT_PULLUP：按下是 LOW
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
  light(LOW, LOW, HIGH);               // 車道綠燈
  waitAndWatch(5000);
  light(LOW, HIGH, LOW);               // 黃燈
  waitAndWatch(2000);
  light(HIGH, LOW, LOW);               // 紅燈，行人通行
  if (walkRequest) {
    for (int i = 0; i < 8; i++) {      // 有人按鈕：嗶嗶聲提示
      tone(BUZZ, 1000, 200);
      delay(500);
    }
    walkRequest = false;
  } else {
    waitAndWatch(3000);
  }
}
