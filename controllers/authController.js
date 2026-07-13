const bcrypt = require("bcryptjs");
const { createUser } = require("../models/userQueries");

exports.getSignupForm = (req, res) => {
  res.render("sign-up-form");
};

exports.postSignup = async (req, res, next) => {
  try {
    const { firstName, lastName, username, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    await createUser({ firstName, lastName, username, hashedPassword });
    res.redirect("/login");
  } catch (err) {
    next(err);
  }
};

exports.getLoginForm = (req, res) => {
  res.render("login-form");
};

exports.logout = (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    res.redirect("/");
  });
};