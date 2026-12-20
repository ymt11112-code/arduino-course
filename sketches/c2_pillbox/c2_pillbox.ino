// 專題B：用藥提醒盒（光敏電阻放盒內，開蓋見光 = 已打開）
// 注意：這是學習作品，不是醫療器材，不可取代照顧者確認
#include <Wire.h>
#include <LiquidCrystal_I2C.h>

const int LDR = A0, BUZZ = 6, GREEN = 3, RED = 5;
const int OPEN_LIGHT = 400;                        // 高於此值代表蓋子打開（自己量）
const unsigned long INTERVAL = 30000;              // 示範 30 秒；實際 8 小時 = 8UL*3600UL*1000UL
const unsigned long MIN_GAP  = 10000;              // 距上次太近又打開 → 提醒可能重複服藥

LiquidCrystal_I2C lcd(0x27, 16, 2);
unsigned long lastDose = 0, tShow = 0, tBeep = 0;
int doses = 0;
bool wasOpen = false, due = false;

void setup() {
  Serial.begin(9600);
  pinMode(GREEN, OUTPUT); pinMode(RED, OUTPUT);
  lcd.init(); lcd.backlight();
  Serial.println("LABELS:光線,距下次(秒),已開盒次數");
}

void loop() {
  unsigned long now = millis();
  int light = analogRead(LDR);
  bool open = light > OPEN_LIGHT;

  if (!due && now - lastDose >= INTERVAL) { due = true; Serial.println("SAY:吃藥時間到了"); }

  if (open && !wasOpen) {                          // 打開的瞬間
    if (!due && doses > 0 && now - lastDose < MIN_GAP) {
      Serial.println("SAY:剛剛已經打開過了，請確認不要重複");
      tone(BUZZ, 400, 800);
    } else {
      lastDose = now; due = false; doses++;
    }
    delay(200);
  }
  wasOpen = open;

  digitalWrite(RED, due);
  digitalWrite(GREEN, !due);
  if (due && now - tBeep >= 1500) { tBeep = now; tone(BUZZ, 1500, 300); }

  if (now - tShow >= 1000) {
    tShow = now;
    long left = due ? 0 : (long)((INTERVAL - (now - lastDose)) / 1000);
    lcd.clear();
    lcd.print(due ? "Take medicine!" : "Next in (s):");
    lcd.setCursor(0, 1);
    if (!due) lcd.print(left);
    Serial.print("DATA:"); Serial.print(light); Serial.print(",");
    Serial.print(left); Serial.print(","); Serial.println(doses);
  }
}
