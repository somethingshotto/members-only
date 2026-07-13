const { Router } = require("express");
const { isAuthenticated } = require("../middleware/authMiddleware");
const membershipController = require("../controllers/membershipController");


const router = Router();

const { getAllMessages } = require("../models/messageQueries");

router.get("/", async (req, res, next) => {
  try {
    const messages = await getAllMessages();
    res.render("index", { messages });
  } catch (err) {
    next(err);
  }
});

router.get("/join", isAuthenticated, membershipController.getJoinForm);
router.post("/join", isAuthenticated, membershipController.postJoinForm);

module.exports = router;