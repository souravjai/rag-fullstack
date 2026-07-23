import { VectorStore } from "@rag-fullstack/ai";
import { Chunk } from "@rag-fullstack/shared";

export class RetrievalService {
  constructor(private readonly vectorStore: VectorStore) {}

  async retrieve(query: string, limit = 2): Promise<Chunk[]> {
    return this.vectorStore.search(query, limit);
  }
}
