const express = require("express");
const router = express.Router();

const controller = require("../controllers/validation.controller");
const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");
const ROLES = require("../config/roles");

router.get(
  "/:token",
  auth,
  role(ROLES.VALIDATOR),
  controller.validateQR
);

module.exports = router;
