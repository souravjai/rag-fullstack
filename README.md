# RAG Fullstack

This project is a full-stack Retrieval-Augmented Generation (RAG) application that lets users upload PDF documents, index them, and ask questions about their contents using a local LLM.

![RAG Demo](demo.gif)

## What this app does

- Uploads and parses PDF documents
- Splits documents into chunks
- Stores embeddings in Chroma
- Retrieves relevant chunks and generates answers with Ollama
- Provides a React-based web interface and a Fastify API backend

## Tech stack

- Frontend: React + TypeScript + Vite
- Backend: Fastify + TypeScript
- Vector database: Chroma
- LLM runtime: Ollama
- Package management: pnpm
- Monorepo tooling: Turbo

## Prerequisites

Before running the project, make sure you have:

- Node.js and pnpm installed
- Docker Desktop installed and running
- Ollama installed locally
- The required Ollama models pulled:
  - `ollama pull llama3.2`
  - `ollama pull nomic-embed-text`

> The app uses `llama3.2` as the chat model and `nomic-embed-text` as the embedding model.

## Installation

1. Install dependencies:

```bash
pnpm install
```

2. Create your environment file if needed:

```bash
cp .env.schema .env
```

3. Start the Chroma vector database:

```bash
docker compose up -d
```

4. Start the development servers:

```bash
pnpm dev
```

## Running the app

Once started, the app should be available at:

- Web app: http://localhost:5173
- API: http://localhost:3000
- Chroma UI/API: http://localhost:8000

## Project structure

```text
apps/
  api/       # Fastify backend and document chat routes
  web/       # React frontend
packages/
  ai/        # RAG logic, chunking, embedding, and LLM providers
  shared/    # Shared types and domain models
```

## Typical workflow

1. Start Ollama locally
2. Pull the required models
3. Run Docker Compose for Chroma
4. Start the app with `pnpm dev`
5. Upload a PDF and ask questions about it through the web UI

## Notes

- The API expects Ollama to be reachable locally.
- The backend uses Chroma running in Docker for vector storage.
- If you want to use different models, update the provider configuration in the AI package.
