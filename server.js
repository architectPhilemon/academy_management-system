require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');

// DB connections
//const { connectPostgres } = require('./config/dbPostgres');
const {connectMongo} = require('./config/dbMongo');

// Routes
const authRoutes = require('./routes/authRoutes');
const studentRoutes = require('./routes/studentRoutes');
const teacherRoutes = require('./routes/teacherRoutes');
const courseRoutes = require('./routes/courseRoutes');
const attendanceRoutes = require('./routes/attendanceRoutes');
const assignmentRoutes = require('./routes/assignmentRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const notificationRoutes = require('./routes/notificationRoutes');

// Middleware
const { errorHandler } = require('./middlewares/errorMiddleware');

const app = express();

// Connect to databases
//connectPostgres();
connectMongo();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/teachers', teacherRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/assignments', assignmentRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/notifications', notificationRoutes);

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend is live!' });
});
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
