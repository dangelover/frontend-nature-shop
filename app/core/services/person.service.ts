import { Person } from "@/app/(tabs)/profile/interfaces/Person.interface";
import { updatePersondto } from "@/app/DTO/updatePersonDto";
import { User } from "@/app/auth/interfaces/User.interface";
import { ApiResponse } from "@/app/auth/interfaces/api-response.interface";
import { api } from "../api/axios";

export const person = async (
  idUsuario: number,
): Promise<ApiResponse<Person>> => {
  console.log(idUsuario);
  const res = await api.get<ApiResponse<Person>>(`person/${idUsuario}`);
  console.log(res.data);

  return res.data;
};
export const updatePerson = async (
  updatePersondto: updatePersondto,
): Promise<ApiResponse<User>> => {
  const res = await api.post<ApiResponse<User>>(
    `person/update`,
    updatePersondto,
  );
  return res.data;
};
