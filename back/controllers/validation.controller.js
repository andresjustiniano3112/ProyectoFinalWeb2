const { QR, Inscription, User, Attendance, Event } = require("../models");

exports.validateQR = async (req, res) => {
  try {
    const token = req.params.token;

    const qr = await QR.findOne({
      where: { token },
      include: {
        model: Inscription,
        include: [User, Event, Attendance]
      }
    });

    if (!qr || !qr.Inscription) {
      return res.status(404).json({
        status: "INVALID",
        message: "QR inválido"
      });
    }

    const inscription = qr.Inscription;

    // Ya ingresó
    if (inscription.status === "ENTERED") {
      return res.json({
        status: "ALREADY_ENTERED",
        participant: inscription.User.fullName
      });
    }

    // Registrar ingreso
    await Attendance.create({
      entryTime: new Date(),
      InscriptionId: inscription.id
    });

    inscription.status = "ENTERED";
    await inscription.save();

    return res.json({
      status: "VALID",
      participant: inscription.User.fullName,
      event: inscription.Event.title,
      entryTime: new Date()
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
