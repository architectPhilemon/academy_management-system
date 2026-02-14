const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware');
const { createCourse, getCourses, getCourse, updateCourse, deleteCourse } = require('../controllers/courseController');

router.post('/', protect(['admin']), createCourse);
router.get('/', protect(['admin', 'teacher', 'student']), getCourses);
router.get('/:id', protect(['admin', 'teacher', 'student']), getCourse);
router.put('/:id', protect(['admin']), updateCourse);
router.delete('/:id', protect(['admin']), deleteCourse);

module.exports = router;