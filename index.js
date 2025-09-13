// const express = require('express');
// const bodyParser = require('body-parser');
// const cors = require('cors');
// const path = require('path');

// const app = express();
// app.use(cors());
// app.use(bodyParser.json());

// // Serve static files (dashboard.html will be served automatically)
// app.use(express.static(__dirname));

// let latest = {};

// app.post('/readings', (req, res) => {
//   latest = req.body;
//   console.log("Received:", latest);
//   res.json({ status: "ok", received: latest });
// });

// app.get('/latest', (req, res) => {
//   res.json(latest);
// });

// // 👇 Add this route so going to "/" opens dashboard.html
// app.get('/', (req, res) => {
//   res.sendFile(path.join(__dirname, 'dashboard.html'));
// });

// app.listen(3000, () => console.log("Server running at http://localhost:3000"));





// const express = require("express");
// const path = require("path");
// const Preprocessor = require("./preprocessor");

// const app = express();
// const pre = new Preprocessor(5);

// let deviceReadings = {};

// app.use(express.json());
// app.use(express.static(__dirname));

// // ESP32 sends raw data → /readings
// app.post("/readings", (req, res) => {
//   const { id, temperature, pressure, mq135_raw } = req.body;
//   if (!id) return res.status(400).send("Device ID required");

//   // preprocess and store
//   const cleaned = pre.preprocess(id, { id, temperature,pressure, mq135_raw });
//   deviceReadings[id] = { ...cleaned, timestamp: new Date().toISOString() };

//   console.log("Received raw:", req.body, " → Cleaned:", cleaned);
//   res.send("OK");
// });

// // frontend fetches cleaned data
// app.get("/all", (req, res) => {
//   res.json(deviceReadings);
// });

// // serve dashboard
// app.get("/", (req, res) => {
//   res.sendFile(path.join(__dirname, "dashboard.html"));
// });

// app.listen(3000, () => console.log("✅ Server running at http://localhost:3000"));









                                             // without prediction


// const express = require("express");
// const path = require("path");
// const Preprocessor = require("./preprocessor");

// const app = express();
// const pre = new Preprocessor(5); // keep last 5 readings

// let deviceReadings = {}; // store latest cleaned + pollutants per device

// app.use(express.json());
// app.use(express.static(__dirname)); // to serve dashboard.html

// // ---- Function: Derive pollutants from MQ135 ----
// function derivePollutants(mq135_raw) {
//   return {
//     pm25: Math.round((mq135_raw / 4095) * 150),  // μg/m³
//     pm10: Math.round((mq135_raw / 4095) * 200),  // μg/m³
//     no2: Math.round((mq135_raw / 4095) * 120),   // ppb
//     co: Math.round((mq135_raw / 4095) * 10),     // ppm
//     o3: Math.round((mq135_raw / 4095) * 150),    // ppb
//   };
// }

// // ---- ESP32 posts here ----
// app.post("/readings", (req, res) => {
//   const { id, temperature, pressure, mq135_raw } = req.body;
//   if (!id) return res.status(400).send("Device ID required");

//   // preprocess readings
//   const cleaned = pre.preprocess(id, { id, temperature, pressure, mq135_raw });

//   // derive pollutants
//   const pollutants = derivePollutants(cleaned.mq135_raw);

//   // save cleaned data
//   deviceReadings[id] = {
//     ...cleaned,
//     ...pollutants,
//     timestamp: new Date().toISOString()
//   };

//   console.log("✅ Received from", id, "→", deviceReadings[id]);
//   res.send("OK");
// });

// // ---- Frontend fetches all data ----
// app.get("/all", (req, res) => {
//   res.json(deviceReadings);
// });

// // ---- Serve dashboard ----
// app.get("/", (req, res) => {
//   res.sendFile(path.join(__dirname, "dashboard.html"));
// });

// app.listen(3000, () => console.log("🚀 Server running at http://localhost:3000"));







// verum  predictions







// const express = require("express");
// const path = require("path");
// const Preprocessor = require("./preprocessor");

// const app = express();
// const pre = new Preprocessor(5); // smoothing window

// let deviceReadings = {}; // latest per device
// let history = {};        // last 50 readings per device

// app.use(express.json());
// app.use(express.static(__dirname));

// // --- ESP32 POSTs data ---
// app.post("/readings", (req, res) => {
//   const { id, temperature, pressure, mq135_raw, pm25, pm10, no2, so2, co, o3 } = req.body;
//   if (!id) return res.status(400).send("Device ID required");

//   const cleaned = pre.preprocess(id, {
//     id,
//     temperature,
//     pressure,
//     mq135_raw,
//     pm25,
//     pm10,
//     no2,
//     so2,
//     co,
//     o3,
//   });

//   // Save latest
//   deviceReadings[id] = { ...cleaned, timestamp: new Date().toISOString() };

//   // Save history (last 50 per device)
//   if (!history[id]) history[id] = [];
//   history[id].push(deviceReadings[id]);
//   if (history[id].length > 50) history[id].shift();

//   console.log("📥 Received:", req.body, " → Cleaned:", cleaned);
//   res.send("OK");
// });

// // --- Return latest readings for all devices ---
// app.get("/all", (req, res) => {
//   res.json(deviceReadings);
// });

// // --- Return history for a device ---
// app.get("/history/:id", (req, res) => {
//   const id = req.params.id;
//   res.json(history[id] || []);
// });

// // --- Serve dashboard ---
// app.get("/", (req, res) => {
//   res.sendFile(path.join(__dirname, "dashboard.html"));
// });

// app.listen(3000, () =>
//   console.log("✅ Server running at http://localhost:3000")
// );







// now with predction and skull


// gooodddd

// const express = require("express");
// const path = require("path");
// const Preprocessor = require("./preprocessor");

// const app = express();
// const pre = new Preprocessor(5);
// let deviceReadings = {};

// app.use(express.json());
// app.use(express.static(__dirname));

// // Synthetic pollutants generator
// function generatePollutants(mq135_raw=0){
//   const n=mq135_raw/4095;
//   return {
//     pm25: Math.round(n*120),
//     pm10: Math.round(n*180),
//     no2: Math.round(n*80),
//     so2: Math.round(n*50),
//     co: Math.round(n*12),
//     o3: Math.round(n*100)
//   };
// }

// // ESP32 → server
// app.post("/readings",(req,res)=>{
//   const {id,temperature,pressure,mq135_raw}=req.body;
//   if(!id) return res.status(400).send("Device ID required");

//   const pollutants=generatePollutants(mq135_raw);
//   const cleaned=pre.preprocess(id,{id,temperature,pressure,mq135_raw,...pollutants});
//   deviceReadings[id]={...cleaned,timestamp:new Date().toISOString()};
//   console.log("📥 Received:",req.body," → Cleaned:",cleaned);
//   res.send("OK");
// });

// // Frontend
// app.get("/all",(req,res)=>res.json(deviceReadings));
// app.get("/",(req,res)=>res.sendFile(path.join(__dirname,"dashboard.html")));

// app.listen(3000,()=>console.log("✅ Server at http://localhost:3000"));








const express = require("express");
const path = require("path");
const Preprocessor = require("./preprocessor");

const app = express();
const pre = new Preprocessor(5);

let deviceReadings = {};
let history = {}; // store AQI history for regression

app.use(express.json());
app.use(express.static(__dirname));

function generatePollutants(mq135_raw=0){
  const n = mq135_raw/4095;
  return {
    pm25: Math.round(n*120),
    pm10: Math.round(n*180),
    no2: Math.round(n*80),
    so2: Math.round(n*50),
    co: Math.round(n*12),
    o3: Math.round(n*100)
  };
}

// Linear regression y = a*x + b
function linearRegression(points){
  const n = points.length;
  if(n < 2) return {a:0,b:points[0]?.y || 0};

  const sumX = points.reduce((s,p)=>s+p.x,0);
  const sumY = points.reduce((s,p)=>s+p.y,0);
  const sumXY = points.reduce((s,p)=>s+p.x*p.y,0);
  const sumXX = points.reduce((s,p)=>s+p.x*p.x,0);

  const a = (n*sumXY - sumX*sumY) / (n*sumXX - sumX*sumX);
  const b = (sumY - a*sumX) / n;
  return {a,b};
}

app.post("/readings",(req,res)=>{
  const {id,temperature,pressure,mq135_raw}=req.body;
  if(!id) return res.status(400).send("Device ID required");

  const pollutants = generatePollutants(mq135_raw);
  const cleaned = pre.preprocess(id,{id,temperature,pressure,mq135_raw,...pollutants});
  deviceReadings[id] = {...cleaned,timestamp:new Date().toISOString()};

  // calculate AQI ~ scale of MQ135
  const aqi = Math.min(300, Math.round((mq135_raw/4095)*300));
  if(!history[id]) history[id] = [];
  history[id].push({x: history[id].length, y:aqi});
  if(history[id].length > 50) history[id].shift(); // keep last 50

  console.log("📥 Received:",req.body," → Cleaned:",cleaned);
  res.send("OK");
});

app.get("/all",(req,res)=>res.json(deviceReadings));

// Prediction endpoint
app.get("/prediction",(req,res)=>{
  let preds = {};
  for(let id in history){
    const points = history[id];
    const {a,b} = linearRegression(points);

    preds[id] = {
      now: points[points.length-1]?.y || 0,
      future: {
        "+5m": Math.round(a*(points.length+1)+b),
        "+15m": Math.round(a*(points.length+3)+b),
        "+30m": Math.round(a*(points.length+6)+b),
      }
    };
  }
  res.json(preds);
});

app.get("/",(req,res)=>res.sendFile(path.join(__dirname,"dashboard.html")));

app.listen(3000,()=>console.log("✅ Server running at http://localhost:3000"));
