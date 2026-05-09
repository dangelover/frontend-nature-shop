import { ApiResponse } from "@/app/auth/interfaces/api-response.interface";
import { Categories } from "@/app/auth/interfaces/categories.interface";
import { api } from "../api/axios";

export const listCategories = async (): Promise<ApiResponse<Categories[]>> => {
  const res = await api.get<ApiResponse<Categories[]>>("categories");
  return res.data;
};
