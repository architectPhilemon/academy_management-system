const Assignment = require('../models/Assignment');
const multer = require('multer');
const path = require('path');

// Configure file upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/assignments'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

// Create assignment
const createAssignment = async (req, res, next) => {
  try {
    const assignment = new Assignment(req.body);
    if (req.file) assignment.fileUrl = `/uploads/assignments/${req.file.filename}`;
    await assignment.save();
    res.status(201).json(assignment);
  } catch (err) { next(err); }
};

// Get all assignments
const getAssignments = async (req, res, next) => {
  try {
    const assignments = await Assignment.find().populate('courseId', 'title');
    res.json(assignments);
  } catch (err) { next(err); }
};

// Grade assignment
const gradeAssignment = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { studentId, grade } = req.body;
    const assignment = await Assignment.findById(id);
    assignment.grades.push({ studentId, grade });
    await assignment.save();
    res.json(assignment);
  } catch (err) { next(err); }
};

module.exports = { createAssignment, getAssignments, gradeAssignment, upload };