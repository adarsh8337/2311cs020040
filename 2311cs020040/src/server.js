import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";

import notificationRoutes from "./routes/notificationRoutes.js";
import logger from "./utils/logger.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Home Route
app.get("/", async (req, res) => {
  await logger(
    "info",
    "server",
    "AffordMed Notification API is running."
  );

  res.status(200).json({
    success: true,
    message: "AffordMed Notification API is running."
  });
});

// Notification Routes
app.use("/api/notifications", notificationRoutes);

// 404 Route
app.use(async (req, res) => {

  await logger(
    "warn",
    "server",
    `Route not found : ${req.originalUrl}`
  );

  res.status(404).json({
    success: false,
    message: "Route Not Found"
  });
});

// Global Error Handler
app.use(async (err, req, res, next) => {

  console.error(err);

  await logger(
    "error",
    "server",
    err.message
  );

  res.status(500).json({
    success: false,
    message: "Internal Server Error"
  });
});

// Start Server
app.listen(PORT, async () => {

  console.log(`Server running on port ${PORT}`);

  await logger(
    "info",
    "server",
    `Server started on port ${PORT}`
  );

});