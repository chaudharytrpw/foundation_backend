const express = require("express");
const router = express.Router();
const pool = require("../db");

const userController = require("../controller/userController");

router.get("/users", userController.getUsers);


module.exports = router;