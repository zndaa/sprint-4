import apiClient from "./client";
import type { CampusEvent, Category } from "../types/campus-event";

export interface EventPayload {
  title: string;
  category: Category;
  capacity: number;
  date: string;
  time: string;
  location: string;
  description: string;
  imageUrl?: string;
}

export interface EventFilterParams {
  search?: string;
  category?: string;
}

export async function getEvents(params?: EventFilterParams): Promise<CampusEvent[]> {
  const query: Record<string, string> = {};
  if (params?.search?.trim()) query.search = params.search.trim();
  if (params?.category?.trim()) query.category = params.category.trim();

  const response = await apiClient.get<CampusEvent[]>("/events", { params: query });
  return response.data;
}

export async function getUpcomingEvents(): Promise<CampusEvent[]> {
  const response = await apiClient.get<CampusEvent[]>("/events/upcoming");
  return response.data;
}

export async function getEventById(id: string): Promise<CampusEvent> {
  const response = await apiClient.get<CampusEvent>(`/events/${id}`);
  return response.data;
}

export async function createEvent(payload: EventPayload): Promise<CampusEvent> {
  const response = await apiClient.post<CampusEvent>("/events", payload);
  return response.data;
}

export async function updateEvent(
  id: string,
  payload: Partial<EventPayload>
): Promise<CampusEvent> {
  const response = await apiClient.patch<CampusEvent>(`/events/${id}`, payload);
  return response.data;
}

export async function deleteEvent(id: string): Promise<void> {
  await apiClient.delete(`/events/${id}`);
}