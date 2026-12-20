// 專題D：節能感應夜燈（天黑而且有人才亮，漸亮漸暗）
const int TRIG = 9, ECHO = 10, LED = 11, LDR = A0;
const int DARK = 300;                         // 低於此值算天黑（自己量）
const float NEAR_CM = 100;
const unsigned long HOLD_MS = 10000;          // 人離開後再亮 10 秒

int level = 0;
unsigned long lastSeen = 0, onMs = 0, prev = 0, tShow = 0, tRead = 0;
bool seen = false;
float d = 999;
int light = 0;

float readCm() {
  digitalWrite(TRIG, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  unsigned long us = pulseIn(ECHO, HIGH, 30000);
  return us == 0 ? 999 : us * 0.0343 / 2.0;
}

void setup() {
  Serial.begin(9600);
  pinMode(TRIG, OUTPUT); pinMode(ECHO, INPUT); pinMode(LED, OUTPUT);
  Serial.println("LABELS:光線,距離cm,亮度0-255,省電%");
}

void loop() {
  unsigned long now = millis();
  if (level > 0) onMs += now - prev;
  prev = now;

  if (now - tRead >= 100) {
    tRead = now;
    d = readCm();
    if (level == 0) light = analogRead(LDR);  // 燈滅時才量環境光，避免自己照到自己
    if (d < NEAR_CM && (light < DARK || level > 0)) { lastSeen = now; seen = true; }
  }

  bool want = seen && now - lastSeen < HOLD_MS;
  if (want && level < 255) level += 5;
  if (!want && level > 0) level -= 1;
  analogWrite(LED, level);
  delay(10);

  if (now - tShow >= 2000) {
    tShow = now;
    float saved = 100.0 * (1.0 - (float)onMs / (now + 1));   // 和整晚常亮比
    Serial.print("DATA:"); Serial.print(light); Serial.print(",");
    Serial.print(d > 400 ? 400 : d, 0); Serial.print(",");
    Serial.print(level); Serial.print(","); Serial.println(saved, 1);
  }
}
