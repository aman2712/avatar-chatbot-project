// Example React function making the API call
export async function fetchGeminiResponse(chatHistory) {
    console.log(import.meta.env.VITE_GEMINI_API_KEY);

    try {
        const response = await fetch(
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "X-goog-api-key": import.meta.env.VITE_GEMINI_API_KEY, // store key in .env
                },
                body: JSON.stringify({
                    systemInstruction: {
                        parts: [
                            {
                                text: "You are an AI chatbot. Limit your responses to 100 words. Be concise and to the point.",
                            },
                        ],
                    },
                    contents: chatHistory,
                }),
            }
        );

        const data = await response.json();
        return data
    } catch (error) {
        console.error("Error fetching Gemini response:", error);
    }
}
