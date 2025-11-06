const mongoose = require('mongoose');

const employeePaymentSchema = new mongoose.Schema({
    processedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Employee',
        required: true
    },
    employeeId: {
        type: String,
        required: true,
        uppercase: true
    },
    department: {
        type: String,
        required: true,
        enum: ['HR', 'Finance', 'Engineering', 'Sales', 'Marketing', 'Operations', 'Management']
    },
    paymentType: {
        type: String,
        required: true,
        enum: ['salary', 'bonus', 'expense', 'advance', 'other']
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
    recipientName: {
        type: String,
        required: true,
        trim: true
    },
    recipientIban: {
        type: String,
        required: true,
        uppercase: true,
        match: [/^[A-Z]{2}\d{2}[A-Z0-9]{1,30}$/, 'Invalid IBAN format']
    },
    recipientSwift: {
        type: String,
        required: true,
        uppercase: true,
        match: [/^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$/, 'Invalid SWIFT/BIC format']
    },
    description: {
        type: String,
        maxlength: 255,
        trim: true
    },
    status: {
        type: String,
        enum: ['pending', 'processed', 'completed', 'failed'],
        default: 'pending'
    },
    internalReference: {
        type: String,
        unique: true
    },
    processedAt: {
        type: Date,
        default: Date.now
    },
    completedAt: {
        type: Date
    }
});

// Generate internal reference before saving
employeePaymentSchema.pre('save', function(next) {
    if (!this.internalReference) {
        this.internalReference = `EMP-PAY-${Date.now()}-${Math.random().toString(36).substr(2, 5).toUpperCase()}`;
    }
    next();
});

module.exports = mongoose.model('EmployeePayment', employeePaymentSchema);