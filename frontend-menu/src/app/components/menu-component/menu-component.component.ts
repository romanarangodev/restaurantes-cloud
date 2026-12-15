import { DecimalPipe } from '@angular/common';
import { Component, input, OnInit } from '@angular/core';
import {
  IonText,
  IonItem,
  IonList,
  IonRow,
  IonCol,
  IonLabel,
  IonChip,
  IonIcon,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { restaurantOutline, sparklesOutline } from 'ionicons/icons';
import { Menu } from 'src/app/interfaces/interface-menu';

@Component({
  selector: 'app-menu-component',
  templateUrl: './menu-component.component.html',
  imports: [
    IonIcon,
    IonText,
    IonItem,
    IonList,
    IonRow,
    IonCol,
    IonLabel,
    IonChip,
    DecimalPipe,
  ],
  styleUrls: ['./menu-component.component.scss'],
})
export class MenuComponentComponent implements OnInit {
  menu = input.required<Menu>();

  constructor() {
    addIcons({
      sparklesOutline,
      restaurantOutline,
    });
  }

  ngOnInit() {}
}
