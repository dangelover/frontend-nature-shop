import { ApiResponse } from "@/app/auth/interfaces/api-response.interface";
import { ProductDetail } from "@/app/auth/interfaces/ProductDetail.interface";
import { Product } from "@/app/auth/interfaces/Products.interface";
import { api } from "../api/axios";

export const listProductsByCategory = async (
  categoryId: number,
): Promise<ApiResponse<Product[]>> => {
  const res = await api.get<ApiResponse<Product[]>>(`products/${categoryId}`);
  return res.data;
};

export const getProductDetail = async (
  productId: number,
): Promise<ApiResponse<ProductDetail>> => {
  const res = await api.get<ApiResponse<ProductDetail>>(
    `products/detail/${productId}`,
  );
  return res.data;
};
