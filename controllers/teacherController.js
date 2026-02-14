const pool = require('../config/dbPostgres').pool;

// Get all teachers
const getTeachers = async (req, res, next) => {
  try {
    const result = await pool.query('SELECT id, name, email, role FROM users WHERE role = $1', ['teacher']);
    res.json(result.rows);
  } catch (err) { next(err); }
};

// Get single teacher
const getTeacher = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT id, name, email, role FROM users WHERE id = $1 AND role = $2', [id, 'teacher']);
    if (!result.rows[0]) return res.status(404).json({ message: 'Teacher not found' });
    res.json(result.rows[0]);
  } catch (err) { next(err); }
};

module.exports = { getTeachers, getTeacher };