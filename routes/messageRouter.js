const { Router } = require("express");
const { isAuthenticated, isAdmin } = require("../middleware/authMiddleware");
const messageController = require("../controllers/messageController");

const router = Router();

router.get("/new", isAuthenticated, messageController.getNewMessageForm);
router.post("/new", isAuthenticated, messageController.postNewMessage);
router.post("/:id/delete", isAdmin, messageController.removeMessage);

module.exports = router;