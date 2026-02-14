const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware');
const { createAssignment, getAssignments, gradeAssignment, upload } = require('../controllers/assignmentController');

router.post('/', protect(['teacher', 'admin']), upload.single('file'), createAssignment);
router.get('/', protect(['student', 'teacher', 'admin']), getAssignments);
router.put('/:id/grade', protect(['teacher', 'admin']), gradeAssignment);

module.exports = router;