import express from "express";
import cors from "cors";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;
const allowedOrigins = [
  "chrome-extension://kciobomccaenckmpdiagikgfognajefm", // your extension ID
  "http://localhost:4000", // optional: if you test in browser dev
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("CORS not allowed"));
      }
    },
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"],
  })
);

app.use(express.json());
app.use("/chat", chatRoutes);

app.listen(4000, () => console.log("Server running on port 4000"));
