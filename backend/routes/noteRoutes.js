const express = require('express');
const { pool } = require('../config/db');
const { authenticateStudent } = require('../middleware/authMiddleware');

const router = express.Router();

function formatNote(row) {
  return {
    id: row.note_id,
    studentId: row.student_id,
    subjectId: row.subject_id || null,
    subject: row.subject_label,
    title: row.title,
    content: row.content,
    pinned: Boolean(row.is_pinned),
    updatedAt: row.updated_at,
  };
}

router.use(authenticateStudent);

// GET /api/notes
router.get('/', async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      `SELECT note_id, student_id, subject_id, subject_label, title, content,
              is_pinned, DATE_FORMAT(updated_at, '%Y-%m-%d') AS updated_at
         FROM Notes
        WHERE student_id = ?
        ORDER BY is_pinned DESC, updated_at DESC, note_id DESC`,
      [req.student.studentId]
    );

    return res.status(200).json({ notes: rows.map(formatNote) });
  } catch (err) {
    return next(err);
  }
});

// POST /api/notes
router.post('/', async (req, res, next) => {
  try {
    const { title, subject, content, pinned, subjectId } = req.body || {};
    const cleanTitle = String(title || '').trim();
    const cleanContent = String(content || '').trim();
    const cleanSubject = String(subject || 'General').trim() || 'General';
    const isPinned = Boolean(pinned);
    const today = new Date().toISOString().slice(0, 10);

    if (!cleanTitle || !cleanContent) {
      return res.status(400).json({ error: 'Note title and content are required.' });
    }

    const [result] = await pool.query(
      `INSERT INTO Notes (student_id, subject_id, subject_label, title, content, is_pinned, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [req.student.studentId, subjectId ? Number(subjectId) : null, cleanSubject, cleanTitle, cleanContent, isPinned, today]
    );

    const [rows] = await pool.query(
      `SELECT note_id, student_id, subject_id, subject_label, title, content,
              is_pinned, DATE_FORMAT(updated_at, '%Y-%m-%d') AS updated_at
         FROM Notes WHERE note_id = ?`,
      [result.insertId]
    );

    return res.status(201).json({ note: formatNote(rows[0]) });
  } catch (err) {
    return next(err);
  }
});

// PUT /api/notes/:id
router.put('/:id', async (req, res, next) => {
  try {
    const noteId = Number(req.params.id);
    if (!Number.isInteger(noteId) || noteId <= 0) {
      return res.status(400).json({ error: 'Invalid note ID.' });
    }

    const [existing] = await pool.query(
      'SELECT note_id, subject_label, title, content, is_pinned FROM Notes WHERE note_id = ? AND student_id = ?',
      [noteId, req.student.studentId]
    );
    if (existing.length === 0) {
      return res.status(404).json({ error: 'Note not found.' });
    }

    const cur = existing[0];
    const body = req.body || {};
    const nextTitle = body.title !== undefined ? String(body.title).trim() : cur.title;
    const nextContent = body.content !== undefined ? String(body.content).trim() : cur.content;
    const nextSubject = body.subject !== undefined ? String(body.subject).trim() || 'General' : cur.subject_label;
    const nextPinned = body.pinned !== undefined ? Boolean(body.pinned) : Boolean(cur.is_pinned);
    const today = new Date().toISOString().slice(0, 10);

    if (!nextTitle || !nextContent) {
      return res.status(400).json({ error: 'Note title and content cannot be empty.' });
    }

    await pool.query(
      `UPDATE Notes
          SET title = ?, subject_label = ?, content = ?, is_pinned = ?, updated_at = ?
        WHERE note_id = ? AND student_id = ?`,
      [nextTitle, nextSubject, nextContent, nextPinned, today, noteId, req.student.studentId]
    );

    const [rows] = await pool.query(
      `SELECT note_id, student_id, subject_id, subject_label, title, content,
              is_pinned, DATE_FORMAT(updated_at, '%Y-%m-%d') AS updated_at
         FROM Notes WHERE note_id = ? AND student_id = ?`,
      [noteId, req.student.studentId]
    );

    return res.status(200).json({ note: formatNote(rows[0]) });
  } catch (err) {
    return next(err);
  }
});

// PATCH /api/notes/:id/pin
router.patch('/:id/pin', async (req, res, next) => {
  try {
    const noteId = Number(req.params.id);
    if (!Number.isInteger(noteId) || noteId <= 0) {
      return res.status(400).json({ error: 'Invalid note ID.' });
    }

    const [existing] = await pool.query(
      'SELECT is_pinned FROM Notes WHERE note_id = ? AND student_id = ?',
      [noteId, req.student.studentId]
    );
    if (existing.length === 0) {
      return res.status(404).json({ error: 'Note not found.' });
    }

    const nextPinned = !Boolean(existing[0].is_pinned);
    await pool.query('UPDATE Notes SET is_pinned = ? WHERE note_id = ? AND student_id = ?', [
      nextPinned,
      noteId,
      req.student.studentId,
    ]);

    const [rows] = await pool.query(
      `SELECT note_id, student_id, subject_id, subject_label, title, content,
              is_pinned, DATE_FORMAT(updated_at, '%Y-%m-%d') AS updated_at
         FROM Notes WHERE note_id = ? AND student_id = ?`,
      [noteId, req.student.studentId]
    );

    return res.status(200).json({ note: formatNote(rows[0]) });
  } catch (err) {
    return next(err);
  }
});

// DELETE /api/notes/:id (fires trg_note_delete_log)
router.delete('/:id', async (req, res, next) => {
  try {
    const noteId = Number(req.params.id);
    if (!Number.isInteger(noteId) || noteId <= 0) {
      return res.status(400).json({ error: 'Invalid note ID.' });
    }

    const [result] = await pool.query(
      'DELETE FROM Notes WHERE note_id = ? AND student_id = ?',
      [noteId, req.student.studentId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Note not found.' });
    }

    return res.status(200).json({ message: 'Note deleted successfully.', id: noteId });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
