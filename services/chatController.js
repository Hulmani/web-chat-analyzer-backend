import { analyzeWithGroq } from "./groqService.js";
import { getEmbedding } from "./hfService.js";
import { saveMessages } from "./tidbService.js";

export const analyzeChat = async (req, res) => {
  try {
    console.log(`[${new Date().toISOString()}] analyzeChat called with body:`, req.body);
    const { messages } = req.body;

    // 1️⃣ Call Groq
    console.log("Received messages for analysis:", messages);
    const groqResult = await analyzeWithGroq(messages);

    // 2️⃣ Generate embeddings per message
    const enrichedMessages = [];
    for (const msg of messages) {
      const embedding = await getEmbedding(msg.text);
      //console.log(`Generated embedding for message from ${msg.sender}:`, ...msg, embedding);
      enrichedMessages.push({ ...msg, embedding });
    }

    // 3️⃣ Save everything in TiDB
    await saveMessages(enrichedMessages, groqResult);

    // 4️⃣ Send back to client
    res.json({ analysis: groqResult, messages: enrichedMessages });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};
