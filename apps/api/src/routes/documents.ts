import { FastifyInstance } from "fastify";
import chalk from "chalk";

import { DocumentIngestionService } from "../services/document-ingestion-service";
import { PdfDocumentParser } from "../services/pdf-document-parser";

interface Dependencies {
  pdfParserService: PdfDocumentParser;
  ingestionService: DocumentIngestionService;
}

export async function registerDocumentRoutes(
  app: FastifyInstance,
  { pdfParserService, ingestionService }: Dependencies,
) {
  app.post("/documents", async (req, res) => {
    const file = await req.file();

    if (!file) {
      return res.status(400).send({ message: "No file uploaded" });
    }

    const buffer = await file.toBuffer();
    console.log(
      "\n" + chalk.green("Received upload:"),
      chalk.blue(file.filename),
    );
    console.log(chalk.green("PDF Parsing initated"));
    const document = await pdfParserService.parse(
      file.filename,
      new Uint8Array(buffer),
    );

    console.log(chalk.green("PDF Parsing completed"));
    console.log(chalk.blueBright("Data ingestion start"));
    await ingestionService.ingest(document);
    console.log(chalk.greenBright("Data ingenstion success"));

    return { success: true };
  });
}
