"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";

const transport = new DefaultChatTransport({
  api: "/api/ai/chat",
});

export function useAIChat() {
  return useChat({ transport });
}
