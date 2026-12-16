import { Router } from "express";
import { bookingController } from "./booking.controller";

const bookingRouter = Router();

bookingRouter.post('/',bookingController.createBooking)
bookingRouter.get('/',bookingController.getAllBookings)
bookingRouter.patch('/:id/cancel',bookingController.cancelBooking)

export default bookingRouter;