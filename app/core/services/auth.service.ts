import { RegisterDTO } from "@/app/DTO/registroDto";
import { api } from "../api/axios";

export const registerRequest = async (data: RegisterDTO) => {
  console.log(data);
  const res = await api.post("auth/register", data);
  return res.data;
};
