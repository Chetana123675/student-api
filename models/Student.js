const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"],
      maxlength: [50, "Name cannot exceed 50 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email"],
    },
    age: {
      type: Number,
      required: [true, "Age is required"],
      min: [16, "Age must be at least 16"],
      max: [60, "Age cannot exceed 60"],
    },
    course: {
      type: String,
      required: [true, "Course is required"],
      trim: true,
    },
    grade: {
      type: String,
      enum: { values: ["A", "B", "C", "D", "F"], message: "Grade must be A, B, C, D or F" },
      default: "C",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Student", studentSchema);
