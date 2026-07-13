require("dotenv").config();
const express = require("express");
const path = require("path");
const session = require("express-session");
const pgSession = require("connect-pg-simple")(session);
const pool = require("./config/database");
const passport = require("passport");
const initializePassport = require("./config/passport");
initializePassport(passport);

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.use(session({
  store: new pgSession({
    pool,
    createTableIfMissing: true, // creates the session table automatically
  }),
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
}));



// ...after session middleware...
app.use(passport.initialize());
app.use(passport.session());

// make currentUser available in every view
app.use((req, res, next) => {
  res.locals.currentUser = req.user;
  next();
});

const authRouter = require("./routes/authRouter");
app.use("/", authRouter);

const indexRouter = require("./routes/indexRouter");
app.use("/", indexRouter);

const messageRouter = require("./routes/messageRouter");
app.use("/messages", messageRouter);

if (process.env.NODE_ENV !== "production") {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;