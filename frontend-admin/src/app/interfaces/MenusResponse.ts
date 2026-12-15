import { Menu } from './MenuResponse';

export interface MenusResponse {
  status: string;
  code: number;
  data: Menu[];
}

/* export interface Menu {
  id: number;
  tipo: string;
  horario: string;
  secciones: Secciones[];
}

export interface Secciones {
  id: number;
  titulo: string;
  menu_id: number;
  items: Item[];
}

export interface Item {
  id: number;
  nombre: string;
  descripcion?: string;
  precio?: number;
} */
