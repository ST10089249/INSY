const bcrypt = require('bcryptjs');

async function generateHashes() {
    console.log('🔐 Generating password hashes...\n');
    
    const passwords = {
        'SecureAdmin123!': await bcrypt.hash('SecureAdmin123!', 12),
        'FinanceSecure456!': await bcrypt.hash('FinanceSecure456!', 12),
        'HrPayroll789!': await bcrypt.hash('HrPayroll789!', 12),
        'CustomerPass123!': await bcrypt.hash('CustomerPass123!', 12)
    };

    console.log('✅ COPY THESE HASHES TO YOUR server.js:\n');

console.log(`        passwordHash: '${passwords['CustomerPass123!']}',`);
    console.log('\n📋 Add this to your customers object in server.js');
    console.log("const employees = {");
    console.log("    'admin@company.com': {");
    console.log(`        passwordHash: '${passwords['SecureAdmin123!']}',`);
    console.log("        name: 'System Administrator',");
    console.log("        employeeId: 'EMP-ADMIN-001',");
    console.log("        department: 'Management',");
    console.log("        role: 'admin'");
    console.log("    },");
    console.log("    'finance.manager@company.com': {");
    console.log(`        passwordHash: '${passwords['FinanceSecure456!']}',`);
    console.log("        name: 'Finance Manager',");
    console.log("        employeeId: 'EMP-FIN-001',");
    console.log("        department: 'Finance',");
    console.log("        role: 'manager'");
    console.log("    },");
    console.log("    'hr.payroll@company.com': {");
    console.log(`        passwordHash: '${passwords['HrPayroll789!']}',`);
    console.log("        name: 'HR Payroll Specialist',");
    console.log("        employeeId: 'EMP-HR-001',");
    console.log("        department: 'HR',");
    console.log("        role: 'employee'");
    console.log("    }");
    console.log("};");
}

generateHashes();