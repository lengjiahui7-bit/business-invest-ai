require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const chatRouter = require("./routes/chat");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// API routes
app.use("/api", chatRouter);

// Serve the frontend as static files (optional, for a single-command run).
const frontendPath = path.join(__dirname, "..", "frontend");
app.use(express.static(frontendPath));

app.get("/", (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

app.listen(PORT, () => {
  console.log(`Rational Stock Investment AI Chat backend running on http://localhost:${PORT}`);
});
