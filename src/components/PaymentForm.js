import React, { useState } from 'react';
import { ValidationPatterns, sanitizeInput, validateFormData } from '../utils/validation';
//(Wise, 2025)
const PaymentForm = ({ onSubmitPayment }) => {
    const [paymentData, setPaymentData] = useState({
        recipientName: '',
        recipientEmail: '',
        iban: '',
        swiftCode: '',
        amount: '',
        currency: 'USD',
        purpose: ''
    });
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
            case 'currency':
                sanitizedValue = sanitizeInput(value, ValidationPatterns.CURRENCY);
                break;
            case 'purpose':
                sanitizedValue = sanitizeInput(value, /^[a-zA-Z0-9\s.,\-']{0,255}$/);
                break;
            default:
                sanitizedValue = sanitizeInput(value, /^.*$/);
        }
        
        setPaymentData(prev => ({
            ...prev,
            [name]: sanitizedValue
        }));
        
        // Clear errors when user types
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        
        const validationErrors = validateFormData(paymentData);
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            setLoading(false);
            return;
        }
        
        try {
            const response = await fetch('http://localhost:5000/api/payments/process', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(paymentData)
            });
            
            const result = await response.json();
            
            if (result.success) {
                onSubmitPayment(result);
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
            setErrors({ general: 'Payment processing failed. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="payment-form">
            <h2>International Payment</h2>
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
                            placeholder="John Smith"
                        />
                        {errors.recipientName && <span className="error">{errors.recipientName}</span>}
                    </div>
                    
                    <div className="form-group">
                        <label>Recipient Email:</label>
                        <input
                            type="email"
                            name="recipientEmail"
                            value={paymentData.recipientEmail}
                            onChange={handleInputChange}
                            required
                            placeholder="recipient@example.com"
                        />
                        {errors.recipientEmail && <span className="error">{errors.recipientEmail}</span>}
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
                            placeholder="DE89370400440532013000"
                            required
                        />
                        {errors.iban && <span className="error">{errors.iban}</span>}
                    </div>
                    
                    <div className="form-group">
                        <label>SWIFT/BIC:</label>
                        <input
                            type="text"
                            name="swiftCode"
                            value={paymentData.swiftCode}
                            onChange={handleInputChange}
                            placeholder="DEUTDEFF"
                            required
                        />
                        {errors.swiftCode && <span className="error">{errors.swiftCode}</span>}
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
                            placeholder="0.00"
                        />
                        {errors.amount && <span className="error">{errors.amount}</span>}
                    </div>
                    
                    <div className="form-group">
                        <label>Currency:</label>
                        <select
                            name="currency"
                            value={paymentData.currency}
                            onChange={handleInputChange}
                            required
                        >
                            <option value="USD">USD - US Dollar</option>
                            <option value="EUR">EUR - Euro</option>
                            <option value="GBP">GBP - British Pound</option>
                            <option value="ZAR">ZAR - South African Rand</option>
                            <option value="JPY">JPY - Japanese Yen</option>
                        </select>
                    </div>
                </div>
                
                <div className="form-group">
                    <label>Payment Purpose:</label>
                    <textarea
                        name="purpose"
                        value={paymentData.purpose}
                        onChange={handleInputChange}
                        maxLength="255"
                        placeholder="Brief description of the payment purpose"
                        rows="3"
                    />
                    {errors.purpose && <span className="error">{errors.purpose}</span>}
                </div>
                
                {errors.general && <div className="error general">{errors.general}</div>}
                
                <button type="submit" disabled={loading}>
                    {loading ? 'Processing Payment...' : 'Process International Payment'}
                </button>
                
                <div className="security-notice">
                    <p>🔒 Secure SSL Encryption • 🔍 Input Validation • 🛡️ XSS Protection</p>
                </div>
            </form>
        </div>
    );
};

export default PaymentForm;

//Reference
//API Testing (n.d.). What Is API Testing? | Types & Best Practices. [online] Postman API Platform. Available at: https://www.postman.com/api-platform/api-testing/.
//Bcrypt (n.d.). Bcrypt-Generator.com - Online Bcrypt Hash Generator & Checker. [online] bcrypt-generator.com. Available at: https://bcrypt-generator.com/.
//Wise (2025). Capitec Bank SWIFT codes in South Africa - Wise. [online] Wise. Available at: https://wise.com/gb/swift-codes/countries/south-africa/capitec-bank-swift-code [Accessed 10 Oct. 2025].
//Zanini, A. (2024). How to Perform Data Validation in Node.js. [online] Appsignal.com. Available at: https://blog.appsignal.com/2024/06/19/how-to-perform-data-validation-in-nodejs.html.
