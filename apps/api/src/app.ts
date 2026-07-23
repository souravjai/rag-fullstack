import Fastify from "fastify";
import cors from "@fastify/cors";
import multipart from "@fastify/multipart";

import { ChromaClient } from "chromadb";

import {
  ChromaVectorStore,
  OllamaEmbeddingProvider,
  OllamaLLMProvider,
  RecursiveChunker,
} from "@rag-fullstack/ai";

import { DocumentIngestionService } from "./services/document-ingestion-service";
import { PdfDocumentParser } from "./services/pdf-document-parser";
import { registerDocumentRoutes } from "./routes/documents";
import { RetrievalService } from "./services/retrieval-service";
import { registerChatService } from "./routes/ask";
import { ChatService } from "./services/chat-service";

export async function buildApp() {
  const app = Fastify();
  await app.register(cors, {
    origin: [
      "http://localhost:5173",
      "http://localhost:4173",
      "http://127.0.0.1:5173",
      "http://127.0.0.1:4173",
    ],
  });
  await app.register(multipart);

  const embeddingProvider = new OllamaEmbeddingProvider();
  const chromaClient = new ChromaClient();
  const chunker = new RecursiveChunker();

  const vectorStore = new ChromaVectorStore(embeddingProvider, chromaClient);
  const llmProvider = new OllamaLLMProvider();

  const pdfParserService = new PdfDocumentParser();
  const ingestionService = new DocumentIngestionService(chunker, vectorStore);

  const retrievalService = new RetrievalService(vectorStore);
  const chatService = new ChatService(retrievalService, llmProvider);

  await Promise.all([
    registerDocumentRoutes(app, {
      pdfParserService,
      ingestionService,
    }),

    await registerChatService(app, {
      chatService,
    }),
  ]);

  return app;
}
