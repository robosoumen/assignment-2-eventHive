import { Router } from "express";
import { eventsController } from "./events.controller";

const eventRouter = Router();

eventRouter.post("/",eventsController.createEvents)
eventRouter.get("/",eventsController.getAllBooks)
eventRouter.patch("/:id",eventsController.updateEvent)
eventRouter.delete("/:id",eventsController.deleteEvent)
eventRouter.get("/:id",eventsController.getSingleEvent)

export default eventRouter;