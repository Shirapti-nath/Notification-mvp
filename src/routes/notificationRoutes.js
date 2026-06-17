const express = require("express");

const router = express.Router();

const authMiddleware = require(
  "../middleware/authMiddleware"
);

const {
  createNotification,
  getNotifications,
} = require(
  "../controllers/notificationController"
);

router.post(
  "/",
  authMiddleware,
  createNotification
);

router.get(
  "/",
  authMiddleware,
  getNotifications
);

module.exports = router;