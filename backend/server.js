const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');


// Load env variables
dotenv.config();

// Connect to MongoDB
connectDB();

// ✅ app must be created BEFORE any routes
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get('/', (req, res) => {
    res.json({ message: '✅ Auth API is running!' });
});

//Auth Routes

app.use('/api/auth', require('./routes/authRoutes'));


// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});