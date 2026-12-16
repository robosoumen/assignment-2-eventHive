import { Router } from "express";
import { eventsController } from "./events.controller";
import { authMiddleware } from "../../middleware/auth.middleware";

const eventRouter = Router();

eventRouter.post("/",authMiddleware.verifyToken,authMiddleware.authorizedRoles('organizer'),eventsController.createEvents)
eventRouter.get("/",eventsController.getAllEvents)
eventRouter.get("/:id",eventsController.getSingleEvent)
eventRouter.patch("/:id",authMiddleware.verifyToken,authMiddleware.authorizedRoles('organizer'),eventsController.updateEvent)
eventRouter.delete("/:id",authMiddleware.verifyToken,authMiddleware.authorizedRoles('organizer'),eventsController.deleteEvent)


export default eventRouter;