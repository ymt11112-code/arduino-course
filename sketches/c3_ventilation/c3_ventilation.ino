// 專題C：悶熱通風控制器（伺服馬達推開通風蓋）
#include <Wire.h>
#include <LiquidCrystal_I2C.h>
#include <DHT.h>
#include <Servo.h>

const int BTN = 2, SERVO_PIN = 6, RED = 5;
// 開與關用不同門檻（遲滯），避免在臨界值附近一直開關
const float T_OPEN = 29, T_CLOSE = 27;
const float H_OPEN = 75, H_CLOSE = 70;

LiquidCrystal_I2C lcd(0x27, 16, 2);
DHT dht(7, DHT11);
Servo vent;
bool opened = false, manual = false;
unsigned long tRead = 0;

void apply() {
  vent.write(opened ? 100 : 10);
  digitalWrite(RED, opened);
}

void setup() {
  Serial.begin(9600);
  pinMode(BTN, INPUT_PULLUP); pinMode(RED, OUTPUT);
  dht.begin(); lcd.init(); lcd.backlight();
  vent.attach(SERVO_PIN);
  apply();
  Serial.println("LABELS:溫度°C,濕度%,通風(0關1開)");
}

void loop() {
  static bool last = HIGH;
  bool b = digitalRead(BTN);
  if (last == HIGH && b == LOW) {                 // 短按：手動開關；再按一次回自動
    manual = !manual;
    if (manual) { opened = !opened; apply(); }
    delay(30);
  }
  last = b;

  if (millis() - tRead < 2000) return;
  tRead = millis();
  float t = dht.readTemperature(), h = dht.readHumidity();
  if (isnan(t) || isnan(h)) { Serial.println("讀不到 DHT11"); return; }

  if (!manual) {
    if (!opened && (t >= T_OPEN || h >= H_OPEN)) opened = true;
    else if (opened && t <= T_CLOSE && h <= H_CLOSE) opened = false;
    apply();
  }
  lcd.clear();
  lcd.print((int)t); lcd.print("C "); lcd.print((int)h); lcd.print("%");
  lcd.setCursor(0, 1);
  lcd.print(manual ? "Manual " : "Auto ");
  lcd.print(opened ? "OPEN" : "CLOSED");
  Serial.print("DATA:"); Serial.print(t, 1); Serial.print(",");
  Serial.print(h, 0); Serial.print(","); Serial.println(opened);
}
