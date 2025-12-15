const { Inscription, Event, QR, User } = require("../models");
const { Op } = require("sequelize");
const crypto = require("crypto");
const { generateQR } = require("../utilities/qr.util");

exports.inscribeToEvent = async (req, res) => {
  try {
    const userId = req.user.id;
    const eventId = req.params.eventId;

    // Verificar evento
    const event = await Event.findByPk(eventId);
    if (!event) {
      return res.status(404).json({ message: "Evento no encontrado" });
    }

    // Verificar duplicado
    const existing = await Inscription.findOne({
      where: { UserId: userId, EventId: eventId }
    });

    if (existing) {
      return res.status(400).json({
        message: "Ya estás inscrito en este evento"
      });
    }

    // Verificar capacidad
    const totalInscriptions = await Inscription.count({
      where: { EventId: eventId }
    });

    if (totalInscriptions >= event.capacity) {
      return res.status(400).json({
        message: "Evento sin cupos disponibles"
      });
    }

    // Crear inscripción
    const inscription = await Inscription.create({
      UserId: userId,
      EventId: eventId
    });

    // Crear token QR
    const token = crypto.randomUUID();

    await QR.create({
      token,
      InscriptionId: inscription.id
    });

    res.status(201).json({
      message: "Inscripción realizada correctamente",
      inscriptionId: inscription.id
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.cancelInscription = async (req, res) => {
  try {
    const userId = req.user.id;
    const inscriptionId = req.params.id;

    const inscription = await Inscription.findOne({
      where: {
        id: inscriptionId,
        UserId: userId,
        status: "PENDING"
      }
    });

    if (!inscription) {
      return res.status(400).json({
        message: "No se puede cancelar esta inscripción"
      });
    }

    await inscription.destroy();

    res.json({ message: "Inscripción cancelada" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



exports.getMyQR = async (req, res) => {
  try {
    const userId = req.user.id;
    const inscriptionId = req.params.id;

    const inscription = await Inscription.findOne({
      where: {
        id: inscriptionId,
        UserId: userId
      },
      include: [QR]
    });

    if (!inscription || !inscription.QR) {
      return res.status(404).json({
        message: "QR no encontrado"
      });
    }

    const token = inscription.QR.token;
    const qrUrl = `http://localhost:3000/validate/${token}`;
    const qrImage = await generateQR(qrUrl);

    res.json({
      token,      
      qrUrl,
      qrImage
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.uploadPaymentProof = async (req, res) => {
  try {
    const inscription = await Inscription.findOne({
      where: {
        id: req.params.id,
        UserId: req.user.id
      }
    });

    if (!inscription) {
      return res.status(404).json({ message: "Inscripción no encontrada" });
    }

    inscription.paymentProof = req.file.filename;
    await inscription.save();

    res.json({ message: "Comprobante subido correctamente" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.reviewPayment = async (req, res) => {
  const { status } = req.body;

  if (!["APPROVED", "REJECTED"].includes(status)) {
    return res.status(400).json({ message: "Estado inválido" });
  }

  const inscription = await Inscription.findByPk(req.params.id);

  if (!inscription) {
    return res.status(404).json({ message: "Inscripción no encontrada" });
  }

  inscription.status = status;
  await inscription.save();

  res.json({ message: `Inscripción ${status.toLowerCase()}` });
};


exports.getMyInscriptions = async (req, res) => {
  try {
    const inscriptions = await Inscription.findAll({
      where: {
        UserId: req.user.id
      },
      include: [
        {
          model: Event,
          attributes: ["id", "title"]
        }
      ]
    });

    res.json(inscriptions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.getInscriptionsByEvent = async (req, res) => {
  try {
    const eventId = req.params.eventId;

    const inscriptions = await Inscription.findAll({
      where: { EventId: eventId },
      include: [
        {
          model: User,
          attributes: ["id", "fullName", "email"]
        }
      ]
    });

    res.json(inscriptions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
