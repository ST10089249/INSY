import React, { useState, useEffect } from 'react';//(Express.js, 2023)

const EmployeeDashboard = ({ user, onLogout }) => {
    const [activeView, setActiveView] = useState('overview');
    const [pendingPayments, setPendingPayments] = useState([]);
    const [processedPayments, setProcessedPayments] = useState([]);
    const [stats, setStats] = useState({});
    const [loading, setLoading] = useState(false);

    // Fetch payments when viewing payments section
    useEffect(() => {
        if (activeView === 'payments' || activeView === 'transactions') {
            fetchPayments();
        }
    }, [activeView]);

    const fetchPayments = async () => {
        setLoading(true);
        try {
            const [pendingResponse, processedResponse] = await Promise.all([
                fetch('/api/employee/payments/pending', { credentials: 'include' }),//(Node.js, 2023)
                fetch('/api/employee/payments/processed', { credentials: 'include' })//(Node.js, 2023)
            ]);
            
            const pendingData = await pendingResponse.json();
            const processedData = await processedResponse.json();
            
            if (pendingData.success) setPendingPayments(pendingData.payments);
            if (processedData.success) {
                setProcessedPayments(processedData.payments);
                setStats(processedData.stats);
            }
        } catch (error) {
            console.error('Error fetching payments:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleProcessPayment = async (paymentId, action) => {
        try {
            const response = await fetch('/api/employee/payments/process', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify({
                    paymentId,
                    action,
                    employeeId: user.employeeId,
                    employeeName: user.name
                })
            });

            const result = await response.json();

            if (result.success) {
                alert(`Payment ${action === 'approve' ? 'approved' : 'rejected'} successfully!`);
                fetchPayments(); // Refresh the lists
            } else {
                alert(`Error: ${result.error}`);
            }
        } catch (error) {
            alert('Failed to process payment. Please try again.');
        }
    };

    const renderPaymentProcessing = () => (
        <div className="dashboard-section">
            <h3>Pending Payments - Awaiting Processing ({pendingPayments.length})</h3>
            {loading ? (
                <p>Loading payments...</p>
            ) : pendingPayments.length === 0 ? (
                <p>No pending payments at the moment.</p>
            ) : (
                <div className="payments-list">
                    {pendingPayments.map(payment => (
                        <div key={payment._id || payment.paymentId} className="payment-card pending">
                            <div className="payment-details">
                                <p><strong>Payment ID:</strong> {payment.paymentId}</p>
                                <p><strong>Customer:</strong> {payment.customerName} ({payment.customerId})</p>
                                <p><strong>Amount:</strong> {payment.amount} {payment.currency}</p>
                                <p><strong>Recipient:</strong> {payment.recipientName}</p>
                                <p><strong>IBAN:</strong> {payment.recipientIban}</p>
                                <p><strong>SWIFT:</strong> {payment.recipientSwift}</p>
                                <p><strong>Submitted:</strong> {new Date(payment.submittedAt).toLocaleString()}</p>
                                {payment.description && <p><strong>Description:</strong> {payment.description}</p>}
                            </div>
                            <div className="payment-actions">
                                <button 
                                    className="approve-btn"
                                    onClick={() => handleProcessPayment(payment.paymentId, 'approve')}
                                >
                                    ✅ Approve & Process
                                </button>
                                <button 
                                    className="reject-btn"
                                    onClick={() => handleProcessPayment(payment.paymentId, 'reject')}
                                >
                                    ❌ Reject
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );

    const renderAllTransactions = () => (
        <div className="dashboard-section">
            <h3>All Processed Payments</h3>
            {loading ? (
                <p>Loading transactions...</p>
            ) : processedPayments.length === 0 ? (
                <p>No processed payments yet.</p>
            ) : (
                <div className="transactions-list">
                    {processedPayments.map(payment => (
                        <div key={payment._id || payment.paymentId} className={`transaction-card ${payment.status}`}>
                            <div className="transaction-details">
                                <p><strong>Payment ID:</strong> {payment.paymentId}</p>
                                <p><strong>Customer:</strong> {payment.customerName} ({payment.customerId})</p>
                                <p><strong>Amount:</strong> {payment.amount} {payment.currency}</p>
                                <p><strong>Recipient:</strong> {payment.recipientName}</p>
                                <p><strong>Status:</strong> <span className={`status status-${payment.status}`}>{payment.status}</span></p>
                                <p><strong>Submitted:</strong> {new Date(payment.submittedAt).toLocaleString()}</p>
                                <p><strong>Processed by:</strong> {payment.processedBy} at {payment.processedAt ? new Date(payment.processedAt).toLocaleString() : 'N/A'}</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );

    const renderOverview = () => (
        <div className="dashboard-section">
            <h3>Employee Dashboard Overview</h3>
            <div className="stats-cards">
                <div className="stat-card">
                    <h4>Total Payments</h4>
                    <p className="stat-number">{stats.total || 0}</p>
                    <p>All Time</p>
                </div>
                <div className="stat-card">
                    <h4>Processed</h4>
                    <p className="stat-number">{stats.processed || 0}</p>
                    <p>Completed Payments</p>
                </div>
                <div className="stat-card">
                    <h4>Pending</h4>
                    <p className="stat-number">{stats.pending || 0}</p>
                    <p>Awaiting Action</p>
                </div>
                <div className="stat-card">
                    <h4>Rejected</h4>
                    <p className="stat-number">{stats.rejected || 0}</p>
                    <p>Declined Payments</p>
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
            </nav>

            <main className="dashboard-main">
                {activeView === 'overview' && renderOverview()}
                {activeView === 'payments' && renderPaymentProcessing()}
                {activeView === 'transactions' && renderAllTransactions()}
            </main>
        </div>
    );
};

export default EmployeeDashboard;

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