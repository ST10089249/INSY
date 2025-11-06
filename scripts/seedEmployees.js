const mongoose = require('mongoose');
const path = require('path');

// Load environment variables
require('dotenv').config({ path: path.join(__dirname, '../backend/.env') });

// Import models
const Employee = require('../backend/models/Employee');

const preCreatedEmployees = [
    {
        employeeId: 'EMP-ADMIN-001',
        email: 'admin@company.com',
        password: 'SecureAdmin123!',
        name: 'System Administrator',
        department: 'Management',
        role: 'admin'
    },
    {
        employeeId: 'EMP-FIN-001',
        email: 'finance.manager@company.com',
        password: 'FinanceSecure456!',
        name: 'Finance Manager',
        department: 'Finance',
        role: 'manager'
    },
    {
        employeeId: 'EMP-HR-001',
        email: 'hr.payroll@company.com',
        password: 'HrPayroll789!',
        name: 'HR Payroll Specialist',
        department: 'HR',
        role: 'employee'
    },
    {
        employeeId: 'EMP-ENG-001',
        email: 'eng.manager@company.com',
        password: 'EngManager123!',
        name: 'Engineering Manager',
        department: 'Engineering',
        role: 'manager'
    }
];

const seedEmployees = async () => {
    let connection;
    try {
        // Connect to MongoDB
        const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/employee_payments';
        connection = await mongoose.connect(mongoUri);
        console.log('✅ Connected to MongoDB');

        // Clear existing employees (optional - be careful in production!)
        if (process.env.NODE_ENV !== 'production') {
            await Employee.deleteMany({});
            console.log('✅ Cleared existing employees');
        }

        // Create pre-defined employees
        const createdEmployees = [];
        for (const employeeData of preCreatedEmployees) {
            const employee = new Employee(employeeData);
            await employee.save();
            createdEmployees.push({
                employeeId: employee.employeeId,
                email: employee.email,
                password: employeeData.password // Show the plain text password for demo
            });
            console.log(`✅ Created employee: ${employee.employeeId} - ${employee.email}`);
        }

        console.log('\n🎉 Employee seeding completed!');
        console.log('📋 Pre-created employees (use these to login):');
        console.log('='.repeat(50));
        createdEmployees.forEach(emp => {
            console.log(`👤 ${emp.employeeId}`);
            console.log(`   📧 Email: ${emp.email}`);
            console.log(`   🔑 Password: ${emp.password}`);
            console.log('   '.padEnd(50, '-'));
        });

    } catch (error) {
        console.error('❌ Seeding error:', error);
        process.exit(1);
    } finally {
        if (connection) {
            await mongoose.connection.close();
            console.log('🔒 Database connection closed');
        }
    }
};

// Run if called directly
if (require.main === module) {
    seedEmployees();
}

module.exports = { seedEmployees, preCreatedEmployees };