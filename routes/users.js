const express = require("express");
const router = express.Router({ mergeParams: true });
const User = require("../models/user.js")
const passport = require("passport");
const localStratergy = require("passport-local");
const wrapAsync = require("../utils/wrapAsync.js");
const { saveRedirectUrl } = require("../middleware.js");
const { signupForm, signup, loginForm, login, logout } = require("../controllers/user.js");


router.get("/signup", signupForm)

router.post("/signup", wrapAsync(signup));


router.get("/login", loginForm)

router.post("/login", saveRedirectUrl,
    passport.authenticate("local", { failureRedirect: "/login", failureFlash: true }),
    wrapAsync(login));


router.get("/logout", logout);

module.exports = router;