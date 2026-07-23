import { Chunk } from "@rag-fullstack/shared";
import { ChromaClient, Collection, IncludeEnum } from "chromadb";

import { EmbeddingProvider } from "../interfaces/embedding-provider";
import { VectorStore } from "../interfaces/vector-store";
import { DEFAULT_VECTOR_LIMIT } from "../../constants";

type Metadata = Pick<Chunk, "documentId" | "index">;

export class ChromaVectorStore implements VectorStore {
  private collection?: Collection;

  constructor(
    private readonly embeddings: EmbeddingProvider,
    private readonly client: ChromaClient,
    private readonly collectionName = "documents",
  ) {}

  async add(chunks: Chunk[]): Promise<void> {
    if (chunks.length === 0) {
      console.log("[debug] ChromaVectorStore.add called with zero chunks");
      return;
    }

    console.log("[debug] ChromaVectorStore.add start", {
      chunkCount: chunks.length,
    });

    const collection = await this.getCollection();

    const embeddings = await Promise.all(
      chunks.map((chunk) => this.embeddings.embed(chunk.content)),
    );

    await collection.add({
      ids: chunks.map((chunk) => chunk.id),
      documents: chunks.map((chunk) => chunk.content),
      embeddings,
      metadatas: chunks.map(
        (chunk) =>
          ({
            documentId: chunk.documentId,
            index: chunk.index,
          }) satisfies Metadata,
      ),
    });

    console.log("[debug] ChromaVectorStore.add completed", {
      chunkCount: chunks.length,
    });
  }

  async search(query: string, limit = DEFAULT_VECTOR_LIMIT): Promise<Chunk[]> {
    console.log("[debug] ChromaVectorStore.search start");

    const collection = await this.getCollection();
    const embedding = await this.embeddings.embed(query);

    const result = await collection.query({
      queryEmbeddings: [embedding],
      nResults: limit,
      include: [IncludeEnum.documents, IncludeEnum.metadatas],
    });

    const documents = result.documents[0] ?? [];
    const metadatas = result.metadatas[0] ?? [];
    const ids = result.ids[0] ?? [];

    const chunks = documents.map((text, i) => {
      const { documentId, index } = metadatas[i] as Metadata;

      return {
        id: ids[i],
        documentId,
        index,
        content: text ?? "",
      } satisfies Chunk;
    });

    console.log("[debug] ChromaVectorStore.search completed", {
      resultCount: chunks.length,
    });

    return chunks;
  }

  private async getCollection(): Promise<Collection> {
    if (!this.collection) {
      this.collection = await this.client.getOrCreateCollection({
        name: this.collectionName,
      });
    }

    return this.collection;
  }
}
