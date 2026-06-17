require("dotenv").config();

const express = require("express");

const authRoutes = require("./routes/authRoutes");

const notificationRoutes = require(
  "./routes/notificationRoutes"
);

const app = express();

// Accept URL-encoded bodies for form submissions
app.use(express.urlencoded({ extended: true }));

// Accept JSON as raw text so we can normalize smart quotes and attempt a parse
app.use(express.text({ type: ['application/json', '*/json'], limit: '1mb' }));

// Lenient JSON parser: normalize common smart quotes then parse into req.body
app.use((req, res, next) => {
  const ct = req.headers['content-type'] || '';
  if (ct.includes('application/json') && typeof req.body === 'string') {
    let text = req.body.trim();
    // Replace common smart quotes with straight quotes
    text = text.replace(/[‘’‛]/g, "'").replace(/[“”«»„]/g, '"');
    try {
      req.body = text.length ? JSON.parse(text) : {};
      return next();
    } catch (err) {
      return res.status(400).json({ message: 'Invalid JSON' });
    }
  }
  next();
});

app.use("/api/auth", authRoutes);

app.use(
  "/api/notifications",
  notificationRoutes
);

app.get("/", (req, res) => {
  res.send(
    "Notification Service API Running"
  );
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
});