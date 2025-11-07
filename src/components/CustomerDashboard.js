import React, { useState, useEffect } from 'react';

const CustomerDashboard = ({ user, onLogout }) => {
    const [dashboardData, setDashboardData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeView, setActiveView] = useState('overview'); // 'overview', 'payments', 'history'

    useEffect(() => {
        fetchCustomerData();
    }, []);

    const fetchCustomerData = async () => {
        try {
            const response = await fetch('/api/customer/dashboard', {
                credentials: 'include'
            });
            const data = await response.json();
            setDashboardData(data);
        } catch (error) {
            console.error('Error fetching customer data:', error);
        } finally {
            setLoading(false);
        }
    };

    const renderOverview = () => (
        <div className="dashboard-section">
            <div className="customer-info card">
                <h3>Account Overview</h3>
                <div className="info-grid">
                    <div className="info-item">
                        <label>Company:</label>
                        <span>{user?.company}</span>
                    </div>
                    <div className="info-item">
                        <label>Customer ID:</label>
                        <span>{user?.customerId}</span>
                    </div>
                    <div className="info-item">
                        <label>Account Balance:</label>
                        <span className="balance">${dashboardData?.customer?.accountBalance?.toLocaleString()}</span>
                    </div>
                    <div className="info-item">
                        <label>Currency:</label>
                        <span>{dashboardData?.customer?.currency}</span>
                    </div>
                </div>
            </div>

            <div className="recent-payments card">
                <h3>Recent Payments</h3>
                {dashboardData?.recentPayments?.length > 0 ? (
                    dashboardData.recentPayments.map(payment => (
                        <div key={payment.id} className="payment-card">
                            <div className="payment-info">
                                <p><strong>Amount:</strong> {payment.amount} {payment.currency}</p>
                                <p><strong>To:</strong> {payment.recipient}</p>
                                <p><strong>Date:</strong> {payment.date}</p>
                            </div>
                            <span className={`status status-${payment.status}`}>{payment.status}</span>
                        </div>
                    ))
                ) : (
                    <p>No recent payments</p>
                )}
            </div>
        </div>
    );

    const renderPaymentForm = () => (
        <div className="dashboard-section">
            <h3>Make New International Payment</h3>
            <div className="payment-form card">
                <div className="form-group">
                    <label>Recipient Name:</label>
                    <input type="text" placeholder="Enter recipient company name" />
                </div>
                <div className="form-group">
                    <label>Recipient IBAN:</label>
                    <input type="text" placeholder="GB29NWBK60161331926819" />
                </div>
                <div className="form-group">
                    <label>SWIFT/BIC Code:</label>
                    <input type="text" placeholder="NWBKGB2L" />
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
                        <option>JPY</option>
                    </select>
                </div>
                <div className="form-group">
                    <label>Payment Description:</label>
                    <textarea placeholder="Description for this payment"></textarea>
                </div>
                <button className="submit-payment-btn">Submit Payment</button>
            </div>
        </div>
    );

    const renderPaymentHistory = () => (
        <div className="dashboard-section">
            <h3>Payment History</h3>
            <div className="payment-history card">
                {dashboardData?.recentPayments?.length > 0 ? (
                    <div className="payments-list">
                        {dashboardData.recentPayments.map(payment => (
                            <div key={payment.id} className="payment-record">
                                <div className="payment-details">
                                    <p><strong>Payment ID:</strong> {payment.id}</p>
                                    <p><strong>Recipient:</strong> {payment.recipient}</p>
                                    <p><strong>Amount:</strong> {payment.amount} {payment.currency}</p>
                                    <p><strong>Date:</strong> {payment.date}</p>
                                    <p><strong>Status:</strong> <span className={`status status-${payment.status}`}>{payment.status}</span></p>
                                </div>
                                <button className="details-btn">View Details</button>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p>No payment history available</p>
                )}
            </div>
        </div>
    );

    if (loading) return <div className="loading">Loading customer dashboard...</div>;

    return (
        <div className="customer-dashboard">
            <header className="dashboard-header">
                <div>
                    <h1>Customer Payment Portal</h1>
                    <p>Welcome back, {user?.name}</p>
                </div>
                <div className="user-info">
                    <span>{user?.company} • {user?.customerId}</span>
                    <button onClick={onLogout} className="logout-btn">Logout</button>
                </div>
            </header>

            <nav className="dashboard-nav">
                <button 
                    className={activeView === 'overview' ? 'nav-btn active' : 'nav-btn'}
                    onClick={() => setActiveView('overview')}
                >
                    📊 Account Overview
                </button>
                <button 
                    className={activeView === 'payments' ? 'nav-btn active' : 'nav-btn'}
                    onClick={() => setActiveView('payments')}
                >
                    💸 Make Payment
                </button>
                <button 
                    className={activeView === 'history' ? 'nav-btn active' : 'nav-btn'}
                    onClick={() => setActiveView('history')}
                >
                    📋 Payment History
                </button>
                <button className="nav-btn">
                    📞 Contact Support
                </button>
            </nav>

            <main className="dashboard-main">
                {activeView === 'overview' && renderOverview()}
                {activeView === 'payments' && renderPaymentForm()}
                {activeView === 'history' && renderPaymentHistory()}
            </main>
        </div>
    );
};

export default CustomerDashboard;