const express = require("express");
const cors = require("cors"); // 👈 add this
require("dotenv").config();
const pool = require("./db");


const app = express();

// ✅ Enable CORS (allow frontend access)
app.use(cors());

app.use(express.json());

const userRouter = require("./routes/userRouter");

app.use("/api", userRouter);

app.get("/", (req, res) => {
  res.send("Node + PostgreSQL API running");
});

const PORT = process.env.PORT || 7000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});