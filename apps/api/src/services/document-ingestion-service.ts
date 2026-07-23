import { Document } from "@rag-fullstack/shared";
import { Chunker, VectorStore } from "@rag-fullstack/ai";
import chalk from "chalk";

export class DocumentIngestionService {
  constructor(
    private readonly chunker: Chunker,
    private readonly vectorStore: VectorStore,
  ) {}

  async ingest(document: Document): Promise<void> {
    console.log(
      chalk.cyan("[debug] DocumentIngestionService.ingest start:"),
      document.id,
      document.title,
    );
    console.log(chalk.yellow("[debug] Chunking parsed document"));
    const chunks = await this.chunker.split(document);
    console.log(
      chalk.green("[debug] Chunking completed."),
      `chunkCount=${chunks.length}`,
    );

    console.log(
      chalk.yellow("[debug] Adding to ChromaDB vector store"),
      `chunks=${chunks.length}`,
    );
    await this.vectorStore.add(chunks);
    console.log(
      chalk.green("[debug] Added to ChromaDB vector store"),
      `chunks=${chunks.length}`,
    );
  }
}
