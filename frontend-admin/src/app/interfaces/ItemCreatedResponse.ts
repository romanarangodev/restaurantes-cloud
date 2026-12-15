export interface ItemCreatedResponse {
  status: string;
  code: number;
  data: ItemCreated;
}

export interface ItemCreated {
  id: number;
  nombre: string;
  descripcion: null;
  precio: string;
}
