async function fileToBase64(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(",")[1]);
    reader.readAsDataURL(file);
  });
}

const SUPABASE_FUNCTION_URL = import.meta.env.VITE_SUPABASE_FUNCTION_URL;

export async function generativeContentStream(prompt, imageFile) {
  if (!prompt && !imageFile) {
    throw new Error("Mohon berikan prompt atau gambar.");
  }

  const parts = [];
  if (imageFile) {
    const data = await fileToBase64(imageFile);
    parts.push({ inline_data: { data, mime_type: imageFile.type } });
  }
  if (prompt) {
    parts.push({ text: prompt });
  }

  const response = await fetch(SUPABASE_FUNCTION_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ contents: [{ role: "user", parts }] }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error || `Error ${response.status}`);
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  return {
    stream: {
      [Symbol.asyncIterator]() {
        return {
          async next() {
            while (true) {
              const { done, value } = await reader.read();
              if (done) return { done: true };

              buffer += decoder.decode(value, { stream: true });
              const lines = buffer.split("\n");
              buffer = lines.pop();

              for (const line of lines) {
                if (!line.startsWith("data: ")) continue;
                const jsonStr = line.slice(6).trim();
                if (!jsonStr || jsonStr === "[DONE]") continue;
                try {
                  const parsed = JSON.parse(jsonStr);
                  const text = parsed.candidates?.[0]?.content?.parts?.[0]?.text;
                  if (text) return { done: false, value: { text: () => text } };
                } catch {
                  // skip
                }
              }
            }
          },
        };
      },
    },
  };
}