const express = require("express");
const router = express.Router();

const {
  getAllAppointments,
  getAppointmentsByDoktor,
  createAppointments,
  updateAppointments,
  deleteAppointments,
  getAppointmentDetail,
} = require("../controller");

router.get("/api/appointments", getAllAppointments);
router.get("/api/appointments/doctor/:doctor", getAppointmentsByDoktor);
router.get("/api/appointments/:id", getAppointmentDetail);
router.post("/api/appointments", createAppointments);
router.patch("/api/appointments/:id", updateAppointments);
router.delete("/api/appointments/:id", deleteAppointments);

module.exports = router;
