import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonSegment,
  IonSegmentButton,
  IonLabel,
  IonSegmentView,
  IonSegmentContent,
  IonIcon,
  IonFabButton,
  IonFab,
  IonButtons,
  IonMenuButton,
  IonItem,
  IonChip,
  IonItemOptions,
  IonItemOption,
  IonItemSliding,
  IonList,
  ModalController,
  IonText,
  IonCol,
  IonRow,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { add, addOutline, trash } from 'ionicons/icons';
import { Menu } from 'src/app/interfaces/MenuResponse';
import { Seccion, Item } from '../../interfaces/interface-menu';
import { ModalSelectMenuItemsComponent } from 'src/app/components/modal-select-menu-items/modal-select-menu-items.component';
import { RestaurantService } from 'src/app/services/restaurant-service';
import { ActivatedRoute } from '@angular/router';
//import { toSignal } from '@angular/core/rxjs-interop';
//import { map } from 'rxjs';

@Component({
  selector: 'app-crearmenudesayunos',
  templateUrl: './crearmenudesayunos.page.html',
  styleUrls: ['./crearmenudesayunos.page.scss'],
  standalone: true,
  imports: [
    IonRow,
    IonCol,
    IonText,
    IonList,
    IonItemSliding,
    IonItemOption,
    IonItemOptions,
    IonChip,
    IonItem,
    IonButtons,
    IonFab,
    IonFabButton,
    IonIcon,
    IonLabel,
    IonSegmentButton,
    IonSegment,

    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,

    IonMenuButton,
  ],
})
export class CrearmenudesayunosPage implements OnInit {
  //seccionSeleccionada = signal<string>('incluye');
  seccionSeleccionada: string | undefined = 'incluye';
  idseccion: number = 1;

  menu = signal<Menu | null>(null);
  menuId: number = 1;
  //itemsIncluye = signal<Item[]>([]);
  //itemsGuisados = signal<Item[]>([]);
  //itemsExtras = signal<Item[]>([]);

  loading = signal(false);
  error = signal<string | null>(null);

  api = inject(RestaurantService);

  private modalCtrl = inject(ModalController);
  private route = inject(ActivatedRoute);

  constructor() {
    addIcons({
      addOutline,
      add,
      trash,
    });
    //console.log('constrcutro');
  }

  ngOnInit() {
    this.menuId = Number(this.route.snapshot.paramMap.get('menuId'));
    if (this.menuId == 1) {
      this.seccionSeleccionada = 'incluye';
    } else {
      this.seccionSeleccionada = 'sopas';
    }

    this.cargarMenuById(this.menuId);

    //console.log('oninit');
  }

  // 1. El usuario hace clic en la pantalla
  onSegmentChange(event: any) {
    //this.ejecutarLogica(event.detail.value);
    //console.log(event.detail.value);
    // Llamamos a la función de búsqueda
    const seccionActiva = this.obtenerSeccionPorNombre(event.detail.value);
    this.seccionSeleccionada = seccionActiva?.titulo.toLowerCase();

    if (seccionActiva) {
      //console.log('Datos de la sección actual:', seccionActiva);
      //console.log('Sus platillos son:', seccionActiva.items);
      this.idseccion = seccionActiva.id;
      //console.log('idseccion' + this.idseccion);
    }
  }

  cargarMenuById(id: number) {
    this.loading.set(true);
    this.error.set(null);

    this.api.getMenuById(id).subscribe({
      next: (menu) => {
        //console.log(menu);
        this.menu.set(menu);
        //this.seccionSeleccionada.set(menu.secciones[0].titulo);
        //this.seccionSeleccionada = menu.secciones[0].titulo.toLowerCase();
        //this.idseccion = menu.secciones[0].id;
        //console.log(this.seccionSeleccionada);
        //console.log('idseccion' + this.idseccion);
        // Forzamos el objeto como 'any' para saltarnos la restricción estricta de Event
        const eventoSimulado = {
          detail: { value: this.seccionSeleccionada },
        } as any;

        this.onSegmentChange(eventoSimulado);
        this.loading.set(false);
      },

      error: (error) => {
        this.error.set(error.error?.message ?? 'No se pudo cargar los items');

        this.loading.set(false);
      },
    });
  }

  agregarEnSeccion() {
    this.openModal();
    /*  if (this.seccionSeleccionada === 'incluye') {
      console.log('Estoy agrando en incluye');

      this.openModal();
    } else if (this.seccionSeleccionada === 'guisados') {
      console.log('Estoy agrando en guisados');
      this.openModal();
    } else {
      console.log('Estoy agrando en extras');
      this.openModal();
    } */
  }

  quitarItem(itemId: number) {
    //console.log('click en metodo');
    // console.log('idseccion: ' + this.idseccion);
    //console.log('itemid ' + itemId);
    this.api.deleteItemFromSectionbyId(this.idseccion, itemId).subscribe({
      next: (response) => {
        //console.log(response);
        //console.log('Item quitado de la sección');
        this.cargarMenuById(this.menuId);

        //console.log(this.seccionSeleccionada);
        // Forzamos el objeto como 'any' para saltarnos la restricción estricta de Event
        /*  const eventoSimulado = {
          detail: { value: this.seccionSeleccionada },
        } as any;

        this.onSegmentChange(eventoSimulado); */
      },
      error: (error) => {
        console.error(error);
      },
    });

    //this.itemsIncluye().splice(indice, 1);
    //console.log(this.itemsIncluye());
  }

  async openModal() {
    const modal = await this.modalCtrl.create({
      component: ModalSelectMenuItemsComponent,
      componentProps: {
        seccionSeleccionada: this.seccionSeleccionada,
        idseccion: this.idseccion,
      },
    });
    modal.present();

    const { data, role } = await modal.onWillDismiss();

    if (role === 'confirm') {
      //console.log(data);
      if (data.status === 'success') {
        this.cargarMenuById(this.menuId);
        this.seccionSeleccionada = data.seccionseleccionada;
        // console.log(this.seccionSeleccionada);
        // Forzamos el objeto como 'any' para saltarnos la restricción estricta de Event
        /* const eventoSimulado = {
          detail: { value: this.seccionSeleccionada },
        } as any;

        this.onSegmentChange(eventoSimulado); */
      }
      //this.message.set(`Hello, ${data}!`);
      //console.log(`Hello, ${data}!`);
      /* if (this.seccionSeleccionada === 'incluye') {
        console.log(`Hello, ${data}!`);
        if (data.nombre !== '') {
          this.itemsIncluye.update((list) => [...list, data]);
        }
      } */
    }
  }

  obtenerSeccionPorNombre(nombreSeccion: string) {
    // 1. Obtenemos el arreglo (si usas signals añade (), si es una variable normal usa this.secciones)
    const listaSecciones = this.menu()?.secciones || [];

    // 2. Buscamos el elemento que coincida con el título
    const seccionEncontrada = listaSecciones.find(
      (seccion) => seccion.titulo.toLowerCase() === nombreSeccion.toLowerCase(),
    );

    // 3. Si no lo encuentra, devolverá 'undefined'
    if (!seccionEncontrada) {
      console.warn('No se encontró la sección:', nombreSeccion);
      return null;
    }

    return seccionEncontrada;
  }

  cerrar() {}
}
