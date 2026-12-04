import "dotenv/config";
import express, { Express } from "express";
import cors from "cors";

const app: Express = express();
app.use(express.json());
app.use(cors());

export const PORT = process.env.PORT;

export function call() {
  console.log(`Server running in http://localhost:${PORT}`);
}

export default app;
