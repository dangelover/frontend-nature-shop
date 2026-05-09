import { ApiResponse } from "@/app/auth/interfaces/api-response.interface";
import { Product } from "@/app/auth/interfaces/Products.interface";
import { api } from "../api/axios";

export const listProductsByCategory = async (
  categoryId: number,
): Promise<ApiResponse<Product[]>> => {
  const res = await api.get<ApiResponse<Product[]>>(`products/${categoryId}`);
  return res.data;
};
