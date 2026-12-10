const express = require('express');
const { pool } = require('../config/db');
const { authenticateStudent } = require('../middleware/authMiddleware');

const router = express.Router();

const VALID_DAYS = new Set(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']);

function parseDurationHours(durationInput) {
  if (typeof durationInput === 'number' && durationInput > 0) {
    return Math.min(Math.max(Number(durationInput.toFixed(2)), 0.25), 16);
  }
  const str = String(durationInput || '1 hr').trim().toLowerCase();
  const numMatch = str.match(/(\d+(\.\d+)?)/);
  if (!numMatch) return 1.0;
  let val = parseFloat(numMatch[1]);
  if (str.includes('min')) {
    val = val / 60;
  }
  return Math.min(Math.max(Number(val.toFixed(2)), 0.25), 16);
}

function formatSession(row) {
  return {
    id: row.session_id,
    studentId: row.student_id,
    subjectId: row.subject_id || null,
    day: row.day_of_week,
    subject: row.subject_label,
    topic: row.topic,
    durationHours: Number(row.duration_hours),
    duration: row.duration_label,
    done: Boolean(row.is_completed),
  };
}

router.use(authenticateStudent);

// GET /api/study-sessions
router.get('/', async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      `SELECT session_id, student_id, subject_id, subject_label, day_of_week,
              topic, duration_hours, duration_label, is_completed
         FROM Study_Sessions
        WHERE student_id = ?
        ORDER BY FIELD(day_of_week, 'Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'), session_id DESC`,
      [req.student.studentId]
    );

    return res.status(200).json({ studySessions: rows.map(formatSession) });
  } catch (err) {
    return next(err);
  }
});

// POST /api/study-sessions
router.post('/', async (req, res, next) => {
  try {
    const { day, subject, topic, duration, subjectId, done } = req.body || {};
    const cleanSubject = String(subject || '').trim();
    const cleanTopic = String(topic || '').trim();
    const cleanDay = VALID_DAYS.has(day) ? day : 'Monday';
    const cleanDurationLabel = String(duration || '1 hr').trim() || '1 hr';
    const hours = parseDurationHours(duration);

    if (!cleanSubject || !cleanTopic) {
      return res.status(400).json({ error: 'Subject and topic are required for a study session.' });
    }

    const [result] = await pool.query(
      `INSERT INTO Study_Sessions
         (student_id, subject_id, subject_label, day_of_week, topic, duration_hours, duration_label, is_completed)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [req.student.studentId, subjectId ? Number(subjectId) : null, cleanSubject, cleanDay, cleanTopic, hours, cleanDurationLabel, Boolean(done)]
    );

    const [rows] = await pool.query(
      `SELECT session_id, student_id, subject_id, subject_label, day_of_week,
              topic, duration_hours, duration_label, is_completed
         FROM Study_Sessions WHERE session_id = ?`,
      [result.insertId]
    );

    return res.status(201).json({ studySession: formatSession(rows[0]) });
  } catch (err) {
    return next(err);
  }
});

// PUT /api/study-sessions/:id
router.put('/:id', async (req, res, next) => {
  try {
    const sessionId = Number(req.params.id);
    if (!Number.isInteger(sessionId) || sessionId <= 0) {
      return res.status(400).json({ error: 'Invalid study session ID.' });
    }

    const [existing] = await pool.query(
      'SELECT * FROM Study_Sessions WHERE session_id = ? AND student_id = ?',
      [sessionId, req.student.studentId]
    );
    if (existing.length === 0) {
      return res.status(404).json({ error: 'Study session not found.' });
    }

    const cur = existing[0];
    const body = req.body || {};
    const nextDay = VALID_DAYS.has(body.day) ? body.day : cur.day_of_week;
    const nextSubject = body.subject !== undefined ? String(body.subject).trim() : cur.subject_label;
    const nextTopic = body.topic !== undefined ? String(body.topic).trim() : cur.topic;
    const nextLabel = body.duration !== undefined ? String(body.duration).trim() || cur.duration_label : cur.duration_label;
    const nextHours = body.duration !== undefined ? parseDurationHours(body.duration) : Number(cur.duration_hours);
    const nextDone = body.done !== undefined ? Boolean(body.done) : Boolean(cur.is_completed);

    if (!nextSubject || !nextTopic) {
      return res.status(400).json({ error: 'Subject and topic cannot be empty.' });
    }

    await pool.query(
      `UPDATE Study_Sessions
          SET day_of_week = ?, subject_label = ?, topic = ?, duration_hours = ?, duration_label = ?, is_completed = ?
        WHERE session_id = ? AND student_id = ?`,
      [nextDay, nextSubject, nextTopic, nextHours, nextLabel, nextDone, sessionId, req.student.studentId]
    );

    const [rows] = await pool.query(
      `SELECT session_id, student_id, subject_id, subject_label, day_of_week,
              topic, duration_hours, duration_label, is_completed
         FROM Study_Sessions WHERE session_id = ? AND student_id = ?`,
      [sessionId, req.student.studentId]
    );

    return res.status(200).json({ studySession: formatSession(rows[0]) });
  } catch (err) {
    return next(err);
  }
});

// PATCH /api/study-sessions/:id/toggle
router.patch('/:id/toggle', async (req, res, next) => {
  try {
    const sessionId = Number(req.params.id);
    if (!Number.isInteger(sessionId) || sessionId <= 0) {
      return res.status(400).json({ error: 'Invalid study session ID.' });
    }

    const [existing] = await pool.query(
      'SELECT is_completed FROM Study_Sessions WHERE session_id = ? AND student_id = ?',
      [sessionId, req.student.studentId]
    );
    if (existing.length === 0) {
      return res.status(404).json({ error: 'Study session not found.' });
    }

    const nextDone = !Boolean(existing[0].is_completed);
    await pool.query('UPDATE Study_Sessions SET is_completed = ? WHERE session_id = ? AND student_id = ?', [
      nextDone,
      sessionId,
      req.student.studentId,
    ]);

    const [rows] = await pool.query(
      `SELECT session_id, student_id, subject_id, subject_label, day_of_week,
              topic, duration_hours, duration_label, is_completed
         FROM Study_Sessions WHERE session_id = ? AND student_id = ?`,
      [sessionId, req.student.studentId]
    );

    return res.status(200).json({ studySession: formatSession(rows[0]) });
  } catch (err) {
    return next(err);
  }
});

// DELETE /api/study-sessions/:id
router.delete('/:id', async (req, res, next) => {
  try {
    const sessionId = Number(req.params.id);
    if (!Number.isInteger(sessionId) || sessionId <= 0) {
      return res.status(400).json({ error: 'Invalid study session ID.' });
    }

    const [result] = await pool.query(
      'DELETE FROM Study_Sessions WHERE session_id = ? AND student_id = ?',
      [sessionId, req.student.studentId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Study session not found.' });
    }

    return res.status(200).json({ message: 'Study session deleted successfully.', id: sessionId });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
