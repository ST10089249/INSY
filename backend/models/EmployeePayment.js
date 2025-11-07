const mongoose = require('mongoose');
// Database configuration using Mongoose ODM (Mongoose.js, 2023)


const employeePaymentSchema = new mongoose.Schema({// Schema validation using Mongoose (Mongoose.js, 2023)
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

/* 
REFERENCES

[1] Mongoose.js. (2023). Mongoose v7.0 documentation. Available at: https://mongoosejs.com/docs/guide.html (Accessed: 15 January 2024).

[2] Express.js. (2023). Express.js official documentation. Available at: https://expressjs.com/ (Accessed: 15 January 2024).

[3] OWASP Foundation. (2023). Password Storage Cheat Sheet. Available at: https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html (Accessed: 15 January 2024).

[4] React. (2023). React documentation: Hooks API reference. Available at: https://reactjs.org/docs/hooks-reference.html (Accessed: 15 January 2024).

[5] MongoDB, Inc. (2023). MongoDB security best practices. Available at: https://www.mongodb.com/docs/manual/security/ (Accessed: 15 January 2024).

[6] Helmet.js. (2023). Helmet.js documentation: Secure your Express apps. Available at: https://helmetjs.github.io/ (Accessed: 15 January 2024).

[7] Fielding, R.T. (2000) Architectural styles and the design of network-based software architectures. Doctoral dissertation, University of California, Irvine.

[8] OWASP Foundation. (2023). Cross-Site Request Forgery (CSRF) Prevention Cheat Sheet. Available at: https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html (Accessed: 15 January 2024).

[9] CORS. (2023). Cross-Origin Resource Sharing (CORS). Available at: https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS (Accessed: 15 January 2024).

[10] Node.js. (2023). Node.js v18 documentation: HTTPS module. Available at: https://nodejs.org/api/https.html (Accessed: 15 January 2024).
*/