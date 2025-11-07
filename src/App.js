import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import EmployeePaymentForm from './components/EmployeePaymentForm';
import PaymentHistory from './components/PaymentHistory';
import './App.css';

function App() {
    const [user, setUser] = useState(null);
    const [payments, setPayments] = useState([]);
    const [currentView, setCurrentView] = useState('login');

    useEffect(() => {
        // Check if user is already logged in
        const token = localStorage.getItem('token');
        const userData = localStorage.getItem('user');
        const savedPayments = localStorage.getItem('payments');
        
        if (token && userData) {
            setUser(JSON.parse(userData));
            setCurrentView('payments');
        }
        
        if (savedPayments) {
            setPayments(JSON.parse(savedPayments));
        }
    }, []);

    const handleLogin = (userData, token) => {
        setUser(userData);
        localStorage.setItem('token', token || 'demo_token');
        localStorage.setItem('user', JSON.stringify(userData));
        setCurrentView('payments');
    };

    const handleLogout = () => {
        setUser(null);
        setCurrentView('login');
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    };

    const handlePaymentSubmit = (paymentResult) => {
        const newPayments = [paymentResult, ...payments];
        setPayments(newPayments);
        localStorage.setItem('payments', JSON.stringify(newPayments));
    };

    return (
        <div className="App">
            <header className="app-header">
                <h1>🏢 Employee Payments Portal</h1>
                {user && (
                    <div className="user-info">
                        <span>Welcome, {user.email} ({user.role})</span>
                        <div className="nav-buttons">
                            <button onClick={() => setCurrentView('payments')}>New Payment</button>
                            <button onClick={() => setCurrentView('history')}>Payment History</button>
                            <button onClick={handleLogout}>Logout</button>
                        </div>
                    </div>
                )}
            </header>
            
            <main className="app-main">
                {!user ? (
                    <Login onLogin={handleLogin} />
                ) : (
                    <div className="dashboard">
                        {currentView === 'payments' && <EmployeePaymentForm onSubmitPayment={handlePaymentSubmit} />}
                        {currentView === 'history' && <PaymentHistory payments={payments} />}
                    </div>
                )}
            </main>
            
            <footer className="app-footer">
                <p>Employee International Payments Portal &copy; 2024 | Internal Use Only | SSL Encrypted</p>
                <p><small>🔒 CSRF Protected • Input Validation • Password Hashing</small></p>
            </footer>
        </div>
    );
}

export default App;
//Reference
//API Testing (n.d.). What Is API Testing? | Types & Best Practices. [online] Postman API Platform. Available at: https://www.postman.com/api-platform/api-testing/.
//Bcrypt (n.d.). Bcrypt-Generator.com - Online Bcrypt Hash Generator & Checker. [online] bcrypt-generator.com. Available at: https://bcrypt-generator.com/.
//Wise (2025). Capitec Bank SWIFT codes in South Africa - Wise. [online] Wise. Available at: https://wise.com/gb/swift-codes/countries/south-africa/capitec-bank-swift-code [Accessed 10 Oct. 2025].
//Zanini, A. (2024). How to Perform Data Validation in Node.js. [online] Appsignal.com. Available at: https://blog.appsignal.com/2024/06/19/how-to-perform-data-validation-in-nodejs.html.
