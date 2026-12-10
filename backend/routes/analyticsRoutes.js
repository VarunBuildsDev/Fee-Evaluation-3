const express = require('express');
const { pool } = require('../config/db');
const { authenticateStudent } = require('../middleware/authMiddleware');

const router = express.Router();

// Public catalog endpoint: GET /api/analytics/subjects
router.get('/subjects', async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      'SELECT subject_id, subject_code, subject_name, credits, semester FROM Subjects ORDER BY semester, subject_code'
    );
    return res.status(200).json({ subjects: rows });
  } catch (err) {
    return next(err);
  }
});

router.use(authenticateStudent);

// GET /api/analytics/summary -> Uses SQL Views + Stored Functions
router.get('/summary', async (req, res, next) => {
  try {
    const sid = req.student.studentId;
    const [taskSummary] = await pool.query(
      'SELECT * FROM Student_Task_Summary WHERE student_id = ?',
      [sid]
    );
    const [studyBySubject] = await pool.query(
      'SELECT * FROM Study_Hours_Summary WHERE student_id = ?',
      [sid]
    );
    const [fnMetrics] = await pool.query(
      'SELECT fn_get_completed_task_count(?) AS completedTasks, fn_get_total_study_hours(?) AS totalStudyHours',
      [sid, sid]
    );

    return res.status(200).json({
      taskSummary: taskSummary[0] || {
        student_id: sid,
        total_tasks: 0,
        completed_tasks: 0,
        pending_tasks: 0,
      },
      studyBySubject,
      metrics: {
        completedTasks: Number(fnMetrics[0]?.completedTasks || 0),
        totalStudyHours: Number(fnMetrics[0]?.totalStudyHours || 0),
      },
    });
  } catch (err) {
    return next(err);
  }
});

// GET /api/analytics/activity-log -> Shows trigger-generated audit logs
router.get('/activity-log', async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      `SELECT log_id, entity_type, entity_id, action_type, details,
              DATE_FORMAT(logged_at, '%Y-%m-%d %H:%i:%s') AS logged_at
         FROM Activity_Log
        WHERE student_id = ?
        ORDER BY log_id DESC
        LIMIT 25`,
      [req.student.studentId]
    );
    return res.status(200).json({ logs: rows });
  } catch (err) {
    return next(err);
  }
});

// POST /api/analytics/complete-task-with-session
// Demonstrates an atomic MySQL Transaction (COMMIT on success, ROLLBACK on failure)
router.post('/complete-task-with-session', async (req, res, next) => {
  const conn = await pool.getConnection();
  try {
    const { taskId, day, subject, durationHours } = req.body || {};
    const sid = req.student.studentId;
    const hours = Number(durationHours || 1.0);

    await conn.beginTransaction();

    const [taskRows] = await conn.query(
      'SELECT task_id, subject_id, title FROM Tasks WHERE task_id = ? AND student_id = ?',
      [Number(taskId), sid]
    );

    if (taskRows.length === 0) {
      await conn.rollback();
      return res.status(404).json({ error: 'Task not found for transaction.' });
    }

    const task = taskRows[0];

    await conn.query(
      "UPDATE Tasks SET status = 'Completed' WHERE task_id = ? AND student_id = ?",
      [task.task_id, sid]
    );

    const [sessResult] = await conn.query(
      `INSERT INTO Study_Sessions
         (student_id, subject_id, subject_label, day_of_week, topic, duration_hours, duration_label, is_completed)
       VALUES (?, ?, ?, ?, ?, ?, ?, TRUE)`,
      [
        sid,
        task.subject_id || null,
        String(subject || 'General').trim(),
        day || 'Monday',
        `Completed task: ${task.title}`,
        hours,
        `${hours} hr`,
      ]
    );

    await conn.commit();

    return res.status(200).json({
      message: 'Transaction committed: Task marked Completed and Study Session logged.',
      taskId: task.task_id,
      sessionId: sessResult.insertId,
    });
  } catch (err) {
    await conn.rollback();
    return next(err);
  } finally {
    conn.release();
  }
});

module.exports = router;
