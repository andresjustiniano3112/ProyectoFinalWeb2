const express = require("express");
const router = express.Router();

const controller = require("../controllers/public.controller");

router.get("/events", controller.getPublicEvents);
router.get("/events/:id", controller.getPublicEventById);

module.exports = router;
