const mongoose = require("mongoose");
const Student = require("../Models/Student");

function validateStudentData(data, partial = false) {
  const requiredFields = ["nom", "prenom", "email", "telephone", "classe", "dateNaissance"];

  if (!partial) {
    for (const field of requiredFields) {
      if (data[field] === undefined || data[field] === "") {
        return `Le champ ${field} est obligatoire`;
      }
    }
  }

  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return "Format email invalide";
  }

  if (data.dateNaissance && Number.isNaN(Date.parse(data.dateNaissance))) {
    return "Date de naissance invalide";
  }

  return null;
}

exports.createStudent = async (req, res, next) => {
  try {
    const validationError = validateStudentData(req.body);
    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const student = await Student.create({
      nom: req.body.nom,
      prenom: req.body.prenom,
      email: req.body.email,
      telephone: req.body.telephone,
      classe: req.body.classe,
      dateNaissance: req.body.dateNaissance,
      createdBy: req.user.id
    });

    return res.status(201).json({
      message: "Etudiant ajoute avec succes",
      student
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "Email etudiant deja utilise" });
    }
    next(error);
  }
};

exports.getStudents = async (req, res, next) => {
  try {
    const students = await Student.find({ createdBy: req.user.id })
      .populate("createdBy", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      count: students.length,
      students
    });
  } catch (error) {
    next(error);
  }
};

exports.getStudentById = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Identifiant invalide" });
    }

    const student = await Student.findOne({
      _id: req.params.id,
      createdBy: req.user.id
    }).populate("createdBy", "name email");

    if (!student) {
      return res.status(404).json({ message: "Etudiant introuvable" });
    }

    return res.status(200).json({ student });
  } catch (error) {
    next(error);
  }
};

exports.updateStudent = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Identifiant invalide" });
    }

    const allowedFields = ["nom", "prenom", "email", "telephone", "classe", "dateNaissance"];
    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: "Aucune donnee a modifier" });
    }

    const validationError = validateStudentData(updates, true);
    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const student = await Student.findOneAndUpdate(
      { _id: req.params.id, createdBy: req.user.id },
      updates,
      { new: true, runValidators: true }
    );

    if (!student) {
      return res.status(404).json({ message: "Etudiant introuvable" });
    }

    return res.status(200).json({
      message: "Etudiant modifie avec succes",
      student
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "Email etudiant deja utilise" });
    }
    next(error);
  }
};

exports.deleteStudent = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Identifiant invalide" });
    }

    const student = await Student.findOneAndDelete({
      _id: req.params.id,
      createdBy: req.user.id
    });

    if (!student) {
      return res.status(404).json({ message: "Etudiant introuvable" });
    }

    return res.status(200).json({ message: "Etudiant supprime avec succes" });
  } catch (error) {
    next(error);
  }
};
