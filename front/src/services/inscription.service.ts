import api from "./axios";

export const inscribeToEvent = async (eventId: number) => {
  const res = await api.post(`/inscriptions/${eventId}`);
  return res.data;
};

export const getMyInscriptions = async () => {
  const res = await api.get("/inscriptions");
  return res.data;
};

export const getMyQR = async (inscriptionId: number) => {
  const res = await api.get(`/inscriptions/qr/${inscriptionId}`);
  return res.data;
};

export const cancelInscription = async (id: number) => {
  const res = await api.delete(`/inscriptions/${id}`);
  return res.data;
};



export const getEventInscriptions = async (eventId: number) => {
  const res = await api.get(`/events/${eventId}/inscriptions`);
  return res.data;
};

export const reviewPayment = async (
  inscriptionId: number,
  status: "APPROVED" | "REJECTED"
) => {
  const res = await api.put(`/inscriptions/review/${inscriptionId}`, {
    status,
  });
  return res.data;
};
