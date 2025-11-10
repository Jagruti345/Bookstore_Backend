import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

// Middleware: Protect Route (Authentication Required)

export const protectRoute = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ 
        status: "Error", 
        message: "Unauthorized - No token provided" 
      });
    }

    const token = authHeader.split(" ")[1]; // Extract token

    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

    const user = await User.findById(decoded.userId).select("-password");

    if (!user) {
      return res.status(401).json({ 
        status: "Error", 
        message: "Unauthorized - User not found" 
      });
    }

    req.user = user; 
    next(); // Proceed to next middleware/route
  } catch (error) {
    console.error("protectRoute error:", error.message);

    return res.status(401).json({ 
      status: "Error", 
      message: "Unauthorized - Invalid Token" 
    });
  }
};


// Middleware: Admin Only Access

export const isAdmin = (req, res, next) => {
  // This middleware should run *after* protectRoute
  if (req.user?.role !== "admin") {
    return res.status(403).json({ 
      status: "Error", 
      message: "Access Denied - You do not have permission to perform this action" 
    });
  }
  next();
};