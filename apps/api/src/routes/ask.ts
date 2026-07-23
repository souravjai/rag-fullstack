import { FastifyInstance } from "fastify";

import { ChatService } from "../services/chat-service";
import chalk from "chalk";

interface Dependencies {
  chatService: ChatService;
}

export async function registerChatService(
  app: FastifyInstance,
  { chatService }: Dependencies,
) {
  app.post("/ask", async (request) => {
    const { query } = request.body as { query: string };
    const answer = await chatService.ask(query);
    console.log(chalk.greenBright("Generation Compelted:"), chalk.blue(answer));
    return { answer };
  });
}
