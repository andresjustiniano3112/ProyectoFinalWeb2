const express = require("express");
const router = express.Router();

const controller = require("../controllers/user.controller");
const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");
const ROLES = require("../config/roles");

router.get("/", auth, role(ROLES.ADMIN), controller.getAllUsers);
router.put("/:id/role", auth, role(ROLES.ADMIN), controller.updateUserRole);


router.post("/", auth, role(ROLES.ADMIN), controller.createUser);
router.put("/:id", auth, role(ROLES.ADMIN), controller.updateUser);
router.put("/:id/password", auth, role(ROLES.ADMIN), controller.changePassword);
router.delete("/:id", auth, role(ROLES.ADMIN), controller.deleteUser);


module.exports = router;
