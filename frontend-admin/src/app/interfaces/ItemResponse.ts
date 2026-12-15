import { Item } from './interface-menu';

export interface ItemResponse {
  status: string;
  code: number;
  data: Item[];
}
