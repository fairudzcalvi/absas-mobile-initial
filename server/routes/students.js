// Add these lines at the top of your routes file (students.js)
const express = require('express');
const router = express.Router();
const db = require('../config/db'); // Make sure this path is correct





// Get all students
router.get('/', async (req, res) => {
  try {
    const [students] = await db.query('SELECT * FROM students');
    res.json(students);
  } catch (error) {
    console.error('Error fetching students:', error);
    res.status(500).json({ error: 'Error fetching students' });
  }
});

// Get single student by ID
router.get('/:id', async (req, res) => {
  try {
    const [student] = await db.query('SELECT * FROM students WHERE Student_Record_ID = ?', [req.params.id]);
    if (student.length === 0) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.json(student[0]);
  } catch (error) {
    console.error('Error fetching student:', error);
    res.status(500).json({ error: 'Error fetching student' });
  }
});

// Create new student
// POST /api/students
router.post('/', async (req, res) => {
  try {
    console.log('Request headers:', req.headers);
    console.log('Raw request body:', req.body);
    
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({ 
        error: 'Request body is empty or invalid',
        receivedHeaders: req.headers,
        receivedBody: req.body
      });
    }

    const {
      Student_ID,
      Student_First_Name,
      Student_Last_Name,
      Student_Grade_Level,
      Student_Email = null,
      Student_Password = null,
      Student_Gender = null,
      Student_Age = null,
      Student_Contact = null
    } = req.body;
    

    // Basic validation
    if (!Student_ID || !Student_First_Name || !Student_Last_Name || !Student_Grade_Level) {
      return res.status(400).json({ 
        error: 'Missing required fields',
        required: ['Student_ID', 'Student_First_Name', 'Student_Last_Name', 'Student_Grade_Level']
      });
    }

    const studentData = {
      Student_ID,
      Student_First_Name,
      Student_Last_Name,
      Student_Grade_Level,
      Student_Enrollment_Date: new Date(),
      Student_Email,
      Student_Password,
      Student_Gender,
      Student_Age,
      Student_Contact
    };

    const [result] = await db.query('INSERT INTO students SET ?', studentData);
    res.status(201).json({ 
      id: result.insertId, 
      message: 'Student created successfully',
      student: { ...studentData, Student_Record_ID: result.insertId }
    });

  } catch (error) {
    console.error('Error creating student:', {
      message: error.message,
      code: error.code,
      sqlMessage: error.sqlMessage,
      sql: error.sql
    });
    res.status(500).json({ 
      error: 'Error creating student',
      details: error.message,
      ...(error.sqlMessage && { sqlMessage: error.sqlMessage })
    });
  }
});


// Update student
router.put('/:id', async (req, res) => {
  try {
    console.log('Update request body:', req.body);
    console.log('Updating student ID:', req.params.id);

    // Check if request body exists
    if (!req.body) {
      return res.status(400).json({ error: 'Request body is required' });
    }

    // Only include fields that are provided in the request
    const updateData = {};
    const allowedFields = [
      'Student_First_Name',
      'Student_Last_Name',
      'Student_Email',
      'Student_Grade_Level',
      'Student_Contact'
      // Add other allowed fields here
    ];

    // Only include fields that exist in both the request and allowedFields
    allowedFields.forEach(field => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    // Check if there are any fields to update
    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({ 
        error: 'No valid fields provided for update',
        allowedFields: allowedFields
      });
    }

    // Perform the update
    const [result] = await db.query(
      'UPDATE students SET ? WHERE Student_Record_ID = ?',
      [updateData, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Student not found' });
    }

    // Get the updated student
    const [updatedStudent] = await db.query(
      'SELECT * FROM students WHERE Student_Record_ID = ?',
      [req.params.id]
    );

    res.json({ 
      message: 'Student updated successfully',
      student: updatedStudent[0]
    });

  } catch (error) {
    console.error('Error updating student:', {
      message: error.message,
      sqlMessage: error.sqlMessage,
      code: error.code,
      sql: error.sql,
      stack: error.stack
    });
    res.status(500).json({ 
      error: 'Error updating student',
      details: error.message,
      ...(error.sqlMessage && { sqlMessage: error.sqlMessage })
    });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const studentId = req.params.id;
    
    // First check if student exists
    const [student] = await db.query(
      'SELECT * FROM students WHERE Student_Record_ID = ?',
      [studentId]
    );

    if (student.length === 0) {
      return res.status(404).json({ error: 'Student not found' });
    }

    // Delete the student
    await db.query(
      'DELETE FROM students WHERE Student_Record_ID = ?',
      [studentId]
    );

    res.json({ 
      success: true,
      message: 'Student deleted successfully',
      deletedStudent: student[0]
    });

  } catch (error) {
    console.error('Error deleting student:', {
      message: error.message,
      sqlMessage: error.sqlMessage,
      code: error.code,
      sql: error.sql
    });
    res.status(500).json({ 
      error: 'Error deleting student',
      details: error.message
    });
  }
});


module.exports = router;
