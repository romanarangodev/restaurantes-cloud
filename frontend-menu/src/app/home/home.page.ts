import { CommonModule, DecimalPipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Menu } from 'src/app/interfaces/interface-menu';
import {
  IonHeader,
  IonContent,
  IonText,
  IonList,
  IonRow,
  IonCol,
  IonItem,
  IonLabel,
  IonSegment,
  IonSegmentButton,
  IonIcon,
  IonAvatar,
  IonToolbar,
  ToastController,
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
  restaurantOutline,
} from 'ionicons/icons';
import { MenuComponentComponent } from '../components/menu-component/menu-component.component';
import { RestaurantService } from '../services/restaurant-service';
import { RealtimeService } from '../services/real-time-service';
import { BannerComponent } from '../components/banner/banner.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    IonSpinner,
    IonToolbar,
    IonAvatar,
    IonSegmentButton,
    IonSegment,
    IonLabel,
    IonCol,
    IonRow,
    IonHeader,
    IonContent,
    FormsModule,
    CommonModule,
    MenuComponentComponent,
    IonItem,
    IonText,
    BannerComponent,
  ],
})
export class HomePage implements OnInit {
  //menuSeleccionado = signal<string>('desayunos');
  menuSeleccionado = signal<string>('Desayunos');

  //public restaurantService = inject(RestaurantService);

  menuDesayunosDelDia = signal<Menu>({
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
  });

  allMenus = signal<Menu[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  api = inject(RestaurantService);
  toastController = inject(ToastController);
  realtimeService = inject(RealtimeService);

  profile = {
    name: 'TU RESTAURANT',
    email: 'Frase corta',
  };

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
  }
  ngOnInit() {
    //this.getItems();
    this.cargarMenus();

    this.realtimeService.menuUpdated$.subscribe(() => {
      this.cargarMenus();
    });

    this.realtimeService.sessionExpired$.subscribe(() => {
      this.mostrarSesionExpirada();
    });
  }

  async mostrarSesionExpirada() {
    const toast = await this.toastController.create({
      message: 'Se necesita recargar el menú. Toca Recargar para continuar.',

      duration: 0,

      position: 'middle',

      color: 'warning',

      buttons: [
        {
          text: 'Recargar',
          handler: () => {
            this.realtimeService.reiniciarSesion();
          },
        },
      ],
    });

    await toast.present();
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
