import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cookieParser from "cookie-parser";

import connectDB from "../config/db.js";

import authRoutes from "../routes/auth.route.js";
import bookRoutes from "../routes/book.route.js";
import cartRoutes from "../routes/cart.route.js";
import orderRoutes from "../routes/order.route.js";
import aiRoutes from "../routes/ai.route.js";

const app = express();
const PORT = process.env.PORT || 8000;
connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.get("/", (req, res) => {
  res.send("Bookstore api is running!");
});

app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/ai", aiRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
