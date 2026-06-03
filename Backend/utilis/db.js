import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const pool = new pg.Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
  
  ssl: {
    rejectUnauthorized: false
  }
});


export const connectDB = async () => {
  try {
    const client = await pool.connect();
    console.log("Connected to the database");
    client.release();
    return pool;
  } catch (error) {
    console.error("Error connecting to the database", error);
    throw error;
  }
};

export default pool;