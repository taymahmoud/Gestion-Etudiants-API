const mongoose = require("mongoose");

async function connectDB() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("La variable MONGODB_URI est absente du fichier .env");
  }

  await mongoose.connect(uri);
  console.log("MongoDB connecte avec succes");
}

module.exports = connectDB;
