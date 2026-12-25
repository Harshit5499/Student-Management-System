
const express = require("express");
const router = express.Router();

const {
  getSettings,
  updateSettings
} = require("../controllers/settingsController");

// Get application settings
router.get("/", getSettings);

// Update application settings
router.put("/", updateSettings);

module.exports = router;
