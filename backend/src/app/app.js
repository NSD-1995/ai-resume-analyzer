require("dotenv").config();
const express = require("express");
const cors = require("cors");
const resumeRoutes = require("./../routes/resumeRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "Backend Connected",
  });
});

app.use("/api/resume", resumeRoutes);

module.exports = app;
