import jwt from "jsonwebtoken";

export const protect = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ msg: "No token" });
  }

  try {
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 🛑 FIXED: The token was created using 'id', so we must read 'decoded.id'
    req.user = { _id: decoded.id }; 

    next();
  } catch (err) {
    res.status(401).json({ msg: "Invalid token" });
  }
};