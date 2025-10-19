require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const path = require("path");

// Import models
const HoldingsModel = require("./model/HoldingsModel");
const PositionsModel = require("./model/PositionsModel");
const OrdersModel = require("./model/OrdersModel");

// Import auth routes
const authRoutes = require("./Routes/AuthRoute");

const PORT = process.env.PORT || 3002;
const MONGO_URI = process.env.MONGO_URL;

const app = express();

// ---------- MIDDLEWARES ----------
app.use(
  cors({
    origin: ["http://localhost:3000", "http://localhost:3001"],
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Debug middleware
app.use((req, res, next) => {
  console.log("👉 Incoming request:", req.method, req.url);
  console.log("👉 Headers:", req.headers["content-type"]);
  console.log("👉 Body:", req.body);
  next();
});

// ---------- ROUTES ----------

// Auth routes
app.use("/auth", authRoutes);

// ---------- Holdings ----------
app.get("/allHoldings", async (req, res) => {
  try {
    const allHoldings = await HoldingsModel.find({});
    if (!allHoldings || allHoldings.length === 0) {
      // Optional: return mock data if DB is empty for testing
      return res.json([
        { name: "TCS", qty: 10, avg: 3000, price: 3200, net: "+2.5%", day: "+1.2%", isLoss: false },
        { name: "Infosys", qty: 5, avg: 1500, price: 1600, net: "+3.0%", day: "-0.5%", isLoss: true }
      ]);
    }
    res.json(allHoldings);
  } catch (err) {
    console.error("Error fetching holdings:", err);
    res.status(500).json({ message: "Error fetching holdings" });
  }
});

// ---------- Positions ----------
app.get("/allPositions", async (req, res) => {
  try {
    const allPositions = await PositionsModel.find({});
    res.json(allPositions);
  } catch (err) {
    console.error("Error fetching positions:", err);
    res.status(500).json({ message: "Error fetching positions" });
  }
});

// ---------- Orders ----------
app.post("/newOrder", async (req, res) => {
  try {
    const { name, qty, price, mode } = req.body;
    if (!name || !qty || !price || !mode) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newOrder = new OrdersModel({ name, qty, price, mode });
    await newOrder.save();
    res.status(201).json({ message: "Order saved!" });
  } catch (err) {
    console.error("Error saving order:", err);
    res.status(500).json({ message: "Error saving order" });
  }
});

// ---------- Serve React frontend ----------
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/build")));
  app.get("*", (req, res) => {
    res.sendFile(path.resolve(__dirname, "../frontend/build", "index.html"));
  });
}

// ---------- Connect DB and start server ----------
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("✅ DB connected successfully");
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ DB connection failed:", err);
  });
