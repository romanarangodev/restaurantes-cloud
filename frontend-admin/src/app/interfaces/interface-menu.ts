export interface Menu {
  id: number;
  tipo: string; //desayuno,comida
  horario: string;
  secciones: Seccion[];
}

export interface Seccion {
  id: number;
  titulo: string; //incluye,sopas,guisados,extras
  items: Item[];
}

export interface Item {
  id: number;
  nombre: string;
  descripcion?: string;
  precio?: number;
  imagen?: string;
}
