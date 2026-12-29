import { createGoogleGenerativeAI } from '@ai-sdk/google';

// Keep model selection and conversation behavior together on the server.
export function getChatConfig() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('Missing GEMINI_API_KEY. Add your Gemini API key to the server environment.');
  }

  const google = createGoogleGenerativeAI({ apiKey });
  const modelId = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';

  return {
    model: google(modelId),
    system: `You are a warm, concise qualification assistant for a product discovery session.
Ask one focused question at a time. Use the user's answers as context across turns.
When you have enough information, summarize the user's needs and suggest a sensible next step.
Do not claim to have performed actions outside this chat.`,
  };
}
