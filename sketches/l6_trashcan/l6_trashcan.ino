// 第6課：自動開蓋垃圾桶
#include <Servo.h>
const int TRIG = 9, ECHO = 10, SERVO_PIN = 6;
const int CLOSED = 10, OPENED = 100;          // 角度依你的紙盒調整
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

// 取三次的中位數，濾掉偶發的錯誤讀值
float median3() {
  float a = readCm(); delay(20);
  float b = readCm(); delay(20);
  float c = readCm();
  return max(min(a, b), min(max(a, b), c));
}

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  lid.attach(SERVO_PIN);
  lid.write(CLOSED);
  Serial.begin(9600);
}

void loop() {
  float d = median3();
  if (d < NEAR_CM) {
    lastSeen = millis();
    if (!isOpen) { lid.write(OPENED); isOpen = true; Serial.println("開蓋"); }
  } else if (isOpen && millis() - lastSeen > HOLD_MS) {
    lid.write(CLOSED); isOpen = false; Serial.println("關蓋");
  }
  delay(100);
}
