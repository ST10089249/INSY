import React, { useState } from 'react';
import { ValidationPatterns, sanitizeInput, validateFormData } from '../utils/validation';

const Login = ({ onLogin }) => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        let sanitizedValue = value;
        
        // Apply whitelisting based on field type
        switch (name) {
            case 'email':
                sanitizedValue = sanitizeInput(value, ValidationPatterns.EMAIL_INPUT);
                break;
            case 'password':
                // Don't sanitize password input for display, but validate on submit
                sanitizedValue = value;
                break;
            default:
                sanitizedValue = sanitizeInput(value, /^.*$/);
        }
        
        setFormData(prev => ({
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
        const validationErrors = validateFormData(formData);
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            setLoading(false);
            return;
        }
        
        try {
            // MOCK API - works without backend
            console.log('Login attempt:', formData.email);
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            // Simulate successful login
            const mockResult = {
                success: true,
                user: { 
                    email: formData.email, 
                    name: 'Demo User'
                },
                token: 'mock_jwt_token'
            };
            
            if (mockResult.success) {
                console.log('Login successful');
                onLogin(mockResult.user);
                setErrors({});
            } else {
                setErrors({ general: 'Invalid credentials' });
            }
        } catch (error) {
            console.log('Login error:', error);
            setErrors({ general: 'Login failed. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <h2>Secure International Payments Login</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Email:</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        placeholder="your.email@example.com"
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
                        placeholder="At least 8 characters with uppercase, lowercase, number, and special character"
                    />
                    {errors.password && <span className="error">{errors.password}</span>}
                </div>
                
                {errors.general && <div className="error general">{errors.general}</div>}
                
                <button type="submit" disabled={loading}>
                    {loading ? 'Logging in...' : 'Login'}
                </button>
                
                <div className="security-notice">
                    <p>🔒 All data is encrypted and transmitted securely over SSL</p>
                </div>
            </form>
        </div>
    );
};

export default Login;


//Reference
//API Testing (n.d.). What Is API Testing? | Types & Best Practices. [online] Postman API Platform. Available at: https://www.postman.com/api-platform/api-testing/.
//Bcrypt (n.d.). Bcrypt-Generator.com - Online Bcrypt Hash Generator & Checker. [online] bcrypt-generator.com. Available at: https://bcrypt-generator.com/.
//Wise (2025). Capitec Bank SWIFT codes in South Africa - Wise. [online] Wise. Available at: https://wise.com/gb/swift-codes/countries/south-africa/capitec-bank-swift-code [Accessed 10 Oct. 2025].
//Zanini, A. (2024). How to Perform Data Validation in Node.js. [online] Appsignal.com. Available at: https://blog.appsignal.com/2024/06/19/how-to-perform-data-validation-in-nodejs.html.
