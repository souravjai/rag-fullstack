import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import type { Chunker } from "../interfaces/chunker";
import type { Document, Chunk } from "@rag-fullstack/shared";

export class RecursiveChunker implements Chunker {
  private readonly splitter: RecursiveCharacterTextSplitter;

  constructor(chunkSize: number = 1000, chunkOverlap: number = 20) {
    this.splitter = new RecursiveCharacterTextSplitter({
      chunkSize,
      chunkOverlap,
    });
  }

  async split(document: Document): Promise<Chunk[]> {
    const docs = await this.splitter.createDocuments([document.content]);

    return docs.map(
      (doc, index) =>
        ({
          id: crypto.randomUUID(),
          documentId: document.id,
          index,
          content: doc.pageContent,
        }) satisfies Chunk,
    );
  }
}
