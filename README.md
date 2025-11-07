# 🌍 International Payments Portal

A secure, full-stack web application for processing international payments with separate employee and customer portals. Features comprehensive security measures, real-time payment tracking, and MongoDB database integration.

## 🚀 Quick Start Guide

## Prerequisites

- Node.js (version 14 or higher)
- Modern web browser (Chrome, Firefox, Safari, or Edge)

## Installation & Running

- Start the Backend Server (Terminal 1)

bash

npm run dev:backend  

- Start the Frontend Development Server (Terminal 2)

bash

npm start  

## Access the Application

- Frontend (User Interface): <https://localhost:3000>
- Backend API: <https://localhost:3443>

⚠️ Important: When accessing the application, your browser may show security warnings about the self-signed SSL certificate. Click "Advanced" → "Proceed to localhost" to continue.

## 👥 User Accounts & Roles

## 🏢 Employee Accounts (Payment Processors)

| Email | Password | Role | Department |
| --- | --- | --- | --- |
| [**admin@company.com**](mailto:admin@company.com) | SecureAdmin123! | System Administrator | Management |
| [**finance.manager@company.com**](mailto:finance.manager@company.com) | FinanceSecure456! | Finance Manager | Finance |
| [**hr.payroll@company.com**](mailto:hr.payroll@company.com) | HrPayroll789! | HR Payroll Specialist | HR  |

## 👤 Customer Accounts (Payment Submitters)

| Email | Password | Company | Account Balance |
| --- | --- | --- | --- |
| [**customer@example.com**](mailto:customer@example.com) | CustomerPass123! | ABC Corporation | \$12,500.00 |
| [**business@example.com**](mailto:business@example.com) | BusinessPass123! | Global Enterprises Ltd | \$50,000.00 |

## 💼 System Features

## 🏢 Employee Portal Features

- Dashboard Overview  
    Real-time payment statistics and metrics  
    Quick access to pending payments requiring action  
    System performance monitoring  
    Visual payment status breakdown
- Payment Processing Center  
    View Pending Payments: See all customer-submitted payments awaiting approval  
    Approve/Reject Payments: Single-click processing with audit trail  
    Payment Validation: Automatic IBAN, SWIFT/BIC, and amount validation  
    Batch Processing: Handle multiple payments efficiently
- Transaction Management  
    Complete Payment History: View all processed, rejected, and pending payments  
    Advanced Filtering: Search by customer, date range, amount, or status  
    Export Capabilities: Generate reports for accounting and compliance  
    Audit Trail: Full processing history with timestamps and employee details
- Customer Management  
    Customer account overviews and profiles  
    Individual payment history per customer  
    Account balance monitoring  
    Customer activity tracking

## 👤 Customer Portal Features

- Account Dashboard  
    Real-time account balance display  
    Recent payment activity overview at a glance  
    Quick payment submission interface  
    Account information and settings
- International Payment Submission  
    Recipient Details: Full name, IBAN number, SWIFT/BIC code  
    Payment Information: Amount, currency selection (USD, EUR, GBP, JPY), description  
    Real-time Validation: Immediate feedback on input errors and format requirements  
    Secure Submission: HTTPS encrypted transmission with confirmation
- Payment History & Tracking  
    Status Monitoring: Track payment progress from Pending → Processed/Rejected  
    Detailed Records: View processing dates, employee notes, and timestamps  
    Export History: Download payment records for accounting purposes  
    Search & Filter: Find specific payments by date, amount, or recipient
- Account Management  
    Profile information display and management  
    Security settings and preferences  
    Support contact information  
    Session management

## 🔐 Comprehensive Security Features

- Authentication & Authorization
  - Role-Based Access Control: Separate permissions for employees vs customers
  - bcrypt Password Hashing: 12-round hashing for maximum security
  - Session Management: Secure token-based session handling
  - Brute Force Protection: Account lockout after 5 failed login attempts
  - Automatic Session Timeout: Enhanced security for inactive sessions
- Data Protection & Encryption
  - End-to-End HTTPS/SSL Encryption: All communications encrypted
  - Input Validation & Sanitization: Comprehensive validation on all endpoints
  - MongoDB Injection Prevention: Mongoose ODM with built-in injection protection
  - XSS Protection: Helmet.js security headers prevent cross-site scripting
  - Data Encryption at Rest: Sensitive data encrypted in database
- API & Network Security
  - Rate Limiting: 100 requests per 15 minutes per IP address
  - CORS Configuration: Controlled cross-origin access management
  - Helmet.js Security Headers: Comprehensive HTTP header security
  - Audit Logging: Complete logging of all security events and actions
  - Request Validation: All API requests validated for format and content
- Payment Security
  - IBAN Validation: Regex pattern validation for international bank accounts
  - SWIFT/BIC Verification: Proper format validation for bank codes
  - Amount Validation: Decimal precision checks and positive amount verification
  - Dual-Layer Validation: Both frontend and backend validation layers
  - Audit Trail: Complete payment processing history for compliance

## 💳 Payment Workflow Process

## Customer Submission Process

- Login to customer portal using provided credentials
- Navigate to "Make Payment" section in the dashboard
- Fill recipient details (Name, IBAN, SWIFT/BIC, Amount, Currency, Description)
- Submit for processing → Status automatically set to Pending
- Receive immediate confirmation with unique Payment ID
- Monitor payment status in real-time through Payment History

## Employee Processing Process

- Login to employee portal using admin credentials
- View pending payments queue in "Process Payments" section
- Verify payment details, recipient information, and validity
- Approve/Reject with single-click actions
- System automatically updates status and maintains audit trail
- Record permanently added to transaction history with processing details

## Complete Status Flow

Pending → \[Employee Review\] → \[Approved → Processed\] or \[Rejected\]

## 🗄️ Database Architecture

The application uses MongoDB with three main collections:

- Employees Collection  
    Secure employee authentication and role management  
    Department and permission tracking  
    Login history and activity monitoring
- Customers Collection  
    Customer profiles and account information  
    Balance tracking and currency preferences  
    Secure authentication storage
- Payments Collection  
    Complete payment workflow tracking  
    Status history and processing audit trail  
    Recipient and transaction details  
    Employee processing records

## 🔧 Technical Architecture

- Frontend (React)  
    React Hooks for state management  
    Component-Based Architecture for reusability  
    Responsive Design for all device types  
    Real-time Updates without page refresh
- Backend (Node.js + Express)  
    RESTful API Design following best practices  
    Middleware Architecture for security and validation  
    Error Handling with meaningful user feedback  
    Modular Code Structure for maintainability
- Database (MongoDB + Mongoose)  
    Schema Validation at database level  
    Data Relationships between users and payments  
    Query Optimization for performance  
    Secure Connections with proper authentication

## 🧪 Testing the Application

## Recommended Test Scenarios

## Complete Payment Cycle Test

bash

_\# Step 1: Login as Customer_  
Email: [customer@example.com](mailto:customer@example.com)Password: CustomerPass123!  
<br/>_\# Step 2: Submit a Payment_  
\- Navigate to "Make Payment"  
\- Fill in test recipient details  
\- Submit payment (note the Payment ID)  
<br/>_\# Step 3: Login as Employee_  
Email: [admin@company.com](mailto:admin@company.com)Password: SecureAdmin123!  
<br/>_\# Step 4: Process Payment_  
\- Go to "Process Payments"  
\- Find the pending payment  
\- Approve the payment  
<br/>_\# Step 5: Verify Status Update_  
\- Return to customer account  
\- Check Payment History for status update  

## Security Features Test

- Attempt login with wrong credentials (observe lockout after 5 attempts)
- Verify HTTPS encryption in browser address bar
- Test input validation with invalid payment data
- Check CORS protection by attempting external API access

## Error Handling Test

- Submit payment with invalid IBAN format
- Try to process non-existent payment
- Test with missing required fields
- Verify appropriate error messages display

## 🐛 Troubleshooting Guide

## Common Issues & Solutions

- SSL Certificate Warnings  
    Issue: Browser shows "Your connection is not private"  
    Solution: Click "Advanced" → "Proceed to localhost (unsafe)"
- Application Won't Start  
    Check: Ensure no other services are using ports 3000 or 3443  
    Solution: Stop other running applications or change ports in configuration
- Login Failures  
    Check: Verify using exact credentials from table above  
    Solution: Ensure caps lock is off and passwords are copied exactly
- Database Connection Issues  
    Check: Internet connection is active  
    Solution: Application uses cloud MongoDB - requires internet access [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
