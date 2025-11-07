import React, { useState } from 'react';
import { ValidationPatterns, sanitizeInput, validateFormData } from '../utils/validation';

const CustomerLogin = ({ onLogin }) => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        let sanitizedValue = value;
        
        if (name === 'email') {
            sanitizedValue = sanitizeInput(value, ValidationPatterns.EMAIL_INPUT);
        }
        
        setFormData(prev => ({
            ...prev,
            [name]: sanitizedValue
        }));
        
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        
        const validationErrors = validateFormData(formData);
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            setLoading(false);
            return;
        }
        
        try {
            const response = await fetch('https://localhost:3443/api/customer/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify(formData)
            });
            
            const result = await response.json();
            
            if (result.success) {
                onLogin(result.user, result.token);
                setErrors({});
            } else {
                setErrors({ general: result.error });
            }
        } catch (error) {
            setErrors({ general: 'Login failed. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <h2>Customer Portal Login</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Email:</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        placeholder="customer@example.com"
                    />
                    {errors.email && <span className="error">{errors.email}</span>}
                </div>
                
                <div className="form-group">
                    <label>Password:</label>
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        required
                        placeholder="Your password"
                    />
                    {errors.password && <span className="error">{errors.password}</span>}
                </div>
                
                {errors.general && <div className="error general">{errors.general}</div>}
                
                <button type="submit" disabled={loading}>
                    {loading ? 'Logging in...' : 'Customer Login'}
                </button>
                
                <div className="security-notice">
                    <p>🔒 Secure Customer Portal • SSL Encrypted</p>
                </div>
            </form>
        </div>
    );
};

export default CustomerLogin;