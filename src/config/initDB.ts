import { pool } from "./db";

const createTableQuery = `
CREATE TABLE IF NOT EXISTS users(
id SERIAL PRIMARY KEY,
name VARCHAR(100) NOT NULL,
email VARCHAR(150) UNIQUE NOT NULL,
password VARCHAR(255) NOT NULL,
role VARCHAR(25) NOT NULL CHECK (role IN ('attendee','organizer')) DEFAULT 'attendee',
created_at TIMESTAMP DEFAULT NOW(),
updated_at TIMESTAMP DEFAULT NOW())`;

export const initDatabase = async() => {
    await pool.query(createTableQuery);
    console.log("Database Table Created")
}