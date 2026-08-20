import "dotenv/config";
const boolean = (value, fallback = false) =>
  value === undefined ? fallback : value.toLowerCase() === "true";
export const config = {
  port: Number(process.env.PORT || 8787),
  clientOrigin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
  gemini: {
    apiKey: process.env.GEMINI_API_KEY,
    model: process.env.GEMINI_MODEL || "gemini-2.5-flash",
  },
  wema: {
    baseUrl: process.env.WEMA_BASE_URL,
    virtualAccountPath: process.env.WEMA_VIRTUAL_ACCOUNT_PATH,
    apiToken: process.env.WEMA_API_TOKEN,
    subscriptionKey: process.env.WEMA_SUBSCRIPTION_KEY,
    channelId: process.env.WEMA_CHANNEL_ID,
    mock: boolean(process.env.WEMA_MOCK, true),
  },
};
export const missing = (values) =>
  values.filter(([, value]) => !value).map(([name]) => name);
