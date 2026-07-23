import { OllamaEmbeddings } from "@langchain/ollama";
import type { EmbeddingProvider } from "../interfaces/embedding-provider";

export class OllamaEmbeddingProvider implements EmbeddingProvider {
  private readonly embeddings: OllamaEmbeddings;

  constructor(model = "nomic-embed-text") {
    this.embeddings = new OllamaEmbeddings({ model });
  }

  async embed(text: string): Promise<number[]> {
    const embedding = await this.embeddings.embedQuery(text);

    return embedding;
  }
}
