// server/routes/attendance.js - FIXED VERSION
const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Get all attendance records
router.get('/', async (req, res) => {
  try {
    const [attendance] = await db.query(
      'SELECT * FROM attendance ORDER BY Date DESC'
    );
    res.json(attendance);
  } catch (error) {
    console.error('Error fetching all attendance:', error);
    res.status(500).json({ error: 'Error fetching attendance' });
  }
});

// Mark attendance
router.post('/', async (req, res) => {
  try {
    const { student_id, date, status, remarks = '' } = req.body;
    
    if (!student_id || !date || !status) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Check if attendance already exists for this date and student
    const [existing] = await db.query(
      'SELECT Attendance_ID FROM attendance WHERE Student_Record_ID = ? AND Date = ?',
      [student_id, date]
    );

    if (existing.length > 0) {
      // Update existing attendance
      await db.query(
        'UPDATE attendance SET Status = ?, Remarks = ? WHERE Attendance_ID = ?',
        [status, remarks, existing[0].Attendance_ID]
      );
      res.json({ message: 'Attendance updated successfully' });
    } else {
      // Insert new attendance
      await db.query(
        'INSERT INTO attendance (Student_Record_ID, Date, Status, Remarks) VALUES (?, ?, ?, ?)',
        [student_id, date, status, remarks]
      );
      res.status(201).json({ message: 'Attendance marked successfully' });
    }
  } catch (error) {
    console.error('Error marking attendance:', error);
    res.status(500).json({ error: 'Error marking attendance' });
  }
});

// Get attendance by student
router.get('/student/:id', async (req, res) => {
  try {
    const [attendance] = await db.query(
      'SELECT * FROM attendance WHERE Student_Record_ID = ? ORDER BY Date DESC',
      [req.params.id]
    );
    res.json(attendance);
  } catch (error) {
    console.error('Error fetching attendance:', error);
    res.status(500).json({ error: 'Error fetching attendance' });
  }
});

// Get attendance by date
router.get('/date/:date', async (req, res) => {
  try {
    const [attendance] = await db.query(
      'SELECT * FROM attendance WHERE Date = ?',
      [req.params.date]
    );
    res.json(attendance);
  } catch (error) {
    console.error('Error fetching attendance:', error);
    res.status(500).json({ error: 'Error fetching attendance' });
  }
});

module.exports = router;