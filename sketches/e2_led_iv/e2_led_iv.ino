// 實驗二：LED 的電流-電壓曲線
// 接線：電位器中間腳 → A0，同時 → 1kΩ → LED 長腳 → A1；LED 短腳 → GND
const float VREF = 5.00;     // 用三用電表量 5V 腳的實際電壓，填在這裡
const float R = 1000.0;      // 串聯電阻實際值（歐姆）

float readV(int pin) {
  analogRead(pin);           // 第一次丟掉，讓取樣電容穩定
  delayMicroseconds(200);
  long sum = 0;
  for (int i = 0; i < 200; i++) sum += analogRead(pin);
  return sum / 200.0 * VREF / 1023.0;
}

void setup() {
  Serial.begin(9600);
  Serial.println("V_LED(V), I(mA)");
}

void loop() {
  float vs = readV(A0);
  float vd = readV(A1);
  float mA = (vs - vd) / R * 1000.0;
  Serial.print(vd, 3); Serial.print(", "); Serial.println(mA, 3);
  delay(1000);
}
