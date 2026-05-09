export interface ApiResponse<T> {
  mensaje: string;
  condicion: boolean;
  data: T | null;
}
