import { z } from "zod";

export const inspectionSchema = z.object({
  modelNo: z.string().min(1, "Model number is required"),

  serialNo: z.string().min(1, "Serial number is required"),

  axleType: z.enum(["DDR1", "DDR2"]),

  axleSide: z.enum(["LEFT", "RIGHT", "NA"]),

  images: z.array(z.string())
});