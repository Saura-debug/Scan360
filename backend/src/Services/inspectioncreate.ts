import pool from "../Config/db";
import { InspectionInput } from "../Types/inspection.input";

export async function createInspectionRecord(data: InspectionInput){
    const client = await pool.connect();
    try{
        if((data.axleType === "DDR1") && ((data.axleSide === "LEFT") || (data.axleSide === "RIGHT")) && (data.images.length !== 3)){
            throw new Error("DDR1 axles must have exactly 3 images.");
        }
        if((data.axleType === "DDR2") && (data.axleSide === "NA") && (data.images.length !== 4)){
            throw new Error("DDR2 axles must have exactly 4 images.");
        }

        await client.query("BEGIN");
        
        const reportResult = await client.query(
            `
            INSERT INTO axles (model_no,serial_no,axle_type,axle_side)
            VALUES ($1, $2, $3, $4)
            RETURNING id
            `,
            [data.modelNo, data.serialNo, data.axleType, data.axleSide]
        );
        const axle_id = reportResult.rows[0].id;

      
      
        for (let i = 0; i < data.images.length; i++) {
      await client.query(
        `INSERT INTO axles_images (axles_id,image_path)
        VALUES ($1, $2)
        `,
        [axle_id, data.images[i]]
      );
      
    }
    console.log(data.images.length);

    await client.query("COMMIT");
    

    } catch (error) {
        await client.query("ROLLBACK");
        throw error;
    } finally {
        client.release();
    }

}