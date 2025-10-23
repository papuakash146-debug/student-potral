import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import attendanceRoutes from "./routes/attendanceRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb+srv://admin:<db_password>@clusters1.au3jaql.mongodb.net/?retryWrites=true&w=majority&appName=Clusters1", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB Atlas Connected"))
.catch((err) => console.error(err));

app.use("/api/attendance", attendanceRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
