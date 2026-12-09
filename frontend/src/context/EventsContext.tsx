import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { CampusEvent, Category, EventFormData } from "../types/campus-event";
import {
  createEvent,
  deleteEvent as deleteEventApi,
  getEvents,
  updateEvent as updateEventApi,
} from "../api/event-service";
import type { EventFilterParams, EventPayload } from "../api/event-service";
import { getApiErrorMessage } from "../api/client";
import { inputDateToApiDate } from "../utils/format-date";

interface EventsContextValue {
  events: CampusEvent[];
  loading: boolean;
  error: string;
  fetchEvents: (params?: EventFilterParams) => Promise<void>;
  addEvent: (data: EventFormData) => Promise<void>;
  updateEvent: (id: string, data: EventFormData) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;
}

const EventsContext = createContext<EventsContextValue | null>(null);

function toPayload(data: EventFormData): EventPayload {
  return {
    title: data.title.trim(),
    category: data.category as Category,
    date: inputDateToApiDate(data.date),
    time: data.time,
    location: data.location.trim(),
    capacity: Number(data.capacity),
    description: data.description.trim(),
    ...(data.imageUrl?.trim() ? { imageUrl: data.imageUrl.trim() } : {}),
  };
}

export function EventsProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  const fetchEvents = useCallback(async (params?: EventFilterParams) => {
    setLoading(true);
    setError("");
    try {
      const data = await getEvents(params);
      setEvents(data);
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchEvents();
  }, [fetchEvents]);

  async function addEvent(data: EventFormData) {
    const created = await createEvent(toPayload(data));
    setEvents((prev) => [...prev, created]);
  }

  async function updateEvent(id: string, data: EventFormData) {
    const updated = await updateEventApi(id, toPayload(data));
    setEvents((prev) => prev.map((e) => (e._id=== id ? updated : e)));
  }

  async function deleteEvent(id: string) {
    await deleteEventApi(id);
    setEvents((prev) => prev.filter((e) => e._id !== id));
  }

  return (
    <EventsContext.Provider
      value={{ events, loading, error, fetchEvents, addEvent, updateEvent, deleteEvent }}
    >
      {children}
    </EventsContext.Provider>
  );
}

export function useEvents() {
  const value = useContext(EventsContext);
  if (value === null) {
    throw new Error("EventsProvider yok!");
  }
  return value;
}