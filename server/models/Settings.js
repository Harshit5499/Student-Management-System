
const mongoose = require("mongoose");

const settingsSchema = new mongoose.Schema(
  {
    adminName: {
      type: String,
      default: "Admin",
      trim: true
    },

    adminEmail: {
      type: String,
      default: "",
      trim: true,
      lowercase: true
    },

    adminPhone: {
      type: String,
      default: "",
      trim: true
    },

    institutionName: {
      type: String,
      default: "ABES Engineering College",
      trim: true
    },

    institutionAddress: {
      type: String,
      default: "",
      trim: true
    },

    academicYear: {
      type: String,
      default: "2026-2027"
    },

    semester: {
      type: String,
      enum: ["Odd", "Even"],
      default: "Odd"
    },

    language: {
      type: String,
      default: "English"
    },

    emailNotifications: {
      type: Boolean,
      default: true
    },

    attendanceNotifications: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Settings", settingsSchema);
