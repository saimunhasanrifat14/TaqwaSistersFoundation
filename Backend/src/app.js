const express = require("express");
const cors = require("cors");
const { GlobalErrorHandler } = require("./utilities/GlobalErrorHandler");

const app = express();
const apiVersion = process.env.BASE_URL || "/api/v1";

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok", apiVersion });
});

app.use(apiVersion, require("./routes/index"));

app.use((req, res) => {
  res.status(404).json({
    statusCode: 404,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

app.use(GlobalErrorHandler);

module.exports = app;