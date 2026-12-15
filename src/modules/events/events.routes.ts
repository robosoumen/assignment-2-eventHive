import { Router } from "express";
import { eventsController } from "./events.controller";
import { authMiddleware } from "../../middleware/auth.middleware";

const eventRouter = Router();

eventRouter.post("/",eventsController.createEvents)
eventRouter.get("/",authMiddleware.verifyToken,authMiddleware.authorizedRoles('organizer'),eventsController.getAllBooks)
eventRouter.patch("/:id",eventsController.updateEvent)
eventRouter.delete("/:id",eventsController.deleteEvent)
eventRouter.get("/:id",eventsController.getSingleEvent)

export default eventRouter;