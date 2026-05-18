// geminiServices.js
// Tidak ada API Key di sini.
// Semua request diteruskan ke /api/gemini (Vercel Serverless Function) di sisi server.

/**
 * Konversi File ke base64 string untuk dikirim ke server.
 */
async function fileToBase64(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(",")[1]);
    reader.readAsDataURL(file);
  });
}

/**
 * Parse SSE stream dari /api/gemini.
 * Yields { text() } agar kompatibel dengan pemakaian di RuliAi.jsx.
 */
async function* parseSSEStream(body) {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop(); // baris terakhir mungkin belum lengkap

    for (const line of lines) {
      if (!line.startsWith("data: ")) continue;
      const data = line.slice(6).trim();
      if (data === "[DONE]") return;

      try {
        const parsed = JSON.parse(data);
        if (parsed.error) throw new Error(parsed.error);
        if (parsed.text) {
          yield { text: () => parsed.text };
        }
      } catch (err) {
        if (err.message) throw err; // lempar error dari server
      }
    }
  }
}

/**
 * Kirim prompt/gambar ke Vercel API route (/api/gemini),
 * kembalikan stream yang bisa di-iterate di RuliAi.jsx.
 */
export async function generativeContentStream(prompt, imageFile) {
  if (!prompt && !imageFile) {
    throw new Error("Mohon berikan prompt atau gambar.");
  }

  let imageData = null;
  let mimeType = null;

  if (imageFile) {
    imageData = await fileToBase64(imageFile);
    mimeType = imageFile.type;
  }

  const response = await fetch("/api/gemini", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt, imageData, mimeType }),
  });

  if (!response.ok) {
    let errMsg = `HTTP ${response.status}`;
    try {
      const json = await response.json();
      errMsg = json.error || errMsg;
    } catch { /* abaikan */ }
    throw new Error(errMsg);
  }

  return {
    stream: parseSSEStream(response.body),
  };
}
