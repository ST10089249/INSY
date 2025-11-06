export const ValidationPatterns = {

    //(Zanini, 2024) 
    
    // Email validation - less restrictive for input, strict for validation
    EMAIL: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    EMAIL_INPUT: /^[a-zA-Z0-9@._%+-]*$/, // More permissive for typing
    
    // Password: min 8 chars, at least one uppercase, one lowercase, one number, one special char
    PASSWORD: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
    PASSWORD_INPUT: /^[A-Za-z\d@$!%*?&]*$/, // More permissive for typing
    
    // Amount: positive numbers with up to 2 decimal places
    AMOUNT: /^\d+(\.\d{1,2})?$/,
    AMOUNT_INPUT: /^[\d.]*$/, // More permissive for typing
    
    // IBAN: basic international bank account validation
    IBAN: /^[A-Z]{2}\d{2}[A-Z0-9]{1,30}$/,
    IBAN_INPUT: /^[A-Z0-9]*$/, // More permissive for typing
    
    // SWIFT/BIC code
    SWIFT: /^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$/,
    SWIFT_INPUT: /^[A-Z0-9]*$/, // More permissive for typing
    
    // Name: letters, spaces, hyphens, apostrophes
    NAME: /^[a-zA-Z\s\-']+$/,
    NAME_INPUT: /^[a-zA-Z\s\-']*$/, // More permissive for typing
    
    // Currency: 3-letter currency codes
    CURRENCY: /^[A-Z]{3}$/,
};

export const sanitizeInput = (input, pattern) => {
    if (typeof input !== 'string') return '';
    
    // Remove only potentially dangerous characters
    let sanitized = input.replace(/[<>]/g, '');
    
    // For typing, allow the input and validate on submit
    return sanitized;
};
// (Zanini, 2024)
export const validateFormData = (formData) => {
    const errors = {};
    
    if (formData.email && !ValidationPatterns.EMAIL.test(formData.email)) {
        errors.email = 'Invalid email format';
    }
    
    if (formData.password && !ValidationPatterns.PASSWORD.test(formData.password)) {
        errors.password = 'Password must contain at least 8 characters, one uppercase, one lowercase, one number and one special character';
    }
    
    if (formData.amount && !ValidationPatterns.AMOUNT.test(formData.amount)) {
        errors.amount = 'Invalid amount format';
    }
    
    if (formData.iban && !ValidationPatterns.IBAN.test(formData.iban.replace(/\s/g, ''))) {
        errors.iban = 'Invalid IBAN format';
    }
    
    if (formData.swiftCode && !ValidationPatterns.SWIFT.test(formData.swiftCode)) {
        errors.swiftCode = 'Invalid SWIFT/BIC format';
    }
    
    if (formData.recipientName && !ValidationPatterns.NAME.test(formData.recipientName)) {
        errors.recipientName = 'Name can only contain letters, spaces, hyphens, and apostrophes';
    }
    
    return errors;
};
export const validationPatterns = {
    // ... your existing patterns ...
    
    // Employee-specific patterns
    EMPLOYEE_ID: /^[A-Z0-9-]{3,20}$/,
    EMPLOYEE_ID_INPUT: /^[A-Z0-9-]*$/,
    
    DEPARTMENT: /^[A-Za-z\s]{2,50}$/,
    PAYMENT_TYPE: /^(salary|bonus|expense|advance|other)$/,
};

export const validateEmployeeFormData = (formData) => {
    const errors = validateFormData(formData);
    
    if (formData.employeeId && !ValidationPatterns.EMPLOYEE_ID.test(formData.employeeId)) {
        errors.employeeId = 'Invalid Employee ID format';
    }
    
    if (formData.department && !ValidationPatterns.DEPARTMENT.test(formData.department)) {
        errors.department = 'Invalid department name';
    }
    
    if (formData.paymentType && !ValidationPatterns.PAYMENT_TYPE.test(formData.paymentType)) {
        errors.paymentType = 'Invalid payment type';
    }
    
    return errors;
};
//Reference
//API Testing (n.d.). What Is API Testing? | Types & Best Practices. [online] Postman API Platform. Available at: https://www.postman.com/api-platform/api-testing/.
//Bcrypt (n.d.). Bcrypt-Generator.com - Online Bcrypt Hash Generator & Checker. [online] bcrypt-generator.com. Available at: https://bcrypt-generator.com/.
//Wise (2025). Capitec Bank SWIFT codes in South Africa - Wise. [online] Wise. Available at: https://wise.com/gb/swift-codes/countries/south-africa/capitec-bank-swift-code [Accessed 10 Oct. 2025].
//Zanini, A. (2024). How to Perform Data Validation in Node.js. [online] Appsignal.com. Available at: https://blog.appsignal.com/2024/06/19/how-to-perform-data-validation-in-nodejs.html.
