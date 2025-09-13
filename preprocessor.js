// class Preprocessor {
//   constructor(window = 5) {
//     this.window = window;   // size of moving average window
//     this.buffers = {};      // separate buffer per device
//   }

//   preprocess(id, newReading) {
//     if (!this.buffers[id]) this.buffers[id] = [];
//     const buffer = this.buffers[id];

//     buffer.push(newReading);
//     if (buffer.length > this.window) buffer.shift();

//     const keys = ["mq135_raw", "temperature", "pressure"];
//     let cleaned = { ...newReading };

//     for (let key of keys) {
//       let values = buffer.map(r => r[key]);
//       let avg = values.reduce((a, b) => a + b, 0) / values.length;
//       cleaned[key] = Math.round(avg * 100) / 100; // rounded to 2 decimals
//     }

//     return cleaned;
//   }
// }

// module.exports = Preprocessor;




                                                        // without prediction

// class Preprocessor {
//   constructor(window = 5) {
//     this.window = window;   // moving average window
//     this.buffers = {};      // buffer per device
//   }

//   preprocess(id, newReading) {
//     if (!this.buffers[id]) this.buffers[id] = [];
//     const buffer = this.buffers[id];

//     buffer.push(newReading);
//     if (buffer.length > this.window) buffer.shift();

//     const keys = ["mq135_raw", "temperature", "pressure"];
//     let cleaned = { ...newReading };

//     for (let key of keys) {
//       let values = buffer.map(r => r[key]).filter(v => v !== undefined);
//       if (values.length > 0) {
//         let avg = values.reduce((a, b) => a + b, 0) / values.length;
//         cleaned[key] = Math.round(avg * 100) / 100;
//       }
//     }

//     return cleaned;
//   }
// }

// module.exports = Preprocessor;



                                                                 // with prediction


// class Preprocessor {
//   constructor(window = 5) {
//     this.window = window;
//     this.buffers = {}; // {id: [last N readings]}
//   }

//   preprocess(id, newReading) {
//     if (!this.buffers[id]) this.buffers[id] = [];
//     const buffer = this.buffers[id];

//     buffer.push(newReading);
//     if (buffer.length > this.window) buffer.shift();

//     const keys = [
//       "mq135_raw",
//       "temperature",
//       "pressure",
//       "pm25",
//       "pm10",
//       "no2",
//       "so2",
//       "co",
//       "o3",
//     ];

//     let cleaned = { ...newReading };

//     for (let key of keys) {
//       if (newReading[key] !== undefined) {
//         let values = buffer.map((r) => r[key] || 0);
//         let avg = values.reduce((a, b) => a + b, 0) / values.length;
//         cleaned[key] = Math.round(avg * 100) / 100;
//       }
//     }

//     return cleaned;
//   }
// }

// module.exports = Preprocessor;






class Preprocessor {
  constructor(window=5){
    this.window=window;
    this.buffers={};
  }

  preprocess(id,newReading){
    if(!this.buffers[id]) this.buffers[id]=[];
    const buffer=this.buffers[id];
    buffer.push(newReading);
    if(buffer.length>this.window) buffer.shift();

    const keys=["mq135_raw","temperature","pressure","pm25","pm10","no2","so2","co","o3"];
    let cleaned={...newReading};
    for(let key of keys){
      let vals=buffer.map(r=>r[key]||0);
      let avg=vals.reduce((a,b)=>a+b,0)/vals.length;
      cleaned[key]=Math.round(avg*100)/100;
    }
    return cleaned;
  }
}

module.exports=Preprocessor;

