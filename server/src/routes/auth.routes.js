const express = require('express');
const router = express.Router();
const isLoggedIn = require('../middlewares/isLoggedIn');
const { registerUser, loginUser, logout, forgotPassword, verifyOTP, resetPassword } = require('../controllers/auth.controller');



router.post('/signup',  registerUser);
router.post('/login', loginUser);
router.get('/logout', isLoggedIn, logout);
router.post('/forgotPassword', forgotPassword);
router.post('/OTP', verifyOTP);
router.post('/resetPassword', resetPassword);



module.exports = router;