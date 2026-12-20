// 第3課：RGB 漸變氣氛燈
const int R = 9, G = 10, B = 11;       // 都要是有 ~ 記號的 PWM 腳
const int POT = A0, BTN = 2;
const bool COMMON_ANODE = false;       // 如果顏色相反（亮暗顛倒），改成 true
bool autoMode = false;

void color(int r, int g, int b) {
  if (COMMON_ANODE) { r = 255 - r; g = 255 - g; b = 255 - b; }
  analogWrite(R, r);
  analogWrite(G, g);
  analogWrite(B, b);
}

// 把 0~767 的位置換成彩虹顏色
void wheel(int p) {
  if (p < 256)      color(255 - p, p, 0);            // 紅 → 綠
  else if (p < 512) color(0, 511 - p, p - 256);      // 綠 → 藍
  else              color(p - 512, 0, 767 - p);      // 藍 → 紅
}

void setup() {
  pinMode(R, OUTPUT); pinMode(G, OUTPUT); pinMode(B, OUTPUT);
  pinMode(BTN, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  static bool last = HIGH;
  bool now = digitalRead(BTN);
  if (last == HIGH && now == LOW) autoMode = !autoMode;   // 偵測「按下的瞬間」
  last = now;

  int knob = analogRead(POT);          // 0~1023
  if (autoMode) {
    static int p = 0;
    p = (p + 1) % 768;
    wheel(p);
    delay(2 + knob / 50);              // 旋鈕控制漸變速度
  } else {
    int p = map(knob, 0, 1023, 0, 767);  // 旋鈕控制顏色
    wheel(p);
    delay(20);
  }
}
