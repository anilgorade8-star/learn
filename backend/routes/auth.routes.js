const express = require("express");

const Router = express.Router();

const { register, login, logout } = require("../controllers/auth.controller.js");
const authMiddleware = require("../middleware/auth.middleware.js");

Router.post("/register", register);

Router.post("/login", login);

Router.post("/logout", authMiddleware, logout);

module.exports = Router;


