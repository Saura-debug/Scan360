import pool from '../Config/db';
export const createUser = async (usernmae:string,email: string, passwordHash: string) => {
  
  try {const result = await pool.query(
    `INSERT INTO users (username,email, password)
     VALUES ($1, $2, $3)
     RETURNING userid, email`,
    [usernmae,email, passwordHash]
  );

  return result.rows[0];
  }
 catch (err: any) {
    console.error(" DB ERROR (createUser):", {
      message: err.message,
      code: err.code,
      position: err.position,
      query: err.query,
      detail: err.detail,
    });

    throw err; // rethrow so service/controller knows
  }
  };
export const findUserByEmail = async (email: string) => {
  const result = await pool.query(
    `SELECT * FROM users WHERE email = $1`,
    [email]
  );

  return result.rows[0];
}
