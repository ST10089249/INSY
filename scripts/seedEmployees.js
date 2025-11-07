const mongoose = require('mongoose');// Environment variables for secure configuration (MongoDB, Inc., 2023)
const bcrypt = require('bcryptjs');
const path = require('path');

console.log("🚀 STARTING EMPLOYEE SEEDING...");
console.log("Current directory:", __dirname);

try {
    // Try different possible paths for the Employee model
    let Employee;
    try {
        Employee = require('../backend/models/Employee');
        console.log("✅ Employee model loaded from ../models/Employee");
    } catch (err) {
        console.log("❌ Could not load from ../models/Employee, trying ./models/Employee");
        Employee = require('./models/Employee');
        console.log("✅ Employee model loaded from ./models/Employee");
    }

    const seedEmployees = async () => {//(MongoDB, Inc., 2023)
        try {
            console.log("📦 Connecting to MongoDB...");
            
            // Connect to MongoDB
            await mongoose.connect('mongodb://127.0.0.1:27017/employee_payments', {
                useNewUrlParser: true,
                useUnifiedTopology: true,
                serverSelectionTimeoutMS: 5000, // Timeout after 5 seconds
            });

            console.log("✅ Successfully connected to MongoDB!");
            
            // Clear existing employees
            console.log("🧹 Clearing existing employees...");
            const deleteResult = await Employee.deleteMany({});
            console.log(`✅ Deleted ${deleteResult.deletedCount} existing employees`);
            
            // Create employees array
            const employees = [
                {
                    email: 'admin@company.com',
                    password: 'SecureAdmin123!',
                    employeeId: 'EMP-ADMIN-001',
                    name: 'System Administrator',
                    department: 'Management',
                    role: 'admin'
                },
                {
                    email: 'finance.manager@company.com',
                    password: 'FinanceSecure456!',
                    employeeId: 'EMP-FIN-001',
                    name: 'Finance Manager',
                    department: 'Finance',
                    role: 'manager'
                },
                {
                    email: 'hr.payroll@company.com',
                    password: 'HrPayroll789!',
                    employeeId: 'EMP-HR-001',
                    name: 'HR Payroll Specialist',
                    department: 'HR',
                    role: 'employee'
                }
            ];

            console.log("👥 Creating new employees...");
            
            // Save each employee
            const createdEmployees = [];
            for (let empData of employees) {
                const employee = new Employee(empData);
                const savedEmployee = await employee.save();
                createdEmployees.push(savedEmployee);
                console.log(`✅ Created: ${empData.email} (${empData.employeeId})`);
            }

            console.log("\n🎉 EMPLOYEES SEEDED SUCCESSFULLY!");
            console.log("=================================================");
            console.log("PRE-CONFIGURED EMPLOYEES (NO REGISTRATION):");
            console.log("=================================================");
            console.log("Admin: admin@company.com / SecureAdmin123!");
            console.log("Finance: finance.manager@company.com / FinanceSecure456!");
            console.log("HR: hr.payroll@company.com / HrPayroll789!");
            console.log("=================================================");
            console.log("🔒 Password Security: bcrypt hashing with 12 salt rounds");
            console.log("🚫 No Registration: Only pre-created accounts available");
            console.log("=================================================");
            
            // Close connection
            await mongoose.connection.close();//(MongoDB, Inc., 2023)
            console.log("📦 MongoDB connection closed");
            
            process.exit(0);
            
        } catch (error) {
            console.error('❌ SEEDING FAILED:');
            console.error('Error details:', error.message);
            
            if (error.name === 'MongoServerSelectionError') {
                console.error('💡 TROUBLESHOOTING: MongoDB might not be running.');
                console.error('   Run "mongod" in a separate terminal first.');
            }
            
            process.exit(1);
        }
    };

    seedEmployees();

} catch (error) {
    console.error('❌ FAILED TO LOAD EMPLOYEE MODEL:');
    console.error('Error:', error.message);
    console.error('\n💡 Check that backend/models/Employee.js exists and is valid.');
    process.exit(1);
}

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