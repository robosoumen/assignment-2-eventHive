import express from "express"
import cors from "cors"
import authRouter from "./modules/auth/auth.routes";
import eventRouter from "./modules/events/events.routes";
import globalErrorHandler from "./middleware/globalErrorHandler";
import bookingRouter from "./modules/bookings/booking.routes";

const app = express();
app.use(cors({origin:"http://localhost:3000"}));
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.get('/',(req,res) => {
    res.send({message : "this is roor route soumen for assignment 2!!"})
})

app.use("/api/v1/auth", authRouter)
app.use("/api/v1/events", eventRouter)
app.use("/api/v1/bookings", bookingRouter)


app.use((req, res, next) => {
    const error = new Error(`Not Found - ${req.originalUrl}`);
    error.statusCode = 404;
    next(error)
})

app.use(globalErrorHandler);

export default app;