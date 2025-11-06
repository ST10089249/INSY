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