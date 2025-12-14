// server/index.js
require("dotenv").config();
const express = require("express");
const path = require("path");
const cors = require("cors");
const helmet = require("helmet");

const connectDB = require("./config/db");
const feedbackRoutes = require("./routers/feedbackRoutes");

const app = express();


const allowedOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(",")
  : [];

app.use(helmet());
app.use(express.json());


app.use(
  cors({
    origin: function (origin, callback) {
      console.log( origin);

      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);



app.use("/uploads", express.static(path.join(__dirname, "uploads")));


app.use("/api/feedback", feedbackRoutes);


connectDB();

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log("✅ Allowed Origins:", allowedOrigins);
});
