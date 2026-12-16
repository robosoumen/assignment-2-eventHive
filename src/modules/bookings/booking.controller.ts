import { RequestHandler, Response, Request  } from "express";
import { bookingService } from "./booking.service";

const createBooking:RequestHandler = async(req, res) => {
    try {
        const result = await bookingService.createBooking(req.body);

        console.log('from the controler req.body',req.body)

        res.status(201).json({
            success : true,
            message : "Ticket Booked successfully!!",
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

const getAllBookings = async(req:Request, res:Response) => {
    try {
        const result = await bookingService.getAllBookings();

        res.status(200).json({
            success: true,
            message: "Booking Retrieved Successfully!!",
            data: result.rows
        })
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error?.message,
            error: error
        })
    }
}

const cancelBooking:RequestHandler = async(req, res) => {
    try {
        const id = req.params.id;
        console.log('from cancel booking', id);

        const result = await bookingService.cancelBooking(id as string, req.body);

        res.status(201).json({
            success : true,
            message : "Booking Canceled successfully!!",
            data : result.rows
        })

    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error?.message,
            error: error
        })
    }
}

export const bookingController = {
    createBooking,
    getAllBookings,
    cancelBooking,
}