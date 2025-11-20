import { Request, Response } from "express";
import { isMutant } from "../services/mutant.service";

export const checkMutantController = (req: Request, res: Response) => {
  const { dna } = req.body;

  if (!dna || !Array.isArray(dna)) {
    return res.status(400).json({ message: "DNA inválido" });
  }

  const result = isMutant(dna);

  return res.json({ isMutant: result });
};
