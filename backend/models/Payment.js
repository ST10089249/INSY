// Database configuration using Mongoose ODM (Mongoose.js, 2023)
const mongoose = require('mongoose');


const paymentSchema = new mongoose.Schema({// Schema validation using Mongoose (Mongoose.js, 2023)
    paymentId: {
        type: String,
        required: true,
        unique: true
    },
    customerId: {
        type: String,
        required: true
    },
    customerName: {
        type: String,
        required: true
    },
    amount: {
        type: Number,
        required: true,
        min: 0.01
    },
    currency: {
        type: String,
        required: true,
        enum: ['USD', 'EUR', 'GBP', 'JPY'],
        default: 'USD'
    },
    recipientName: {
        type: String,
        required: true,
        trim: true
    },
    recipientIban: {
        type: String,
        required: true
    },
    recipientSwift: {
        type: String,
        required: true
    },
    description: {
        type: String,
        trim: true
    },
    status: {
        type: String,
        required: true,
        enum: ['pending', 'approved', 'rejected', 'processed'],
        default: 'pending'
    },
    submittedAt: {
        type: Date,
        default: Date.now
    },
    processedAt: {
        type: Date
    },
    processedBy: {
        type: String
    },
    processedById: {
        type: String
    }
});

module.exports = mongoose.model('Payment', paymentSchema); 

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