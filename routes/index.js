const express = require("express");
const {
  getAllAppointments,
  getAppointmentsByDoktor,
  createAppointments,
  updateAppointment,
  deleteAppointment,
} = require("../controller");

const router = express.Router();

router.get("/api/appointments", getAllAppointments);
router.get("/api/appointments/:doctor", getAppointmentsByDoktor);
router.post("/api/appointments", createAppointments);
router.patch("/api/appointment/:id", updateAppointment);
router.delete("/api/appointment/:id", deleteAppointment);

module.exports.router;