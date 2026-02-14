const mongoose = require('mongoose');

const AssignmentSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  fileUrl: String,
  courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
  submittedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  grades: [{ studentId: mongoose.Schema.Types.ObjectId, grade: Number }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Assignment', AssignmentSchema);