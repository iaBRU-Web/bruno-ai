const express = require('express');
const cors = require('cors');
const axios = require('axios');
const app = express();

app.use(cors());
app.use(express.json());

app.post('/api/chat', async (req, res) => {
    try {
        const { messages } = req.body;
        const response = await axios.post("https://api.groq.com/openai/v1/chat/completions", {
            model: "llama-3.3-70b-versatile",
            messages: messages
        }, {
            // Vercel will grab the key from its settings, not from this file!
            headers: { "Authorization": `Bearer ${process.env.GROQ_API_KEY}` }
        });
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ error: "Check Vercel Environment Variables" });
    }
});

app.post('/api/generate', async (req, res) => {
    try {
        const { prompt } = req.body;
        const response = await axios.post("https://api.freepik.com/v1/ai/text-to-image", {
            prompt: prompt,
            num_images: 1
        }, {
            headers: { 
                "x-freepik-api-key": process.env.FREEPIK_KEY,
                "Content-Type": "application/json"
            }
        });
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ error: "Check Vercel Environment Variables" });
    }
});

module.exports = app;