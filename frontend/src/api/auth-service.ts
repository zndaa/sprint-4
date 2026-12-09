import apiClient from "./client";
import type { User } from "../types/campus-event";

export interface AuthResponse {
  token: string;
  user: User;
}

export async function registerUser(payload: {
  name: string;
  email: string;
  password: string;
}): Promise<User> {
  const response = await apiClient.post<User>("/auth/register", payload);
  return response.data;
}

export async function loginUser(payload: {
  email: string;
  password: string;
}): Promise<AuthResponse> {
  const response = await apiClient.post<AuthResponse>("/auth/login", payload);
  return response.data;
}

export async function getCurrentUser(): Promise<User> {
  const response = await apiClient.get<User>("/auth/me");
  return response.data;
}