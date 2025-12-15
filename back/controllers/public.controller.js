const { Event } = require("../models");

exports.getPublicEvents = async (req, res) => {
  try {
    const events = await Event.findAll({
      attributes: [
        "id",
        "title",
        "description",
        "dateTime",
        "location",
        "poster"
      ]
    });

    res.json(events);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getPublicEventById = async (req, res) => {
  try {
    const event = await Event.findByPk(req.params.id, {
      attributes: [
        "id",
        "title",
        "description",
        "dateTime",
        "location",
        "poster"
      ]
    });

    if (!event) {
      return res.status(404).json({ message: "Evento no encontrado" });
    }

    res.json(event);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
