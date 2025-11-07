const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 30000
}).then(() => {
    console.log('✅ Connected to MongoDB Atlas');
    mongoose.connection.close();
}).catch(err => {
    console.error('❌ Connection failed:', err);
});
