import express from "express";
import dotenv from "dotenv";
import sequelize from "./config/db.js";
import App from "./models/App.js";

dotenv.config();

const server = express();
const PORT = process.env.PORT || 7658;

server.use(express.json());

server.get("/", (req, res) => {
  res.status(200).json({
    message: "Server is running",
  });
});

server.get("/apps", async (req, res) => {
  try {
    const apps = await App.findAll();

    res.status(200).json({
      success: true,
      data: apps,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to get apps",
      error: error.message,
    });
  }
});

server.post("/apps", async (req, res) => {
  try {
    const { name, size } = req.body;

    if (!name || !size) {
      return res.status(400).json({
        success: false,
        message: "Name and size are required",
      });
    }

    const app = await App.create({
      name,
      size,
    });

    res.status(201).json({
      success: true,
      data: app,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create app",
      error: error.message,
    });
  }
});

server.listen(PORT, async () => {
  try {
    await sequelize.authenticate();

    console.log("Database connection has been established successfully.");
    console.log(`Server is running on port ${PORT}`);
  } catch (error) {
    console.error("Unable to connect to the database:", error.message);
  }
});
