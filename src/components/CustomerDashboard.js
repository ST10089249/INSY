import React, { useState, useEffect } from 'react';

const CustomerDashboard = ({ user, onLogout }) => {//(Express.js, 2023)
    const [dashboardData, setDashboardData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeView, setActiveView] = useState('overview');
    const [paymentForm, setPaymentForm] = useState({
        recipientName: '',
        recipientIban: '',
        recipientSwift: '',
        amount: '',
        currency: 'USD',
        description: ''
    });
    const [submitting, setSubmitting] = useState(false);
    const [submitMessage, setSubmitMessage] = useState('');

    useEffect(() => {
        if (user) {
            fetchCustomerData();
        }
    }, [user]);

    const fetchCustomerData = async () => {//(Fielding, 2000)
        try {
            const response = await fetch(`/api/customer/dashboard?customerId=${user.customerId}`, {
                credentials: 'include'
            });
            const data = await response.json();
            
            if (data.success) {
                setDashboardData(data);
            } else {
                console.error('Failed to fetch dashboard data:', data.error);
            }
        } catch (error) {
            console.error('Error fetching customer data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handlePaymentSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setSubmitMessage('');

        try {
            const response = await fetch('/api/customer/payments/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify({
                    customerId: user.customerId,
                    customerName: user.name,
                    ...paymentForm
                })
            });

            const result = await response.json();//(Fielding, 2000)

            if (result.success) {
                setSubmitMessage(`✅ ${result.message} - Payment ID: ${result.payment.paymentId}`);
                // Reset form
                setPaymentForm({
                    recipientName: '',
                    recipientIban: '',
                    recipientSwift: '',
                    amount: '',
                    currency: 'USD',
                    description: ''
                });
                // Refresh dashboard data to show new payment
                fetchCustomerData();
            } else {
                setSubmitMessage(`❌ Payment failed: ${result.errors ? result.errors.join(', ') : result.error}`);
            }
        } catch (error) {
            setSubmitMessage('❌ Failed to submit payment. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    const fetchPaymentHistory = async () => {// (Helmet.js, 2023)
        try {
            const response = await fetch(`/api/customer/payments/history?customerId=${user.customerId}`, {
                credentials: 'include'
            });
            const data = await response.json();
            
            if (data.success) {
                setDashboardData(prev => ({
                    ...prev,
                    paymentHistory: data.payments
                }));
            }
        } catch (error) {
            console.error('Error fetching payment history:', error);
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
                        <div key={payment._id || payment.paymentId} className="payment-card">
                            <div className="payment-info">
                                <p><strong>Payment ID:</strong> {payment.paymentId}</p>
                                <p><strong>Amount:</strong> {payment.amount} {payment.currency}</p>
                                <p><strong>To:</strong> {payment.recipientName}</p>
                                <p><strong>Date:</strong> {new Date(payment.submittedAt).toLocaleDateString()}</p>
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
            {submitMessage && (
                <div className={`message ${submitMessage.includes('✅') ? 'success' : 'error'}`}>
                    {submitMessage}
                </div>
            )}
            <form onSubmit={handlePaymentSubmit} className="payment-form card">
                <div className="form-group">
                    <label>Recipient Name:</label>
                    <input 
                        type="text" 
                        placeholder="Enter recipient company name"
                        value={paymentForm.recipientName}
                        onChange={(e) => setPaymentForm({...paymentForm, recipientName: e.target.value})}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Recipient IBAN:</label>
                    <input 
                        type="text" 
                        placeholder="GB29NWBK60161331926819"
                        value={paymentForm.recipientIban}
                        onChange={(e) => setPaymentForm({...paymentForm, recipientIban: e.target.value})}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>SWIFT/BIC Code:</label>
                    <input 
                        type="text" 
                        placeholder="NWBKGB2L"
                        value={paymentForm.recipientSwift}
                        onChange={(e) => setPaymentForm({...paymentForm, recipientSwift: e.target.value})}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Amount:</label>
                    <input 
                        type="number" 
                        placeholder="1000.00"
                        value={paymentForm.amount}
                        onChange={(e) => setPaymentForm({...paymentForm, amount: e.target.value})}
                        step="0.01"
                        min="0.01"
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Currency:</label>
                    <select 
                        value={paymentForm.currency}
                        onChange={(e) => setPaymentForm({...paymentForm, currency: e.target.value})}
                    >
                        <option value="USD">USD</option>
                        <option value="EUR">EUR</option>
                        <option value="GBP">GBP</option>
                        <option value="JPY">JPY</option>
                    </select>
                </div>
                <div className="form-group">
                    <label>Payment Description:</label>
                    <textarea 
                        placeholder="Description for this payment"
                        value={paymentForm.description}
                        onChange={(e) => setPaymentForm({...paymentForm, description: e.target.value})}
                    ></textarea>
                </div>
                <button 
                    type="submit" 
                    className="submit-payment-btn"
                    disabled={submitting}
                >
                    {submitting ? 'Submitting...' : 'Submit Payment for Processing'}
                </button>
            </form>
        </div>
    );

    const renderPaymentHistory = () => (// (Helmet.js, 2023)
        <div className="dashboard-section">
            <h3>Payment History</h3>
            <div className="payment-history card">
                {dashboardData?.paymentHistory?.length > 0 ? (
                    <div className="payments-list">
                        {dashboardData.paymentHistory.map(payment => (
                            <div key={payment._id || payment.paymentId} className="payment-record">
                                <div className="payment-details">
                                    <p><strong>Payment ID:</strong> {payment.paymentId}</p>
                                    <p><strong>Recipient:</strong> {payment.recipientName}</p>
                                    <p><strong>Amount:</strong> {payment.amount} {payment.currency}</p>
                                    <p><strong>Date:</strong> {new Date(payment.submittedAt).toLocaleDateString()}</p>
                                    <p><strong>Status:</strong> <span className={`status status-${payment.status}`}>{payment.status}</span></p>
                                    {payment.processedBy && (
                                        <p><strong>Processed by:</strong> {payment.processedBy}</p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p>No payment history available</p>
                )}
            </div>
            <button onClick={fetchPaymentHistory} className="refresh-btn">
                Refresh History
            </button>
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
                    onClick={() => {
                        setActiveView('history');
                        fetchPaymentHistory();
                    }}
                >
                    📋 Payment History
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