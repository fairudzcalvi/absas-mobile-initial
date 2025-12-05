const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Get all grades
router.get("/", async (req, res) => {
  try {
    const [grades] = await db.query("SELECT * FROM grades");
    res.json(grades);
  } catch (error) {
    res.status(500).json({ error: "Error fetching grades" });
  }
});

// Get by student
router.get("/student/:id", async (req, res) => {
  try {
    const [grades] = await db.query(
      "SELECT * FROM grades WHERE Student_Record_ID = ?",
      [req.params.id]
    );
    res.json(grades);
  } catch (error) {
    res.status(500).json({ error: "Error fetching grades" });
  }
});

// Create or update grade
router.post("/", async (req, res) => {
  try {
    const { student_id, subject, grade, semester } = req.body;

    if (!student_id || !subject || !grade || !semester)
      return res.status(400).json({ error: "Missing fields" });

    const [existing] = await db.query(
      "SELECT Grade_ID FROM grades WHERE Student_Record_ID = ? AND subject = ? AND semester = ?",
      [student_id, subject, semester]
    );

    if (existing.length > 0) {
      await db.query("UPDATE grades SET grade = ? WHERE Grade_ID = ?", [
        grade,
        existing[0].Grade_ID,
      ]);
      return res.json({ message: "Grade updated" });
    }

    await db.query(
      "INSERT INTO grades (Student_Record_ID, subject, grade, semester) VALUES (?, ?, ?, ?)",
      [student_id, subject, grade, semester]
    );

    res.status(201).json({ message: "Grade created" });
  } catch (error) {
    res.status(500).json({ error: "Error creating grade" });
  }
});

// Update grade
router.put("/:id", async (req, res) => {
  try {
    const { subject, grade, semester } = req.body;

    await db.query(
      "UPDATE grades SET subject = ?, grade = ?, semester = ? WHERE Grade_ID = ?",
      [subject, grade, semester, req.params.id]
    );

    res.json({ message: "Grade updated" });
  } catch (error) {
    res.status(500).json({ error: "Error updating grade" });
  }
});

module.exports = router;
