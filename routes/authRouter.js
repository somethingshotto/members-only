const { Router } = require("express");
const passport = require("passport");
const authController = require("../controllers/authController");

const router = Router();

router.get("/sign-up", authController.getSignupForm);
router.post("/sign-up", authController.postSignup);

router.get("/login", authController.getLoginForm);
router.post(
  "/login",
  passport.authenticate("local", {
    successRedirect: "/",
    failureRedirect: "/login",
  })
);

router.get("/logout", authController.logout);

module.exports = router;