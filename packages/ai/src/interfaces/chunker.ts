import { Chunk, Document } from "@rag-fullstack/shared";

export interface Chunker {
  split(document: Document): Promise<Chunk[]>;
}
