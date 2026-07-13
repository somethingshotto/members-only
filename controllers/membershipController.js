const { updateMembershipStatus, updateAdminStatus } = require("../models/userQueries");

exports.getJoinForm = (req, res) => {
  res.render("join-club-form");
};

exports.postJoinForm = async (req, res, next) => {
  try {
    const { passcode } = req.body;

    if (passcode === process.env.CLUB_PASSCODE) {
      await updateMembershipStatus(req.user.id);
      return res.redirect("/");
    }

    if (passcode === process.env.ADMIN_PASSCODE) {
      await updateMembershipStatus(req.user.id);
      await updateAdminStatus(req.user.id);
      return res.redirect("/");
    }

    res.render("join-club-form", { error: "Incorrect passcode" });
  } catch (err) {
    next(err);
  }
};