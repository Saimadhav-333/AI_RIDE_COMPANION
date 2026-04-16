import OpenAI from "openai";

export const getAISuggestion = async (data) => {
  try {
    const groq = new OpenAI({
      apiKey: process.env.GROQ_API_KEY,
      baseURL: "https://api.groq.com/openai/v1"
    });

    const prompt = `
You are an AI Ride Assistant for bikers.

Ride details:
- Distance: ${data.distance} km
- Temperature: ${data.temperature} °C
- Weather: ${data.condition}
- Fuel Needed: ${data.fuel} liters

Give a short, practical riding suggestion.
`;

    const response = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",   // ✅ WORKING MODEL
      messages: [
        { role: "system", content: "You are a smart biking assistant." },
        { role: "user", content: prompt }
      ],
      temperature: 0.7
    });

    return response.choices[0].message.content;

  } catch (error) {
    console.error("Groq AI Error:", error.message);
    return "AI suggestion unavailable";
  }
};