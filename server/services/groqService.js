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
  if (!config.groq.apiKey)
    return "Demo answer: separate materials before recycling, keep paper and cardboard dry, rinse containers, and take e-waste to a proper collection point. REKO can help connect you with pickup and drop-off options.";
  const response = await fetch(`${config.groq.baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${config.groq.apiKey}`,
    },
    body: JSON.stringify({
      model: config.groq.model,
      temperature: 0.2,
      max_tokens: 350,
      messages: [
        {
          role: "system",
          content: `You are Fashola, REKO's sustainability assistant. Answer only questions about recycling, waste sorting, reuse, composting, circular economy, sustainable consumption, environmental impact, recycling logistics, and REKO's documented services. If outside that scope, reply exactly: "${refusal}". Do not give medical, legal, financial, political, coding, relationship, or general life advice. Do not invent REKO prices, account data, station availability, or policies. Be concise, practical, and educational.`,
        },
        { role: "user", content: question.trim() },
      ],
    }),
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok)
    throw new Error(
      body.error?.message || `Groq request failed with HTTP ${response.status}`,
    );
  return (
    body.choices?.[0]?.message?.content ||
    "I could not generate an answer right now."
  );
}