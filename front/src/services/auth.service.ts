import api from "./axios";
import type { LoginResponse } from "../types/Auth";

export const loginService = async (
  email: string,
  password: string
): Promise<LoginResponse> => {
  const response = await api.post<LoginResponse>("/auth/login", {
    email,
    password,
  });
  
  return response.data;
};


export const registerService = async (
  fullName: string,
  email: string,
  password: string
) => {
  const response = await api.post("/auth/register", {
    fullName,
    email,
    password,
  });

  return response.data;
};

