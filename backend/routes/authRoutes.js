const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { pool } = require('../config/db');
const { authenticateStudent, JWT_SECRET } = require('../middleware/authMiddleware');

const router = express.Router();

function formatStudentRow(row) {
  return {
    id: row.student_id,
    name: row.name,
    email: row.email,
    branch: row.branch,
    semester: Number(row.semester),
    rollNo: row.roll_no || '',
    goal: row.goal || '',
  };
}

function createToken(row) {
  return jwt.sign(
    { studentId: row.student_id, email: row.email },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

// POST /api/auth/register
router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password, branch, semester, rollNo, goal } = req.body || {};
    const cleanName = String(name || '').trim();
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanBranch = String(branch || 'B.Tech CSE (AI/ML)').trim();
    const semNum = Number(semester || 3);

    if (cleanName.length < 2) {
      return res.status(400).json({ error: 'Name must be at least 2 characters.' });
    }
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return res.status(400).json({ error: 'Please provide a valid college email address.' });
    }
    if (!password || String(password).length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters.' });
    }
    if (!Number.isInteger(semNum) || semNum < 1 || semNum > 8) {
      return res.status(400).json({ error: 'Semester must be between 1 and 8.' });
    }

    const [existing] = await pool.query('SELECT student_id FROM Students WHERE email = ?', [cleanEmail]);
    if (existing.length > 0) {
      return res.status(409).json({ error: 'An account with this email already exists.' });
    }

    const cleanRoll =
      String(rollNo || '').trim() || `24CSE-${Math.floor(100 + Math.random() * 899)}`;
    const cleanGoal = String(goal || 'Stay consistent with classes, labs, and projects.').trim();
    const passwordHash = await bcrypt.hash(String(password), 10);

    const [result] = await pool.query(
      `INSERT INTO Students (name, email, password_hash, branch, semester, roll_no, goal)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [cleanName, cleanEmail, passwordHash, cleanBranch, semNum, cleanRoll, cleanGoal]
    );

    const [rows] = await pool.query(
      'SELECT student_id, name, email, branch, semester, roll_no, goal FROM Students WHERE student_id = ?',
      [result.insertId]
    );

    const student = formatStudentRow(rows[0]);
    const token = createToken(rows[0]);
    return res.status(201).json({ user: student, token });
  } catch (err) {
    return next(err);
  }
});

// POST /api/auth/login
router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body || {};
    const cleanEmail = String(email || '').trim().toLowerCase();

    if (!cleanEmail || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const [rows] = await pool.query(
      'SELECT student_id, name, email, password_hash, branch, semester, roll_no, goal FROM Students WHERE email = ?',
      [cleanEmail]
    );

    if (rows.length === 0) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const userRow = rows[0];
    const isMatch = await bcrypt.compare(String(password), userRow.password_hash);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const student = formatStudentRow(userRow);
    const token = createToken(userRow);
    return res.status(200).json({ user: student, token });
  } catch (err) {
    return next(err);
  }
});

// GET /api/auth/profile (Protected)
router.get('/profile', authenticateStudent, async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      'SELECT student_id, name, email, branch, semester, roll_no, goal FROM Students WHERE student_id = ?',
      [req.student.studentId]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Student account not found.' });
    }

    return res.status(200).json({ user: formatStudentRow(rows[0]) });
  } catch (err) {
    return next(err);
  }
});

// PUT /api/auth/profile (Protected)
router.put('/profile', authenticateStudent, async (req, res, next) => {
  try {
    const { name, branch, semester, rollNo, goal } = req.body || {};
    const cleanName = String(name || '').trim();
    const cleanBranch = String(branch || 'B.Tech CSE (AI/ML)').trim();
    const semNum = Number(semester || 3);
    const cleanRoll = String(rollNo || '').trim();
    const cleanGoal = String(goal || '').trim();

    if (cleanName.length < 2) {
      return res.status(400).json({ error: 'Name must be at least 2 characters.' });
    }
    if (!cleanRoll) {
      return res.status(400).json({ error: 'Roll number is required.' });
    }
    if (!Number.isInteger(semNum) || semNum < 1 || semNum > 8) {
      return res.status(400).json({ error: 'Semester must be between 1 and 8.' });
    }

    await pool.query(
      `UPDATE Students
          SET name = ?, branch = ?, semester = ?, roll_no = ?, goal = ?
        WHERE student_id = ?`,
      [cleanName, cleanBranch, semNum, cleanRoll, cleanGoal, req.student.studentId]
    );

    const [rows] = await pool.query(
      'SELECT student_id, name, email, branch, semester, roll_no, goal FROM Students WHERE student_id = ?',
      [req.student.studentId]
    );

    return res.status(200).json({ user: formatStudentRow(rows[0]) });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
