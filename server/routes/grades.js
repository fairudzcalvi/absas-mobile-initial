// server/routes/grades.js - FIXED VERSION
const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Get all grades
router.get('/', async (req, res) => {
  try {
    const [grades] = await db.query('SELECT * FROM grades');
    res.json(grades);
  } catch (error) {
    console.error('Error fetching all grades:', error);
    res.status(500).json({ error: 'Error fetching grades' });
  }
});

// Get grades for a student
router.get('/student/:id', async (req, res) => {
  try {
    const [grades] = await db.query(
      'SELECT * FROM grades WHERE Student_Record_ID = ?',
      [req.params.id]
    );
    res.json(grades);
  } catch (error) {
    console.error('Error fetching grades:', error);
    res.status(500).json({ error: 'Error fetching grades' });
  }
});

// Create or update grade
router.post('/', async (req, res) => {
  try {
    const { student_id, subject, grade, semester } = req.body;
    
    if (!student_id || !subject || !grade || !semester) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Check if grade already exists
    const [existing] = await db.query(
      'SELECT Grade_ID FROM grades WHERE Student_Record_ID = ? AND subject = ? AND semester = ?',
      [student_id, subject, semester]
    );

    if (existing.length > 0) {
      // Update existing grade
      await db.query(
        'UPDATE grades SET grade = ? WHERE Grade_ID = ?',
        [grade, existing[0].Grade_ID]
      );
      res.json({ message: 'Grade updated successfully' });
    } else {
      // Insert new grade
      await db.query(
        'INSERT INTO grades (Student_Record_ID, subject, grade, semester) VALUES (?, ?, ?, ?)',
        [student_id, subject, grade, semester]
      );
      res.status(201).json({ message: 'Grade created successfully' });
    }
  } catch (error) {
    console.error('Error creating/updating grade:', error);
    res.status(500).json({ error: 'Error processing grade' });
  }
});

// Update grades by ID
router.put('/:id', async (req, res) => {
  try {
    const { subject, grade, semester } = req.body;
    
    if (!subject || !grade || !semester) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    await db.query(
      'UPDATE grades SET subject = ?, grade = ?, semester = ? WHERE Grade_ID = ?',
      [subject, grade, semester, req.params.id]
    );

    res.json({ message: 'Grade updated successfully' });
  } catch (error) {
    console.error('Error updating grade:', error);
    res.status(500).json({ error: 'Error updating grade' });
  }
});

module.exports = router;