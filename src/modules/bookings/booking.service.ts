import { pool } from "../../config/db";
import { IBooking } from "./booking.interface";

const createBooking = async (payLoad: IBooking) => {
    const { event_id, attendee_id, tickets_booked, total_price, status } = payLoad;

    const user = await pool.query(`SELECT * FROM users WHERE id=$1`, [attendee_id]);

    console.log("user from booking", user)

    if (user.rowCount === 0) {
        throw new Error("Users not exists in the database")
    };

    const event = await pool.query(`SELECT * FROM events WHERE id=$1`, [event_id]);
    console.log("event from booking", event)

    if (event.rowCount === 0) {
        throw new Error("Event not exists in the database")
    }

    const result = await pool.query(`
        INSERT INTO bookings(event_id,attendee_id,tickets_booked,total_price,status) VALUES ($1,$2,$3,$4,COALESCE($5, 'confirmed')) RETURNING *`, [event_id, attendee_id, tickets_booked, total_price, status]);

    return result

}

export const bookingService = {
    createBooking,
}