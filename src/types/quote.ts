export interface Lead {
  id: string;
  nombre: string;
  razonSocial?: string;
  provincia: string;
  localidad: string;
  whatsapp: string;
  productoId: string;
  productoNombre: string;
  fecha: string;
  estado: 'nuevo' | 'contactado' | 'finalizado';
}

export type Provincia = 'La Pampa' | 'Río Negro' | 'Neuquén' | 'Otra provincia';

export const PROVINCIAS_VALIDAS: Provincia[] = ['La Pampa', 'Río Negro', 'Neuquén'];
