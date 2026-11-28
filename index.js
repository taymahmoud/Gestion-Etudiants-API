
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./db/connect");
const userRouter = require("./Routes/userRouter");
const studentRouter = require("./Routes/studentRouter");

const app = express();

app.use(cors());
app.use(express.json());

// Logger: afficher toutes les requetes
app.use((req, res, next) => {
  console.log("REQUEST:", req.method, req.originalUrl);
  next();
});

// Test route
app.get("/students-test", (req, res) => {
  res.json({ message: "Route students fonctionne" });
});

// Routes
app.use("/users", userRouter);
app.use("/students", studentRouter);

// Route 404
app.use((req, res) => {
  res.status(404).json({ message: "Route introuvable" });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);

  // Email deja utilise
  if (err.code === 11000) {
    return res.status(409).json({
      message: "Cette valeur existe deja"
    });
  }

  // Donnees invalides
  if (err.name === "ValidationError") {
    return res.status(400).json({
      message: "Donnees invalides",
      errors: Object.values(err.errors).map(e => e.message)
    });
  }

  // Identifiant invalide
  if (err.name === "CastError") {
    return res.status(400).json({
      message: "Identifiant invalide"
    });
  }

  // Erreur generale
  return res.status(500).json({
    message: "Erreur serveur"
  });
});
const PORT = process.env.PORT || 3000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Serveur demarre sur http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
