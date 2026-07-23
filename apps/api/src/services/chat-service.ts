import { LLMProvider, ragChatPrompt } from "@rag-fullstack/ai";
import { RetrievalService } from "./retrieval-service";

export class ChatService {
  constructor(
    private readonly retrievalService: RetrievalService,
    private readonly llm: LLMProvider,
  ) {}

  async ask(question: string): Promise<string> {
    console.log("[debug] ChatService.ask start", { question });

    const chunks = await this.retrievalService.retrieve(question);
    console.log("[debug] ChatService.ask retrieved chunks", {
      chunkId: chunks.map((chunk) => chunk.id),
    });

    const context = chunks.map((chunk) => chunk.content).join("\n\n");
    const prompt = await ragChatPrompt.formatMessages({ context, question });
    console.log("[debug] ChatService.ask prompt prepared");

    console.log("Invoke LLM...");
    const response = await this.llm.generate(prompt);
    console.log("[debug] ChatService.ask completed");
    return response;
  }
}
