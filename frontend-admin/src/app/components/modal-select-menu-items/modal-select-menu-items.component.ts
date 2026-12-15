import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonButtons,
  IonItem,
  IonButton,
  IonTitle,
  IonContent,
  ModalController,
  IonSearchbar,
  IonCheckbox,
  CheckboxCustomEvent,
  IonList,
  IonLabel,
  IonListHeader,
} from '@ionic/angular/standalone';
import { Item } from 'src/app/interfaces/interface-menu';
import { RestaurantService } from 'src/app/services/restaurant-service';

@Component({
  selector: 'app-modal-select-menu-items',
  templateUrl: './modal-select-menu-items.component.html',
  styleUrls: ['./modal-select-menu-items.component.scss'],
  imports: [
    IonListHeader,
    IonLabel,
    IonList,
    IonCheckbox,
    IonSearchbar,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonButton,
    IonTitle,
    IonContent,
    IonItem,
    FormsModule,
  ],
})
export class ModalSelectMenuItemsComponent implements OnInit {
  @Input() seccionSeleccionada: string | null = null;
  @Input() idseccion: number = 0;
  name!: string;
  query!: string;
  allItems = signal<Item[]>([]);
  items = signal<Item[]>([]);
  /* itemSelected = signal<Item>({
    id: 0,
    nombre: '',
  }); */
  itemsSelected = signal<number[]>([]);

  loading = signal(false);
  error = signal<string | null>(null);

  api = inject(RestaurantService);

  constructor(private modalCtrl: ModalController) {}

  ngOnInit() {
    // this.getItems();
    this.cargarItems();
  }

  /* getItems() {
    this.allitems.set(this.api.items);
    this.items = this.allitems;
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

  cancel() {
    return this.modalCtrl.dismiss(null, 'cancel');
  }

  confirm() {
    //aqui debo agrgar logica para insertar en el backend
    this.api
      .addItemsToSectionById(this.idseccion, this.itemsSelected())
      .subscribe({
        next: (response) => {
          //console.log(response);
          return this.modalCtrl.dismiss(
            { ...response, seccionseleccionada: this.seccionSeleccionada },
            'confirm',
          );
        },
        error: (error) => {
          console.error(error);
        },
      });

    //return this.modalCtrl.dismiss(this.itemsSelected(), 'confirm');
  }

  onTermsChanged(event: CheckboxCustomEvent, item: Item) {
    if (event.detail.checked) {
      //this.itemSelected.set(item);
      this.itemsSelected.update((list) => [...list, item.id]);
      //console.log(this.itemsSelected());
    } else {
      this.removerItemPorId(item.id);
      //console.log(this.itemsSelected());
      /* this.itemSelected = signal<Item>({
        id: 0,
        nombre: '',
      }); */
    }
    //console.log(event.detail.checked, this.itemSelected());
  }

  removerItemPorId(id: number) {
    // 1. Buscamos el índice
    const listaActual = this.itemsSelected() || [];
    const index = listaActual.findIndex((item) => item == id);

    // 2. Si el índice existe (es diferente de -1)
    if (index !== -1) {
      // 3. Actualizamos la señal del menú mutando el estado de forma limpia
      this.itemsSelected.update((list) => {
        if (!list) return list;

        // Eliminamos 1 elemento en la posición 'index'
        list.splice(index, 1);

        // Devolvemos el objeto nuevo para que Angular redibuje la pantalla
        //return { ...list };
        return list;
      });

      console.log('item eliminado con éxito.');
    }
  }

  onSearchChange(event: any) {
    console.log(event.detail.value);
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
}
