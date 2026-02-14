const sendEmail = require('../utils/email');
const sendSMS = require('../utils/sms');

// Send Email notification
const notifyEmail = async (req, res, next) => {
  try {
    const { to, subject, message } = req.body;
    await sendEmail(to, subject, message);
    res.json({ message: 'Email sent successfully' });
  } catch (err) { next(err); }
};

// Send SMS notification
const notifySMS = async (req, res, next) => {
  try {
    const { to, message } = req.body;
    await sendSMS(to, message);
    res.json({ message: 'SMS sent successfully' });
  } catch (err) { next(err); }
};

module.exports = { notifyEmail, notifySMS };