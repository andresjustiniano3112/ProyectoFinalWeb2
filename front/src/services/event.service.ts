import api from "./axios";
import type { Event } from "../types/Event";

export const getPublicEvents = async (): Promise<Event[]> => {
  const res = await api.get<Event[]>("/public/events");
  return res.data;
};

export const getPublicEventById = async (id: number): Promise<Event> => {
  const res = await api.get<Event>(`/public/events/${id}`);
  return res.data;
};



export const createEvent = async (event: Partial<Event>) => {
  const res = await api.post("/events", event);
  return res.data;
};

export const getOrganizerEvents = async () => {
  const res = await api.get("/events");
  return res.data;
};

export const getEventReport = async (eventId: number) => {
  const res = await api.get(`/events/report/${eventId}`);
  return res.data;
};



export const getEventById = async (id: number) => {
  const res = await api.get(`/events/${id}`);
  return res.data;
};