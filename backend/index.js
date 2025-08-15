import express from "express";
import bodyParser from "body-parser";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors()); // allow frontend to connect
app.use(bodyParser.json());

// Endpoint to talk to Ollama
app.post("/ask", async (req, res) => {
  const { prompt } = req.body;

  try {
    const ollamaRes = await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "gemma3:270m", // your model name
        prompt,
        stream: false, // disable streaming for now
      }),
    });

    const data = await ollamaRes.json();
    res.json({ response: data.response });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(5000, () => {
  console.log("✅ Backend running on http://localhost:5000");
});
