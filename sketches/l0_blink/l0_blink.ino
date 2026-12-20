// 第0課：讓板子動起來
const int LED = 8;          // 外接 LED 接在 D8（內建 LED 是 13）

void setup() {              // 只執行一次
  pinMode(LED, OUTPUT);
  pinMode(LED_BUILTIN, OUTPUT);
  Serial.begin(9600);
  Serial.println("板子啟動了！");
}

void loop() {               // 不斷重複
  digitalWrite(LED, HIGH);
  digitalWrite(LED_BUILTIN, HIGH);
  delay(500);               // 單位是毫秒，500 = 0.5 秒
  digitalWrite(LED, LOW);
  digitalWrite(LED_BUILTIN, LOW);
  delay(500);
}
