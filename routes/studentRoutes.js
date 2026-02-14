const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware');
const { getStudents, getStudent, updateStudent, deleteStudent } = require('../controllers/studentController');

router.get('/', protect(['admin', 'teacher']), getStudents);
router.get('/:id', protect(['admin', 'teacher', 'student']), getStudent);
router.put('/:id', protect(['admin']), updateStudent);
router.delete('/:id', protect(['admin']), deleteStudent);

module.exports = router;