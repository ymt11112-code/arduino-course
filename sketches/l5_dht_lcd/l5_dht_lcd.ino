// 第5課：溫濕度顯示站（I2C 版 LCD1602）
#include <Wire.h>
#include <LiquidCrystal_I2C.h>
#include <DHT.h>

LiquidCrystal_I2C lcd(0x27, 16, 2);   // 如果畫面空白，位址改 0x3F
DHT dht(7, DHT11);

void setup() {
  Serial.begin(9600);
  dht.begin();
  lcd.init();
  lcd.backlight();
  lcd.print("Weather station");
  delay(1500);
  Serial.println("LABELS:溫度°C,濕度%");
}

void loop() {
  float h = dht.readHumidity();
  float t = dht.readTemperature();
  if (isnan(h) || isnan(t)) {          // isnan：讀取失敗
    lcd.clear();
    lcd.print("Sensor error");
    Serial.println("讀不到 DHT11，檢查接線");
    delay(2000);
    return;
  }
  lcd.clear();
  lcd.setCursor(0, 0);
  lcd.print("T: "); lcd.print(t, 1); lcd.print(" C");
  lcd.setCursor(0, 1);
  lcd.print("H: "); lcd.print(h, 0); lcd.print(" %");

  Serial.print("DATA:"); Serial.print(t, 1); Serial.print(","); Serial.println(h, 0);
  delay(2000);                         // DHT11 不能讀太快
}
