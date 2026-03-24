export interface Category {
  id: string;
  nombre: string;
  slug: string;
  descripcion: string;
  icono?: string;
}

export interface Product {
  id: string;
  nombre: string;
  slug: string;
  categoria: string; // referenciando el slug o id de la categoría
  subcategoria?: string;
  descripcionCorta: string;
  descripcionLarga: string;
  especificaciones: string[];
  imagenes: string[];
  destacado: boolean;
  aplicacion: string;
  capacidad?: string;
  dimensiones?: string;
  disponible: boolean;
}
