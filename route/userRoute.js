const express = require("express");
const router = express.Router();
const { registerUser} = require("../controller/userController");
const { loginUser} = require("../controller/userController");
const { getAllUsers} = require("../controller/userController");
const { getUserById } = require("../controller/userController");
const { updateUser} = require("../controller/userController");
const { deleteUser } = require("../controller/userController");

// register a new route
router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/", getAllUsers);
router.get("/user/:id", getUserById);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

module.exports = router;