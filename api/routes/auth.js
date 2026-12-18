const express = require("express");
const passport = require("passport");
require("../services/passport");

const requireLogin = passport.authenticate("local", { session: false });

const router = express.Router();

const AuthenticationController = require("../controllers/authController");

router.post("/signup", AuthenticationController.signup);
router.post("/login", requireLogin, AuthenticationController.login);

module.exports = router;
