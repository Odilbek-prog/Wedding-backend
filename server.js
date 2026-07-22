import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import invitationRoutes from "./routes/invitationRoutes.js";
import Admin from "./models/Admin.js"; // Admin modeli qo'shildi
import dotenv from "dotenv";
dotenv.config();

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/invitations", invitationRoutes);
app.use("/uploads", express.static("uploads"));

// Parolni o'zgartirish uchun yangi maxsus API
app.post("/api/admin/change-password", async (req, res) => {
  try {
    const { newPassword } = req.body;

    if (!newPassword || newPassword.length < 5) {
      return res
        .status(400)
        .json({ message: "Parol kamida 5 ta belgidan iborat bo'lishi kerak!" });
    }

    const admin = await Admin.findOne({ username: "admin" });
    if (!admin) {
      return res
        .status(404)
        .json({ message: "Admin foydalanuvchisi topilmadi!" });
    }

    admin.password = newPassword;
    await admin.save(); // pre('save') hook bu yerda parolni avtomatik shifrlaydi

    res.status(200).json({ message: "Parol muvaffaqiyatli o'zgartirildi!" });
  } catch (error) {
    console.error("Parol o'zgartirishda xatolik:", error);
    res.status(500).json({ message: "Server xatoligi yuz berdi" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Server ${PORT}-portda muvaffaqiyatli ishga tushdi...`),
);
