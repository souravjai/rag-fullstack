import { randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";

import { PDFParse } from "pdf-parse";

import { Document } from "@rag-fullstack/shared";

export class PdfDocumentParser {
  async parse(filename: string, data: Uint8Array): Promise<Document> {
    try {
      const parser = new PDFParse(data);
      const result = await parser.getText();
      return {
        id: randomUUID(),
        title: filename,
        content: result.text,
        metadata: {
          source: filename,
          type: "PDF",
        },
      };
    } catch (err) {
      console.log(err);
      throw err;
    }
  }
}
