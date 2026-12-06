const mongoose = require("mongoose");
const Student = require("../models/Student");

const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

const checkId = (id, res) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(400).json({ success: false, message: "Invalid student ID" });
    return false;
  }
  return true;
};

// CREATE  -> POST /api/students
exports.createStudent = asyncHandler(async (req, res) => {
  const student = await Student.create(req.body);
  res.status(201).json({ success: true, data: student });
});

// READ ALL -> GET /api/students?course=CS&page=1&limit=10
exports.getStudents = asyncHandler(async (req, res) => {
  const page = Math.max(parseInt(req.query.page) || 1, 1);
  const limit = Math.min(parseInt(req.query.limit) || 10, 100);
  const filter = {};
  if (req.query.course) filter.course = new RegExp(`^${req.query.course.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i");
  if (req.query.grade) filter.grade = req.query.grade.toUpperCase();

  const total = await Student.countDocuments(filter);
  const students = await Student.find(filter)
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit);

  res.json({ success: true, count: students.length, total, page, data: students });
});

// READ ONE -> GET /api/students/:id
exports.getStudent = asyncHandler(async (req, res) => {
  if (!checkId(req.params.id, res)) return;
  const student = await Student.findById(req.params.id);
  if (!student) return res.status(404).json({ success: false, message: "Student not found" });
  res.json({ success: true, data: student });
});

// UPDATE -> PUT /api/students/:id
exports.updateStudent = asyncHandler(async (req, res) => {
  if (!checkId(req.params.id, res)) return;
  const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!student) return res.status(404).json({ success: false, message: "Student not found" });
  res.json({ success: true, data: student });
});

// DELETE -> DELETE /api/students/:id
exports.deleteStudent = asyncHandler(async (req, res) => {
  if (!checkId(req.params.id, res)) return;
  const student = await Student.findByIdAndDelete(req.params.id);
  if (!student) return res.status(404).json({ success: false, message: "Student not found" });
  res.json({ success: true, message: "Student deleted successfully" });
});
