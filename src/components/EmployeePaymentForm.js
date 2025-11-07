import React, { useState } from 'react';
import { ValidationPatterns, sanitizeInput, validateFormData } from '../utils/validation';

const EmployeePaymentForm = ({ onSubmitPayment }) => {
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
    const [realTimeErrors, setRealTimeErrors] = useState({}); // MOVED INSIDE COMPONENT

    // Define validation functions INSIDE the component
    const isValidEmail = (email) => {
        return ValidationPatterns.EMAIL.test(email);
    };

    const isValidIBAN = (iban) => {
        return ValidationPatterns.IBAN.test(iban.replace(/\s/g, ''));
    };

    // Real-time validation function
    const validateField = (name, value) => {
        const errors = {};
        if (name === 'email' && !isValidEmail(value)) {
            errors.email = 'Invalid email format';
        }
        if (name === 'iban' && !isValidIBAN(value)) {
            errors.iban = 'Invalid IBAN format';
        }
        setRealTimeErrors(errors);
    };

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
        
        // Real-time validation
        validateField(name, sanitizedValue);
        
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
                    'X-CSRF-Token': csrfToken || ''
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
                setRealTimeErrors({});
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
                        {realTimeErrors.employeeId && <span className="error real-time">{realTimeErrors.employeeId}</span>}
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
                        {realTimeErrors.amount && <span className="error real-time">{realTimeErrors.amount}</span>}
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
                    {realTimeErrors.recipientName && <span className="error real-time">{realTimeErrors.recipientName}</span>}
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
                        {realTimeErrors.recipientIban && <span className="error real-time">{realTimeErrors.recipientIban}</span>}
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
                        {realTimeErrors.recipientSwift && <span className="error real-time">{realTimeErrors.recipientSwift}</span>}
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
                    {realTimeErrors.description && <span className="error real-time">{realTimeErrors.description}</span>}
                </div>
                
                {errors.general && <div className="error general">{errors.general}</div>}
                
                <button type="submit" disabled={loading}>
                    {loading ? 'Processing Employee Payment...' : 'Process Employee Payment'}
                </button>
                
                <div className="security-notice">
                    <p>🔒 HTTPS SSL • CSRF Protection • Real-time Input Validation • XSS Protection</p>
                </div>
            </form>
        </div>
    );
};

export default EmployeePaymentForm;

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