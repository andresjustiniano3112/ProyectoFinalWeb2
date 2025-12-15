import api from "./axios";

export const getUsers = async () => {
  const res = await api.get("/users");
  return res.data;
};

export const createUser = async (data: {
  fullName: string;
  email: string;
  password: string;
  role: string;
}) => {
  const res = await api.post("/users", data);
  return res.data;
};

export const updateUser = async (
  id: number,
  data: { fullName?: string; email?: string }
) => {
  const res = await api.put(`/users/${id}`, data);
  return res.data;
};

export const changeUserPassword = async (id: number, password: string) => {
  const res = await api.put(`/users/${id}/password`, { password });
  return res.data;
};

export const updateUserRole = async (id: number, role: string) => {
  const res = await api.put(`/users/${id}/role`, { role });
  return res.data;
};

export const deleteUser = async (id: number) => {
  const res = await api.delete(`/users/${id}`);
  return res.data;
};
