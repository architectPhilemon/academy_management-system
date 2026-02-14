const pool = require('../config/dbPostgres').pool;

// Get all students
const getStudents = async (req, res, next) => {
  try {
    const result = await pool.query('SELECT id, name, email, role FROM users WHERE role = $1', ['student']);
    res.json(result.rows);
  } catch (err) { next(err); }
};

// Get single student by ID
const getStudent = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT id, name, email, role FROM users WHERE id = $1 AND role = $2', [id, 'student']);
    if (!result.rows[0]) return res.status(404).json({ message: 'Student not found' });
    res.json(result.rows[0]);
  } catch (err) { next(err); }
};

// Update student
const updateStudent = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, email } = req.body;
    const result = await pool.query(
      'UPDATE users SET name = $1, email = $2 WHERE id = $3 AND role = $4 RETURNING id, name, email, role',
      [name, email, id, 'student']
    );
    res.json(result.rows[0]);
  } catch (err) { next(err); }
};

// Delete student
const deleteStudent = async (req, res, next) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM users WHERE id = $1 AND role = $2', [id, 'student']);
    res.json({ message: 'Student deleted successfully' });
  } catch (err) { next(err); }
};

module.exports = { getStudents, getStudent, updateStudent, deleteStudent };