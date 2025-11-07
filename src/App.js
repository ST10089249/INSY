import React, { useState } from 'react';
import EmployeeLogin from './components/Login';
import CustomerLogin from './components/CustomerLogin';
import EmployeeDashboard from './components/EmployeeDashboard';
import CustomerDashboard from './components/CustomerDashboard';
import './App.css'; // Make sure you have this import

const App = () => {
    const [user, setUser] = useState(null);
    const [isEmployee, setIsEmployee] = useState(false);
    const [activeLogin, setActiveLogin] = useState('employee'); // 'employee' or 'customer'

    const handleLogin = (userData, token) => {
        setUser(userData);
        setIsEmployee(userData.role !== 'customer');
    };

    const handleLogout = () => {
        setUser(null);
        setIsEmployee(false);
        setActiveLogin('employee');
    };

    return (
        <div className="App">
            {!user ? (
                <div className="login-portal">
                    <div className="portal-header">
                        <h1>International Payments Portal</h1>
                        <p>Secure payment processing for employees and customers</p>
                    </div>
                    
                    <div className="login-selector">
                        <button 
                            className={activeLogin === 'employee' ? 'active' : ''}
                            onClick={() => setActiveLogin('employee')}
                        >
                            Employee Login
                        </button>
                        <button 
                            className={activeLogin === 'customer' ? 'active' : ''}
                            onClick={() => setActiveLogin('customer')}
                        >
                            Customer Login
                        </button>
                    </div>

                    <div className="login-content">
                        {activeLogin === 'employee' ? (
                            <EmployeeLogin onLogin={handleLogin} />
                        ) : (
                            <CustomerLogin onLogin={handleLogin} />
                        )}
                    </div>
                </div>
            ) : isEmployee ? (
                <EmployeeDashboard user={user} onLogout={handleLogout} />
            ) : (
                <CustomerDashboard user={user} onLogout={handleLogout} />
            )}
        </div>
    );
};

export default App;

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