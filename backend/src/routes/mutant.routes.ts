import { Router } from "express";
import { checkMutantController } from "../controllers/mutant.controller";

const router = Router();

router.post("/", checkMutantController);

export default router;
