import { ChatOllama } from "@langchain/ollama";
import type { LLMProvider } from "../interfaces/llm-provider";
import { BaseMessage } from "langchain";

export class OllamaLLMProvider implements LLMProvider {
  private readonly model: ChatOllama;

  constructor(model = "llama3.2") {
    this.model = new ChatOllama({ model });
  }

  async generate(messages: BaseMessage[]): Promise<string> {
    console.log("[debug] OllamaLLMProvider.generate start");

    const response = await this.model.invoke(messages);

    const result =
      typeof response.content === "string"
        ? response.content
        : response.content.map((c) => c.text).join("");

    console.log("[debug] OllamaLLMProvider.generate completed", {
      responseLength: result.length,
    });

    return result;
  }
}
