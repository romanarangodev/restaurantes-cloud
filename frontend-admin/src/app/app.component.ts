import { NgClass } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import {
  IonApp,
  IonRouterOutlet,
  IonHeader,
  IonItem,
  IonAvatar,
  IonLabel,
  IonText,
  IonContent,
  IonMenu,
  IonIcon,
  IonMenuToggle,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  addOutline,
  addSharp,
  bookOutline,
  bookSharp,
  homeOutline,
  homeSharp,
  logOutOutline,
  logOutSharp,
  menuOutline,
  menuSharp,
  fastFoodOutline,
  fastFoodSharp,
} from 'ionicons/icons';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  imports: [
    IonIcon,
    IonContent,
    IonText,
    IonLabel,
    IonAvatar,
    IonItem,
    IonHeader,
    IonApp,
    IonRouterOutlet,
    IonMenu,
    NgClass,
    IonMenuToggle,
  ],
})
export class AppComponent {
  router = inject(Router);
  profile = {
    name: 'TU RESTAURANT',
    email: 'panel de admin',
  };

  pages = [
    {
      title: 'Ver menus del día',
      subtitle: 'Desayunos y Comidas',
      url: '/home',
      icon: 'book',
      active: true,
    },
    {
      title: 'Elementos',
      subtitle: 'Crear,editar y eliminar',
      url: '/crearelemento',
      icon: 'fast-food',
      active: false,
    },
    {
      title: 'Menu desayunos del día',
      subtitle: 'Editar y eliminar elementos',
      url: '/crearmenudesayunos/1',
      icon: 'menu',
      active: false,
    },
    {
      title: 'Menu comidas del día',
      subtitle: 'Editar y eliminar elementos',
      url: '/crearmenudesayunos/2',
      icon: 'menu',
      active: false,
    },
    { title: 'Salir', route: true, icon: 'log-out', active: false },
  ];
  constructor() {
    this.addAllIcons();
  }

  addAllIcons() {
    addIcons({
      homeOutline,
      homeSharp,
      logOutOutline,
      logOutSharp,
      bookOutline,
      bookSharp,
      menuOutline,
      menuSharp,
      addOutline,
      addSharp,
      fastFoodOutline,
      fastFoodSharp,
    });
  }
  onItemTap(page: any) {
    if (!page.active) {
      const index = this.pages.findIndex((x) => x.active);
      this.pages[index].active = false;
      page.active = true;
    }
    if (!page.route) {
      //navigate
      this.router.navigateByUrl(page.url, { replaceUrl: true });
    } else {
      //this.logout()
    }
  }

  logout() {}
}
