require('dotenv').config();
const express = require('express');
const app = express();
const authRouter = require('./routes/auth.routes');
// const usersRouter = require('./routes/users.routes');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const passport = require('passport');
const path = require('path');
const jwt = require('jsonwebtoken');
const userModel = require('./models/user.model');
const session = require('express-session');




app.use(cors({
  origin: 'http://localhost:5173',
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));



app.use(express.static(path.join(__dirname, "dist")));

app.use(express.static('dist', {
  setHeaders: (res, path) => {
    if (path.endsWith('.css')) {
      res.setHeader('Content-Type', 'text/css');
    }
  }
}));





app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(passport.initialize());
app.use(
  session({
    resave: false,
    saveUninitialized: false,
    secret: process.env.SESSION_SECRET
  })
);



app.use(async (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (token) {
      const decode = jwt.verify(token, process.env.JWT_KEY);

      const currentUser = await userModel.findById(decode.id);

      req.user = currentUser;
      res.locals.user = currentUser;

    } else {
      req.user = null;
      res.locals.user = null;
    }

  } catch (err) {
    console.error("❌ JWT Error:", err.message);
    req.user = null;
    res.locals.user = null;
  }

  next();
});



app.get("/api/current_user", async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: "User is not authenticated" });
    }

    const user = await userModel.findById(req.user._id);

    res.json({ user });
  } catch (err) {
    console.error("Error fetching user:", err);
    res.status(500).json({ error: "Server error" });
  }
});


app.use('/api/auth', authRouter);
// app.use('/api/users', usersRouter);

module.exports = app;