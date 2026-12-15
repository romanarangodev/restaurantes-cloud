import { Menu } from './MenuResponse';

export interface MenusResponse {
  status: string;
  code: number;
  data: Menu[];
}
