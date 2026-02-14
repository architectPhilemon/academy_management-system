const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware');
const { notifyEmail, notifySMS } = require('../controllers/notificationController');

router.post('/email', protect(['admin', 'teacher']), notifyEmail);
router.post('/sms', protect(['admin', 'teacher']), notifySMS);

module.exports = router;