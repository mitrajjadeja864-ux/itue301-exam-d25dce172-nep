
const express = require("express");
const router = express.Router();

const { getDoctors, addDoctor } = require("../controllers/doctorController");
const authMiddleware = require("../middleware/authMiddleware");
const doctorMiddleware = require("../middleware/doctorMiddleware");

router.get("/", getDoctors);
router.post("/", authMiddleware, doctorMiddleware, addDoctor);

module.exports = router;
