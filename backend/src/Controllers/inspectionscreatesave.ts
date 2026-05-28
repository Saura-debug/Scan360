import { createInspectionRecord } from "../Services/inspectioncreate";
import { Request, Response } from "express";

export async function handleCreateInspection(req: Request, res: Response) {
    try {
       const result =  await createInspectionRecord(req.body);
        res.status(201).json(result);
    } catch (error) {
        console.error("Error creating inspection record:", error);
        res.status(500).json({ error: "Failed to create inspection record"});
    }
}