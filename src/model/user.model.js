const mongoose = require('mongoose');
const UserSchema = new mongoose.Schema({
    userName: {
        type: String,
        trim: true,
        // required: [true, 'name is required']
    },
    slug: {
        type: String,
        unique: true
    },
    password: {
        type: String,
        // required: [true, 'password is required'],

    },
    email: {
        type: String,
        // required: [true, 'Email is required'],
        unique: true,
        lowercase: true,
    },
    phone: {
        type: String,
        // required: [true, 'phone number is required'],
    },
    role: {
        type: String,
        enum: ['admin','client'],
        default: 'client',
    },

    fullName: {
        type: String,
        // required: [true, 'Full name is required']
    },
    message: {
        type: String,
        // required: [true, 'Message is required'],
    },
    deviceInfo: {
        ip: String,
        browser: String,
        os: String,
        device: String,
        deviceType: String,
        language: String,
        screenSize: String,
        timezone: String,
        userAgent: String,
        lastLogin: Date
    }
}, {timestamps: true });

module.exports = mongoose.model("user", UserSchema)

