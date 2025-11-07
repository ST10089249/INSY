import React from 'react';

const PaymentHistory = ({ payments }) => {
    return (
        <div className="payment-history">
            <h2>Payment History</h2>
            {payments.length === 0 ? (
                <div className="no-payments">
                    <p>No payments yet. Make your first international payment above.</p>
                </div>
            ) : (
                <div className="payments-list">
                    {payments.map((payment, index) => (
                        <div key={index} className="payment-item">
                            <div className="payment-header">
                                <span className="payment-id">ID: {payment.paymentId}</span>
                                <span className="payment-date">
                                    {new Date(payment.timestamp).toLocaleDateString()}
                                </span>
                            </div>
                            <div className="payment-details">
                                <div className="payment-amount">
                                    {payment.currency} {payment.amount}
                                </div>
                                <div className="payment-recipient">
                                    To: {payment.recipient}
                                </div>
                                <div className="payment-status success">
                                    ✅ Completed
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default PaymentHistory;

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