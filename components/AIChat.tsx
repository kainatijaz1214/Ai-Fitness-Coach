"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useState } from "react";

export default function AIChat() {
  const [input, setInput] = useState("");

  const {
    messages,
    sendMessage,
    stop,
    status,
  } = useChat({
    transport: new DefaultChatTransport({
      api: "/api/chat",
    }),
  });

  const isStreaming =
    status === "submitted" || status === "streaming";

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const text = input.trim();

    if (!text || isStreaming) {
      return;
    }

    sendMessage({ text });
    setInput("");
  };

  return (
    <div className="mx-auto flex min-h-[600px] w-full max-w-3xl flex-col rounded-2xl border bg-white shadow-sm">
      <div className="border-b p-5">
        <h1 className="text-2xl font-bold">
          AI Fitness Coach
        </h1>

        <p className="mt-1 text-sm text-gray-600">
          Ask me about workouts, nutrition, and your fitness goals.
        </p>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto p-5">
        {messages.length === 0 && (
          <div className="rounded-xl bg-gray-50 p-5 text-sm text-gray-600">
            <p className="font-medium text-gray-900">
              Welcome!
            </p>

            <p className="mt-2">
              Try asking:
            </p>

            <ul className="mt-2 list-disc pl-5">
              <li>Create a beginner workout for me.</li>
              <li>What should I eat after a workout?</li>
              <li>Help me plan a 3-day fitness routine.</li>
            </ul>
          </div>
        )}

        {messages.map((message) => (
          <div
            key={message.id}
            className={
              message.role === "user"
                ? "ml-auto max-w-[85%] rounded-2xl bg-black px-4 py-3 text-white"
                : "mr-auto max-w-[85%] rounded-2xl bg-gray-100 px-4 py-3 text-gray-900"
            }
          >
            <div className="mb-1 text-xs font-semibold uppercase opacity-60">
              {message.role === "user" ? "You" : "AI Coach"}
            </div>

            <div className="whitespace-pre-wrap text-sm leading-6">
              {message.parts?.map((part, index) => {
                if (part.type === "text") {
                  return (
                    <span key={index}>
                      {part.text}
                    </span>
                  );
                }

                return null;
              })}
            </div>
          </div>
        ))}

        {status === "submitted" && (
          <div className="mr-auto rounded-2xl bg-gray-100 px-4 py-3 text-sm text-gray-600">
            AI Coach is thinking...
          </div>
        )}
      </div>

      <div className="border-t p-4">
        <form
          onSubmit={handleSubmit}
          className="flex gap-2"
        >
          <input
            value={input}
            onChange={(event) =>
              setInput(event.target.value)
            }
            placeholder="Ask your AI fitness coach..."
            disabled={isStreaming}
            className="min-w-0 flex-1 rounded-xl border px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-black"
          />

          {isStreaming ? (
            <button
              type="button"
              onClick={stop}
              className="rounded-xl bg-red-600 px-5 py-3 text-sm font-medium text-white"
            >
              Stop
            </button>
          ) : (
            <button
              type="submit"
              disabled={!input.trim()}
              className="rounded-xl bg-black px-5 py-3 text-sm font-medium text-white disabled:opacity-40"
            >
              Send
            </button>
          )}
        </form>
      </div>
    </div>
  );
}