import { inject, Injectable, Signal, signal } from '@angular/core';
import { Menu } from '../interfaces/interface-menu';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { map, Observable } from 'rxjs';
import { MenusResponse } from '../interfaces/MenusResponse';

@Injectable({
  providedIn: 'root',
})
export class RestaurantService {
  private http = inject(HttpClient);
  apiURL = environment.apiUrl;

  getAllMenus(): Observable<Menu[]> {
    return this.http
      .get<MenusResponse>(this.apiURL + 'menus')
      .pipe(map((response) => response.data));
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
