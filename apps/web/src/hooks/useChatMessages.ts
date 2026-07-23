import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import type { Msg } from "../types";
import { apiFetch } from "../api";

export function useChatMessages() {
  const [messages, setMessages] = useState<Msg[]>([]);

  const chat = useMutation({
    mutationFn: async (value: string) => {
      const data = await apiFetch<{ answer: string }>("/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query: value }),
      });

      return data.answer;
    },
    onSuccess(answer) {
      setMessages((previous) => [
        ...previous,
        { role: "assistant", content: answer },
      ]);
    },
  });

  const sendMessage = (value: string) => {
    if (!value.trim()) return;
    setMessages((previous) => [...previous, { role: "user", content: value }]);
    chat.mutate(value);
  };

  const addSystemMessage = (content: string) => {
    setMessages((previous) => [...previous, { role: "system", content }]);
  };

  return {
    messages,
    sendMessage,
    addSystemMessage,
    isPending: chat.isPending,
  };
}
