import axios from "axios";

export const analyzeWithGroq = async (messages) => {
  const response = await axios.post(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      model: "llama3-8b-8192",
      messages: [
        { role: "system", content: "Analyze sentiment and summary" },
        { role: "user", content: JSON.stringify(messages) }
      ]
    },
    { headers: { Authorization: `Bearer ${process.env.GROQ_API_KEY}` } }
  );
  //console.log("Groq analysis result:", response.data);
  return response.data.choices[0].message.content;
};
