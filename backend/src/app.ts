import express from "express";
import cors from "cors";
import mutantRoutes from "./routes/mutant.routes";

export const app = express();

// Habilitar CORS para Angular
app.use(cors({
  origin: "http://localhost:4200",
  methods: ["GET", "POST"],
  allowedHeaders: ["Content-Type"],
}));

// Habilitar JSON
app.use(express.json());

// Usar las rutas
app.use("/api/mutant", mutantRoutes);
