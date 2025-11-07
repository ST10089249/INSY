const { execSync } = require('child_process');
const path = require('path');

console.log('🧪 Testing CI Pipeline Steps...\n');

const steps = [
    { name: 'Security Audit', command: 'npm audit --audit-level=high' },
    { name: 'Backend Tests', command: 'cd backend && npm test' },
    { name: 'Frontend Tests', command: 'cd frontend && npm test -- --coverage --watchAll=false' },
    { name: 'Frontend Build', command: 'cd frontend && npm run build' },
    { name: 'Seed Data Test', command: 'cd backend && node ../scripts/seedEmployees.js' }
];

steps.forEach(step => {
    console.log(`📋 Running: ${step.name}`);
    try {
        execSync(step.command, { stdio: 'inherit' });
        console.log(`✅ ${step.name} - PASSED\n`);
    } catch (error) {
        console.log(`❌ ${step.name} - FAILED`);
        console.log(`Error: ${error.message}`);
        process.exit(1);
    }
});

console.log('🎉 All CI steps completed successfully!');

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