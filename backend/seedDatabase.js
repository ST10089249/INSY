const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Import models
const Employee = require('./models/Employee');
const Customer = require('./models/Customer');
const Payment = require('./models/Payment');

// Environment variables for secure configuration (MongoDB, Inc., 2023)
const MONGODB_URI = 'mongodb+srv://paymentsAdmin:PaymentsPortal123@st10408316.e2t17td.mongodb.net/international-payments?retryWrites=true&w=majority';
async function seedDatabase() {
    try {
        console.log('🔗 Connecting to MongoDB Atlas...');
        console.log('📡 Using cluster: st10408316.e2t17td.mongodb.net');
        
        await mongoose.connect(MONGODB_URI, {// Environment variables for secure configuration (MongoDB, Inc., 2023)
            useNewUrlParser: true,
            useUnifiedTopology: true,
            serverSelectionTimeoutMS: 10000
        });

        console.log('✅ MongoDB Atlas Connected Successfully!');
        console.log('🗑️ Clearing existing data...');
        
        // Clear existing data
        await Employee.deleteMany({});
        await Customer.deleteMany({});
        await Payment.deleteMany({});

        console.log('🌱 Seeding database...');

        // Seed Employees
        const employees = [
            {
                email: 'admin@company.com',
                passwordHash: await bcrypt.hash('SecureAdmin123!', 12),
                name: 'System Administrator',
                employeeId: 'EMP-ADMIN-001',
                department: 'Management',
                role: 'admin'
            },
            {
                email: 'finance.manager@company.com',
                passwordHash: await bcrypt.hash('FinanceSecure456!', 12),
                name: 'Finance Manager',
                employeeId: 'EMP-FIN-001',
                department: 'Finance',
                role: 'manager'
            },
            {
                email: 'hr.payroll@company.com',
                passwordHash: await bcrypt.hash('HrPayroll789!', 12),
                name: 'HR Payroll Specialist',
                employeeId: 'EMP-HR-001',
                department: 'HR',
                role: 'employee'
            }
        ];

        const savedEmployees = await Employee.insertMany(employees);
        console.log('✅ Employees seeded:', savedEmployees.length);

        // Seed Customers
        const customers = [
            {
                email: 'customer@example.com',
                passwordHash: await bcrypt.hash('CustomerPass123!', 12),
                name: 'John Smith',
                customerId: 'CUST-001',
                company: 'ABC Corporation',
                accountType: 'business',
                accountBalance: 12500.00,
                currency: 'USD'
            },
            {
                email: 'business@example.com',
                passwordHash: await bcrypt.hash('BusinessPass123!', 12),
                name: 'Sarah Johnson',
                customerId: 'CUST-002',
                company: 'Global Enterprises Ltd',
                accountType: 'corporate',
                accountBalance: 50000.00,
                currency: 'EUR'
            }
        ];

        const savedCustomers = await Customer.insertMany(customers);
        console.log('✅ Customers seeded:', savedCustomers.length);

        // Seed some sample payments
        const payments = [
            {
                paymentId: 'PAY-001',
                customerId: 'CUST-001',
                customerName: 'John Smith',
                amount: 1500.00,
                currency: 'USD',
                recipientName: 'Supplier Co',
                recipientIban: 'GB29NWBK60161331926819',
                recipientSwift: 'NWBKGB2L',
                description: 'Monthly supplier payment',
                status: 'processed',
                submittedAt: new Date('2024-01-15'),
                processedAt: new Date('2024-01-15'),
                processedBy: 'System Administrator',
                processedById: 'EMP-ADMIN-001'
            },
            {
                paymentId: 'PAY-002',
                customerId: 'CUST-002',
                customerName: 'Sarah Johnson',
                amount: 2500.00,
                currency: 'EUR',
                recipientName: 'Service Provider Ltd',
                recipientIban: 'DE89370400440532013000',
                recipientSwift: 'DEUTDEFF',
                description: 'Consulting services',
                status: 'pending',
                submittedAt: new Date()
            }
        ];

        const savedPayments = await Payment.insertMany(payments);
        console.log('✅ Payments seeded:', savedPayments.length);

        console.log('🎉 Database seeding completed successfully!');
        console.log('');
        console.log('📋 Login Credentials:');
        console.log('=====================');
        console.log('👨‍💼 EMPLOYEES:');
        console.log('  admin@company.com / SecureAdmin123!');
        console.log('  finance.manager@company.com / FinanceSecure456!');
        console.log('  hr.payroll@company.com / HrPayroll789!');
        console.log('');
        console.log('👥 CUSTOMERS:');
        console.log('  customer@example.com / CustomerPass123!');
        console.log('  business@example.com / BusinessPass123!');
        console.log('');
        
        await mongoose.connection.close();
        process.exit(0);

    } catch (error) {
        console.error('❌ Seeding error:', error.message);
        console.log('💡 Make sure:');
        console.log('   - You replaced YOUR_PASSWORD with your actual password');
        console.log('   - Your IP is whitelisted in Atlas Network Access');
        console.log('   - Database user has read/write permissions');
        process.exit(1);
    }
}

seedDatabase();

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