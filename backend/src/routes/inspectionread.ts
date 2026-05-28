import { handleGetInspections } from "../Controllers/inspectionread";
import { Router } from "express";

const router = Router();

router.get("/read", handleGetInspections);

export default router;