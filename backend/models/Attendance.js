import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema({
  studentName: { type: String, required: true },
  status: { type: String, enum: ["Present", "Absent"], required: true },
  dateTime: { type: Date, default: Date.now },
});

export default mongoose.model("Attendance", attendanceSchema);
