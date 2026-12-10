/**
 * Central Express error handler that translates MySQL constraint errors
 * into clear HTTP status codes and readable messages.
 */
function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  if (err && err.code) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({
        error: 'A record with this unique value already exists (duplicate entry).',
      });
    }
    if (err.code === 'ER_NO_REFERENCED_ROW_2' || err.code === 'ER_ROW_IS_REFERENCED_2') {
      return res.status(400).json({
        error: 'Invalid foreign key reference: related record does not exist.',
      });
    }
    if (err.code === 'ER_CHECK_CONSTRAINT_VIOLATED' || err.sqlState === '45000') {
      return res.status(400).json({
        error: err.sqlMessage || err.message || 'Database constraint check failed.',
      });
    }
    if (err.code === 'ECONNREFUSED' || err.code === 'ER_ACCESS_DENIED_ERROR') {
      return res.status(503).json({
        error: 'Could not connect to MySQL database. Check if MySQL 8.0 is running and .env settings are correct.',
      });
    }
  }

  const status = err.statusCode || 500;
  return res.status(status).json({
    error: err.message || 'Internal server error.',
  });
}

module.exports = { errorHandler };
