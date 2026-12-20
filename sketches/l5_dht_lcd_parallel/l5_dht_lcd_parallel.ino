// 第5課（替代版）：沒有 I2C 背板的 LCD1602
#include <LiquidCrystal.h>
#include <DHT.h>

LiquidCrystal lcd(12, 11, 5, 4, 3, 2);  // RS, E, D4, D5, D6, D7
DHT dht(7, DHT11);

void setup() {
  Serial.begin(9600);
  dht.begin();
  lcd.begin(16, 2);
  Serial.println("LABELS:溫度°C,濕度%");
}

void loop() {
  float h = dht.readHumidity();
  float t = dht.readTemperature();
  lcd.clear();
  if (isnan(h) || isnan(t)) {
    lcd.print("Sensor error");
  } else {
    lcd.setCursor(0, 0);
    lcd.print("T: "); lcd.print(t, 1); lcd.print(" C");
    lcd.setCursor(0, 1);
    lcd.print("H: "); lcd.print(h, 0); lcd.print(" %");
    Serial.print("DATA:"); Serial.print(t, 1); Serial.print(","); Serial.println(h, 0);
  }
  delay(2000);
}
