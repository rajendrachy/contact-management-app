const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB Connection (Updated for latest Mongoose)
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/contactdb';

// Remove deprecated options - they are no longer needed
mongoose.connect(MONGODB_URI)
.then(() => {
    console.log('✅ Connected to MongoDB successfully');
    console.log('📁 Database:', MONGODB_URI);
})
.catch((err) => {
    console.error('❌ MongoDB connection error:', err);
    console.log('\n💡 Troubleshooting:');
    console.log('1. Make sure MongoDB is installed');
    console.log('2. Start MongoDB service:');
    console.log('   - Windows: net start MongoDB');
    console.log('   - Mac: brew services start mongodb-community');
    console.log('   - Linux: sudo systemctl start mongodb');
    console.log('\n3. If MongoDB is not installed, download from:');
    console.log('   https://www.mongodb.com/try/download/community');
    process.exit(1);
});

// Routes
const contactRoutes = require('./routes/contacts');
app.use('/api/contacts', contactRoutes);

// Root route
app.get('/', (req, res) => {
    res.json({ 
        message: 'Contact Management API is running',
        endpoints: {
            getAll: 'GET /api/contacts',
            getOne: 'GET /api/contacts/:id',
            create: 'POST /api/contacts',
            update: 'PUT /api/contacts/:id',
            delete: 'DELETE /api/contacts/:id'
        }
    });
});

// 404 handler for undefined routes
app.use((req, res) => {
    res.status(404).json({ message: 'Route not found' });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Something went wrong!' });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
    console.log(`📍 API URL: http://localhost:${PORT}`);
    console.log(`📋 Contacts API: http://localhost:${PORT}/api/contacts`);
});


