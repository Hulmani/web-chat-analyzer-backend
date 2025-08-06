import express from "express";
import { analyzeChat } from "../services/chatController.js";

const router = express.Router();

//router.post("/analyze", analyzeChat);
router.post('/analyze', (req, res, next) => {
  console.log(`[${new Date().toISOString()}] /api/chat/analyze endpoint hit`);
  // Your analyzeChat handler code here
  next();
},analyzeChat);

export default router;
