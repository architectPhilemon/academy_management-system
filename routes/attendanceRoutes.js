const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware');
const { markAttendance, getStudentAttendance, getCourseAttendance } = require('../controllers/attendanceController');

router.post('/', protect(['teacher', 'admin']), markAttendance);
router.get('/student/:studentId', protect(['student', 'teacher', 'admin']), getStudentAttendance);
router.get('/course/:courseId', protect(['teacher', 'admin']), getCourseAttendance);

module.exports = router;