const express = require('express');
const router = express.Router();
const db = require('../config/db');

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

// Update grades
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