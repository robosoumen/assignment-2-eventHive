import { pool } from "../../config/db";
import { IBooking } from "./booking.interface";

const createBooking = async (payLoad: IBooking) => {
    const { event_id, attendee_id, tickets_booked, status } = payLoad;

    const user = await pool.query(`SELECT * FROM users WHERE id=$1`, [attendee_id]);

    if (user.rowCount === 0) {
        throw new Error("Users not exists in the database")
    };

    const event = await pool.query(`SELECT * FROM events WHERE id=$1`, [event_id]);

    if (event.rowCount === 0) {
        throw new Error("Event not exists in the database")
    }

    const total_price = event.rows[0].price * tickets_booked

    const result = await pool.query(`
        INSERT INTO bookings(event_id,attendee_id,tickets_booked,total_price,status) VALUES ($1,$2,$3,$4,COALESCE($5, 'confirmed')) RETURNING *`, [event_id, attendee_id, tickets_booked, total_price, status]);

    return result

}

const getAllBookings = async () => {
    const result = await pool.query(`
        SELECT * FROM bookings`);

    return result
}

const cancelBooking = async (id: string, payLoad: IBooking) => {
    const { status } = payLoad;
    const result = await pool.query(`
        UPDATE bookings
            SET status = COALESCE($1, status) WHERE id = $2 RETURNING *`, [status ?? null, id])
    return result
}

export const bookingService = {
    createBooking,
    getAllBookings,
    cancelBooking,
}
