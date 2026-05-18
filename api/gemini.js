// api/gemini.js
// Vercel Serverless Function — berjalan di SERVER, bukan di browser.
// GEMINI_API_KEY disimpan di Vercel Environment Variables (tanpa prefix VITE_).

import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

export default async function handler(req, res) {
  // Hanya terima POST
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { prompt, imageData, mimeType } = req.body;

  if (!prompt && !imageData) {
    return res.status(400).json({ error: "Mohon berikan prompt atau gambar." });
  }

  try {
    // Susun bagian konten
    const parts = [];
    if (imageData) {
      parts.push({ inlineData: { data: imageData, mimeType } });
    }
    if (prompt) {
      parts.push({ text: prompt });
    }

    // Set header SSE agar browser bisa baca stream
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    res.setHeader("Access-Control-Allow-Origin", "*");

    // Mulai streaming dari Gemini
    const result = await model.generateContentStream({ contents: [{ role: "user", parts }] });

    for await (const chunk of result.stream) {
      const text = chunk.text();
      if (text) {
        // Format SSE: "data: <json>\n\n"
        res.write(`data: ${JSON.stringify({ text })}\n\n`);
      }
    }

    // Tandai stream selesai
    res.write("data: [DONE]\n\n");
    res.end();
  } catch (err) {
    console.error("Gemini error:", err.message);
    // Jika stream sudah mulai, kirim error via SSE
    if (!res.headersSent) {
      res.status(500).json({ error: err.message });
    } else {
      res.write(`data: ${JSON.stringify({ error: err.message })}\n\n`);
      res.end();
    }
  }
}
