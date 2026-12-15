import { pool } from "../../config/db";
import { IEvents } from "./events.interface";

const createEvents = async (payLoad: IEvents) => {
    const { title, description, category, date, location, total_seats, available_seats, price, organizer_id } = payLoad;

    const user = await pool.query(`
        SELECT * FROM users WHERE id=$1`, [organizer_id]);

    if (user.rowCount === 0) {
        throw new Error("Users not exists in the database!!")
    }

    const result = await pool.query(`
        INSERT INTO events(title,description,category,date,location,total_seats,available_seats,price,organizer_id) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`, [title, description, category, date, location, total_seats, available_seats, price, organizer_id]);

    return result;

}

const getAllEvents = async (search: string) => {

    let sql = `SELECT * FROM events`;
    let params: any[] = [];

    if (search) {
        sql = `SELECT * FROM events WHERE title ILIKE $1 OR description ILIKE $1`;

        params = [`%${search}%`];
    }

    const result = await pool.query(sql, params);

    return result
}

const getSingleEvent = async (id: string) => {
    const result = await pool.query(`
        SELECT * FROM events WHERE id = $1`, [id]);

        return result;
}

const updateEvents = async (id: string, payLoad: Partial<IEvents>) => {
    const { title, description, category, date, location, total_seats, available_seats, price } = payLoad;

    const result = await pool.query(
        `UPDATE events 
            SET title = COALESCE($1, title),
            description = COALESCE($2, description),
            category = COALESCE($3,category),
            date = COALESCE($4,date),
            location = COALESCE($5,location),
            total_seats = COALESCE($6,total_seats),
            available_seats = COALESCE($7, available_seats),
            price = COALESCE($8,price) WHERE id = $9 RETURNING *`, [title ?? null, description ?? null, category ?? null, date ?? null, location ?? null, total_seats ?? null, available_seats ?? null, price ?? null, id]
    )

    return result
}

const deleteEvent = async (id: string) => {
    const result = await pool.query(`DELETE FROM events WHERE id = $1`, [id]);

    return result;
}

export const eventService = {
    createEvents,
    getAllEvents,
    updateEvents,
    deleteEvent,
    getSingleEvent,
}