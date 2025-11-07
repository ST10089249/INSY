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

        setPaymentData(prev => ({ ...prev, [name]: sanitizedValue }));

        if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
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
            const token = localStorage.getItem('token');
            if (!token) {
                setErrors({ general: 'You must be logged in to process payments.' });
                setLoading(false);
                return;
            }

            const response = await fetch('http://localhost:5000/api/employee/payments/process', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(paymentData)
            });

            const result = await response.json();

            if (result.success) {
                onSubmitPayment(result);
                alert(`✅ Payment processed by employee ID: ${result.processedBy}`);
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
                setErrors({ general: result.message || 'Payment failed. Please try again.' });
            }
        } catch (err) {
            console.error('Error processing payment:', err);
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
                    <p>🔒 Internal Employee System • SSL Encrypted • Audit Logged</p>
                </div>
            </form>
        </div>
    );
};

export default EmployeePaymentForm;

