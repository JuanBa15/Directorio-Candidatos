import cors from "cors";
import express, { type ErrorRequestHandler } from "express";
import { validateName } from "@directorio/validation";

export function createApp() {
  const app = express();
  const candidates = [
    { id: 1, name: "Ana" },
    { id: 2, name: "Luis" },
  ];
  let nextId = 3;

  app.use(cors({ origin: process.env.FRONTEND_URL ?? "http://localhost:5173" }));
  app.use(express.json({ limit: "10kb" }));

  app.get("/candidates", (_req, res) => {
    res.json(candidates);
  });

  app.post("/candidates", (req, res) => {
    const name: unknown = req.body?.name;
    const error = validateName(name);
    if (typeof name !== "string" || error) {
      res.status(400).json({ error: error ?? "El nombre es obligatorio." });
      return;
    }
    const candidate = { id: nextId++, name: name.normalize("NFC").trim() };
    candidates.push(candidate);
    res.status(201).json(candidate);
  });

  const handleError: ErrorRequestHandler = (error: unknown, _req, res, next) => {
    if (res.headersSent) {
      next(error);
      return;
    }
    const type = typeof error === "object" && error !== null && "type" in error
      ? error.type
      : undefined;
    if (type === "entity.parse.failed") {
      res.status(400).json({ error: "El cuerpo JSON no es válido." });
    } else if (type === "entity.too.large") {
      res.status(413).json({ error: "La solicitud es demasiado grande." });
    } else {
      console.error(error);
      res.status(500).json({ error: "Error interno del servidor." });
    }
  };

  app.use(handleError);
  return app;
}

