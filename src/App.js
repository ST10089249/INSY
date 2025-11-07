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