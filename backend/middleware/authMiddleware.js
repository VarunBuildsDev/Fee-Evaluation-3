const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'student_survival_kit_dev_jwt_secret_change_me';

/**
 * Protects private routes by verifying the Bearer JWT token in the Authorization header.
 * Attaches req.student = { studentId, email } so every query stays scoped to that student.
 */
function authenticateStudent(req, res, next) {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentication required. Please log in.' });
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    return res.status(401).json({ error: 'Authentication token missing.' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.student = {
      studentId: Number(decoded.studentId),
      email: decoded.email,
    };
    return next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired session token. Please log in again.' });
  }
}

module.exports = { authenticateStudent, JWT_SECRET };
