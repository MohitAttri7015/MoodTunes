const userModel = require('../models/user.model');
const jwt = require('jsonwebtoken');
const transporter = require('../../config/email');
const bcrypt = require('bcryptjs');
const { generateToken } = require('../utils/generateToken');


async function registerUser(req, res) {
    try {
        let { fullName, email, password } = req.body;

        let user = await userModel.findOne({ email: email });
        if (user) {
            return res.json({ success: false, message: "User already exists." });
        }

        bcrypt.genSalt(10, (err, salt) => {
            if (err) {
                console.log("Error in bcrypt.genSalt:", err.message);
                return res.status(500).send('Internal server error');
            }

            bcrypt.hash(password, salt, async (err, hash) => {
                if (err) {
                    console.log("Error in hasing password:", err.message);
                    return res.status(500).send('Internal server error');
                }

                await userModel.create({
                    fullName,
                    email,
                    password: hash
                });


                res.json({ success: true, message: "User registered successfully. Please login." });
            })


        })

    } catch (err) {
        console.error("Error in registerUser:", err.message);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
};




async function loginUser(req, res) {
    try {

        let { email, password } = req.body;

        let user = await userModel.findOne({ email: email });
        if (!user) {
            return res.json({ success: false, message: "Your need to Create Account first." });
        }

        let isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.json({ success: false, message: "Incorrect Password." });
        }

        let token = generateToken(user);
        res.cookie('token', token, { httpOnly: true });

        res.json({ success: true });



    } catch (err) {
        console.error("Error in login:", err.message);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
};




async function logout(req, res) {
    res.cookie('token', '', { httpOnly: true, maxAge: 0 });
    res.json({ success: true });
};


async function forgotPassword(req, res) {
    try {
        const { email } = req.body;
        let user = await userModel.findOne({ email: email });
        if (!user) {
            return res.json({ success: false, message: "User not found." });
        }


        const code = Math.floor(100000 + Math.random() * 900000); // Generate a 6-digit code

        user.resetCode = code;
        user.resetCodeExpire = Date.now() + 10 * 60 * 1000;
        await user.save();


        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: email,
            subject: 'Password Reset Code',
            text: `Your password reset code is: ${code}. It will expire in 10 minutes.`
        });

        req.session.resetEmail = email;
        return res.json({ success: true, message: 'Reset code sent to email.' });



    } catch (err) {
        console.error("Error in sending otp:", err.message);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
};




async function verifyOTP(req, res) {
    try {

        const { otp } = req.body;
        const email = req.session.resetEmail;

        if (!email) {
            return res.json({ success: false, message: "Session expired. Please initiate forgot password again." });
        }


        const user = await userModel.findOne({ email: email });
        if (!user || !user.resetCode || !user.resetCodeExpire) {
            return res.json({ success: false, message: "Invalid request." });
        }

        if (!user || Date.now() > user.resetCodeExpire) {
            user.resetCode = null;
            user.resetCodeExpire = null;
            await user.save();
            return res.json({ success: false, message: "Reset code expired. Please initiate forgot password again." });
        }

        if (!user || user.resetCode !== otp) {
            return res.json({ success: false, message: "Invalid reset code." });
        }


        user.resetCode = null;
        user.resetCodeExpire = null;
        await user.save();

        req.session.verifiedEmail = email;
        req.session.resetEmail = null;
        return res.json({ success: true, message: "OTP verified. You can now reset your password." });

    } catch (err) {
        console.error("Error in verify otp:", err.message);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
};




async function resetPassword(req, res) {
    try {
        const { newPassword, confirmPassword } = req.body;
        const email = req.session.verifiedEmail;

        if (!email) {
            return res.json({ success: false, message: "Session expired. Please verify OTP again." });
        }

        const user = await userModel.findOne({ email: email });
        if (!user) {
            return res.json({ success: false, message: "User not found." });
        }

        if (newPassword !== confirmPassword) {
            return res.json({ success: false, message: "Passwords do not match." });
        }



        bcrypt.genSalt(10, (err, salt) => {
            if (err) {
                return res.status(500).send('Error generating salt');
            }
            bcrypt.hash(newPassword, salt, async (err, hash) => {
                if (err) {
                    return res.status(500).send('Error hashing password');
                }
                user.password = hash;
                await user.save();
                req.session.resetEmail = null;
                return res.json({ success: true, message: "Password reset successfully! Now you can login." });
            });
        })

    } catch (err) {
        console.error("Error in reset password:", err.message);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
};



module.exports = { registerUser, loginUser, logout, forgotPassword, verifyOTP, resetPassword };