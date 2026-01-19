// controller
exports.getAllAppointments = (req, res) => {
  res.json({ message: "Randevular listelendi" });
};

exports.getAppointmentsByDoktor = (req, res) => {
  res.json({ message: "Doktora ait randevular listelendi" });
};

exports.createAppointments = (req, res) => {
  res.json({ message: "Randevu oluşturuldu" });
};

exports.updateAppointment = (req, res) => {
  res.json({ message: "Randevu güncellendi" });
};

exports.deleteAppointment = (req, res) => {
  res.json({ message: "Randevu silindi" });
};
