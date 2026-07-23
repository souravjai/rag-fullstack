export interface DocumentMetadata {
  source: string;
  type: "PDF";
}

export interface Document {
  id: string;
  title: string;
  content: string;
  metadata: DocumentMetadata;
}
