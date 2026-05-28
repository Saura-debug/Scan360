
import { handleCreateInspection } from "../Controllers/inspectionscreatesave";
import { Router } from "express";

const router = Router();

router.post("/create", handleCreateInspection);

export default router;