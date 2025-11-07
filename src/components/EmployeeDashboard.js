import React, { useState } from 'react';

const EmployeeDashboard = ({ user, onLogout }) => {
    const [activeView, setActiveView] = useState('overview'); // 'overview', 'payments', 'customers'

    const renderPaymentProcessing = () => (
        <div className="dashboard-section">
            <h3>Process International Payment</h3>
            <div className="payment-form">
                <div className="form-group">
                    <label>Customer ID:</label>
                    <input type="text" placeholder="CUST-001" />
                </div>
                <div className="form-group">
                    <label>Amount:</label>
                    <input type="number" placeholder="1000.00" />
                </div>
                <div className="form-group">
                    <label>Currency:</label>
                    <select>
                        <option>USD</option>
                        <option>EUR</option>
                        <option>GBP</option>
                    </select>
                </div>
                <div className="form-group">
                    <label>Recipient Name:</label>
                    <input type="text" placeholder="Recipient Company" />
                </div>
                <div className="form-group">
                    <label>Recipient IBAN:</label>
                    <input type="text" placeholder="GB29NWBK60161331926819" />
                </div>
                <button className="process-btn">Process Payment</button>
            </div>
        </div>
    );

    const renderAllTransactions = () => (
        <div className="dashboard-section">
            <h3>All Customer Transactions</h3>
            <div className="transactions-list">
                <div className="transaction-card">
                    <p><strong>Payment ID:</strong> PAY-001</p>
                    <p><strong>Customer:</strong> CUST-001 (ABC Corporation)</p>
                    <p><strong>Amount:</strong> $1,500.00 USD</p>
                    <p><strong>Status:</strong> <span className="status-completed">Completed</span></p>
                    <p><strong>Date:</strong> 2024-01-15</p>
                </div>
                <div className="transaction-card">
                    <p><strong>Payment ID:</strong> PAY-002</p>
                    <p><strong>Customer:</strong> CUST-002 (XYZ Ltd)</p>
                    <p><strong>Amount:</strong> €2,500.00 EUR</p>
                    <p><strong>Status:</strong> <span className="status-pending">Pending</span></p>
                    <p><strong>Date:</strong> 2024-01-16</p>
                </div>
            </div>
        </div>
    );

    const renderCustomerManagement = () => (
        <div className="dashboard-section">
            <h3>Customer Management</h3>
            <div className="customers-list">
                <div className="customer-card">
                    <p><strong>Customer ID:</strong> CUST-001</p>
                    <p><strong>Company:</strong> ABC Corporation</p>
                    <p><strong>Contact:</strong> John Smith</p>
                    <p><strong>Email:</strong> customer@example.com</p>
                    <p><strong>Status:</strong> <span className="status-active">Active</span></p>
                    <button className="action-btn">View Details</button>
                </div>
            </div>
        </div>
    );

    const renderOverview = () => (
        <div className="dashboard-section">
            <h3>Employee Dashboard Overview</h3>
            <div className="stats-cards">
                <div className="stat-card">
                    <h4>Total Processed</h4>
                    <p className="stat-number">$45,000</p>
                    <p>This Month</p>
                </div>
                <div className="stat-card">
                    <h4>Pending Payments</h4>
                    <p className="stat-number">3</p>
                    <p>Require Action</p>
                </div>
                <div className="stat-card">
                    <h4>Active Customers</h4>
                    <p className="stat-number">12</p>
                    <p>Registered</p>
                </div>
            </div>
        </div>
    );

    return (
        <div className="employee-dashboard">
            <header className="dashboard-header">
                <div>
                    <h1>Employee Payments System</h1>
                    <p>Welcome back, {user?.name} ({user?.department})</p>
                </div>
                <div className="user-info">
                    <span>Employee ID: {user?.employeeId}</span>
                    <button onClick={onLogout} className="logout-btn">Logout</button>
                </div>
            </header>
            
            <nav className="dashboard-nav">
                <button 
                    className={activeView === 'overview' ? 'nav-btn active' : 'nav-btn'}
                    onClick={() => setActiveView('overview')}
                >
                    📊 Overview
                </button>
                <button 
                    className={activeView === 'payments' ? 'nav-btn active' : 'nav-btn'}
                    onClick={() => setActiveView('payments')}
                >
                    💰 Process Payments
                </button>
                <button 
                    className={activeView === 'transactions' ? 'nav-btn active' : 'nav-btn'}
                    onClick={() => setActiveView('transactions')}
                >
                    📋 All Transactions
                </button>
                <button 
                    className={activeView === 'customers' ? 'nav-btn active' : 'nav-btn'}
                    onClick={() => setActiveView('customers')}
                >
                    👥 Customer Management
                </button>
            </nav>

            <main className="dashboard-main">
                {activeView === 'overview' && renderOverview()}
                {activeView === 'payments' && renderPaymentProcessing()}
                {activeView === 'transactions' && renderAllTransactions()}
                {activeView === 'customers' && renderCustomerManagement()}
            </main>
        </div>
    );
};

export default EmployeeDashboard;