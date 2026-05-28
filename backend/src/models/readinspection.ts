import pool from "../Config/db";
import { InspectionImageCount } from "../Types/inspection.read";

export async function readInspectionRecord(): Promise<InspectionImageCount[]> {
  const result = await pool.query(`
    SELECT
    
      a.serial_no,
      a.model_no,
      COUNT(*) FILTER (
        WHERE a.axle_type = 'DDR1' AND a.axle_side = 'LEFT'
      )::int AS ddr1_left_image_count,
      COUNT(*) FILTER (
        WHERE a.axle_type = 'DDR1' AND a.axle_side = 'RIGHT'
      )::int AS ddr1_right_image_count,
      COUNT(*) FILTER (
        WHERE a.axle_type = 'DDR2' AND a.axle_side = 'NA'
      )::int AS ddr2_image_count
    FROM axles a
    LEFT JOIN axles_images ai
      ON ai.axles_id = a.id
    GROUP BY a.serial_no, a.model_no
  `);

  return result.rows as InspectionImageCount[];
}
