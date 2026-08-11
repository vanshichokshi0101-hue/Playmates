const express = require("express");
const router = express.Router();
const { getThreads, createOrUpdateThread } = require("../controllers/threadController");
const { protect } = require("../middleware/authMiddleware");

router.route("/")
  .get(getThreads)
  .post(createOrUpdateThread);

module.exports = router;
