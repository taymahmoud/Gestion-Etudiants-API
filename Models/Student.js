const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    nom: {
      type: String,
      required: [true, "Le nom est obligatoire"],
      trim: true,
      minlength: 2
    },
    prenom: {
      type: String,
      required: [true, "Le prenom est obligatoire"],
      trim: true,
      minlength: 2
    },
    email: {
      type: String,
      required: [true, "L'email est obligatoire"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Format email invalide"]
    },
    telephone: {
      type: String,
      trim: true,
      required: [true, "Le telephone est obligatoire"]
    },
    classe: {
      type: String,
      required: [true, "La classe est obligatoire"],
      trim: true
    },
    dateNaissance: {
      type: Date,
      required: [true, "La date de naissance est obligatoire"]
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Student", studentSchema);
