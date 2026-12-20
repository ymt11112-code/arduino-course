// 第4課：倒車雷達
const int TRIG = 9, ECHO = 10, BUZZ = 6;
const int GREEN = 3, YELLOW = 4, RED = 5;

float readCm() {
  digitalWrite(TRIG, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);   // 發出 10 微秒觸發脈衝
  digitalWrite(TRIG, LOW);
  unsigned long us = pulseIn(ECHO, HIGH, 30000);     // 等回音，最久 30 ms
  if (us == 0) return -1;                            // 沒收到回音
  return us * 0.0343 / 2.0;                          // 音速約 343 m/s，來回所以除以 2
}

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(GREEN, OUTPUT); pinMode(YELLOW, OUTPUT); pinMode(RED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  float d = readCm();
  if (d < 0) {
    Serial.println("超出範圍");
    digitalWrite(GREEN, LOW); digitalWrite(YELLOW, LOW); digitalWrite(RED, LOW);
    delay(200);
    return;
  }
  Serial.print("距離 "); Serial.print(d, 1); Serial.println(" cm");

  digitalWrite(GREEN,  d > 30);
  digitalWrite(YELLOW, d > 10 && d <= 30);
  digitalWrite(RED,    d <= 10);

  if (d <= 50) {
    int gap = map((int)d, 0, 50, 40, 500);   // 越近，嗶聲間隔越短
    tone(BUZZ, 1800, 30);
    delay(gap);
  } else {
    delay(200);
  }
}
