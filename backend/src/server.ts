import dotenv from "dotenv";
dotenv.config();
import app from "./app";
import pool from "./Config/db";

const PORT = 5000;
pool.connect()
  .then(() => {
    console.log("Connected to the database successfully.");
  })
  .catch((err) => {
    console.error("Database connection error:", err);
  });

app.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
});
