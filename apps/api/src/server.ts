import { config } from "dotenv";
import { buildApp } from "./app";
import path from "path";

config({
  path: path.resolve(import.meta.dirname, "../../../.env"),
});

const app = await buildApp();

await app.listen({
  port: 3000,
  host: "0.0.0.0",
});

console.log("Server running on http://localhost:3000");
