import React, { useState } from 'react';
import { ValidationPatterns, sanitizeInput } from '../utils/validation';

const CustomerDashboard = ({ user, onLogout }) => {
    const [paymentData, setPaymentData] = useState({
        recipientName: '',
        recipientEmail: '',
        iban: '',
        swiftCode: '',
        amount: '',
        currency: 'USD',
        purpose: ''
    });
    const [payments, setPayments] = useState([]);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        let sanitizedValue = value;
        
        switch (name) {
            case 'recipientName':
                sanitizedValue = sanitizeInput(value, ValidationPatterns.NAME_INPUT);
                break;
            case 'recipientEmail':
                sanitizedValue = sanitizeInput(value, ValidationPatterns.EMAIL_INPUT);
                break;
            case 'iban':
                sanitizedValue = sanitizeInput(value.toUpperCase().replace(/\s/g, ''), ValidationPatterns.IBAN_INPUT);
                break;
            case 'swiftCode':
                sanitizedValue = sanitizeInput(value.toUpperCase(), ValidationPatterns.SWIFT_INPUT);
                break;
            case 'amount':
                sanitizedValue = sanitizeInput(value, ValidationPatterns.AMOUNT_INPUT);
                break;
            default:
                sanitizedValue = value;
        }
        
        setPaymentData(prev => ({ ...prev, [name]: sanitizedValue }));
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        
        try {
            const response = await fetch('https://localhost:3443/api/customer/payments', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify({
                    ...paymentData,
                    userId: user.id
                })
            });
            
            const result = await response.json();
            
            if (result.success) {
                setPayments(prev => [result.payment, ...prev]);
                setPaymentData({
                    recipientName: '',
                    recipientEmail: '',
                    iban: '',
                    swiftCode: '',
                    amount: '',
                    currency: 'USD',
                    purpose: ''
                });
                setErrors({});
            } else {
                setErrors({ general: result.error });
            }
        } catch (error) {
            setErrors({ general: 'Payment failed. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="customer-dashboard">
            <header className="dashboard-header">
                <h1>Customer International Payments</h1>
                <div className="user-info">
                    <span>Welcome, {user.name}</span>
                    <button onClick={onLogout}>Logout</button>
                </div>
            </header>

            <div className="payment-section">
                <h2>Make International Payment</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Recipient Name:</label>
                            <input
                                type="text"
                                name="recipientName"
                                value={paymentData.recipientName}
                                onChange={handleInputChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Recipient Email:</label>
                            <input
                                type="email"
                                name="recipientEmail"
                                value={paymentData.recipientEmail}
                                onChange={handleInputChange}
                                required
                            />
                        </div>
                    </div>
                    
                    <div className="form-row">
                        <div className="form-group">
                            <label>IBAN:</label>
                            <input
                                type="text"
                                name="iban"
                                value={paymentData.iban}
                                onChange={handleInputChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>SWIFT/BIC:</label>
                            <input
                                type="text"
                                name="swiftCode"
                                value={paymentData.swiftCode}
                                onChange={handleInputChange}
                                required
                            />
                        </div>
                    </div>
                    
                    <div className="form-row">
                        <div className="form-group">
                            <label>Amount:</label>
                            <input
                                type="number"
                                name="amount"
                                value={paymentData.amount}
                                onChange={handleInputChange}
                                step="0.01"
                                min="0.01"
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Currency:</label>
                            <select
                                name="currency"
                                value={paymentData.currency}
                                onChange={handleInputChange}
                            >
                                <option value="USD">USD</option>
                                <option value="EUR">EUR</option>
                                <option value="GBP">GBP</option>
                            </select>
                        </div>
                    </div>
                    
                    <button type="submit" disabled={loading}>
                        {loading ? 'Processing...' : 'Send Payment'}
                    </button>
                </form>
            </div>

            <div className="payment-history">
                <h3>Payment History</h3>
                {payments.length === 0 ? (
                    <p>No payments yet.</p>
                ) : (
                    payments.map(payment => (
                        <div key={payment.paymentId} className="payment-item">
                            <p>Amount: {payment.currency} {payment.amount}</p>
                            <p>To: {payment.recipientName}</p>
                            <p>Status: {payment.status}</p>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default CustomerDashboard;