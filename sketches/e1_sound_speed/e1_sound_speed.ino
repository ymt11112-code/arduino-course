// 實驗一：用超音波量音速
// 序列監控視窗輸入實際距離（cm）後按 Enter，板子量 50 次回傳平均飛行時間
#include <DHT.h>
const int TRIG = 9, ECHO = 10;
DHT dht(7, DHT11);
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
  dht.begin();
  Serial.println("輸入實際距離(cm)後按 Enter");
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
    delay(60);                       // 等上一次的回音消失
  }
  if (n < 2) { Serial.println("沒有收到回音"); return; }

  float mean = sum / n;
  float var = (sumSq - n * mean * mean) / (n - 1);
  float sd = var > 0 ? sqrt(var) : 0;
  Serial.print("距離 "); Serial.print(cm, 1);
  Serial.print(" cm, 平均時間 "); Serial.print(mean, 1);
  Serial.print(" us, 標準差 "); Serial.print(sd, 1);
  Serial.print(" us, 有效次數 "); Serial.print(n);
  Serial.print(", 溫度 "); Serial.println(dht.readTemperature(), 1);
}
