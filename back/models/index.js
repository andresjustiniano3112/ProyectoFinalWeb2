const sequelize = require("../config/database");

// Importar modelos (después los creamos)
const User = require("./user.model");
const Event = require("./event.model");
const Inscription = require("./inscription.model");
const QR = require("./qr.model");
const Attendance = require("./attendance.model");

// Usuario ↔ Inscripción
User.hasMany(Inscription);
Inscription.belongsTo(User);

// Evento ↔ Inscripción
Event.hasMany(Inscription);
Inscription.belongsTo(Event);

// Inscripción ↔ QR
Inscription.hasOne(QR);
QR.belongsTo(Inscription);

// Inscripción ↔ Asistencia
Inscription.hasOne(Attendance);
Attendance.belongsTo(Inscription);

module.exports = {
  sequelize,
  User,
  Event,
  Inscription,
  QR,
  Attendance
};
