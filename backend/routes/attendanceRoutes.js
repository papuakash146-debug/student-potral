import express from "express";
import Attendance from "../models/Attendance.js";

const router = express.Router();

// POST - Add attendance
router.post("/", async (req, res) => {
  try {
    const { studentName, status } = req.body;
    const record = new Attendance({ studentName, status });
    await record.save();
    res.json({ message: "Attendance saved", record });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET - All attendance records
router.get("/", async (req, res) => {
  const records = await Attendance.find().sort({ dateTime: -1 });
  res.json(records);
});

export default router;
