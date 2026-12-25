const Attendance = require("../models/Attendance");

// Add attendance
const addAttendance = async (req, res) => {
  try {
    const { student, date, status, remarks } = req.body;

    const attendance = await Attendance.create({
      student,
      date,
      status,
      remarks
    });

    await attendance.populate("student", "name studentId");

    res.status(201).json({
      success: true,
      message: "Attendance marked successfully!",
      data: attendance
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Attendance already marked for this student on this date."
      });
    }

    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Get all attendance records
const getAttendance = async (req, res) => {
  try {
    const filter = {};

    if (req.query.date) {
      const start = new Date(`${req.query.date}T00:00:00.000Z`);
      const end = new Date(`${req.query.date}T23:59:59.999Z`);

      filter.date = { $gte: start, $lte: end };
    }

    if (req.query.status) {
      filter.status = req.query.status;
    }

    const records = await Attendance.find(filter)
      .populate("student", "name studentId department course")
      .sort({ date: -1 });

    res.status(200).json({
      success: true,
      count: records.length,
      data: records
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update attendance
const updateAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    ).populate("student", "name studentId");

    if (!attendance) {
      return res.status(404).json({
        success: false,
        message: "Attendance record not found."
      });
    }

    res.json({
      success: true,
      message: "Attendance updated successfully!",
      data: attendance
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Delete attendance
const deleteAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.findByIdAndDelete(req.params.id);

    if (!attendance) {
      return res.status(404).json({
        success: false,
        message: "Attendance record not found."
      });
    }

    res.json({
      success: true,
      message: "Attendance deleted successfully!"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  addAttendance,
  getAttendance,
  updateAttendance,
  deleteAttendance
};