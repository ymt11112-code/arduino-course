// 進階（需加購 ESP32 開發板）：用手機瀏覽器控制燈
#include <WiFi.h>
#include <WebServer.h>

const char* SSID = "你的WiFi名稱";
const char* PASS = "你的WiFi密碼";
const int LED = 2;                 // 多數 ESP32 開發板的內建燈

WebServer server(80);

void page() {
  String s = "<meta charset='utf-8'><meta name='viewport' content='width=device-width'>";
  s += "<h1>ESP32 控制台</h1><p>燈目前：";
  s += digitalRead(LED) ? "開" : "關";
  s += "</p><a href='/on'><button>開燈</button></a> <a href='/off'><button>關燈</button></a>";
  server.send(200, "text/html; charset=utf-8", s);
}
void back() { server.sendHeader("Location", "/"); server.send(303); }

void setup() {
  Serial.begin(115200);
  pinMode(LED, OUTPUT);
  WiFi.begin(SSID, PASS);
  while (WiFi.status() != WL_CONNECTED) { delay(500); Serial.print("."); }
  Serial.println();
  Serial.print("用手機開啟 http://");
  Serial.println(WiFi.localIP());
  server.on("/", page);
  server.on("/on",  []() { digitalWrite(LED, HIGH); back(); });
  server.on("/off", []() { digitalWrite(LED, LOW);  back(); });
  server.begin();
}

void loop() { server.handleClient(); }
