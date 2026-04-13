import express from "express";
import connectDB from "./config/db.js";
import bookRoutes from "./routes/bookRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import userRoutes from "./routes/userRoutes.js"
import cors from "cors";

const app = express();

// connect DB
connectDB();

// CORS
app.use(cors());

// middleware
app.use(express.json());
app.use("/images", express.static("public/images"))

// routes
app.use("/api/books", bookRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
  res.send("API đang chạy...");
});

// start server
app.listen(5000, () => {
  console.log("Server chạy tại http://localhost:5000");
});