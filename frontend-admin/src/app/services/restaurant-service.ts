import { inject, Injectable, Signal, signal } from '@angular/core';
import { Item } from '../interfaces/interface-menu';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { ItemResponse } from '../interfaces/ItemResponse';
import { map, Observable } from 'rxjs';
import { ItemCreatedResponse } from '../interfaces/ItemCreatedResponse';
import { Menu, MenuResponse } from '../interfaces/MenuResponse';
import { MenusResponse } from '../interfaces/MenusResponse';

@Injectable({
  providedIn: 'root',
})
export class RestaurantService {
  private http = inject(HttpClient);
  apiURL = environment.apiUrl;
  items: Item[] = [
    {
      id: 1,
      nombre: 'Vaso de agua chico',
    },
    {
      id: 2,
      nombre: 'Porción de fruta de temporada',
    },
    {
      id: 3,
      nombre: 'Taza de café o te',
    },
    {
      id: 4,
      nombre: 'Enfrijoladas',
      precio: 90,
    },
    {
      id: 5,
      nombre: 'Enchiladas de Mole',
      precio: 115,
    },
    {
      id: 6,
      nombre: 'Costilla en salsa verde',
      precio: 115,
    },
    {
      id: 7,
      nombre: 'Costilla en salsa taquera',
      precio: 115,
    },
    {
      id: 8,
      nombre: 'Costilla en salsa verde con nopales',
      precio: 115,
    },
    {
      id: 9,
      nombre: 'Tostadas de tinga de res',
      descripcion:
        '2 piezas, se sirven con base de frijoles refritos, queso , crema y nuestra deliciosa tinga hecha con nuestra receta de la casa',
      precio: 115,
    },
    {
      id: 10,
      nombre: 'Enchiladas de guajillo',
      descripcion:
        '3 piezas, se sirven con base de frijoles refritos, queso , crema, cebolla y lechuga',
      precio: 120,
    },
    {
      id: 11,
      nombre: 'Costilla en salsa taquera con nopales y frijoles de la olla',
      precio: 115,
    },
    {
      id: 12,
      nombre: 'Pancita',
      precio: 115,
    },
    {
      id: 13,
      nombre: 'Pancita en paquete',
      precio: 130,
    },
    {
      id: 14,
      nombre: 'Vaso extra de agua fresca',
      precio: 30,
    },
    {
      id: 15,
      nombre: 'Taza extra de café',
      precio: 30,
    },
    {
      id: 16,
      nombre: 'Refresco',
      precio: 30,
    },
    {
      id: 17,
      nombre: 'Pieza de pan dulce',
      precio: 15,
    },
    {
      id: 18,
      nombre: 'Consomé de pollo',
    },
    {
      id: 19,
      nombre: 'Arroz',
    },
    {
      id: 20,
      nombre: 'Espagueti rojo',
    },
    {
      id: 21,
      nombre: 'Vaso extra de agua fresca',
      precio: 30,
    },
    {
      id: 22,
      nombre: 'Refresco',
      precio: 30,
    },
  ];

  createItem(data: any): Observable<ItemCreatedResponse> {
    return this.http.post<ItemCreatedResponse>(this.apiURL + 'items', data);
  }

  getAllItems(): Observable<Item[]> {
    return this.http
      .get<ItemResponse>(this.apiURL + 'items?sort=name')
      .pipe(map((response) => response.data));
  }

  updateItem(id: number, data: Partial<Item>): Observable<ItemCreatedResponse> {
    return this.http.put<ItemCreatedResponse>(
      `${this.apiURL}items/${id}`,
      data,
    );
  }

  deleteItem(id: number): Observable<HttpResponse<void>> {
    return this.http.delete<void>(`${this.apiURL}items/${id}`, {
      observe: 'response',
    });
  }

  getAllMenus(): Observable<Menu[]> {
    return this.http
      .get<MenusResponse>(this.apiURL + 'menus')
      .pipe(map((response) => response.data));
  }

  getMenuById(id: number): Observable<Menu> {
    return this.http
      .get<MenuResponse>(`${this.apiURL}menus/${id}`)
      .pipe(map((response) => response.data));
  }

  addItemsToSectionById(sectionId: number, items: number[]) {
    return this.http.post(`${this.apiURL}sections/${sectionId}/items`, {
      items,
    });
  }
  deleteItemFromSectionbyId(sectionId: number, itemId: number) {
    return this.http.delete(
      `${this.apiURL}sections/${sectionId}/items/${itemId}`,
    );
  }
  //variable de tipo interface Menu
  menuDesayunosDelDia: Menu = {
    id: 0,
    tipo: '',
    horario: '',
    secciones: [],
  };
  //variable de tipo interface Menu
  menuComidasDelDia: Menu = {
    id: 0,
    tipo: '',
    horario: '',
    secciones: [],
  };

  getMenuDesayunosDelDia(): Menu {
    this.menuDesayunosDelDia = {
      id: 1,
      tipo: 'Desayunos',
      horario: '8:00 am - 12:30 pm',
      secciones: [
        {
          id: 1,
          titulo: 'Incluye',
          menu_id: 1,
          items: [
            {
              id: 1,
              nombre: 'Vaso de agua chico',
            },
            {
              id: 2,
              nombre: 'Porción de fruta de temporada',
            },
            {
              id: 3,
              nombre: 'Taza de café o te',
            },
          ],
        },
        {
          id: 2,
          titulo: 'Guisados',
          menu_id: 1,
          items: [
            {
              id: 1,
              nombre: 'Enfrijoladas',
              precio: 90,
            },
            {
              id: 2,
              nombre: 'Enchiladas de Mole',
              precio: 115,
            },
            {
              id: 3,
              nombre: 'Costilla en salsa verde',
              precio: 115,
            },
            {
              id: 4,
              nombre: 'Costilla en salsa taquera',
              precio: 115,
            },
            {
              id: 5,
              nombre: 'Costilla en salsa verde con nopales',
              precio: 115,
            },
            {
              id: 6,
              nombre: 'Tostadas de tinga de res',
              descripcion:
                '2 piezas, se sirven con base de frijoles refritos, queso , crema y nuestra deliciosa tinga hecha con nuestra receta de la casa',
              precio: 115,
            },
            {
              id: 7,
              nombre: 'Enchiladas de guajillo',
              descripcion:
                '3 piezas, se sirven con base de frijoles refritos, queso , crema, cebolla y lechuga',
              precio: 120,
            },
            {
              id: 8,
              nombre:
                'Costilla en salsa taquera con nopales y frijoles de la olla',
              precio: 115,
            },
            {
              id: 9,
              nombre: 'Pancita',
              precio: 115,
            },
            {
              id: 10,
              nombre: 'Pancita en paquete',
              precio: 130,
            },
          ],
        },
        {
          id: 3,
          titulo: 'Extras',
          menu_id: 1,
          items: [
            {
              id: 1,
              nombre: 'Vaso extra de agua fresca',
              precio: 30,
            },
            {
              id: 2,
              nombre: 'Taza extra de café',
              precio: 30,
            },
            {
              id: 3,
              nombre: 'Refresco',
              precio: 30,
            },
            {
              id: 4,
              nombre: 'Pieza de pan dulce',
              precio: 15,
            },
          ],
        },
      ],
    };
    return this.menuDesayunosDelDia;
  }

  getMenuComidasDelDia(): Menu {
    this.menuComidasDelDia = {
      id: 1,
      tipo: 'Comidas',
      horario: '13:00 pm - 17:00 pm',
      secciones: [
        {
          id: 1,
          titulo: 'Sopas',
          menu_id: 2,
          items: [
            {
              id: 1,
              nombre: 'Consomé de pollo',
            },
            {
              id: 2,
              nombre: 'Arroz',
            },
            {
              id: 3,
              nombre: 'Espagueti rojo',
            },
          ],
        },
        {
          id: 2,
          titulo: 'Guisados',
          menu_id: 2,
          items: [
            {
              id: 1,
              nombre: 'Clemole verde de res',
              precio: 115,
            },
            {
              id: 2,
              nombre: 'Enchiladas Suizas',
              precio: 115,
            },
            {
              id: 3,
              nombre: 'Costilla en adobo',
              precio: 115,
            },
            {
              id: 4,
              nombre: 'Calabacitas a la mexicana con queso',
              precio: 115,
            },
            {
              id: 5,
              nombre: 'Costilla en salsa verde con nopales',
              precio: 115,
            },
            {
              id: 6,
              nombre: 'Tostadas de tinga de res',
              descripcion:
                '2 piezas, se sirven con base de frijoles refritos, queso , crema y nuestra deliciosa tinga hecha con nuestra receta de la casa',
              precio: 115,
            },
            {
              id: 7,
              nombre: 'Enchiladas de guajillo',
              descripcion:
                '3 piezas, se sirven con base de frijoles refritos, queso , crema, cebolla y lechuga',
              precio: 120,
            },
            {
              id: 8,
              nombre:
                'Costilla en salsa taquera con nopales y frijoles de la olla',
              precio: 115,
            },
            {
              id: 9,
              nombre: 'Pancita',
              precio: 115,
            },
            {
              id: 10,
              nombre: 'Pancita en paquete',
              precio: 130,
            },
          ],
        },
        {
          id: 3,
          titulo: 'Extras',
          menu_id: 3,
          items: [
            {
              id: 1,
              nombre: 'Vaso extra de agua fresca',
              precio: 30,
            },
            {
              id: 2,
              nombre: 'Refresco',
              precio: 30,
            },
          ],
        },
      ],
    };
    return this.menuComidasDelDia;
  }
}
