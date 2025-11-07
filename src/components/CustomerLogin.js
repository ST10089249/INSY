import React, { useState } from 'react';

const CustomerLogin = ({ onLogin }) => {
    const [formData, setFormData] = useState({
        email: '',  // Changed from pre-filled to empty
        password: '' // Changed from pre-filled to empty
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        
        try {
            const response = await fetch('/api/customer/login', {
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
            } else {
                setError(result.error || 'Login failed');
            }
        } catch (error) {
            setError('Cannot connect to server. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container customer-login">
            <h2>Customer International Payments Login</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Email:</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        required
                        placeholder="customer@company.com"
                    />
                </div>
                
                <div className="form-group">
                    <label>Password:</label>
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={(e) => setFormData({...formData, password: e.target.value})}
                        required
                        placeholder="Your customer password"
                    />
                </div>
                
                {error && <div className="error general">{error}</div>}
                
                <button type="submit" disabled={loading}>
                    {loading ? 'Logging in...' : 'Customer Login'}
                </button>
                
                <div className="security-notice">
                    <p>🔒 HTTPS SSL Encryption • Input Validation</p>
                </div>
                
                <div className="demo-credentials">
                    <p><strong>Demo Customer Credentials:</strong></p>
                    <p>Email: customer@example.com</p>
                    <p>Password: CustomerPass123!</p>
                </div>
            </form>
        </div>
    );
};

export default CustomerLogin;