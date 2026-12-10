const express = require('express');
const { pool } = require('../config/db');
const { authenticateStudent } = require('../middleware/authMiddleware');

const router = express.Router();

const VALID_CATEGORIES = new Set(['Assignment', 'Test', 'Deadline', 'Personal']);
const VALID_PRIORITIES = new Set(['High', 'Medium', 'Low']);

function formatTask(row) {
  return {
    id: row.task_id,
    studentId: row.student_id,
    subjectId: row.subject_id || null,
    subjectName: row.subject_name || null,
    title: row.title,
    category: row.category,
    priority: row.priority,
    deadline: row.deadline,
    status: row.status,
    completed: row.status === 'Completed' || Boolean(row.completed),
  };
}

router.use(authenticateStudent);

// GET /api/tasks
router.get('/', async (req, res, next) => {
  try {
    const { status, category, search } = req.query;
    const conditions = ['t.student_id = ?'];
    const params = [req.student.studentId];

    if (status === 'completed') {
      conditions.push("t.status = 'Completed'");
    } else if (status === 'pending') {
      conditions.push("t.status = 'Pending'");
    }

    if (category && VALID_CATEGORIES.has(category)) {
      conditions.push('t.category = ?');
      params.push(category);
    }

    if (search && String(search).trim()) {
      conditions.push('t.title LIKE ?');
      params.push(`%${String(search).trim()}%`);
    }

    const sql = `
      SELECT t.task_id, t.student_id, t.subject_id, sb.subject_name,
             t.title, t.category, t.priority,
             DATE_FORMAT(t.deadline, '%Y-%m-%d') AS deadline,
             t.status
        FROM Tasks t
        LEFT JOIN Subjects sb ON t.subject_id = sb.subject_id
       WHERE ${conditions.join(' AND ')}
       ORDER BY t.deadline ASC, t.task_id DESC
    `;

    const [rows] = await pool.query(sql, params);
    return res.status(200).json({ tasks: rows.map(formatTask) });
  } catch (err) {
    return next(err);
  }
});

// POST /api/tasks (calls stored procedure sp_add_task)
router.post('/', async (req, res, next) => {
  try {
    const { title, category, priority, deadline, subjectId } = req.body || {};
    const cleanTitle = String(title || '').trim();
    const cleanCat = VALID_CATEGORIES.has(category) ? category : 'Assignment';
    const cleanPri = VALID_PRIORITIES.has(priority) ? priority : 'Medium';
    const cleanDeadline = String(deadline || new Date().toISOString().slice(0, 10)).slice(0, 10);
    const subjId = subjectId ? Number(subjectId) : null;

    if (!cleanTitle) {
      return res.status(400).json({ error: 'Task title is required.' });
    }

    const [resultSets] = await pool.query('CALL sp_add_task(?, ?, ?, ?, ?, ?)', [
      req.student.studentId,
      subjId,
      cleanTitle,
      cleanCat,
      cleanPri,
      cleanDeadline,
    ]);

    const createdRow = resultSets[0][0];
    return res.status(201).json({ task: formatTask(createdRow) });
  } catch (err) {
    return next(err);
  }
});

// PUT /api/tasks/:id
router.put('/:id', async (req, res, next) => {
  try {
    const taskId = Number(req.params.id);
    if (!Number.isInteger(taskId) || taskId <= 0) {
      return res.status(400).json({ error: 'Invalid task ID.' });
    }

    const [existingRows] = await pool.query(
      'SELECT task_id, title, category, priority, DATE_FORMAT(deadline, "%Y-%m-%d") AS deadline, status, subject_id FROM Tasks WHERE task_id = ? AND student_id = ?',
      [taskId, req.student.studentId]
    );
    if (existingRows.length === 0) {
      return res.status(404).json({ error: 'Task not found.' });
    }

    const cur = existingRows[0];
    const body = req.body || {};
    const nextTitle = body.title !== undefined ? String(body.title).trim() : cur.title;
    if (!nextTitle) {
      return res.status(400).json({ error: 'Task title cannot be empty.' });
    }

    const nextCategory = VALID_CATEGORIES.has(body.category) ? body.category : cur.category;
    const nextPriority = VALID_PRIORITIES.has(body.priority) ? body.priority : cur.priority;
    const nextDeadline = body.deadline ? String(body.deadline).slice(0, 10) : cur.deadline;
    const nextStatus =
      body.completed !== undefined
        ? body.completed
          ? 'Completed'
          : 'Pending'
        : body.status === 'Completed' || body.status === 'Pending'
        ? body.status
        : cur.status;
    const nextSubjectId = body.subjectId !== undefined ? (body.subjectId ? Number(body.subjectId) : null) : cur.subject_id;

    await pool.query(
      `UPDATE Tasks
          SET title = ?, category = ?, priority = ?, deadline = ?, status = ?, subject_id = ?
        WHERE task_id = ? AND student_id = ?`,
      [nextTitle, nextCategory, nextPriority, nextDeadline, nextStatus, nextSubjectId, taskId, req.student.studentId]
    );

    const [updated] = await pool.query(
      `SELECT t.task_id, t.student_id, t.subject_id, sb.subject_name,
              t.title, t.category, t.priority,
              DATE_FORMAT(t.deadline, '%Y-%m-%d') AS deadline, t.status
         FROM Tasks t
         LEFT JOIN Subjects sb ON t.subject_id = sb.subject_id
        WHERE t.task_id = ? AND t.student_id = ?`,
      [taskId, req.student.studentId]
    );

    return res.status(200).json({ task: formatTask(updated[0]) });
  } catch (err) {
    return next(err);
  }
});

// PATCH /api/tasks/:id/toggle (calls stored procedure sp_update_task_status -> fires Trigger)
router.patch('/:id/toggle', async (req, res, next) => {
  try {
    const taskId = Number(req.params.id);
    if (!Number.isInteger(taskId) || taskId <= 0) {
      return res.status(400).json({ error: 'Invalid task ID.' });
    }

    const [rows] = await pool.query(
      'SELECT status FROM Tasks WHERE task_id = ? AND student_id = ?',
      [taskId, req.student.studentId]
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Task not found.' });
    }

    const nextStatus = rows[0].status === 'Completed' ? 'Pending' : 'Completed';
    const [resultSets] = await pool.query('CALL sp_update_task_status(?, ?, ?)', [
      taskId,
      req.student.studentId,
      nextStatus,
    ]);

    return res.status(200).json({ task: formatTask(resultSets[0][0]) });
  } catch (err) {
    return next(err);
  }
});

// DELETE /api/tasks/:id
router.delete('/:id', async (req, res, next) => {
  try {
    const taskId = Number(req.params.id);
    if (!Number.isInteger(taskId) || taskId <= 0) {
      return res.status(400).json({ error: 'Invalid task ID.' });
    }

    const [result] = await pool.query(
      'DELETE FROM Tasks WHERE task_id = ? AND student_id = ?',
      [taskId, req.student.studentId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Task not found.' });
    }

    return res.status(200).json({ message: 'Task deleted successfully.', id: taskId });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
