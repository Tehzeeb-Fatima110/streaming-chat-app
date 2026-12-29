import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
  type UIMessage,
} from 'ai';
import { getChatConfig } from '@/lib/ai/chat-config';

export const maxDuration = 30;

export async function POST(req: Request) {
  let body: { messages?: UIMessage[] };

  try {
    body = await req.json();
  } catch {
    return Response.json({ error: 'Request body must be valid JSON.' }, { status: 400 });
  }

  if (!Array.isArray(body.messages) || body.messages.length > 40) {
    return Response.json({ error: 'A conversation with up to 40 messages is required.' }, { status: 400 });
  }

  const { model, system } = getChatConfig();
  const result = streamText({
    model,
    system,
    messages: await convertToModelMessages(body.messages),
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  });
}
