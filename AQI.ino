// #include <WiFi.h>
// #include <HTTPClient.h>
// #include <Wire.h>
// #include <Adafruit_Sensor.h>
// #include <Adafruit_BME280.h>

// #define MQ135_PIN 34   // Analog pin for MQ135

// // ====== WiFi Config ======
// const char* ssid = "YOUR_WIFI_SSID";
// const char* password = "YOUR_WIFI_PASSWORD";
// const char* serverUrl = "http://192.168.1.100:3000/readings"; 
// // Replace with your laptop's local IP
// // =========================

// Adafruit_BME280 bme;

// void setup() {
//   Serial.begin(115200);
//   pinMode(MQ135_PIN, INPUT);

//   if (!bme.begin(0x76)) {
//     Serial.println("BME280 not found!");
//     while (1);
//   }

//   WiFi.begin(ssid, password);
//   Serial.print("Connecting to WiFi");
//   while (WiFi.status() != WL_CONNECTED) {
//     delay(500);
//     Serial.print(".");
//   }
//   Serial.println("\nWiFi connected. IP: " + WiFi.localIP().toString());
// }

// void loop() {
//   // Read BME280
//   float temp = bme.readTemperature();
//   float hum = bme.readHumidity();
//   float pres = bme.readPressure() / 100.0F;

//   // Read MQ135
//   int mq135_raw = analogRead(MQ135_PIN);
//   float mq135_value = mq135_raw * (3.3 / 4095.0); // Convert to voltage

//   Serial.printf("Temp: %.2f °C | Hum: %.2f %% | Pres: %.2f hPa | MQ135: %.2f V\n",
//                 temp, hum, pres, mq135_value);

//   // Send to server
//   if (WiFi.status() == WL_CONNECTED) {
//     HTTPClient http;
//     http.begin(serverUrl);
//     http.addHeader("Content-Type", "application/json");

//     String payload = "{";
//     payload += "\"device_id\":\"esp32-node-1\",";
//     payload += "\"temperature\":" + String(temp, 2) + ",";
//     payload += "\"humidity\":" + String(hum, 2) + ",";
//     payload += "\"pressure\":" + String(pres, 2) + ",";
//     payload += "\"mq135\":" + String(mq135_value, 2);
//     payload += "}";

//     int code = http.POST(payload);
//     if (code > 0) {
//       Serial.println("Server response: " + http.getString());
//     } else {
//       Serial.println("HTTP POST failed!");
//     }
//     http.end();
//   }

//   delay(5000); // send every 5 seconds
// }





// #include <Wire.h>
// #include <Adafruit_Sensor.h>
// #include <Adafruit_BME280.h>

// #define MQ135_PIN 34   // Analog pin for MQ135 sensor

// Adafruit_BME280 bme;

// void setup() {
//   Serial.begin(115200);
//   delay(1000);

//   // Initialize BME280
//   if (!bme.begin(0x76)) {
//     Serial.println("Could not find BME280 sensor!");
//     while (1);
//   }

//   Serial.println("BME280 + MQ135 Test Started...");
// }

// void loop() {
//   // Read BME280 values
//   float temperature = bme.readTemperature();
//   float humidity    = bme.readHumidity();
//   float pressure    = bme.readPressure() / 100.0F;

//   // Read MQ135 (Analog value 0–4095 on ESP32)
//   int mq135_raw = analogRead(MQ135_PIN);
//   float mq135_voltage = mq135_raw * (3.3 / 4095.0); // Convert ADC to voltage

//   // Print readings to Serial Monitor
//   Serial.print("Temp: ");
//   Serial.print(temperature);
//   Serial.print(" °C | Hum: ");
//   Serial.print(humidity);
//   Serial.print(" % | Pressure: ");
//   Serial.print(pressure);
//   Serial.print(" hPa | MQ135: ");
//   Serial.print(mq135_raw);
//   Serial.print(" (raw), ");
//   Serial.print(mq135_voltage, 2);
//   Serial.println(" V");

//   delay(2000); // update every 2 seconds
// }


// checker !!!!!!!!!!


// #include <Wire.h>

// void setup() {
//   Serial.begin(115200);
//   Wire.begin(21, 22); // SDA=21, SCL=22
//   Serial.println("\nI2C Scanner");
// }

// void loop() {
//   byte error, address;
//   int nDevices = 0;
//   for (address = 1; address < 127; address++) {
//     Wire.beginTransmission(address);
//     error = Wire.endTransmission();
//     if (error == 0) {
//       Serial.print("I2C device found at 0x");
//       if (address < 16) Serial.print("0");
//       Serial.println(address, HEX);
//       nDevices++;
//     }
//   }
//   if (nDevices == 0) Serial.println("No I2C devices found\n");
//   else Serial.println("Done\n");
//   delay(2000);
// }



// serial working






// #include <Wire.h>
// #include <Adafruit_BMP280.h> // Install "Adafruit BMP280" library

// #define MQ135_PIN 34   // Analog pin for MQ135 sensor

// Adafruit_BMP280 bmp;   // I2C interface

// void setup() {
//   Serial.begin(115200);
//   delay(1000);

//   // Initialize BMP280
//   if (!bmp.begin(0x76)) {  // Use 0x77 if needed
//     Serial.println("Could not find BMP280 sensor!");
//     while (1);
//   }

//   Serial.println("BMP280 + MQ135 Test Started...");
// }

// void loop() {
//   // Read BMP280 values
//   float temperature = bmp.readTemperature();        // °C
//   float pressure    = bmp.readPressure() / 100.0F;  // hPa

//   // Read MQ135 (Analog value 0–4095 on ESP32)
//   int mq135_raw = analogRead(MQ135_PIN);
//   float mq135_voltage = mq135_raw * (3.3 / 4095.0); // Convert ADC to volts

//   // Print readings
//   Serial.print("Temp: ");
//   Serial.print(temperature);
//   Serial.print(" °C | Pressure: ");
//   Serial.print(pressure);
//   Serial.print(" hPa | MQ135: ");
//   Serial.print(mq135_raw);
//   Serial.print(" (raw), ");
//   Serial.print(mq135_voltage, 2);
//   Serial.println(" V");

//   delay(2000); // update every 2 seconds
// }






// wifi working



// #include <WiFi.h>
// #include <HTTPClient.h>
// #include <Wire.h>
// #include <Adafruit_BMP280.h> // Install "Adafruit BMP280" library

// #define MQ135_PIN 34   // Analog pin for MQ135

// // ====== WiFi Config ======
// const char* ssid = "RANGASTHALA";
// const char* password = "Reva@999";
// const char* serverUrl = "http://10.44.0.100:3000/readings";
// // Replace with your laptop's IP address
// // =========================

// Adafruit_BMP280 bmp;

// void setup() {
//   Serial.begin(115200);
//   delay(1000);

//   // Init BMP280
//   if (!bmp.begin(0x76)) {
//     Serial.println("Could not find BMP280 sensor!");
//     while (1);
//   }

//   // Connect WiFi
//   WiFi.begin(ssid, password);
//   Serial.print("Connecting to WiFi");
//   while (WiFi.status() != WL_CONNECTED) {
//     delay(500);
//     Serial.print(".");
//   }
//   Serial.println("\nWiFi connected. IP: " + WiFi.localIP().toString());
// }

// void loop() {
//   // Read BMP280
//   float temp = bmp.readTemperature();
//   float pressure = bmp.readPressure() / 100.0F;

//   // Read MQ135
//   int mq135_raw = analogRead(MQ135_PIN);
//   float mq135_voltage = mq135_raw * (3.3 / 4095.0);

//   // Print locally
//   Serial.printf("Temp: %.2f °C | Pressure: %.2f hPa | MQ135: %d raw, %.2f V\n",
//                 temp, pressure, mq135_raw, mq135_voltage);

//   // Send to server
//   if (WiFi.status() == WL_CONNECTED) {
//     HTTPClient http;
//     http.begin(serverUrl);
//     http.addHeader("Content-Type", "application/json");

//     String payload = "{";
//     payload += "\"device_id\":\"esp32-node-1\",";
//     payload += "\"temperature\":" + String(temp, 2) + ",";
//     payload += "\"pressure\":" + String(pressure, 2) + ",";
//     payload += "\"mq135_raw\":" + String(mq135_raw) + ",";
//     payload += "\"mq135_voltage\":" + String(mq135_voltage, 2);
//     payload += "}";

//     int code = http.POST(payload);
//     if (code > 0) {
//       Serial.println("Server response: " + http.getString());
//     } else {
//       Serial.println("HTTP POST failed!");
//     }
//     http.end();
//   }

//   delay(5000); // every 5 seconds
// }






#include <WiFi.h>
#include <HTTPClient.h>
#include <ArduinoJson.h>
#include <Adafruit_Sensor.h>
#include <Adafruit_BMP280.h>   // ✅ use BMP280 library instead of BME280

#define MQ135_PIN 34   // analog input pin for MQ135

// --- WiFi credentials ---
const char* ssid = "RANGASTHALA";
const char* password = "Reva@999";

// --- Server endpoint (your laptop's local IP) ---
const char* serverName = "http://10.44.0.100:3000/readings";  // <-- update if needed

Adafruit_BMP280 bmp; // I2C interface

void setup() {
  Serial.begin(115200);

  // Connect WiFi
  WiFi.begin(ssid, password);
  Serial.print("Connecting to WiFi");
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println(" connected!");
  
  // Initialize BMP280
  if (!bmp.begin(0x76)) {
    Serial.println("Could not find BMP280 sensor!");
    while (1);
  }
}

void loop() {
  if (WiFi.status() == WL_CONNECTED) {
    float temperature = bmp.readTemperature();
    float pressure = bmp.readPressure() / 100.0F;  // hPa
    int mq135_raw = analogRead(MQ135_PIN);
    float mq135_voltage = mq135_raw * (3.3 / 4095.0);

    // Print locally
    Serial.printf("Temp: %.2f °C | Pressure: %.2f hPa | MQ135: %d raw, %.2f V\n",
                  temperature, pressure, mq135_raw, mq135_voltage);

    // Build JSON payload
    StaticJsonDocument<200> doc;
    doc["id"] = "esp32-1";  // unique device ID
    doc["temperature"] = temperature;
    doc["pressure"] = pressure;
    doc["mq135_raw"] = mq135_raw;

    String requestBody;
    serializeJson(doc, requestBody);

    // Send HTTP POST
    HTTPClient http;
    http.begin(serverName);
    http.addHeader("Content-Type", "application/json");

    int httpResponseCode = http.POST(requestBody);
    if (httpResponseCode > 0) {
      String response = http.getString();
      Serial.println("Server response: " + response);
    } else {
      Serial.printf("HTTP POST failed, error: %s\n",
                    http.errorToString(httpResponseCode).c_str());
    }
    http.end();
  } else {
    Serial.println("WiFi disconnected!");
  }

  delay(5000); // send every 5s
}










