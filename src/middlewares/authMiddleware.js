import jwt from "jsonwebtoken";
import config from "../config/config.js";
import User from "../models/User.js";

export const isAuth = async (req, res, next) => {
  try {

    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const token = authHeader.split(" ")[1];

    // verify token
    const decoded = jwt.verify(
      token,
      config.JWT_SECRET
    );

    // find user
    const user = await User.findById(decoded.id)
      .select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // attach user to request
    req.user = user;

    next();

  } catch (error) {

    return res.status(401).json({
      message: "Invalid token",
      error: error.message,
    });
  }
};