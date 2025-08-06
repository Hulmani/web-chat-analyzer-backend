app.post("/analyze-text", async (req, res) => {
  try {
    let text =
      "Here's an analysis of the WhatsApp chat:\n\n**Tone:** The tone of the chat is casual and friendly. Both John and You use emojis to convey a lighthearted and enthusiastic tone.\n\n**Purpose:** The purpose of the chat is to plan an activity for the weekend. John initiates the conversation by asking if You are free, and You responds positively.\n\n**Language:** The language used is simple and straightforward. Both John and You use short sentences and basic vocabulary.\n\n**Format:** The chat follows a typical format for a casual conversation. John makes a suggestion, and You responds with interest.\n\n**Emojis:** The use of emojis adds a playful touch to the conversation. The 😄 and 🙌 emojis convey a sense of excitement and enthusiasm.\n\n**Implications:** The chat implies that John and You are friends or acquaintances who enjoy outdoor activities together. The fact that John suggests hiking and You agree suggests that they have a shared interest in nature and exercise.\n\nOverall, the chat is a brief and friendly exchange that sets up a potential plan for the weekend.";
    res.json({ sentiment: "Unknown", summary: text });
  } catch (error) {
    console.error("Error analyzing text:", error);
    res.status(500).json({ error: "Failed to analyze text" });
  }
});

app.post("/analyze-chat", async (req, res) => {
  try {
    const { messages } = req.body; // expect array of {sender, timestamp, text}

    if (!messages || !Array.isArray(messages)) {
      return res
        .status(400)
        .json({ error: "Missing or invalid messages array" });
    }

    const chat = messages.map((m) => `${m.sender}: ${m.text}`).join("\n");
    console.log("Received chat messages:", chat);
    // Prepare your prompt for Groq, for example:
    const prompt = `
      Analyze the sentiment and main topics of the following WhatsApp chat messages:
      ${messages
        .map((m) => `[${m.timestamp}] ${m.sender}: ${m.text}`)
        .join("\n")}

      Provide a summary with sentiment scores and key topics.
    `;

    // Call Groq's LLM API
    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama3-8b-8192", // or any Groq model you want
        messages: [
          { role: "system", content: "You are a helpful assistant." },
          { role: "user", content: `Analyze this WhatsApp chat:\n\n${chat}` },
        ],
        temperature: 0.3,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );
    const analysisText = response.data.choices[0].message.content;

    // Ensure the backend always returns JSON
    let cleanResult;
    try {
      cleanResult = JSON.parse(analysisText);
    } catch {
      cleanResult = { sentiment: "Unknown", summary: analysisText };
    }

    res.json(cleanResult); // <---- FIXED
  } catch (error) {
    console.error(
      "Error calling Groq API:",
      error.response?.data || error.message
    );
    res.status(500).json({ error: "Failed to analyze chat" });
  }
});

app.listen(port, () => {
  console.log(`Backend server running on port ${port}`);
});
