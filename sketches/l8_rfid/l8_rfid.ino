// 第8課：RFID 門禁
#include <SPI.h>
#include <MFRC522.h>
#include <Servo.h>

const int SS_PIN = 10, RST_PIN = 9;
const int SERVO_PIN = 6, GREEN = 4, RED = 5, BUZZ = 7;

// 先刷一次卡，把序列監控視窗印出的 UID 填到這裡
const byte ALLOWED[4] = {0xDE, 0xAD, 0xBE, 0xEF};

MFRC522 rfid(SS_PIN, RST_PIN);
Servo door;
int fails = 0;

void setup() {
  Serial.begin(9600);
  SPI.begin();
  rfid.PCD_Init();
  door.attach(SERVO_PIN);
  door.write(0);
  pinMode(GREEN, OUTPUT); pinMode(RED, OUTPUT);
  Serial.println("請刷卡");
}

void loop() {
  if (!rfid.PICC_IsNewCardPresent() || !rfid.PICC_ReadCardSerial()) return;

  Serial.print("UID:");
  for (byte i = 0; i < rfid.uid.size; i++) {
    Serial.print(" 0x");
    if (rfid.uid.uidByte[i] < 16) Serial.print("0");
    Serial.print(rfid.uid.uidByte[i], HEX);
  }
  Serial.println();

  bool ok = rfid.uid.size == 4 && memcmp(rfid.uid.uidByte, ALLOWED, 4) == 0;
  if (ok) {
    fails = 0;
    digitalWrite(GREEN, HIGH);
    tone(BUZZ, 1500, 200);
    door.write(90);
    Serial.println("通過");
    delay(3000);
    door.write(0);
    digitalWrite(GREEN, LOW);
  } else {
    fails++;
    digitalWrite(RED, HIGH);
    tone(BUZZ, 200, 500);
    Serial.println("拒絕");
    delay(1000);
    digitalWrite(RED, LOW);
    if (fails >= 3) {                    // 連錯三次鎖定 10 秒
      Serial.println("鎖定 10 秒");
      for (int i = 0; i < 10; i++) { tone(BUZZ, 800, 300); delay(1000); }
      fails = 0;
    }
  }
  rfid.PICC_HaltA();
  rfid.PCD_StopCrypto1();
}
