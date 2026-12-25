const mongoose = require("mongoose");

const resultSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true
    },

    examName: {
      type: String,
      required: true,
      trim: true
    },

    subject: {
      type: String,
      required: true,
      trim: true
    },

    marksObtained: {
      type: Number,
      required: true,
      min: 0
    },

    totalMarks: {
      type: Number,
      required: true,
      min: 1
    },

    examDate: {
      type: Date,
      required: true
    },

    remarks: {
      type: String,
      trim: true,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

// Validate marks and calculate percentage and grade.
resultSchema.pre("validate", function () {
  if (this.marksObtained > this.totalMarks) {
    this.invalidate(
      "marksObtained",
      "Obtained marks cannot exceed total marks."
    );
  }
});

resultSchema.virtual("percentage").get(function () {
  return Number(
    ((this.marksObtained / this.totalMarks) * 100).toFixed(2)
  );
});

resultSchema.virtual("grade").get(function () {
  const percentage = (this.marksObtained / this.totalMarks) * 100;

  if (percentage >= 90) return "A+";
  if (percentage >= 80) return "A";
  if (percentage >= 70) return "B";
  if (percentage >= 60) return "C";
  if (percentage >= 50) return "D";
  if (percentage >= 40) return "E";

  return "F";
});

resultSchema.set("toJSON", { virtuals: true });
resultSchema.set("toObject", { virtuals: true });

module.exports = mongoose.model("Result", resultSchema);