const Result = require("../models/Result");

// Add result
const addResult = async (req, res) => {
  try {
    const result = await Result.create(req.body);

    await result.populate("student", "name studentId");

    res.status(201).json({
      success: true,
      message: "Result added successfully!",
      data: result
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Get all results
const getResults = async (req, res) => {
  try {
    const filter = {};

    if (req.query.student) {
      filter.student = req.query.student;
    }

    if (req.query.examName) {
      filter.examName = req.query.examName;
    }

    const results = await Result.find(filter)
      .populate("student", "name studentId department course")
      .sort({ examDate: -1 });

    res.json({
      success: true,
      count: results.length,
      data: results
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update result
const updateResult = async (req, res) => {
  try {
    const result = await Result.findById(req.params.id);

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Result not found."
      });
    }

    Object.assign(result, req.body);
    await result.save();
    await result.populate("student", "name studentId");

    res.json({
      success: true,
      message: "Result updated successfully!",
      data: result
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Delete result
const deleteResult = async (req, res) => {
  try {
    const result = await Result.findByIdAndDelete(req.params.id);

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Result not found."
      });
    }

    res.json({
      success: true,
      message: "Result deleted successfully!"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  addResult,
  getResults,
  updateResult,
  deleteResult
};