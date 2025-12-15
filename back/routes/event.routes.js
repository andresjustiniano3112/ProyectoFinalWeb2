const express = require("express");
const router = express.Router();

const eventController = require("../controllers/event.controller");
const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");
const ROLES = require("../config/roles");
const inscriptionController = require("../controllers/inscription.controller");


// Público
router.get("/", eventController.getAllEvents);
router.get("/:id", eventController.getEventById);

// Solo organizador / admin
router.post(
  "/",
  auth,
  role(ROLES.ORGANIZER, ROLES.ADMIN),
  eventController.createEvent
);

router.put(
  "/:id",
  auth,
  role(ROLES.ORGANIZER, ROLES.ADMIN),
  eventController.updateEvent
);

router.delete(
  "/:id",
  auth,
  role(ROLES.ORGANIZER, ROLES.ADMIN),
  eventController.deleteEvent
);

router.get(
  "/report/:id",
  auth,
  role(ROLES.ORGANIZER),
  eventController.getEventReport
);

router.get(
  "/:eventId/inscriptions",
  auth,
  role(ROLES.ORGANIZER),
  inscriptionController.getInscriptionsByEvent
);


module.exports = router;
