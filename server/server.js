require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();

// Middleware
app.use(cors({
  origin: '*', // In production, replace with your frontend URL
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.options('*', cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
const studentsRouter = require('./routes/students');
const facultyRouter = require('./routes/faculty');
const gradesRouter = require('./routes/grades');        // Add this line
const attendanceRouter = require('./routes/attendance'); // Add this line

app.use('/api/students', studentsRouter);
app.use('/api/faculty', facultyRouter);
app.use('/api/grades', gradesRouter);                  // Add this line
app.use('/api/attendance', attendanceRouter);          // Add this line // Add this line

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Global error handler:', err);
  res.status(500).json({ 
    error: 'Something went wrong!',
    details: err.message 
  });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});