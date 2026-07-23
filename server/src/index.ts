import "dotenv/config";
import express from "express";
import cors from "cors";
import prisma from "./db";
import authRoutes from "./routes/auth";

const app = express();
const PORT = 5000;

// Allow the React app (running on a different port) to talk to this server
app.use(cors());
app.use(express.json());

// Auth routes: signup, login, me
app.use("/api/auth", authRoutes);

// Simple test route so we know the server is working
app.get("/api/health", (_req, res) => {
  res.json({ message: "Server is running!" });
});

// Check that the database is connected (counts users in the User table)
app.get("/api/db-check", async (_req, res) => {
  try {
    const userCount = await prisma.user.count();
    res.json({
      message: "Database is connected!",
      userCount,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Database connection failed" });
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
