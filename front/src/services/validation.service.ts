import api from "./axios";

export const validateQR = async (token: string) => {
  const res = await api.get(`/validate/${token}`);
  return res.data;
};
