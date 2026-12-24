import { GoogleGenerativeAI } from "@google/generative-ai";
import type { ItineraryAI } from "./types";

export const geminiAdapter = (apiKey = process.env.GEMINI_API_KEY, model = process.env.GEMINI_MODEL || "gemini-2.0-flash"): ItineraryAI => ({
    name: "gemini",
    async generate(prompt) {
        if (!apiKey) throw new Error("GEMINI_API_KEY não configurada");
        const result = await new GoogleGenerativeAI(apiKey).getGenerativeModel({ model }).generateContent([prompt]);
        return result.response.text();
    },
});
