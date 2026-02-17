// Vercel Serverless Function — AI Color Search Proxy
// Uses Hugging Face Router v1/chat/completions endpoint

module.exports = async (req, res) => {
    // CORS headers
    res.setHeader('Access-Control-Allow-Credentials', true);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,POST');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') return res.status(200).end();
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method Not Allowed' });

    const { prompt } = req.body;
    if (!prompt) return res.status(400).json({ error: 'Prompt is required' });

    const HF_TOKEN = process.env.HF_TOKEN;
    if (!HF_TOKEN) {
        return res.status(500).json({ error: 'HF_TOKEN not configured. Add it to .env or Vercel Dashboard.' });
    }

    try {
        const systemMsg = `You are a color expert. When given any concept, object, mood, or theme, you generate exactly 8 beautiful hex color codes that represent it.
You MUST return ONLY valid JSON with no other text, no markdown fences, no explanation. Use this exact format:
{"colors":[{"hex":"#RRGGBB","name":"Color Name","rationale":"Brief reason"}]}`;

        const userMsg = `Generate 8 vibrant, aesthetically pleasing hex colors for: "${prompt}"`;

        const response = await fetch("https://router.huggingface.co/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${HF_TOKEN}`
            },
            body: JSON.stringify({
                model: "Qwen/Qwen2.5-72B-Instruct",
                messages: [
                    { role: "system", content: systemMsg },
                    { role: "user", content: userMsg }
                ],
                temperature: 0.7,
                max_tokens: 600
            })
        });

        if (!response.ok) {
            const errBody = await response.text();
            console.error("HF API Error:", response.status, errBody);
            return res.status(response.status).json({ error: `HF API ${response.status}: ${errBody}` });
        }

        const data = await response.json();
        const content = data.choices?.[0]?.message?.content?.trim();

        if (!content) {
            throw new Error("Empty response from AI");
        }

        // Extract JSON object from response (handles markdown wrapping)
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (!jsonMatch) {
            console.error("AI raw response:", content);
            throw new Error("No valid JSON found in AI response");
        }

        const parsed = JSON.parse(jsonMatch[0]);

        if (!parsed.colors || !Array.isArray(parsed.colors)) {
            throw new Error("Missing 'colors' array in response");
        }

        return res.status(200).json(parsed);

    } catch (error) {
        console.error("AI Search Proxy Error:", error.message);
        return res.status(500).json({ error: error.message });
    }
};
