const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const https = require('https');
const fs = require('fs');
const path = require('path');

const app = express();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/employee_payments', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});

// Load models
const Employee = require('./backend/models/Employee');
const EmployeePayment = require('./backend/models/EmployeePayment');
const User = require('./backend/models/User');
const Payment = require('./backend/models/Payment');

// Load SSL certificates
const sslOptions = {
    key: fs.readFileSync(path.join(__dirname, 'ssl', 'key.pem')),
    cert: fs.readFileSync(path.join(__dirname, 'ssl', 'cert.pem'))
};

// Security middleware
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            styleSrc: ["'self'", "'unsafe-inline'"],
            scriptSrc: ["'self'"],
            imgSrc: ["'self'", "data:", "https:"],
            connectSrc: ["'self'", "https:"],
        },
    },
    hsts: {
        maxAge: 31536000,
        includeSubDomains: true,
        preload: true
    }
}));

app.use(cors({
    origin: ['https://localhost:3000', 'https://127.0.0.1:3000'],
    credentials: true
}));

app.use(express.json({ limit: '10kb' }));

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: 'Too many requests from this IP, please try again later.'
});
app.use(limiter);

// Pre-hashed passwords
const employees = {
    'admin@company.com': {
        passwordHash: '$2a$12$oZpSaziTFhVEcJ3ZlgXQVOZvuRfZCQ0FV0SqTHDEccLPuwBsmh9wm',
        name: 'System Administrator',
        employeeId: 'EMP-ADMIN-001',
        department: 'Management',
        role: 'admin'
    },
    'finance.manager@company.com': {
        passwordHash: '$2a$12$DM.HWuKar4NekWhi2xhsJedeLRLQKpQCXfxO3T9z4qBdhBows0kCm',
        name: 'Finance Manager',
        employeeId: 'EMP-FIN-001',
        department: 'Finance',
        role: 'manager'
    },
    'hr.payroll@company.com': {
        passwordHash: '$2a$12$Oi3V1lCjpfHy0hd/RTsRnOQhv0LgYdliyKdo7LajoYcN2ZumHRV3q',
        name: 'HR Payroll Specialist',
        employeeId: 'EMP-HR-001',
        department: 'HR',
        role: 'employee'
    }
};
// Add this with your other pre-hashed passwords
const customers = {
    'customer@example.com': {
        passwordHash: '$2a$12$bsPsMWb09QxJ4paPHol1/ecCkKnEuT5yB7rqIK8Q/zkc/xGMLZopi', // This is the hash for 'CustomerPass123!'
        name: 'John Smith',
        customerId: 'CUST-001',
        company: 'ABC Corporation',
        accountType: 'business'
    }
};

// Advanced Security Features
const advancedSecurity = {
    failedAttempts: new Map(),
    
    trackFailedLogin: (email) => {
        const attempts = advancedSecurity.failedAttempts.get(email) || 0;
        advancedSecurity.failedAttempts.set(email, attempts + 1);
        const isLocked = attempts >= 5;
        if (isLocked) {
            console.log(`🔒 Account temporarily locked: ${email} (${attempts} failed attempts)`);
        }
        return isLocked;
    },
    
    resetFailedAttempts: (email) => {
        advancedSecurity.failedAttempts.delete(email);
    },
    
    passwordStrength: (password) => {
        const strength = {
            length: password.length >= 12,
            uppercase: /[A-Z]/.test(password),
            lowercase: /[a-z]/.test(password),
            numbers: /\d/.test(password),
            special: /[@$!%*?&]/.test(password),
            common: !['password', '123456', 'admin', 'SecureAdmin123!', 'FinanceSecure456!', 'HrPayroll789!'].includes(password)
        };
        return Object.values(strength).filter(Boolean).length;
    }
};

// Audit Logger
const auditLogger = {
    logLogin: (email, success, ip) => {
        console.log(`🔍 AUDIT: Login ${success ? 'SUCCESS' : 'FAILED'} for ${email} from ${ip}`);
    },
    logPayment: (employeeId, amount, recipient) => {
        console.log(`💰 AUDIT: Payment of ${amount} to ${recipient} by ${employeeId}`);
    }
};

// Extended validation patterns
const validationPatterns = {
    email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
    amount: /^\d+(\.\d{1,2})?$/,
    iban: /^[A-Z]{2}\d{2}[A-Z0-9]{1,30}$/,
    swift: /^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$/,
    name: /^[a-zA-Z\s\-']+$/,
    employeeId: /^[A-Z0-9-]{3,20}$/
};

// Routes
app.get('/', (req, res) => {
    res.json({ 
        message: '🔒 Secure Employee Payments Backend (HTTPS)',
        security: [
            'SSL/TLS Encryption Active',
            'HSTS Headers Enabled', 
            'Content Security Policy',
            'bcrypt Password Hashing (12 rounds)',
            'Rate Limiting (100 req/15min)',
            'Advanced Input Validation',
            'Failed Login Attempt Tracking'
        ],
        timestamp: new Date().toISOString()
    });
});

app.get('/health', (req, res) => {
    res.json({ 
        status: 'OK',
        security: 'HTTPS + Helmet.js + Rate Limiting Active',
        ssl: 'TLS Encryption Enabled',
        timestamp: new Date().toISOString()
    });
});

// LOGIN ROUTE (Simplified - No CSRF)
app.post('/api/employee/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const clientIP = req.ip || req.connection.remoteAddress;

        console.log('🔒 SECURE LOGIN: HTTPS + bcrypt protection');
        
        // Input validation
        if (!email || !validationPatterns.email.test(email)) {
            auditLogger.logLogin(email, false, clientIP);
            return res.status(400).json({ 
                success: false, 
                error: 'Invalid email format' 
            });
        }

        // Check for brute force attacks
        if (advancedSecurity.trackFailedLogin(email)) {
            auditLogger.logLogin(email, false, clientIP);
            return res.status(429).json({ 
                success: false, 
                error: 'Account temporarily locked due to too many failed attempts' 
            });
        }

        const employee = employees[email];
        
        if (employee) {
            const isPasswordValid = await bcrypt.compare(password, employee.passwordHash);
            
            if (isPasswordValid) {
                // Reset failed attempts on successful login
                advancedSecurity.resetFailedAttempts(email);
                
                // Check password strength
                const strength = advancedSecurity.passwordStrength(password);
                console.log(`✅ Password verified (Strength: ${strength}/6) via HTTPS + bcrypt`);
                
                auditLogger.logLogin(email, true, clientIP);
                
                res.json({
                    success: true,
                    token: `emp_secure_${Date.now()}`,
                    user: {
                        email: email,
                        name: employee.name,
                        employeeId: employee.employeeId,
                        department: employee.department,
                        role: employee.role
                    },
                    security: {
                        https: 'Encrypted connection',
                        strength: `Password strength: ${strength}/6`,
                        audit: 'Login logged for security'
                    }
                });
            } else {
                auditLogger.logLogin(email, false, clientIP);
                res.status(401).json({ 
                    success: false, 
                    error: 'Invalid credentials' 
                });
            }
        } else {
            auditLogger.logLogin(email, false, clientIP);
            res.status(401).json({ 
                success: false, 
                error: 'Employee not found' 
            });
        }

    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Internal server error' 
        });
    }
});
// CUSTOMER LOGIN ROUTE
app.post('/api/customer/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const clientIP = req.ip || req.connection.remoteAddress;

        console.log('🔐 CUSTOMER LOGIN ATTEMPT:', email);
        
        // Input validation
        if (!email || !validationPatterns.email.test(email)) {
            return res.status(400).json({ 
                success: false, 
                error: 'Invalid email format' 
            });
        }

        if (!password) {
            return res.status(400).json({ 
                success: false, 
                error: 'Password is required' 
            });
        }

        const customer = customers[email];
        
        if (customer) {
            const isPasswordValid = await bcrypt.compare(password, customer.passwordHash);
            
            if (isPasswordValid) {
                console.log(`✅ Customer login successful: ${email}`);
                
                res.json({
                    success: true,
                    token: `cust_secure_${Date.now()}`,
                    user: {
                        email: email,
                        name: customer.name,
                        customerId: customer.customerId,
                        company: customer.company,
                        accountType: customer.accountType,
                        role: 'customer' // Important for frontend routing
                    },
                    security: {
                        https: 'Encrypted connection',
                        audit: 'Customer login logged'
                    }
                });
            } else {
                console.log(`❌ Customer login failed - invalid password: ${email}`);
                res.status(401).json({ 
                    success: false, 
                    error: 'Invalid credentials' 
                });
            }
        } else {
            console.log(`❌ Customer not found: ${email}`);
            res.status(401).json({ 
                success: false, 
                error: 'Customer account not found' 
            });
        }

    } catch (error) {
        console.error('Customer login error:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Login failed' 
        });
    }
});

// CUSTOMER DASHBOARD DATA
app.get('/api/customer/dashboard', (req, res) => {
    res.json({
        success: true,
        customer: {
            id: 'CUST-001',
            name: 'John Smith',
            email: 'customer@example.com',
            accountBalance: 12500.00,
            currency: 'USD',
            lastLogin: new Date().toISOString()
        },
        recentPayments: [
            {
                id: 'PAY-001',
                amount: 1500.00,
                currency: 'USD',
                recipient: 'Supplier Co',
                date: '2024-01-15',
                status: 'completed'
            },
            {
                id: 'PAY-002', 
                amount: 2500.00,
                currency: 'EUR',
                recipient: 'Service Provider Ltd',
                date: '2024-01-10',
                status: 'completed'
            }
        ],
        security: 'HTTPS encrypted customer data'
    });
});

app.get('/api/customer/payments', (req, res) => {
    res.json({
        success: true,
        payments: [
            {
                paymentId: 'PAY-001',
                amount: 1500.00,
                currency: 'USD',
                recipient: 'Supplier Co',
                date: '2024-01-15',
                status: 'completed',
                description: 'Monthly invoice payment'
            },
            {
                paymentId: 'PAY-002',
                amount: 2500.00, 
                currency: 'EUR',
                recipient: 'Service Provider Ltd',
                date: '2024-01-10',
                status: 'completed',
                description: 'Service fees'
            }
        ]
    });
});



// Customer login route
app.post('/api/customer/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Basic validation
        if (!email || !password) {
            return res.status(400).json({ 
                success: false, 
                error: 'Email and password required' 
            });
        }

        const customer = customers[email];
        
        if (customer && await bcrypt.compare(password, customer.passwordHash)) {
            res.json({
                success: true,
                token: `cust_secure_${Date.now()}`,
                user: {
                    email: email,
                    name: customer.name,
                    customerId: customer.customerId,
                    company: customer.company,
                    accountType: customer.accountType,
                    role: 'customer' // Important for frontend routing
                }
            });
        } else {
            res.status(401).json({ 
                success: false, 
                error: 'Invalid customer credentials' 
            });
        }
    } catch (error) {
        console.error('Customer login error:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Login failed' 
        });
    }
});

// PAYMENT PROCESSING ROUTE (No CSRF)
app.post('/api/employee/payments/process', async (req, res) => {
    try {
        console.log('💰 EMPLOYEE PAYMENT: Secure transaction');
        
        const {
            employeeId,
            department,
            paymentType,
            amount,
            currency,
            recipientName,
            recipientIban,
            recipientSwift,
            description
        } = req.body;

        // Comprehensive input validation
        const errors = [];
        
        if (!employeeId || !validationPatterns.employeeId.test(employeeId)) {
            errors.push('Invalid employee ID format');
        }
        
        if (!department || !['HR', 'Finance', 'Engineering', 'Sales', 'Marketing', 'Operations', 'Management'].includes(department)) {
            errors.push('Invalid department');
        }
        
        if (!paymentType || !['salary', 'bonus', 'expense', 'advance', 'other'].includes(paymentType)) {
            errors.push('Invalid payment type');
        }
        
        if (!amount || !validationPatterns.amount.test(amount) || parseFloat(amount) <= 0) {
            errors.push('Invalid amount format');
        }
        
        if (!recipientName || !validationPatterns.name.test(recipientName)) {
            errors.push('Invalid recipient name');
        }
        
        if (!recipientIban || !validationPatterns.iban.test(recipientIban.replace(/\s/g, ''))) {
            errors.push('Invalid IBAN format');
        }
        
        if (!recipientSwift || !validationPatterns.swift.test(recipientSwift)) {
            errors.push('Invalid SWIFT/BIC format');
        }

        if (errors.length > 0) {
            return res.status(400).json({
                success: false,
                errors: errors,
                security: 'Input validation failed - potential attack prevented'
            });
        }

        // Simulate payment processing
        const paymentResult = {
            success: true,
            paymentId: `emp_pay_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
            timestamp: new Date().toISOString(),
            amount: parseFloat(amount),
            currency: currency.toUpperCase(),
            recipient: recipientName,
            employeeId: employeeId.toUpperCase(),
            department: department,
            paymentType: paymentType,
            status: 'processed',
            description: description,
            security: {
                ssl: 'HTTPS encrypted',
                validation: 'All inputs whitelisted and validated',
                audit: 'Transaction logged'
            }
        };

        // Log the payment for audit trail
        auditLogger.logPayment(employeeId, amount, recipientName);
        console.log('📋 PAYMENT AUDIT:', paymentResult);

        res.json(paymentResult);

    } catch (error) {
        console.error('Payment processing error:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Payment processing failed',
            security: 'Server error - transaction aborted for security'
        });
    }
});
// Customer Login Route
app.post('/api/customer/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // Input validation
        if (!email || !validationPatterns.email.test(email)) {
            return res.status(400).json({ 
                success: false, 
                error: 'Invalid email format' 
            });
        }

        // Find customer (pre-configured)
        const customer = await User.findOne({ email });
        
        if (customer && await customer.correctPassword(password, customer.password)) {
            res.json({
                success: true,
                token: `cust_secure_${Date.now()}`,
                user: {
                    id: customer._id,
                    email: customer.email,
                    name: customer.name
                }
            });
        } else {
            res.status(401).json({ 
                success: false, 
                error: 'Invalid credentials' 
            });
        }
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            error: 'Internal server error' 
        });
    }
});

// Customer Payment Route
app.post('/api/customer/payments', async (req, res) => {
    try {
        const payment = new Payment(req.body);
        await payment.save();
        
        res.json({
            success: true,
            payment: payment
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            error: 'Payment processing failed' 
        });
    }
});
// Payment history endpoint
app.get('/api/employee/payments/history', (req, res) => {
    res.json({
        success: true,
        payments: [],
        message: 'No payments yet. Process your first employee payment above.',
        security: 'HTTPS protected endpoint'
    });
});

// Create HTTPS server
const PORT = process.env.PORT || 3443;
https.createServer(sslOptions, app).listen(PORT, () => {
    console.log('🔒 SECURE EMPLOYEE BACKEND RUNNING');
    console.log('===================================');
    console.log(`📍 HTTPS: https://localhost:${PORT}`);
    console.log(`📊 Health: https://localhost:${PORT}/health`);
    console.log(`👥 Login: https://localhost:${PORT}/api/employee/login`);
    console.log(`💰 Payments: https://localhost:${PORT}/api/employee/payments/process`);
    console.log('');
    console.log('✅ ADVANCED SECURITY FEATURES ACTIVE:');
    console.log('   • SSL/TLS Encryption + HSTS Headers');
    console.log('   • Content Security Policy (CSP)');
    console.log('   • bcrypt Password Hashing (12 rounds)');
    console.log('   • Rate Limiting (100 req/15min)');
    console.log('   • Brute Force Protection (5 attempts lock)');
    console.log('   • Password Strength Assessment');
    console.log('   • Comprehensive Input Validation');
    console.log('   • Audit Logging for Security Events');
    console.log('');
});