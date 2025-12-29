const axios = require("axios");

let sentCount = 0;

setInterval(async () => {
  const payload = {
    deviceId: "SIM-ESP32-001",
    temperature: (25 + Math.random() * 10).toFixed(1),
    humidity: (60 + Math.random() * 20).toFixed(1),
    gas: Math.floor(Math.random() * 300),
    panic: Math.random() > 0.95
  };

  try {
    sentCount++;
    await axios.post("http://127.0.0.1:5000/api/iot/data", payload);
    console.log(`Data {${sentCount}} dikirim`);
  } catch (err) {
    console.error("Gagal kirim data:", err.message);
  }
}, 10000);
