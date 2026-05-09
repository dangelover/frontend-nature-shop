import { ApiResponse } from "@/app/auth/interfaces/api-response.interface";
import { LoginData } from "@/app/auth/interfaces/auth.interface";
import { api } from "../api/axios";
export type UserDto = {
  email: string;
  password: string;
};
export const loginRequest = async (
  data: UserDto,
): Promise<ApiResponse<LoginData>> => {
  const res = await api.post<ApiResponse<LoginData>>("auth/login", data);
  return res.data;
};
