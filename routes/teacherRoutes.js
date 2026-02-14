const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware');
const { getTeachers, getTeacher } = require('../controllers/teacherController');

router.get('/', protect(['admin']), getTeachers);
router.get('/:id', protect(['admin', 'teacher']), getTeacher);

module.exports = router;