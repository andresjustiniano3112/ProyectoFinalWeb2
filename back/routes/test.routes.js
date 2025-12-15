const express = require("express");
const router = express.Router();

const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");
const ROLES = require("../config/roles");

// Solo usuarios logueados
router.get("/private", auth, (req, res) => {
  res.json({
    message: "Acceso permitido",
    user: req.user
  });
});

// Solo ORGANIZER o ADMIN
router.get(
  "/organizer",
  auth,
  role(ROLES.ORGANIZER, ROLES.ADMIN),
  (req, res) => {
    res.json({ message: "Acceso de organizador/admin" });
  }
);

// Solo VALIDATOR
router.get(
  "/validator",
  auth,
  role(ROLES.VALIDATOR),
  (req, res) => {
    res.json({ message: "Acceso de validador" });
  }
);

module.exports = router;
