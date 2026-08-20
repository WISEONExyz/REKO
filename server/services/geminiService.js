import { GoogleGenAI } from "@google/genai";
import { config } from "../config.js";
const refusal =
  "I can only help with sustainability, recycling, reuse, waste sorting, and REKO recycling services.";
const topicWords =
  /recycl|sustainab|waste|scrap|reuse|reus|compost|plastic|metal|paper|e-waste|electronic|circular economy|drop station|pickup|carbon|landfill|pollution|environment|material|sorting|collection|packag/i;
export async function answerSustainabilityQuestion(question) {
  if (
    typeof question !== "string" ||
    question.trim().length < 3 ||
    !topicWords.test(question)
  )
    return refusal;
  if (!config.gemini.apiKey)
    throw new Error("GEMINI_API_KEY is not configured.");
  const ai = new GoogleGenAI({ apiKey: config.gemini.apiKey });
  const result = await ai.models.generateContent({
    model: config.gemini.model,
    contents: question.trim(),
    config: {
      temperature: 0.2,
      maxOutputTokens: 350,
      systemInstruction: `You are Reko Sustainability Assistant. Answer only questions about recycling, waste sorting, reuse, composting, circular economy, sustainable consumption, environmental impact, recycling logistics, and REKO's documented services. If outside that scope, reply exactly: "${refusal}". Do not give medical, legal, financial, political, coding, relationship, or general life advice. Do not invent REKO prices, account data, station availability, or policies. Be concise, practical, and educational.`,
    },
  });
  return result.text || "I could not generate an answer right now.";
}
