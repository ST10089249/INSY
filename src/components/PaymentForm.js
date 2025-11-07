import React, { useState } from 'react';
import { ValidationPatterns, sanitizeInput, validateFormData } from '../utils/validation';

const PaymentForm = ({ onSubmitPayment }) => {
    const [paymentData, setPaymentData] = useState({
        employeeId: '',
        department: '',
        paymentType: 'salary',
        amount: '',
        currency: 'USD',
        recipientName: '',
        recipientIban: '',
        recipientSwift: '',
        description: ''
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const departments = ['HR', 'Finance', 'Engineering', 'Sales', 'Marketing', 'Operations'];
    const paymentTypes = ['salary', 'bonus', 'expense', 'advance', 'other'];

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        let sanitizedValue = value;
        
        switch (name) {
            case 'employeeId':
                sanitizedValue = sanitizeInput(value, /^[A-Z0-9-]*$/);
                break;
            case 'recipientName':
                sanitizedValue = sanitizeInput(value, ValidationPatterns.NAME_INPUT);
                break;
            case 'recipientIban':
                sanitizedValue = sanitizeInput(value.toUpperCase().replace(/\s/g, ''), ValidationPatterns.IBAN_INPUT);
                break;
            case 'recipientSwift':
                sanitizedValue = sanitizeInput(value.toUpperCase(), ValidationPatterns.SWIFT_INPUT);
                break;
            case 'amount':
                sanitizedValue = sanitizeInput(value, ValidationPatterns.AMOUNT_INPUT);
                break;
            case 'description':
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
        
        // Validate inputs
        const validationErrors = validateFormData(paymentData);
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            setLoading(false);
            return;
        }
        
        try {
            const csrfToken = localStorage.getItem('csrfToken');
            
            const response = await fetch('https://localhost:3443/api/employee/payments/process', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'X-CSRF-Token': csrfToken || '' // Include CSRF token
                },
                credentials: 'include',
                body: JSON.stringify(paymentData)
            });
            
            const result = await response.json();
            
            if (result.success) {
                console.log('✅ Payment processed with CSRF protection');
                onSubmitPayment(result);
                setPaymentData({
                    employeeId: '',
                    department: '',
                    paymentType: 'salary',
                    amount: '',
                    currency: 'USD',
                    recipientName: '',
                    recipientIban: '',
                    recipientSwift: '',
                    description: ''
                });
                setErrors({});
            } else {
                setErrors({ general: result.error });
            }
        } catch (error) {
            console.error('Payment error:', error);
            setErrors({ general: 'Payment processing failed. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="payment-form">
            <h2>Employee Payment Processing</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-row">
                    <div className="form-group">
                        <label>Employee ID:</label>
                        <input
                            type="text"
                            name="employeeId"
                            value={paymentData.employeeId}
                            onChange={handleInputChange}
                            required
                            placeholder="EMP-001"
                        />
                        {errors.employeeId && <span className="error">{errors.employeeId}</span>}
                    </div>
                    
                    <div className="form-group">
                        <label>Department:</label>
                        <select
                            name="department"
                            value={paymentData.department}
                            onChange={handleInputChange}
                            required
                        >
                            <option value="">Select Department</option>
                            {departments.map(dept => (
                                <option key={dept} value={dept}>{dept}</option>
                            ))}
                        </select>
                    </div>
                </div>
                
                <div className="form-row">
                    <div className="form-group">
                        <label>Payment Type:</label>
                        <select
                            name="paymentType"
                            value={paymentData.paymentType}
                            onChange={handleInputChange}
                            required
                        >
                            {paymentTypes.map(type => (
                                <option key={type} value={type}>
                                    {type.charAt(0).toUpperCase() + type.slice(1)}
                                </option>
                            ))}
                        </select>
                    </div>
                    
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
                </div>
                
                <div className="form-group">
                    <label>Recipient Name:</label>
                    <input
                        type="text"
                        name="recipientName"
                        value={paymentData.recipientName}
                        onChange={handleInputChange}
                        required
                        placeholder="Employee Full Name"
                    />
                    {errors.recipientName && <span className="error">{errors.recipientName}</span>}
                </div>
                
                <div className="form-row">
                    <div className="form-group">
                        <label>IBAN:</label>
                        <input
                            type="text"
                            name="recipientIban"
                            value={paymentData.recipientIban}
                            onChange={handleInputChange}
                            placeholder="DE89370400440532013000"
                            required
                        />
                        {errors.recipientIban && <span className="error">{errors.recipientIban}</span>}
                    </div>
                    
                    <div className="form-group">
                        <label>SWIFT/BIC:</label>
                        <input
                            type="text"
                            name="recipientSwift"
                            value={paymentData.recipientSwift}
                            onChange={handleInputChange}
                            placeholder="DEUTDEFF"
                            required
                        />
                        {errors.recipientSwift && <span className="error">{errors.recipientSwift}</span>}
                    </div>
                </div>
                
                <div className="form-group">
                    <label>Payment Description:</label>
                    <textarea
                        name="description"
                        value={paymentData.description}
                        onChange={handleInputChange}
                        maxLength="255"
                        placeholder="Payment description and purpose"
                        rows="3"
                    />
                    {errors.description && <span className="error">{errors.description}</span>}
                </div>
                
                {errors.general && <div className="error general">{errors.general}</div>}
                
                <button type="submit" disabled={loading}>
                    {loading ? 'Processing Employee Payment...' : 'Process Employee Payment'}
                </button>
                
                <div className="security-notice">
                    <p>🔒 HTTPS SSL • CSRF Protection • Input Validation • XSS Protection</p>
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
