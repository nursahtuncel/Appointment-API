const fs = require("fs");
const path = require("path");
const crypto =require("crypto")



const dbPath = path.join(__dirname, "../data/db.json");
let appointments = JSON.parse(fs.readFileSync(dbPath, "utf-8"));
exports.getAllAppointments = (req, res) => {
  console.log("Randevular sayısı:", appointments.length);
  res.json({
    message: "Randevular listelendi",
    result: appointments.length,
    data: appointments,
  });
};

exports.getAppointmentsByDoktor = (req, res) => {
  const { doctor } = req.params;

  const filtred = appointments.filter(
    item => item.doctor.toLowerCase() === doctor.toLowerCase()
  );

  console.log(filtred);

  res.json({
    message: `${doctor} doktoruna ait randevular listelendi`,
    result: filtred.length,
    data: filtred,
  });
};
exports.getAppointmentDetail = (req, res) => {
  const { id } = req.params;
const appointmentDetail=appointments.filter((item)=>item.id===appointments.id)

  res.json({ message: `${id} li randevu detayı alındı`,data:appointmentDetail });
};


exports.createAppointments = (req, res, next) => {
  try {
    if (!req.body.doctor) {
      const error = new Error("Doktor alanı zorunludur");
      error.statusCode = 400;
      throw error;
    }

    const newAppointment = {
      ...req.body,
      id: crypto.randomUUID(),
      createdAt: Date.now(),
      updateAt: Date.now()
    };

    res.status(201).json({
      success: true,
      data: newAppointment
    });
  } catch (err) {
    next(err); // errorHandler'a düşer
  }
};


exports.updateAppointments = (req, res) => {
  const { id } = req.params;
  res.json({ message: `${id} id'li randevu güncellendi` });
};

exports.deleteAppointments = (req, res) => {
  const { id } = req.params;
  const deletedAppointment =appointments.filter((item)=>item.id===appointments.id)
  res.json({ message: `${id} id'li randevu silindi` });
};

