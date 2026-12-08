
const express = require("express");
const router = express.Router();

const {
  bookAppointment,
  getMyAppointments,
  cancelAppointment,
  updateAppointmentStatus,
  getAllAppointments
} = require("../controllers/appointmentController");

const authMiddleware = require("../middleware/authMiddleware");
const doctorMiddleware = require("../middleware/doctorMiddleware");

router.post("/", authMiddleware, bookAppointment);
router.get("/my", authMiddleware, getMyAppointments);
router.patch("/:appointmentNo/cancel", authMiddleware, cancelAppointment);
router.get("/", authMiddleware, doctorMiddleware, getAllAppointments);
router.patch("/:id/status", authMiddleware, doctorMiddleware, updateAppointmentStatus);

module.exports = router;
