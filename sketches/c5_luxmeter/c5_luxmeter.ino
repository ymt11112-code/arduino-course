// 專題E：自製照度感測器，研究亮度與距離的關係
// 接線：5V — 光敏電阻 — A0 — 10kΩ — GND
// 監控視窗輸入光源距離(cm)按 Enter
const int LDR = A0;
const float R_FIXED = 10000.0;

void setup() {
  Serial.begin(9600);
  Serial.println("輸入光源到光敏電阻的距離(cm)後按 Enter（先輸入 0 量背景光）");
  Serial.println("距離cm, ADC平均, 光敏電阻(歐姆)");
}

void loop() {
  if (!Serial.available()) return;
  float cm = Serial.parseFloat();
  while (Serial.available()) Serial.read();

  long sum = 0;
  for (int i = 0; i < 200; i++) { sum += analogRead(LDR); delay(5); }  // 約 1 秒平均
  float adc = sum / 200.0;
  if (adc < 1) { Serial.println("讀值為 0，檢查接線"); return; }
  float r = R_FIXED * (1023.0 - adc) / adc;

  Serial.print(cm, 1); Serial.print(", ");
  Serial.print(adc, 1); Serial.print(", ");
  Serial.println(r, 0);
}
