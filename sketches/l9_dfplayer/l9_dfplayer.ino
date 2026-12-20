// 第9課：會說話的盒子（DFPlayer Mini 播放自己錄的聲音）
// microSD (FAT32) 內建立 mp3 資料夾，放入 0001.mp3 ~ 0004.mp3
#include <SoftwareSerial.h>
#include <DFRobotDFPlayerMini.h>

SoftwareSerial dfSerial(7, 8);       // D7 接模組 TX；D8 經 1kΩ 接模組 RX
DFRobotDFPlayerMini df;
const int BTN[3] = {2, 3, 4};
const int TRIG = 9, ECHO = 10;
bool last[3] = {HIGH, HIGH, HIGH};
bool someone = false;
unsigned long lastGreet = 0;

float readCm() {
  digitalWrite(TRIG, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  unsigned long us = pulseIn(ECHO, HIGH, 30000);
  return us == 0 ? 999 : us * 0.0343 / 2.0;
}

void setup() {
  Serial.begin(9600);
  dfSerial.begin(9600);
  for (int i = 0; i < 3; i++) pinMode(BTN[i], INPUT_PULLUP);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  delay(1000);                       // 等模組開機
  df.begin(dfSerial, false);         // false：不等回覆，相容性較好
  delay(500);
  df.volume(18);                     // 0~30
  Serial.println("準備好了，按按鈕播放");
}

void loop() {
  for (int i = 0; i < 3; i++) {
    bool now = digitalRead(BTN[i]);
    if (last[i] == HIGH && now == LOW) {
      df.playMp3Folder(i + 1);       // 播放 mp3/0001.mp3 ...
      Serial.print("播放第 "); Serial.println(i + 1);
    }
    last[i] = now;
  }
  float d = readCm();
  if (d < 30 && !someone && millis() - lastGreet > 8000) {
    df.playMp3Folder(4);             // 有人靠近：打招呼
    someone = true;
    lastGreet = millis();
  }
  if (d > 50) someone = false;
  delay(50);
}
