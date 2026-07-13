import jwt from "jsonwebtoken";

export default (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res
      .status(401)
      .json({ message: "Ruxsat berilmadi, token mavjud emas!" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "maxfiy_kalit_123",
    );
    req.admin = decoded;
    next();
  } catch (error) {
    return res
      .status(401)
      .json({ message: "Yaroqsiz yoki muddati o'tgan token!" });
  }
};
