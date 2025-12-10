require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();

// Middleware
app.use(cors({
  origin: '*', 
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// Routes
const studentsRouter = require('./routes/students');
const facultyRouter = require('./routes/faculty');
const gradesRouter = require('./routes/grades');
const attendanceRouter = require('./routes/attendance');

// Base API endpoint
app.get('/api', (req, res) => {
  res.json({ message: 'ABSAS API Server', version: '1.0.0' });
});

app.use('/api/students', studentsRouter);
app.use('/api/faculty', facultyRouter);
app.use('/api/grades', gradesRouter);
app.use('/api/attendance', attendanceRouter);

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