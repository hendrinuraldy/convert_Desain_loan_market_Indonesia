export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Only POST method allowed" });
    }

    const { mode, prompt } = req.body;

    if (!prompt || typeof prompt !== "string") {
        return res.status(400).json({ error: "Missing or invalid 'prompt' text." });
    }

    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!apiKey) {
        return res.status(500).json({ error: "Missing OPENROUTER_API_KEY on server." });
    }

    let systemPrompt = "";

    // 🎯 Tentukan mode analisis berdasarkan permintaan
    if (mode === "cv-scoring") {
        systemPrompt = `
Anda adalah expert ATS (Applicant Tracking System) profesional.
Analisis CV secara objektif, berikan skor dan penilaian detail format, pengalaman, dan skill.
Gunakan format JSON terstruktur dengan penjelasan tiap kategori.
`;
    } else if (mode === "hr-analysis") {
        systemPrompt = `
Kamu adalah HR Expert dan Career Consultant profesional dengan 15 tahun pengalaman.
Analisis CV secara mendalam, beri saran karier, strengths, weaknesses, dan rekomendasi profesional.
`;
    } else {
        systemPrompt = "Kamu adalah asisten AI profesional untuk analisis teks CV.";
    }

    try {
        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${apiKey}`,
                "Content-Type": "application/json",
                "HTTP-Referer": "https://smart-cv-analyzerrr.vercel.app", // sesuai domain kamu
                "X-Title": "Smart CV Analyzer"
            },
            body: JSON.stringify({
                model: "mistralai/mistral-small-3.2-24b-instruct:free",
                messages: [
                    { role: "system", content: systemPrompt },
                    { role: "user", content: prompt }
                ],
                temperature: 0.7,
                max_tokens: 4000
            })
        });

        const data = await response.json();

        if (!response.ok) {
            console.error("❌ OpenRouter error:", data);
            return res.status(response.status).json(data);
        }

        console.log("✅ OpenRouter response:", data);
        return res.status(200).json(data);
    } catch (error) {
        console.error("❌ Server error:", error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
}
