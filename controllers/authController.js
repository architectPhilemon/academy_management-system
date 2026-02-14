const User = require('../models/User');
const bcrypt = require('bcryptjs');
const sendEmail = require('../utils/email');

// Function to generate a random secure password
const generateRandomPassword = (length = 10) => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+';
  let password = '';
  for (let i = 0; i < length; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return password;
};

const register = async (req, res, next) => {
  try {
    const { name, email } = req.body;

    // Check if student already exists
    const existing = await User.findByEmail(email);
    if (existing) return res.status(400).json({ message: 'Student already exists' });

    // Generate random password
    const password = generateRandomPassword();

    // Create student with role "student"
    const user = await User.create({ name, email, password, role: 'student' });

    // Send email with login credentials
    const html = `
      <h2>Welcome to Academy</h2>
      <p>Hello <strong>${name}</strong>,</p>
      <p>You have been registered as a student at our Academy.</p>
      <p>Your login credentials:</p>
      <ul>
        <li>Email: ${email}</li>
        <li>Password: ${password}</li>
      </ul>
      <p>Please log in and change your password after your first login.</p>
    `;
    await sendEmail(email, 'Your Academy Account Credentials', html);

    // Respond to admin
    res.status(201).json({
      message: 'Student registered successfully with auto-generated password. Email sent.',
      student: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (err) {
    next(err);
  }
};

module.exports = { register };