const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Get all students
router.get("/", async (req, res) => {
  try {
    const [students] = await db.query("SELECT * FROM students");
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: "Error fetching students" });
  }
});

// Get one student
router.get("/:id", async (req, res) => {
  try {
    const [student] = await db.query(
      "SELECT * FROM students WHERE Student_Record_ID = ?",
      [req.params.id]
    );

    if (student.length === 0)
      return res.status(404).json({ error: "Student not found" });

    res.json(student[0]);
  } catch (error) {
    res.status(500).json({ error: "Error fetching student" });
  }
});

// Create student
router.post("/", async (req, res) => {
  try {
    const { Student_ID, Student_First_Name, Student_Last_Name, Student_Grade_Level } =
      req.body;

    if (!Student_ID || !Student_First_Name || !Student_Last_Name || !Student_Grade_Level)
      return res.status(400).json({ error: "Missing required fields" });

    const data = {
      Student_ID,
      LRN_ID: req.body.LRN_ID || null,
      Student_First_Name,
      Student_Middle_Name: req.body.Student_Middle_Name || null,
      Student_Last_Name,
      Student_Grade_Level,
      Student_Enrollment_Date: new Date(),
      Student_Email: req.body.Student_Email || null,
      Student_Password: req.body.Student_Password || null,
      Student_Gender: req.body.Student_Gender || null,
      Student_Age: req.body.Student_Age || null,
      Student_Contact: req.body.Student_Contact || null,
      Student_Home_Address: req.body.Student_Home_Address || null,
      Student_Guardian_Name: req.body.Student_Guardian_Name || null,
      Student_Guardian_Contact: req.body.Student_Guardian_Contact || null,
    };

    const [result] = await db.query("INSERT INTO students SET ?", data);

    res.status(201).json({
      message: "Student created successfully",
      student: { ...data, Student_Record_ID: result.insertId },
    });
  } catch (error) {
    console.error('Error creating student:', error);
    res.status(500).json({ error: "Error creating student" });
  }
});

// Update student
router.put("/:id", async (req, res) => {
  try {
    const allowed = [
      "Student_ID",
      "LRN_ID",
      "Student_First_Name",
      "Student_Middle_Name",
      "Student_Last_Name",
      "Student_Email",
      "Student_Grade_Level",
      "Student_Contact",
      "Student_Gender",
      "Student_Age",
      "Student_Home_Address",
      "Student_Guardian_Name",
      "Student_Guardian_Contact",
    ];

    const updateData = {};

    allowed.forEach((field) => {
      if (req.body[field] !== undefined) updateData[field] = req.body[field];
    });

    if (Object.keys(updateData).length === 0)
      return res.status(400).json({ error: "No valid fields to update" });

    await db.query("UPDATE students SET ? WHERE Student_Record_ID = ?", [
      updateData,
      req.params.id,
    ]);

    res.json({ message: "Student updated successfully" });
  } catch (error) {
    console.error('Error updating student:', error);
    res.status(500).json({ error: "Error updating student" });
  }
});

// Delete student
router.delete("/:id", async (req, res) => {
  try {
    await db.query("DELETE FROM students WHERE Student_Record_ID = ?", [
      req.params.id,
    ]);
    res.json({ message: "Student deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Error deleting student" });
  }
});

// Student Login
router.post("/login", async (req, res) => {
  try {
    const [students] = await db.query(
      "SELECT * FROM students WHERE Student_Email = ? AND Student_Password = ?",
      [req.body.email, req.body.password]
    );

    if (students.length === 0)
      return res.status(401).json({ error: "Invalid credentials" });

    const student = students[0];
    
    res.json({
      message: "Login successful",
      user: {
        id: student.Student_ID,
        recordId: student.Student_Record_ID,
        name: `${student.Student_First_Name} ${student.Student_Last_Name}`,
        fullName: `${student.Student_First_Name} ${student.Student_Last_Name}`,
        firstName: student.Student_First_Name,
        middleName: student.Student_Middle_Name,
        lastName: student.Student_Last_Name,
        email: student.Student_Email,
        grade: student.Student_Grade_Level,
        lrn: student.LRN_ID,
        phone: student.Student_Contact,
        address: student.Student_Home_Address,
        guardian: student.Student_Guardian_Name,
        guardianContact: student.Student_Guardian_Contact,
        age: student.Student_Age,
        sex: student.Student_Gender,
        type: 'student'
      },
    });
  } catch (error) {
    console.error("Student login error:", error);
    res.status(500).json({ error: "Login failed" });
  }
});

module.exports = router;