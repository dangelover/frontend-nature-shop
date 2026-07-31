export interface ProductDetailImage {
  id: number;
  url: string;
  orden: number;
}

export interface ProductDetail {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  stock: number;
  disponible: boolean;
  idCategory: number;
  categoriaNombre: string;
  categoriaUrlImage: string;
  idVendedor: number;
  vendedorNombre: string;
  vendedorEmail: string;
  imagenPrincipalUrl: string;
  imagenes: ProductDetailImage[];
  createdAt: string;
}
