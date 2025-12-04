const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Get all faculty members
router.get('/', async (req, res) => {
  try {
    const [faculty] = await db.query('SELECT * FROM faculty');
    res.json(faculty);
  } catch (error) {
    console.error('Error fetching faculty:', error);
    res.status(500).json({ error: 'Error fetching faculty' });
  }
});

// Get single faculty by ID
router.get('/:id', async (req, res) => {
  try {
    const [faculty] = await db.query('SELECT * FROM faculty WHERE Faculty_Record_ID = ?', [req.params.id]);
    if (faculty.length === 0) {
      return res.status(404).json({ error: 'Faculty member not found' });
    }
    res.json(faculty[0]);
  } catch (error) {
    console.error('Error fetching faculty member:', error);
    res.status(500).json({ error: 'Error fetching faculty member' });
  }
});

// Create new faculty member
// Create new faculty member
router.post('/', async (req, res) => {
  try {
    console.log('Request body:', req.body); // Debug log
    
    const {
      Faculty_ID,
      Faculty_First_Name,
      Faculty_Last_Name,
      Faculty_Email_Address,
      Faculty_Password,
      Faculty_Role = 'Teacher', // Default role
      Employee_Number = '',
      Faculty_Department = '',
      Faculty_Position = '',
      Faculty_Contact_Number = '',
      Faculty_Address = ''
    } = req.body;

    // Required fields validation
    if (!Faculty_ID || !Faculty_First_Name || !Faculty_Last_Name || !Faculty_Email_Address || !Faculty_Password) {
      return res.status(400).json({ 
        error: 'Missing required fields',
        required: ['Faculty_ID', 'Faculty_First_Name', 'Faculty_Last_Name', 'Faculty_Email_Address', 'Faculty_Password']
      });
    }

    const facultyData = {
      Faculty_ID,
      Employee_Number,
      Faculty_First_Name,
      Faculty_Last_Name,
      Faculty_Department,
      Faculty_Position,
      Faculty_Hire_Date: new Date(),
      Faculty_Employment_Status: 'Active',
      Faculty_Role,
      Faculty_Email_Address,
      Faculty_Contact_Number,
      Faculty_Password, // In production, hash this password!
      Faculty_Address
    };

    const [result] = await db.query('INSERT INTO faculty SET ?', facultyData);
    
    // Get the newly created faculty
    const [newFaculty] = await db.query(
      'SELECT * FROM faculty WHERE Faculty_Record_ID = ?',
      [result.insertId]
    );

    res.status(201).json({ 
      message: 'Faculty member created successfully',
      faculty: newFaculty[0]
    });

  } catch (error) {
    console.error('Error creating faculty member:', {
      message: error.message,
      code: error.code,
      sqlMessage: error.sqlMessage,
      sql: error.sql
    });
    res.status(500).json({ 
      error: 'Error creating faculty member',
      details: error.sqlMessage || error.message
    });
  }
});

// Update faculty member
router.put('/:id', async (req, res) => {
  try {
    const {
      Faculty_ID, Employee_Number, Faculty_First_Name, Faculty_Last_Name,
      Faculty_Department, Faculty_Position, Faculty_Employment_Status,
      Faculty_Role, Faculty_Subjects_Taught, Faculty_Email_Address,
      Faculty_Contact_Number, Faculty_BirthDate, Faculty_Password, Faculty_Address
    } = req.body;

    await db.query(
      'UPDATE faculty SET ? WHERE Faculty_Record_ID = ?',
      [
        {
          Faculty_ID, Employee_Number, Faculty_First_Name, Faculty_Last_Name,
          Faculty_Department, Faculty_Position, Faculty_Employment_Status,
          Faculty_Role, Faculty_Subjects_Taught, Faculty_Email_Address,
          Faculty_Contact_Number, Faculty_BirthDate, Faculty_Password, Faculty_Address
        },
        req.params.id
      ]
    );
    
    res.json({ message: 'Faculty member updated successfully' });
  } catch (error) {
    console.error('Error updating faculty member:', error);
    res.status(500).json({ error: 'Error updating faculty member' });
  }
});

// Delete faculty member
router.delete('/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM faculty WHERE Faculty_Record_ID = ?', [req.params.id]);
    res.json({ message: 'Faculty member deleted successfully' });
  } catch (error) {
    console.error('Error deleting faculty member:', error);
    res.status(500).json({ error: 'Error deleting faculty member' });
  }
});

// Faculty login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const [faculty] = await db.query(
      'SELECT * FROM faculty WHERE Faculty_Email_Address = ? AND Faculty_Password = ?',
      [email, password]
    );

    if (faculty.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // In a real app, you would generate a JWT token here
    res.json({ 
      message: 'Login successful',
      user: {
        id: faculty[0].Faculty_Record_ID,
        email: faculty[0].Faculty_Email_Address,
        name: `${faculty[0].Faculty_First_Name} ${faculty[0].Faculty_Last_Name}`,
        role: faculty[0].Faculty_Role
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Error during login' });
  }
});

module.exports = router;
