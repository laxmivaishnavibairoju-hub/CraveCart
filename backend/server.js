import express from "express";
import cors from "cors";
import menuRoutes from "./routes/menuRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";

const app = express();

// Allow frontend to connect to backend
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://crave-cart-henna.vercel.app",
      "https://crave-cart-git-main-laxmivaishnavibairoju-hub.vercel.app"
    ],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"]
  })
);

// Read JSON data
app.use(express.json());

// API routes
app.get("/", (req, res) => {
  res.send("CraveCart API is running 🍔");
});

app.use("/api/menu", menuRoutes);
app.use("/api/orders", orderRoutes);

// Error handling
app.use((err, req, res, next) => {
  console.error(err);

  res.status(500).json({
    message: "Something went wrong on the server."
  });
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`CraveCart API running on port ${PORT}`);
});