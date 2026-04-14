/**
 * Gemini API utility — calls gemini-flash-latest for text generation.
 * Uses the Node.js fetch API (available in Next.js runtime).
 */

interface GeminiContent {
  parts: { text: string }[];
  role: string;
}

interface GeminiResponse {
  candidates: {
    content: GeminiContent;
    finishReason: string;
  }[];
}

/**
 * Calls the Gemini Flash API and returns the generated text.
 * @param prompt - The fully-built prompt string to send.
 * @returns The generated text response from Gemini.
 */
export async function callGemini(prompt: string): Promise<string> {
  const apiKey = process.env.GEMINI_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_KEY environment variable is not set.");
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${apiKey}`;

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [{ text: prompt }],
          role: "user",
        },
      ],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 8192,
      },
    }),
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(
      `Gemini API error: ${response.status} ${response.statusText} — ${errorBody}`
    );
  }

  const data = (await response.json()) as GeminiResponse;

  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    throw new Error("Gemini returned an empty or unexpected response structure.");
  }

  return text;
}
