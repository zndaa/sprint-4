import { Router } from "express";
import {
  createEvent,
  deleteEvent,
  getEventById,
  getEvents,
  getUpcomingEvents,
  updateEvent,
} from "../controllers/event-controller";
import { authMiddleware } from "../middleware/auth";

const router = Router();

router.get("/", getEvents);
router.get("/upcoming", getUpcomingEvents); 
router.get("/:id", getEventById);

router.post("/",authMiddleware, createEvent);
router.patch("/:id",authMiddleware, updateEvent);
router.delete("/:id",authMiddleware, deleteEvent);

export default router;