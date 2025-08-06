import axios from "axios";

export const getEmbedding = async (text) => {
  const inputs = {
    "inputs": text,
  }
  const response = await axios.post(
    "https://router.huggingface.co/hf-inference/models/sentence-transformers/all-MiniLM-L6-v2/pipeline/feature-extraction",
    inputs,
    {
      headers: {
        Authorization: `Bearer ${process.env.HF_API_KEY}`,
        "Content-Type": "application/json"
      }
    }
  );
 // console.log(`Embedding for text "${text}":`, response.data);
  return response.data; // array of floats (embedding)
};
