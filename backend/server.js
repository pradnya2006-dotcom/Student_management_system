const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Connect MySQL
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root", // Add your MySQL password if you have one
  database: "student_management",
});

db.connect((err) => {
  if (err) console.log("❌ Database connection failed:", err);
  else console.log("✅ Connected to MySQL");
});

/* ---------------- STUDENT ROUTES ---------------- */
app.get("/students", (req, res) => {
  db.query("SELECT * FROM students", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

app.post("/students", (req, res) => {
  const { roll_number, name, contact } = req.body;
  db.query(
    "INSERT INTO students (roll_number, name, contact) VALUES (?, ?, ?)",
    [roll_number, name, contact],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Student added successfully" });
    }
  );
});

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  // allow login using either email or name (username/id)
  const sql = "SELECT * FROM users WHERE (email = ? OR name = ?) AND password = ?";

  db.query(sql, [email, email, password], (err, result) => {
    if (err) return res.status(500).send(err);

    if (result.length === 0) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    res.json({
      message: "Login successful",
      user: result[0],
    });
  });
});

app.put("/students/:id", (req, res) => {
  const id = req.params.id;
  const { roll_number, name, contact } = req.body;
  db.query(
    "UPDATE students SET roll_number=?, name=?, contact=? WHERE student_id=?",
    [roll_number, name, contact, id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Student updated successfully" });
    }
  );
});

app.delete("/students/:id", (req, res) => {
  db.query("DELETE FROM students WHERE student_id=?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Student deleted successfully" });
  });
});

/* ---------------- COURSE ROUTES ---------------- */
app.get("/courses", (req, res) => {
  db.query("SELECT * FROM courses", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

/* ---------------- ASSIGNMENTS ROUTES ---------------- */
app.get("/assignments", (req, res) => {
  db.query(
    `SELECT a.assignment_id, c.course_name, a.title, a.type, a.due_date, a.max_marks
     FROM assignments a JOIN courses c ON a.course_id = c.course_id`,
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(results);
    }
  );
});

app.post("/assignments", (req, res) => {
  const { course_id, title, type, due_date, max_marks } = req.body;
  db.query(
    "INSERT INTO assignments (course_id, title, type, due_date, max_marks) VALUES (?, ?, ?, ?, ?)",
    [course_id, title, type, due_date, max_marks],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Assignment added successfully" });
    }
  );
});

/* ---------------- GRADES ROUTES ---------------- */
app.get("/grades", (req, res) => {
  db.query(
    `SELECT g.grade_id, s.name AS student, a.title AS assignment, g.score
     FROM grades g
     JOIN students s ON g.student_id = s.student_id
     JOIN assignments a ON g.assignment_id = a.assignment_id`,
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(results);
    }
  );
});

app.post("/grades", (req, res) => {
  const { student_id, assignment_id, score } = req.body;
  db.query(
    "INSERT INTO grades (student_id, assignment_id, score) VALUES (?, ?, ?)",
    [student_id, assignment_id, score],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Grade added successfully" });
    }
  );
});

/* ---------------- PROGRESS REPORTS ---------------- */
app.get("/progress_reports", (req, res) => {
  db.query(
    `SELECT pr.report_id, s.name, pr.report_date, pr.overall_percentage, pr.remarks
     FROM progress_reports pr
     JOIN students s ON pr.student_id = s.student_id`,
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(results);
    }
  );
});

app.post("/progress_reports", (req, res) => {
  const { student_id, report_date, overall_percentage, remarks } = req.body;
  db.query(
    "INSERT INTO progress_reports (student_id, report_date, overall_percentage, remarks) VALUES (?, ?, ?, ?)",
    [student_id, report_date, overall_percentage, remarks],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Progress report added successfully" });
    }
  );
});

app.listen(5000, () => console.log("🚀 Backend running on port 5000"));
