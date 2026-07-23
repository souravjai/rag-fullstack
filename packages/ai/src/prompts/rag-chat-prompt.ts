import { ChatPromptTemplate } from "@langchain/core/prompts";

export const ragChatPrompt = ChatPromptTemplate.fromMessages([
  [
    "system",
    `You are a helpful assistant. Use only the provided context. If the answer cannot be found, say you don't know.`,
  ],
  [
    "human",
    `Context: {context}
    Question: {question}`,
  ],
]);
