const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware');
const { createPayment, getPayments } = require('../controllers/paymentController');

router.post('/', protect(['student', 'admin']), createPayment);
router.get('/:studentId', protect(['student', 'teacher', 'admin']), getPayments);

module.exports = router;