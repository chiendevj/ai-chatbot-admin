import { API_END_POINTS } from "../constants/end-points";
import api from "../lib/api";

export async function loginApi(email: string, password: string) {
  const response = await api.post(API_END_POINTS.AUTH.LOGIN, {
    email,
    password,
  });
  return response.data;
}

export async function meApi() {
  const response = await api.get(API_END_POINTS.AUTH.ME);
  return response.data;
}
