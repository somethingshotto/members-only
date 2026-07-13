const { createMessage, getAllMessages, deleteMessage } = require("../models/messageQueries");

exports.getNewMessageForm = (req, res) => {
  res.render("new-message-form");
};

exports.postNewMessage = async (req, res, next) => {
  try {
    const { title, text } = req.body;
    await createMessage({ title, text, userId: req.user.id });
    res.redirect("/");
  } catch (err) {
    next(err);
  }
};

exports.removeMessage = async (req, res, next) => {
  try {
    await deleteMessage(req.params.id);
    res.redirect("/");
  } catch (err) {
    next(err);
  }
};