require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const app = express();
app.use(cors());
app.use(express.json());

// ===== MongoDB Connection =====
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// ===== Employee Model =====
const employeeSchema = new mongoose.Schema({
  employeeId: String,
  email: String,
  password: String,
  name: String,
  department: String,
  role: String
});

// Hash passwords before saving (only if not already hashed)
employeeSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

const Employee = mongoose.model('Employee', employeeSchema);

// ===== Middleware for verifying JWT =====
const verifyToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1]; // Bearer token
  if (!token) return res.status(401).json({ success: false, message: 'No token provided' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(403).json({ success: false, message: 'Invalid or expired token' });
  }
};

// ===== Default Route =====
app.get('/', (req, res) => {
  res.json({ message: 'Backend is working!' });
});

// ===== Login Route =====
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const employee = await Employee.findOne({ email });
    if (!employee) return res.status(404).json({ success: false, message: 'Employee not found' });

    const validPassword = await bcrypt.compare(password, employee.password);
    if (!validPassword) return res.status(401).json({ success: false, message: 'Invalid password' });

    const token = jwt.sign(
      { id: employee._id, role: employee.role },
      process.env.JWT_SECRET,
      { expiresIn: '2h' }
    );

    res.json({
      success: true,
      message: 'Login successful',
      token,
      employee: {
        id: employee._id,
        name: employee.name,
        email: employee.email,
        department: employee.department,
        role: employee.role
      }
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});
// ===== Test MongoDB Connection =====
app.get('/test-mongo', async (req, res) => {
  try {
    const count = await Employee.countDocuments();
    res.json({ success: true, employees: count });
  } catch (err) {
    res.json({ success: false, error: err.message });
  }
});

// ===== Protected Payment Processing Route =====
app.post('/api/employee/payments/process', verifyToken, (req, res) => {
  const { amount, currency, recipientName } = req.body;

  res.json({
    success: true,
    paymentId: 'emp_pay_' + Math.random().toString(36).substring(2, 9),
    timestamp: new Date().toISOString(),
    amount,
    currency,
    recipient: recipientName,
    processedBy: req.user.id
  });
});

// ===== Start Server =====
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Backend running on port ${PORT}`));
