import { Chunk } from "@rag-fullstack/shared";

export interface VectorStore {
  add(chunks: Chunk[]): Promise<void>;
  search(query: string, limit: number): Promise<Chunk[]>;
}
