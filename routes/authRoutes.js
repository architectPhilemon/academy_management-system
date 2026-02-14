const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware');
const { register } = require('../controllers/authController');

// Admin registers a student
router.post('/register', protect(['admin']), register);

module.exports = router;