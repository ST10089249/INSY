const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    recipientName: {
        type: String,
        required: true,
        trim: true
    },
    recipientEmail: {
        type: String,
        required: true,
        lowercase: true
    },
    iban: {
        type: String,
        required: true,
        uppercase: true,
        match: [/^[A-Z]{2}\d{2}[A-Z0-9]{1,30}$/, 'Invalid IBAN format']
    },
    swiftCode: {
        type: String,
        required: true,
        uppercase: true,
        match: [/^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$/, 'Invalid SWIFT/BIC format']
    },
    amount: {
        type: Number,
        required: true,
        min: 0.01
    },
    currency: {
        type: String,
        required: true,
        uppercase: true,
        enum: ['USD', 'EUR', 'GBP', 'JPY', 'CAD', 'AUD', 'ZAR']
    },
    purpose: {
        type: String,
        maxlength: 255
    },
    status: {
        type: String,
        enum: ['pending', 'completed', 'failed'],
        default: 'completed'
    },
    paymentId: {
        type: String,
        unique: true
    },
    timestamp: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Payment', paymentSchema);