import { DecimalPipe } from '@angular/common';
import { Component, inject, OnInit, signal, ViewChild } from '@angular/core';

import {
  IonMenuButton,
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonFab,
  IonFabButton,
  IonIcon,
  IonItem,
  IonChip,
  IonLabel,
  IonSearchbar,
  ModalController,
  IonList,
  IonItemOption,
  IonItemSliding,
  IonItemOptions,
  AlertController,
  ToastController,
  IonCol,
  IonRow,
  IonSpinner,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { add, createOutline, trash } from 'ionicons/icons';
import { ModalFormCreateElementComponent } from 'src/app/components/modal-form-create-element/modal-form-create-element.component';
import { Item } from 'src/app/interfaces/interface-menu';
//import { ItemResponse } from 'src/app/interfaces/ItemResponse';
import { RestaurantService } from 'src/app/services/restaurant-service';

@Component({
  selector: 'app-crearelemento',
  templateUrl: './crearelemento.page.html',
  styleUrls: ['./crearelemento.page.scss'],
  standalone: true,
  imports: [
    IonSpinner,
    IonRow,
    IonCol,
    IonItemOptions,
    IonItemSliding,
    IonItemOption,
    IonList,
    IonSearchbar,
    IonLabel,
    IonChip,
    IonItem,
    IonIcon,
    IonFabButton,
    IonFab,

    IonMenuButton,
    IonButtons,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    DecimalPipe,
  ],
})
export class CrearelementoPage implements OnInit {
  //esto es para controlar el ionlist y cerrar las opciones
  //abiertas: editar o eliminar
  @ViewChild('itemList')
  itemList!: IonList;

  //allitems = signal<Item[]>([]);
  items = signal<Item[]>([]);
  query!: string;

  allItems = signal<Item[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  api = inject(RestaurantService);
  modalCtrl = inject(ModalController);
  alertCtrl = inject(AlertController);
  toastController = inject(ToastController);

  constructor() {
    addIcons({
      add,
      trash,
      createOutline,
    });
  }

  ngOnInit() {
    //this.getItems();
    this.cargarItems();
  }

  //USANDO EL RESULTADO DEL OBSERVABLE COMO PROMESA
  //NO SE RECOMIENDA PERO SI SE NECESITA USAR ADELANTE
  /* async getItems() {
    try {
      const data: any = await this.api.getAllItems();
      console.log(data);
      if (data) {
        this.api.items = data.data;
        this.allitems.set(data.data);
        this.items = this.allitems;
      }
    } catch (e) {
      console.log(e);
    }
    //this.allitems.set(this.api.items);
    //this.items = this.allitems;
  } */

  cargarItems() {
    this.loading.set(true);
    this.error.set(null);

    this.api.getAllItems().subscribe({
      next: (items) => {
        this.allItems.set(items);
        //se le asigna un areeglo independiente
        this.items.set([...this.allItems()]);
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

  onSearchChange(event: any) {
    //console.log(event.detail.value);
    // console.log(this.allItems());
    this.query = event.detail.value.toLowerCase();
    this.querySearch();
  }

  querySearch() {
    if (this.query && this.query.length >= 0) {
      //this.items.set([]);
      this.searchItems();
    } else {
      //se le asgina un areeglo independiente
      this.items.set([...this.allItems()]);
      //con esto ambos apuntan al mismo arreglo
      //y si cambia uno cambia el otro
      //this.items = this.allItems;
      //this.items.set(this.allItems());
    }
  }

  searchItems() {
    this.items.set(
      this.allItems()!.filter((item) =>
        item.nombre.toLowerCase().includes(this.query),
      ),
    );
  }

  quitarItem(id: any) {
    //console.log('click en metodo' + id);

    this.presentAlertDeleteItem(id);
  }

  async presentAlertDeleteItem(id: number) {
    const alert = await this.alertCtrl.create({
      subHeader: 'Eliminación de elemento',
      message: '¿Estas seguro de eliminar este elemento?.',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel',
          handler: () => {
            //console.log('Alert canceled');
            this.itemList.closeSlidingItems();
          },
        },
        {
          text: 'Si',
          role: 'confirm',
          handler: () => {
            //console.log('Alert confirmed');
            this.EliminarItem(id);
          },
        },
      ],
    });

    await alert.present();
  }

  EliminarItem(id: any) {
    this.api.deleteItem(id).subscribe({
      next: (response) => {
        if (response.status === 204) {
          // console.log('Eliminación exitosa');
          this.cargarItems();
          this.presentToast('Se eliminó el elemento', 'bottom', 'danger');
        }
      },
      error: (error) => {
        if (error.status === 422) {
          // Laravel rechazó los datos por validación
          console.log('Errores de validación:', error.error.errors);
          this.error.set(error.error?.message ?? 'El elemento ya fue creado');
        }
        //this.error.set(error.error?.message ?? 'Errores de validació de datos');
        console.error('Error:', error);
      },
    });
  }

  openModalFormCreate() {
    this.openModalCreate();
  }

  async openModalCreate() {
    const modal = await this.modalCtrl.create({
      component: ModalFormCreateElementComponent,
      componentProps: {
        item: null,
      },
    });
    modal.present();

    const { data, role } = await modal.onWillDismiss();

    if (role === 'confirm') {
      if (data.nombre !== '') {
        this.cargarItems();
      }
      //this.message.set(`Hello, ${data}!`);
      //console.log(`Hello, ${data}!`);
    }
  }

  async openModalFormEdit(item: Item) {
    this.itemList.closeSlidingItems();
    const modal = await this.modalCtrl.create({
      component: ModalFormCreateElementComponent,
      componentProps: {
        item: item,
      },
    });
    modal.present();

    const { data, role } = await modal.onWillDismiss();

    if (role === 'confirm') {
      if (data.nombre !== '') {
        this.cargarItems();

        this.presentToast(
          'Se modificó correctamente el elemento',
          'bottom',
          'success',
        );
      }
      //this.message.set(`Hello, ${data}!`);
      //console.log(`Hello, ${data}!`);
    }
  }

  async presentToast(
    mensaje: string,
    position: 'top' | 'middle' | 'bottom',
    color: string,
  ) {
    const toast = await this.toastController.create({
      message: mensaje,
      duration: 1500,
      position: position,
      color: color,
    });

    await toast.present();
  }
}
