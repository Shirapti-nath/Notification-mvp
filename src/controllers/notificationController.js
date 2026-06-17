const prisma = require("../config/prisma");

const {
  sendEmail,
} = require("../services/emailService");

const createNotification = async (req, res) => {
  try {
    const {
      type,
      recipient,
      subject,
      message,
    } = req.body;

    const notification =
      await prisma.notification.create({
        data: {
          type,
          recipient,
          subject,
          message,
          status: "PENDING",
          userId: req.user.userId,
        },
      });

    try {
      if (type === "EMAIL") {
        await sendEmail(
          recipient,
          subject,
          message
        );

        await prisma.notification.update({
          where: {
            id: notification.id,
          },
          data: {
            status: "SENT",
          },
        });
      }
    } catch (emailError) {
      console.error('Email send error:', emailError);
      await prisma.notification.update({
        where: {
          id: notification.id,
        },
        data: {
          status: "FAILED",
        },
      });
    }

    const updatedNotification =
      await prisma.notification.findUnique({
        where: {
          id: notification.id,
        },
      });

    res.status(201).json(
      updatedNotification
    );
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

const getNotifications = async (
  req,
  res
) => {
  try {
    const notifications =
      await prisma.notification.findMany({
        where: {
          userId: req.user.userId,
        },
      });

    res.json(notifications);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createNotification,
  getNotifications,
};