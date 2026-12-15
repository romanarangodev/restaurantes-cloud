import { CommonModule, DecimalPipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Menu } from 'src/app/interfaces/interface-menu';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonMenuButton,
  IonText,
  IonList,
  IonRow,
  IonCol,
  IonItem,
  IonLabel,
  IonChip,
  IonSegment,
  IonSegmentButton,
  IonIcon,
  IonButton,
  IonGrid,
  IonSpinner,
} from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import {
  chevronDownOutline,
  location,
  cart,
  notifications,
  options,
  listOutline,
  addOutline,
  fastFoodOutline,
} from 'ionicons/icons';
import { MenuComponentComponent } from '../components/menu-component/menu-component.component';
import { RestaurantService } from '../services/restaurant-service';
import { Item } from '../interfaces/MenuResponse';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    IonSpinner,
    IonButton,
    IonIcon,
    IonSegmentButton,
    IonSegment,
    IonLabel,
    IonCol,
    IonRow,
    IonButtons,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonMenuButton,
    FormsModule,
    CommonModule,
    MenuComponentComponent,
  ],
})
export class HomePage implements OnInit {
  menuSeleccionado = signal<string>('Desayunos');

  //public restaurantService = inject(RestaurantService);

  /* menuDesayunosDelDia = signal<Menu>({
    id: 0,
    tipo: '',
    horario: '',
    secciones: [],
  });

  menuComidasDelDia = signal<Menu>({
    id: 0,
    tipo: '',
    horario: '',
    secciones: [],
  }); */

  allMenus = signal<Menu[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  api = inject(RestaurantService);

  constructor() {
    addIcons({
      location,
      chevronDownOutline,
      cart,
      notifications,
      options,
      listOutline,
      addOutline,
      fastFoodOutline,
    });

    //inicializamos las propiedas de tipo signal declaradas
    /*  this.menuDesayunosDelDia.set(
      this.restaurantService.getMenuDesayunosDelDia(),
    );
    this.menuComidasDelDia.set(this.restaurantService.getMenuComidasDelDia()); */
  }
  ngOnInit() {
    //this.getItems();
    this.cargarMenus();
  }
  cargarMenus() {
    this.loading.set(true);
    this.error.set(null);

    this.api.getAllMenus().subscribe({
      next: (menus) => {
        this.allMenus.set(menus);
        //se le asigna un areeglo independiente
        //this.items.set([...this.allItems()]);
        //con esto ambos apuntan al mismo arreglo
        //y si cambia uno cambia el otro
        //this.items = this.allItems;
        //this.items.set(this.allItems());
        this.loading.set(false);
      },

      error: (error) => {
        this.error.set(error.error?.message ?? 'No se pudo cargar los items');

        this.loading.set(false);
      },
    });
  }
}
