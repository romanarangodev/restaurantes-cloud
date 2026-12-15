import { CommonModule } from '@angular/common';
import { Component, inject, Input, input, OnInit, signal } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonItem,
  IonTitle,
  IonInput,
  IonButtons,
  IonContent,
  IonList,
  IonTextarea,
  IonButton,
  ModalController,
  IonSpinner,
  IonText,
} from '@ionic/angular/standalone';
import { Item } from 'src/app/interfaces/interface-menu';
import { ItemCreated } from 'src/app/interfaces/ItemCreatedResponse';
import { RestaurantService } from 'src/app/services/restaurant-service';

@Component({
  selector: 'app-modal-form-create-element',
  templateUrl: './modal-form-create-element.component.html',
  styleUrls: ['./modal-form-create-element.component.scss'],
  imports: [
    IonText,
    IonInput,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonContent,
    IonList,
    IonItem,
    IonTextarea,
    IonButton,
    ReactiveFormsModule,
    CommonModule,
    IonSpinner,
  ],
})
export class ModalFormCreateElementComponent implements OnInit {
  form!: FormGroup;
  isCreating = signal<boolean>(false);

  modalCtrl = inject(ModalController);
  //itemToEdit = input<Item | null>(null, { alias: 'item' });
  @Input() item: Item | null = null;

  itemCreated = signal<ItemCreated | null>(null);
  error = signal<string | null>(null);

  api = inject(RestaurantService);

  constructor() {
    this.form = new FormGroup({
      name: new FormControl(null, { validators: [Validators.required] }),
      description: new FormControl(),
      price: new FormControl(),
    });
  }

  ngOnInit() {
    // console.log(this.item);

    const item = this.item;

    if (item) {
      this.form.patchValue({
        name: item?.nombre,
        price: item?.precio,
        description: item?.descripcion,
      });
    } else {
      this.form = new FormGroup({
        name: new FormControl(null, { validators: [Validators.required] }),
        description: new FormControl(),
        price: new FormControl(),
      });
    }
  }

  cancel() {
    return this.modalCtrl.dismiss(null, 'cancel');
  }

  confirm() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    if (this.item) {
      ///editar
      if (this.form.value) {
        this.isCreating.set(true);
        this.api.updateItem(this.item.id, this.form.value).subscribe({
          next: (response) => {
            // console.log(response);
            this.isCreating.set(false);
            this.itemCreated.set(response.data);
            return this.modalCtrl.dismiss(this.itemCreated(), 'confirm');
          },
          error: (error) => {
            this.isCreating.set(false);

            if (error.status === 422) {
              this.error.set(
                'El elemento ya existe en la base de datos, elige otro nombre',
              );
            } else {
              this.error.set(
                error.error?.message ?? 'No se pudo cargar los items',
              );
            }

            //this.error.set(error.error?.message ?? 'No se pudo cargar los items');
            //return this.modalCtrl.dismiss(this.itemCreated(), 'confirm');
          },
        });
      }
    } else {
      if (this.form.value) {
        this.isCreating.set(true);
        this.api.createItem(this.form.value).subscribe({
          next: (response) => {
            //console.log(response);
            this.isCreating.set(false);
            this.itemCreated.set(response.data);
            return this.modalCtrl.dismiss(this.itemCreated(), 'confirm');
          },
          error: (error) => {
            this.isCreating.set(false);

            if (error.status === 422) {
              this.error.set(
                'El elemento ya existe en la base de datos, elige otro nombre',
              );
            } else {
              this.error.set(
                error.error?.message ?? 'No se pudo cargar los items',
              );
            }

            //this.error.set(error.error?.message ?? 'No se pudo cargar los items');
            //return this.modalCtrl.dismiss(this.itemCreated(), 'confirm');
          },
        });
      }
    }
  }
}
