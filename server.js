const express = require('express');
require('dotenv').config();

const { connectDB } = require('./config/db');

const studentRoutes = require('./routes/studentRoutes');

const app = express();

// Middleware
app.use(express.json());

// Home route
app.get('/', (req, res) => {
    res.json({
        message: "Student Management REST API is Running!"
    });
});

// Student API routes
app.use('/api/students', studentRoutes);

// Server port
const PORT = process.env.PORT || 5000;

// Start server
async function startServer() {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed.");
        process.exit(1);
    }
}

startServer();