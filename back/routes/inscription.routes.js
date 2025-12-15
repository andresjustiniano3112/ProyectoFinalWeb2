const express = require("express");
const router = express.Router();

const controller = require("../controllers/inscription.controller");
const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");
const ROLES = require("../config/roles");
const upload = require("../middlewares/upload.middleware");

// Inscribirse
router.post(
  "/:eventId",
  auth,
  role(ROLES.PARTICIPANT),
  controller.inscribeToEvent
);

// Cancelar inscripción
router.delete(
  "/:id",
  auth,
  role(ROLES.PARTICIPANT),
  controller.cancelInscription
);

// Ver QR del participante
router.get(
  "/qr/:id",
  auth,
  role(ROLES.PARTICIPANT),
  controller.getMyQR
);


router.post(
  "/payment/:id",
  auth,
  role(ROLES.PARTICIPANT),
  upload.single("proof"),
  controller.uploadPaymentProof
);

router.put(
  "/review/:id",
  auth,
  role(ROLES.ORGANIZER),
  controller.reviewPayment
);


router.get(
  "/",
  auth,
  role(ROLES.PARTICIPANT),
  controller.getMyInscriptions
);


module.exports = router;
