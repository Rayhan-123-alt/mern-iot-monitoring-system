require("../backend/node_modules/dotenv").config({
  path: "../backend/.env",
});

const mongoose = require("../backend/node_modules/mongoose");
const SensorData = require("../backend/models/SensorData");

async function deleteAllData() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");

    const result = await SensorData.deleteMany({});
    console.log(`Deleted ${result.deletedCount} documents`);

    process.exit(0);
  } catch (err) {
    console.error("Error:", err.message);
    process.exit(1);
  }
}

deleteAllData();
