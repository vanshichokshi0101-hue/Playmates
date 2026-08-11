const express = require("express");
const router = express.Router();
const { getConnects, createConnect, updateConnectStatus } = require("../controllers/connectController");
const { protect } = require("../middleware/authMiddleware");

router.route("/")
  .get(protect, getConnects)
  .post(protect, createConnect);

router.route("/:id")
  .put(protect, updateConnectStatus);

module.exports = router;
