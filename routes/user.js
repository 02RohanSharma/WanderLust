const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
const { isLoggedIn, saveRedirectUrl } = require("../middleware.js");
const userController = require("../controllers/users.js");

//Signup form
router.get("/signup", userController.renderSignupForm);

//signup
router.post("/signup", wrapAsync(userController.signUp));

//Login form
router.get("/login", userController.renderLoginForm);

//login
router.post("/login", saveRedirectUrl, passport.authenticate('local', { failureRedirect: '/login', failureFlash: true }), userController.logIn);

//Logout
router.get("/logout", isLoggedIn, userController.userLogout);

module.exports = router;
