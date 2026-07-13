import Admin from "../models/Admin.js";
import jwt from "jsonwebtoken";

export const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const admin = await Admin.findOne({ username });
    if (!admin) {
      return res.status(400).json({ message: "Login yoki parol noto'g'ri" });
    }

    const isMatch = await admin.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: "Login yoki parol noto'g'ri" });
    }

    const token = jwt.sign(
      { id: admin._id, username: admin.username },
      process.env.JWT_SECRET || "maxfiy_kalit_123",
      { expiresIn: "30d" },
    );

    res.status(200).json({ success: true, token });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Serverda xatolik yuz berdi", error: error.message });
  }
};
