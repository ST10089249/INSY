import React, { useState } from 'react';
import { ValidationPatterns, sanitizeInput, validateFormData } from '../utils/validation';

const Login = ({ onLogin }) => {//(Fielding, 2000)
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
    const validationErrors = validateFormData(formData, true);//(Fielding, 2000)
    if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        setLoading(false);
        return;
    }
    
    try {
        // Try multiple approaches
        let response;
        let lastError;
        
        // Approach 1: Try direct HTTPS
        try {
            console.log('🔄 Attempting direct HTTPS...');
            response = await fetch('https://localhost:3443/api/employee/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify({
                    email: formData.email,
                    password: formData.password
                })
            });
        } catch (error) {
            console.log('❌ HTTPS failed, trying HTTP...');
            lastError = error;
            
            // Approach 2: Fallback to HTTP for development
            response = await fetch('http://localhost:3443/api/employee/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify({
                    email: formData.email,
                    password: formData.password
                })
            });
        }
        
        // Process response
        const contentType = response.headers.get('content-type');//(Fielding, 2000)
        if (!contentType || !contentType.includes('application/json')) {
            const text = await response.text();
            throw new Error(`Server returned: ${response.status} - ${text.substring(0, 100)}`);
        }
        
        const result = await response.json();
        
        if (result.success) {
            onLogin(result.user, result.token);
            setErrors({});
        } else {
            setErrors({ general: result.error });
        }
    } catch (error) {
        console.error('❌ All login attempts failed:', error);
        setErrors({ general: `Connection failed: ${error.message}. Please ensure backend is running.` });
    } finally {
        setLoading(false);
    }
};

    return (
        <div className="login-container">
            <h2>Employee International Payments Login</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Email:</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        placeholder="employee@company.com"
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
                        placeholder="Your employee password"
                    />
                    {errors.password && <span className="error">{errors.password}</span>}
                </div>
                
                {errors.general && <div className="error general">{errors.general}</div>}
                
                <button type="submit" disabled={loading}>
                    {loading ? 'Logging in...' : 'Employee Login'}
                </button>
                
                <div className="security-notice">
                    <p>🔒 HTTPS SSL Encryption • Input Validation</p>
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
