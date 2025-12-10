const express = require("express");
const router = express.Router();
const db = require("../config/db");
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Faculty login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // Find faculty by email
    const [faculty] = await db.query(
      'SELECT * FROM faculty WHERE Faculty_Email_Address = ?', 
      [email]
    );

    if (faculty.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const facultyMember = faculty[0];
    
    // Compare passwords
    const isMatch = await bcrypt.compare(password, facultyMember.Faculty_Password);
    
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Create JWT token
    const token = jwt.sign(
      { 
        id: facultyMember.Faculty_Record_ID,
        email: facultyMember.Faculty_Email_Address,
        role: 'teacher' 
      },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '1h' }
    );

    // Don't send password back
    delete facultyMember.Faculty_Password;

    res.json({
      message: 'Login successful',
      token,
      user: facultyMember
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed', details: error.message });
  }
});

// Get all faculty
router.get("/", async (req, res) => {
  try {
    const [faculty] = await db.query("SELECT * FROM faculty");
    res.json(faculty);
  } catch (error) {
    res.status(500).json({ error: "Error fetching faculty" });
  }
});

// Get single faculty
router.get("/:id", async (req, res) => {
  try {
    const [faculty] = await db.query(
      "SELECT * FROM faculty WHERE Faculty_Record_ID = ?",
      [req.params.id]
    );

    if (faculty.length === 0)
      return res.status(404).json({ error: "Faculty member not found" });

    res.json(faculty[0]);
  } catch (error) {
    res.status(500).json({ error: "Error fetching faculty member" });
  }
});

// Create faculty
router.post("/", async (req, res) => {
  try {
    const required = [
      "Faculty_ID",
      "Faculty_First_Name",
      "Faculty_Last_Name",
      "Faculty_Email_Address",
      "Faculty_Password",
    ];

    for (const f of required) {
      if (!req.body[f])
        return res.status(400).json({
          error: "Missing required fields",
          required,
        });
    }

    const data = {
      Faculty_ID: req.body.Faculty_ID,
      Employee_Number: req.body.Employee_Number || "",
      Faculty_First_Name: req.body.Faculty_First_Name,
      Faculty_Last_Name: req.body.Faculty_Last_Name,
      Faculty_Department: req.body.Faculty_Department || "",
      Faculty_Position: req.body.Faculty_Position || "",
      Faculty_Hire_Date: new Date(),
      Faculty_Employment_Status: "Active",
      Faculty_Role: req.body.Faculty_Role || "Teacher",
      Faculty_Email_Address: req.body.Faculty_Email_Address,
      Faculty_Contact_Number: req.body.Faculty_Contact_Number || "",
      Faculty_Password: req.body.Faculty_Password,
      Faculty_Address: req.body.Faculty_Address || "",
    };

    const [result] = await db.query("INSERT INTO faculty SET ?", data);

    const [newFaculty] = await db.query(
      "SELECT * FROM faculty WHERE Faculty_Record_ID = ?",
      [result.insertId]
    );

    res.status(201).json({
      message: "Faculty created",
      faculty: newFaculty[0],
    });
  } catch (error) {
    res.status(500).json({ error: "Error creating faculty" });
  }
});

// Update faculty
router.put("/:id", async (req, res) => {
  try {
    await db.query("UPDATE faculty SET ? WHERE Faculty_Record_ID = ?", [
      req.body,
      req.params.id,
    ]);

    res.json({ message: "Faculty updated successfully" });
  } catch (error) {
    res.status(500).json({ error: "Error updating faculty" });
  }
});

// Delete faculty
router.delete("/:id", async (req, res) => {
  try {
    await db.query("DELETE FROM faculty WHERE Faculty_Record_ID = ?", [
      req.params.id,
    ]);
    res.json({ message: "Faculty deleted" });
  } catch (error) {
    res.status(500).json({ error: "Error deleting faculty" });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const [faculty] = await db.query(
      "SELECT * FROM faculty WHERE Faculty_Email_Address = ? AND Faculty_Password = ?",
      [req.body.email, req.body.password]
    );

    if (faculty.length === 0)
      return res.status(401).json({ error: "Invalid credentials" });

    res.json({
      message: "Login successful",
      user: {
        id: faculty[0].Faculty_Record_ID,
        name:
          faculty[0].Faculty_First_Name + " " + faculty[0].Faculty_Last_Name,
        email: faculty[0].Faculty_Email_Address,
        role: faculty[0].Faculty_Role,
      },
    });
  } catch (error) {
    res.status(500).json({ error: "Login failed" });
  }
});

module.exports = router;
