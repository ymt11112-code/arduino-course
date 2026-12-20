// 第7課 步驟二：紅外線遙控表情（8x8 MAX7219 點矩陣）
#include <IRremote.hpp>
const int IR_PIN = 11;
const int DIN = 5, CS = 4, CLK = 3;

// 換成步驟一讀到的代碼
const byte KEY_1 = 0x0C, KEY_2 = 0x18, KEY_3 = 0x5E;

const byte SMILE[8] = {B00111100,B01000010,B10100101,B10000001,B10100101,B10011001,B01000010,B00111100};
const byte SAD[8]   = {B00111100,B01000010,B10100101,B10000001,B10011001,B10100101,B01000010,B00111100};
const byte WOW[8]   = {B00111100,B01000010,B10100101,B10000001,B10011001,B10011001,B01000010,B00111100};

void send(byte reg, byte val) {          // 傳 16 位元給 MAX7219
  digitalWrite(CS, LOW);
  shiftOut(DIN, CLK, MSBFIRST, reg);
  shiftOut(DIN, CLK, MSBFIRST, val);
  digitalWrite(CS, HIGH);
}

void show(const byte img[8]) {
  for (int row = 0; row < 8; row++) send(row + 1, img[row]);
}

void setup() {
  pinMode(DIN, OUTPUT); pinMode(CS, OUTPUT); pinMode(CLK, OUTPUT);
  send(0x0F, 0);     // 關閉測試模式
  send(0x09, 0);     // 不用數字解碼
  send(0x0B, 7);     // 掃描 8 列
  send(0x0A, 2);     // 亮度 0~15
  send(0x0C, 1);     // 開機
  show(SMILE);
  Serial.begin(9600);
  IrReceiver.begin(IR_PIN, ENABLE_LED_FEEDBACK);
}

void loop() {
  if (IrReceiver.decode()) {
    byte cmd = IrReceiver.decodedIRData.command;
    if (cmd == KEY_1) show(SMILE);
    else if (cmd == KEY_2) show(SAD);
    else if (cmd == KEY_3) show(WOW);
    Serial.println(cmd, HEX);
    IrReceiver.resume();
  }
}
