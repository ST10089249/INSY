//(Bcrypt, n.d.)

export const hashPassword = async (password) => {
    // Simulate hashing - in real app, this would use bcrypt on backend
    return `hashed_${password}_${Date.now()}`;
};

export const verifyPassword = async (password, hashedPassword) => {
    // Simulate verification - in real app, this would use bcrypt on backend
    return hashedPassword.includes(password);
};

//(API Testing, n.d.)
// Simulate backend API calls
export const mockLoginAPI = async (email, password) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock successful login for demo
    if (email && password.length >= 8) {
        return {
            success: true,
            token: 'mock_jwt_token_' + Date.now(),
            user: { email, name: 'Demo User' }
        };
    } else {
        return {
            success: false,
            error: 'Invalid credentials'
        };
    }
};

export const mockPaymentAPI = async (paymentData, token) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // successful payment
    return {
        success: true,
        paymentId: 'pay_' + Math.random().toString(36).substr(2, 9),
        timestamp: new Date().toISOString(),
        amount: paymentData.amount,
        currency: paymentData.currency,
        recipient: paymentData.recipientName
    };
};

//Reference
//API Testing (n.d.). What Is API Testing? | Types & Best Practices. [online] Postman API Platform. Available at: https://www.postman.com/api-platform/api-testing/.
//Bcrypt (n.d.). Bcrypt-Generator.com - Online Bcrypt Hash Generator & Checker. [online] bcrypt-generator.com. Available at: https://bcrypt-generator.com/.
//Wise (2025). Capitec Bank SWIFT codes in South Africa - Wise. [online] Wise. Available at: https://wise.com/gb/swift-codes/countries/south-africa/capitec-bank-swift-code [Accessed 10 Oct. 2025].
//Zanini, A. (2024). How to Perform Data Validation in Node.js. [online] Appsignal.com. Available at: https://blog.appsignal.com/2024/06/19/how-to-perform-data-validation-in-nodejs.html.
