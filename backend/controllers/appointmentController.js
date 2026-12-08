
const Appointment = require("../models/Appointment");
const Doctor = require("../models/Doctor");
const NodeCache = require("node-cache");

const cache = new NodeCache({ stdTTL: 60 });

const bookAppointment = async (req, res) => {
  try {
    const { doctorId, date, timeSlot, visitType } = req.body;

    if (!doctorId || !date || !timeSlot) {
      return res.status(400).json({ message: "Please fill all required fields." });
    }

    const doctor = await Doctor.findById(doctorId);

    if (!doctor || !doctor.isAvailable) {
      return res.status(404).json({ message: "Doctor not available." });
    }

    const appointmentDate = new Date(date);

    if (appointmentDate <= new Date()) {
      return res.status(400).json({ message: "Choose a future date." });
    }

    const existing = await Appointment.findOne({
      doctorId,
      date: appointmentDate,
      timeSlot,
      status: { $ne: "cancelled" }
    });

    if (existing) {
      return res.status(400).json({ message: "This slot is already booked." });
    }

    const fee = visitType === "video"
      ? Math.round(doctor.consultationFee * 0.8)
      : doctor.consultationFee;

    const appointment = await Appointment.create({
      appointmentNo: "MED" + Date.now(),
      patientId: req.user.id,
      doctorId,
      date: appointmentDate,
      timeSlot,
      visitType: visitType || "in-person",
      fee
    });

    cache.flushAll();
    res.status(201).json({ message: "Appointment booked.", appointment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ patientId: req.user.id })
      .populate("doctorId", "name specialization")
      .sort({ date: -1 });

    res.json({ appointments });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const cancelAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findOne({
      appointmentNo: req.params.appointmentNo,
      patientId: req.user.id
    });

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found." });
    }

    if (appointment.status !== "booked") {
      return res.status(400).json({ message: "Appointment cannot be cancelled." });
    }

    appointment.status = "cancelled";
    await appointment.save();
    cache.flushAll();

    res.json({ appointment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateAppointmentStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowed = ["checked-in", "in-consultation", "completed"];

    if (!allowed.includes(status)) {
      return res.status(400).json({ message: "Invalid appointment status." });
    }

    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found." });
    }

    cache.flushAll();
    res.json({ appointment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate("patientId", "name phone")
      .populate("doctorId", "name specialization")
      .sort({ date: 1 });

    res.json({ appointments });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  bookAppointment,
  getMyAppointments,
  cancelAppointment,
  updateAppointmentStatus,
  getAllAppointments
};

