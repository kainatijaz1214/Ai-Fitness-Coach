import {
  convertToModelMessages,
  streamText,
  type UIMessage,
} from "ai";

import {
  aiModel,
  FITNESS_SYSTEM_PROMPT,
} from "@/lib/ai";

export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    model: aiModel,
    system: FITNESS_SYSTEM_PROMPT,
    messages: await convertToModelMessages(messages),
  });

  return result.toUIMessageStreamResponse();
}