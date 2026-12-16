import { Router } from "express";
import { bookingController } from "./booking.controller";
import { authMiddleware } from "../../middleware/auth.middleware";

const bookingRouter = Router();

bookingRouter.post('/',authMiddleware.verifyToken,authMiddleware.authorizedRoles('organizer','attendee'),bookingController.createBooking)
bookingRouter.get('/',bookingController.getAllBookings)
bookingRouter.patch('/:id/cancel',bookingController.cancelBooking)

export default bookingRouter;