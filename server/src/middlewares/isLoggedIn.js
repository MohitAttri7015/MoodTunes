const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");

async function isLoggedIn(req, res, next) {
  try {
    if (!req.cookies.token) {
      return res.redirect(process.env.FURL);
    }

    const decoded = jwt.verify(req.cookies.token, process.env.JWT_KEY);

    const user = await userModel.findOne({ email: decoded.email }).select("-password");
    if (!user) {
      return res.redirect(process.env.FURL);
    }

    req.user = user;

    next();
  } catch (err) {
    console.error("Auth error:", err.message);
    return res.redirect(process.env.FURL);}
};


module.exports = isLoggedIn;