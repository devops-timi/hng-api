const express = require("express");

const app = express();
const PORT = 8000;

// Middleware to enforce JSON response
app.use((req, res, next) => {
  res.setHeader("Content-Type", "application/json");
  next();
});

app.get("/", (req, res) => {
  res.status(200).json({ message: "API is running" });
});

app.get("/health", (req, res) => {
  res.status(200).json({ message: "healthy" });
});

app.get("/me", (req, res) => {
  res.status(200).json({
    name: "Timilehin Obalereko",
    email: "tobalereko@gmail.com",
    github: "https://github.com/devops-timi"
  });
});

app.listen(PORT, "127.0.0.1", () => {
  console.log(`Server running on port ${PORT}`);
});