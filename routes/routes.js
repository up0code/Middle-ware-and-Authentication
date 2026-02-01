const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const logger = require("../middleware/logger");

// Route with logging middleware
router.get("/log-test", logger, (req, res) => {
  res.json({ message: "Logging middleware working!" });
});

// Protected route with authentication middleware
router.get("/protected", auth, (req, res) => {
  res.json({ message: "You accessed a protected route!" });
});

module.exports = router;