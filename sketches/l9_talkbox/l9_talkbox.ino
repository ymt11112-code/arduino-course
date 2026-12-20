// 第9課：會說話的盒子（板子送文字，網頁唸出來）
const int BTN = 2, TRIG = 9, ECHO = 10;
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
  Serial.setTimeout(50);
  pinMode(BTN, INPUT_PULLUP);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(LED_BUILTIN, OUTPUT);
}

void loop() {
  // 1. 接收網頁傳來的指令
  if (Serial.available()) {
    String cmd = Serial.readStringUntil('\n');
    cmd.trim();
    if (cmd == "LED:1") { digitalWrite(LED_BUILTIN, HIGH); say("燈打開了"); }
    if (cmd == "LED:0") { digitalWrite(LED_BUILTIN, LOW);  say("燈關掉了"); }
  }
  // 2. 按鈕
  static bool last = HIGH;
  bool now = digitalRead(BTN);
  if (last == HIGH && now == LOW) say("記得喝水，休息一下");
  last = now;
  // 3. 有人靠近（從遠變近的那一刻才說話）
  float d = readCm();
  if (d < 30 && !someone && millis() - lastSay > 5000) {
    say("你好，歡迎回來");
    someone = true;
    lastSay = millis();
  }
  if (d > 50) someone = false;
  delay(50);
}
