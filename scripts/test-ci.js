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