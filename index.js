import express from "express";
import cors from "cors";
import chatRoutes from "./routes/chatRoutes.js";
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

//app.use("/api/chat", chatRoutes);
app.use('/api/chat', (req, res, next) => {
  console.log(`[${new Date().toISOString()}] /api/chat endpoint hit`);
  next(); // Pass control to next middleware or route handler
}, chatRoutes);

app.listen(port, () => console.log("Server running on port " + port));
