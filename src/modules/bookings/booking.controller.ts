import { RequestHandler } from "express";
import { bookingService } from "./booking.service";

const createBooking:RequestHandler = async(req, res) => {
    try {
        const result = await bookingService.createBooking(req.body);

        console.log('from the controler req.body',req.body)

        res.status(201).json({
            success : true,
            message : "event create successfully!!",
            data : result.rows[0]
        })
    } catch (error : any) {
        res.status(500).json({
            success : false,
            message : error?.message,
            error : error
        })
    }
}

export const bookingController = {
    createBooking,
}