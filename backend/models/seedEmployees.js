const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
require('dotenv').config();

// Employee schema
const employeeSchema = new mongoose.Schema({
    employeeId: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    name: String,
    department: String,
    role: String
});

// Hash password before saving
employeeSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();
    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (err) {
        next(err);
    }
});

const Employee = mongoose.model('Employee', employeeSchema);

// Seed employees
const seedEmployees = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            serverSelectionTimeoutMS: 30000 // 30 sec timeout
        });
        console.log('✅ Connected to MongoDB Atlas');

        // Delete existing employees
        await Employee.deleteMany({});
        console.log('🗑️ Cleared existing employees');

        // Employees to seed
        const employees = [
            { employeeId: 'EMP-001', email: 'hr@company.com', password: 'HrPassword123!', name: 'HR Manager', department: 'HR', role: 'admin' },
            { employeeId: 'EMP-002', email: 'finance@company.com', password: 'Finance123!', name: 'Finance Officer', department: 'Finance', role: 'employee' },
            { employeeId: 'EMP-003', email: 'tech@company.com', password: 'TechPass123!', name: 'Tech Lead', department: 'Engineering', role: 'employee' }
        ];

        // Save employees
        for (const emp of employees) {
            const employee = new Employee(emp);
            await employee.save();
            console.log(`✅ Added ${emp.name}`);
        }

        console.log('🎉 All employees seeded successfully!');
    } catch (err) {
        console.error('❌ Seeding error:', err);
    } finally {
        await mongoose.connection.close();
        console.log('🔒 MongoDB connection closed');
    }
};

seedEmployees();
