import { readInspectionRecord } from "../models/readinspection";

export async function getInspectionRecords() {
  try {
    
    return await readInspectionRecord();
  } catch (error) {
    console.error("Error fetching inspection records:", error);
    throw new Error("Failed to fetch inspection records");
  }
}
