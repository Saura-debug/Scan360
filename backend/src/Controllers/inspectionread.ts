import { getInspectionRecords } from "../Services/inspectionread";
import { Request, Response } from "express";

export async function handleGetInspections(req: Request, res: Response) {
    try {
       const records =  await getInspectionRecords();
      
        res.status(200).json(records);
    } catch (error) {
        console.error("Error fetching inspection records:", error);
        res.status(500).json({ error: "Failed to fetch inspection records"});
    }
}