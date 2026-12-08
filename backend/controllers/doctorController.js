
const Doctor = require("../models/Doctor");

const getDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find({ isAvailable: true });
    res.json({ doctors });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const addDoctor = async (req, res) => {
  try {
    const { name, specialization, consultationFee } = req.body;

    const doctor = await Doctor.create({
      name,
      specialization,
      consultationFee
    });

    res.status(201).json({ doctor });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getDoctors, addDoctor };

