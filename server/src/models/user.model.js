const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
    fullName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    resetCode: {
        default: null,
        type: String
    },
    resetCodeExpire:{
        default: null,
        type: Date
    }
})


const userModel = mongoose.model("user", userSchema);

module.exports = userModel;