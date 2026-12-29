require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim());

app.use(cors({
  origin: allowedOrigins,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(express.json());

// Routes
app.get("/", (req, res) => {
  res.json({
    message: "Bitdev Backend is running!",
    status: "OK",
  });
});

app.get("/config-check", (req, res) => {
  res.json({
    port: PORT,
    lnbitsUrl: process.env.LNBITS_URL,
    apiKeyConfigured: Boolean(process.env.LNBITS_API_KEY),
  });
});

const authRoutes = require("./src/routes/auth.routes");
const paymentRoutes = require("./src/routes/payment.routes");
const walletRoutes = require("./src/routes/wallet.routes");

app.use("/api/auth", authRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/wallet", walletRoutes);

// Démarrage du serveur
app.listen(PORT, "127.0.0.1", () => {
  console.log(`Backend démarré sur http://127.0.0.1:${PORT}`);
});
