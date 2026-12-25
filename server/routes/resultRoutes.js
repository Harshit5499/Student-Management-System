const express = require("express");
const router = express.Router();

const {
  addResult,
  getResults,
  updateResult,
  deleteResult
} = require("../controllers/resultController");

router.post("/", addResult);
router.get("/", getResults);
router.put("/:id", updateResult);
router.delete("/:id", deleteResult);

module.exports = router;