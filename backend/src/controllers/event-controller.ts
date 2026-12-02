import { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import { Event } from "../models/event-model";
import { todayStart } from "../utils/date";
import { AuthRequest } from "../middleware/auth";

const KORUNAN_ALANLAR = ["_id", "createdAt", "updatedAt", "__v", "owner"];

function notFound(res: Response) {
  return res.status(404).json({ error: { message: "Event not found" } });
}

export async function getEvents(req: Request, res: Response, next: NextFunction) {
  try {
    const category = typeof req.query.category === "string" ? req.query.category.trim() : "";
    const search = typeof req.query.search === "string" ? req.query.search.trim() : "";

    const filter: Record<string, unknown> = {};
    if (category) {
      filter.category = category;
    }
    if (search) {
      const guvenli = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.title = { $regex: guvenli, $options: "i" };
    }

    const events = await Event.find(filter).sort({ date: 1 });
    res.json(events);
  } catch (err) {
    next(err);
  }
}

export async function getUpcomingEvents(req: Request, res: Response, next: NextFunction) {
  try {
    const events = await Event.find({ date: { $gte: todayStart() } }).sort({
      date: 1,
      time: 1,
    });
    res.json(events);
  } catch (err) {
    next(err);
  }
}

export async function getEventById(req: Request, res: Response, next: NextFunction) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);

    const event = await Event.findById(req.params.id);
    if (!event) return notFound(res);

    res.json(event);
  } catch (err) {
    next(err);
  }
}

export async function createEvent(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const event = await Event.create({
      ...req.body,
      owner: req.user!.id,
    });
    res.status(201).json(event);
  } catch (err: any) {
    if (err?.name === "ValidationError" || err?.name === "CastError") {
      return res.status(400).json({ error: { message: err.message } });
    }
    next(err);
  }
}

export async function updateEvent(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);

    const body = req.body ?? {};
    if (Object.keys(body).length === 0) {
      return res.status(400).json({ error: { message: "Body is empty" } });
    }

    const korunan = Object.keys(body).filter((k) => KORUNAN_ALANLAR.includes(k));
    if (korunan.length > 0) {
      return res
        .status(400)
        .json({ error: { message: `${korunan.join(", ")} cannot be changed` } });
    }

    const existing = await Event.findById(req.params.id);
    if (!existing) return notFound(res);

    if (existing.owner.toString() !== req.user?.id) {
      return res.status(403).json({ error: { message: "Forbidden" } });
    }

    const event = await Event.findByIdAndUpdate(req.params.id, body, {
      returnDocument: "after",
      runValidators: true,
    });

    res.json(event);
  } catch (err: any) {
    if (err?.name === "ValidationError" || err?.name === "CastError") {
      return res.status(400).json({ error: { message: err.message } });
    }
    next(err);
  }
}

export async function deleteEvent(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);

    const existing = await Event.findById(req.params.id);
    if (!existing) return notFound(res);

    if (existing.owner.toString() !== req.user?.id) {
      return res.status(403).json({ error: { message: "Forbidden" } });
    }

    await Event.findByIdAndDelete(req.params.id);
    res.status(204).end();
  } catch (err) {
    next(err);
  }
}