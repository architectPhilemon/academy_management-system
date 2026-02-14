const Attendance = require('../models/Attendance');

// Mark attendance
const markAttendance = async (req, res, next) => {
  try {
    const { studentId, courseId, status } = req.body;
    const attendance = new Attendance({ studentId, courseId, status });
    await attendance.save();
    res.status(201).json(attendance);
  } catch (err) { next(err); }
};

// Get attendance for a student
const getStudentAttendance = async (req, res, next) => {
  try {
    const { studentId } = req.params;
    const records = await Attendance.find({ studentId }).populate('courseId', 'title');
    res.json(records);
  } catch (err) { next(err); }
};

// Get attendance for a course
const getCourseAttendance = async (req, res, next) => {
  try {
    const { courseId } = req.params;
    const records = await Attendance.find({ courseId }).populate('studentId', 'name email');
    res.json(records);
  } catch (err) { next(err); }
};

module.exports = { markAttendance, getStudentAttendance, getCourseAttendance };