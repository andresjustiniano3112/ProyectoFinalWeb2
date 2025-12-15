const { Event, Inscription } = require("../models");

exports.createEvent = async (req, res) => {
  try {
    const event = await Event.create(req.body);
    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAllEvents = async (req, res) => {
  try {
    const events = await Event.findAll();
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findByPk(req.params.id);
    if (!event) {
      return res.status(404).json({ message: "Evento no encontrado" });
    }
    res.json(event);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateEvent = async (req, res) => {
  try {
    const event = await Event.findByPk(req.params.id);
    if (!event) {
      return res.status(404).json({ message: "Evento no encontrado" });
    }

    await event.update(req.body);
    res.json(event);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteEvent = async (req, res) => {
  try {
    const event = await Event.findByPk(req.params.id);
    if (!event) {
      return res.status(404).json({ message: "Evento no encontrado" });
    }

    await event.destroy();
    res.json({ message: "Evento eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.getEventReport = async (req, res) => {
  const eventId = req.params.id;

  const total = await Inscription.count({ where: { EventId: eventId } });
  const entered = await Inscription.count({
    where: { EventId: eventId, status: "ENTERED" }
  });

  const event = await Event.findByPk(eventId);

  res.json({
    totalInscriptions: total,
    entered,
    availableSpots: event.capacity - total
  });
};
