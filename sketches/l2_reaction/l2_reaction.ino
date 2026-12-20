// 第2課：反應時間測定儀
const int LED = 8, BTN = 2, BUZZ = 6;
const int ROUNDS = 5;
float total = 0;
int count = 0;

void setup() {
  pinMode(LED, OUTPUT);
  pinMode(BTN, INPUT_PULLUP);
  Serial.begin(9600);
  randomSeed(analogRead(A5));          // A5 空接，讀到雜訊當亂數種子
  Serial.println("按一下按鈕開始下一回合。LED 亮起時，用最快速度再按一次！");
}

void waitRelease() {
  while (digitalRead(BTN) == LOW) {}
  delay(30);                           // 防彈跳
}

void loop() {
  if (digitalRead(BTN) == HIGH) return;
  waitRelease();
  Serial.println("準備……");

  unsigned long wait = random(2000, 6000);
  unsigned long t0 = millis();
  while (millis() - t0 < wait) {
    if (digitalRead(BTN) == LOW) {     // 偷跑
      Serial.println("太早了！這次不算。");
      tone(BUZZ, 200, 400);
      waitRelease();
      return;
    }
  }

  digitalWrite(LED, HIGH);
  unsigned long start = micros();
  while (digitalRead(BTN) == HIGH) {}
  float ms = (micros() - start) / 1000.0;
  digitalWrite(LED, LOW);
  tone(BUZZ, 1500, 100);

  count++;
  total += ms;
  Serial.print("第 "); Serial.print(count);
  Serial.print(" 次："); Serial.print(ms, 1); Serial.println(" ms");

  if (count == ROUNDS) {
    Serial.print(">>> 平均反應時間："); Serial.print(total / ROUNDS, 1); Serial.println(" ms");
    total = 0;
    count = 0;
  }
  waitRelease();
}
