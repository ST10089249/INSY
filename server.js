const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const Employee = require('./backend/models/Employee');
const EmployeePayment = require('./backend/models/EmployeePayment');

const app = express();

// Security middleware
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            styleSrc: ["'self'", "'unsafe-inline'"],
            scriptSrc: ["'self'"],
            imgSrc: ["'self'", "data:", "https:"],
        },
    },
}));

app.use(cors({
    origin: process.env.FRONTEND_URL || 'https://localhost:3000',
    credentials: true
}));

app.use(express.json({ limit: '10kb' }));

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// MongoDB Connection
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ MongoDB Connected Successfully');
    } catch (error) {
        console.log('❌ MongoDB Connection Error:', error.message);
    }
};

// Connect to database
connectDB();

// JWT Authentication middleware
const authenticateEmployee = async (req, res, next) => {
    try {
        const token = req.header('Authorization')?.replace('Bearer ', '');
        
        if (!token) {
            return res.status(401).json({ success: false, error: 'Access token required' });
        }

        // In production, verify JWT token
        // For now, we'll use a simple mock verification
        if (!token.startsWith('employee_token_')) {
            return res.status(401).json({ success: false, error: 'Invalid token' });
        }

        // Mock user extraction - in real app, decode JWT
        const employee = await Employee.findOne({ email: 'admin@company.com' });
        if (!employee) {
            return res.status(401).json({ success: false, error: 'Employee not found' });
        }

        req.employee = employee;
        next();
    } catch (error) {
        res.status(401).json({ success: false, error: 'Authentication failed' });
    }
};

// Employee Auth routes
app.post('/api/employee/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Input validation
        if (!email || !password) {
            return res.status(400).json({ 
                success: false, 
                error: 'Email and password are required' 
            });
        }

        // Find employee
        const employee = await Employee.findOne({ email: email.toLowerCase() });
        if (!employee || !employee.isActive) {
            return res.status(401).json({ 
                success: false, 
                error: 'Invalid employee credentials' 
            });
        }

        // Verify password
        const isPasswordValid = await employee.correctPassword(password);
        if (!isPasswordValid) {
            return res.status(401).json({ 
                success: false, 
                error: 'Invalid employee credentials' 
            });
        }

        // Update last login
        await employee.updateLastLogin();

        // Generate token (mock for now)
        const token = `employee_token_${Date.now()}`;

        res.json({
            success: true,
            token: token,
            user: {
                email: employee.email,
                name: employee.name,
                employeeId: employee.employeeId,
                department: employee.department,
                role: employee.role
            }
        });

    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Internal server error' 
        });
    }
});

// Employee Payment routes
app.post('/api/employee/payments/process', authenticateEmployee, async (req, res) => {
    try {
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

        // Create employee payment record
        const employeePayment = new EmployeePayment({
            processedBy: req.employee._id,
            employeeId: employeeId.toUpperCase(),
            department,
            paymentType,
            amount,
            currency: currency.toUpperCase(),
            recipientName: recipientName.trim(),
            recipientIban: recipientIban.toUpperCase().replace(/\s/g, ''),
            recipientSwift: recipientSwift.toUpperCase(),
            description: description?.trim(),
            status: 'processed'
        });

        await employeePayment.save();

        res.json({
            success: true,
            paymentId: employeePayment.internalReference,
            timestamp: employeePayment.processedAt,
            amount: employeePayment.amount,
            currency: employeePayment.currency,
            recipient: employeePayment.recipientName,
            employeeId: employeePayment.employeeId,
            status: employeePayment.status
        });

    } catch (error) {
        console.error('Payment processing error:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Payment processing failed' 
        });
    }
});

// Get employee payment history
app.get('/api/employee/payments/history', authenticateEmployee, async (req, res) => {
    try {
        const payments = await EmployeePayment.find({ processedBy: req.employee._id })
            .sort({ processedAt: -1 })
            .limit(50);

        res.json({
            success: true,
            payments: payments.map(payment => ({
                paymentId: payment.internalReference,
                employeeId: payment.employeeId,
                amount: payment.amount,
                currency: payment.currency,
                recipient: payment.recipientName,
                department: payment.department,
                paymentType: payment.paymentType,
                status: payment.status,
                timestamp: payment.processedAt,
                description: payment.description
            }))
        });

    } catch (error) {
        console.error('Payment history error:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Failed to fetch payment history' 
        });
    }
});

// Basic routes
app.get('/', (req, res) => {
    res.json({ 
        message: 'Employee International Payments Backend is Running!',
        timestamp: new Date().toISOString(),
        database: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected'
    });
});

app.get('/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        database: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected',
        timestamp: new Date().toISOString()
    });
});

// Start server with SSL (in production)
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Employee Backend Server running on port ${PORT}`);
    console.log(`📍 Local: http://localhost:${PORT}`);
    console.log(`📊 Health: http://localhost:${PORT}/health`);
    console.log('👥 Employee Portal: Ready for pre-created employees only');
});