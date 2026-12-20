// 總整專題：書桌守護站（坐姿距離、光線、溫濕度、久坐提醒）
#include <Wire.h>
#include <LiquidCrystal_I2C.h>
#include <DHT.h>

const int TRIG = 9, ECHO = 10, BTN = 2, BUZZ = 6, GREEN = 3, RED = 5, LDR = A0;

// ---- 門檻值：用自己的量測決定，並在歷程中說明理由 ----
const float TOO_CLOSE_CM = 35;
const float AWAY_CM = 80;                              // 超過視為離座
const int   DARK = 300;                                // 光敏讀值低於此值算太暗
const unsigned long SIT_LIMIT = 50UL * 60UL * 1000UL;  // 展示時可改成 60000（1 分鐘）
const unsigned long AWAY_RESET = 30000;                // 離座 30 秒才重新計時

LiquidCrystal_I2C lcd(0x27, 16, 2);
DHT dht(7, DHT11);

unsigned long sitStart = 0, lastPresent = 0;
unsigned long tSense = 0, tShow = 0, tBeep = 0, muteUntil = 0;
float dist = 999, temp = 0, hum = 0;
int light = 0;
bool sitting = false;
byte closeCount = 0;

float readCm() {
  digitalWrite(TRIG, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  unsigned long us = pulseIn(ECHO, HIGH, 30000);
  return us == 0 ? 999 : us * 0.0343 / 2.0;
}

void setup() {
  Serial.begin(9600);
  pinMode(TRIG, OUTPUT); pinMode(ECHO, INPUT);
  pinMode(GREEN, OUTPUT); pinMode(RED, OUTPUT);
  pinMode(BTN, INPUT_PULLUP);
  dht.begin();
  lcd.init();
  lcd.backlight();
  Serial.println("LABELS:溫度°C,濕度%,光線,距離cm");
}

void loop() {
  unsigned long now = millis();      // 全程不用 delay，各工作按自己的節奏進行

  if (digitalRead(BTN) == LOW) muteUntil = now + 5UL * 60UL * 1000UL;   // 靜音 5 分鐘

  if (now - tSense >= 200) {         // 每 0.2 秒讀距離與光線
    tSense = now;
    dist = readCm();
    light = analogRead(LDR);
    if (dist < AWAY_CM) {
      lastPresent = now;
      if (!sitting) { sitting = true; sitStart = now; }
    } else if (sitting && now - lastPresent > AWAY_RESET) {
      sitting = false;
    }
    if (dist < TOO_CLOSE_CM) { if (closeCount < 10) closeCount++; }
    else closeCount = 0;
  }

  bool tooClose = closeCount >= 10;  // 連續約 2 秒太近才警告，避免誤報
  bool dark = light < DARK;
  bool tooLong = sitting && now - sitStart > SIT_LIMIT;

  digitalWrite(RED, tooClose || dark || tooLong);
  digitalWrite(GREEN, !(tooClose || dark || tooLong));

  if ((tooClose || tooLong) && now > muteUntil && now - tBeep >= 1000) {
    tBeep = now;
    tone(BUZZ, tooClose ? 1800 : 900, 150);
  }

  if (now - tShow >= 2000) {         // 每 2 秒更新顯示並送出資料
    tShow = now;
    temp = dht.readTemperature();
    hum = dht.readHumidity();
    unsigned long mins = sitting ? (now - sitStart) / 60000UL : 0;

    lcd.clear();
    lcd.print((int)temp); lcd.print("C ");
    lcd.print((int)hum);  lcd.print("% sit ");
    lcd.print(mins);      lcd.print("m");
    lcd.setCursor(0, 1);
    if (tooClose)      lcd.print("Sit back!");
    else if (tooLong)  lcd.print("Take a break!");
    else if (dark)     lcd.print("Too dark!");
    else               lcd.print("All good");

    // 欄位：溫度,濕度,光線,距離（名稱在 setup 用 LABELS: 送出）
    Serial.print("DATA:");
    Serial.print(temp, 1); Serial.print(",");
    Serial.print(hum, 0);  Serial.print(",");
    Serial.print(light);   Serial.print(",");
    Serial.println(dist > 400 ? 400 : dist, 1);
  }
}
