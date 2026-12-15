import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'crearelemento',
    loadComponent: () =>
      import('./pages/crearelemento/crearelemento.page').then(
        (m) => m.CrearelementoPage,
      ),
  },
  {
    path: 'crearmenudesayunos/:menuId',
    loadComponent: () =>
      import('./pages/crearmenudesayunos/crearmenudesayunos.page').then(
        (m) => m.CrearmenudesayunosPage,
      ),
  },
  {
    path: 'crearmenucomidas',
    loadComponent: () =>
      import('./pages/crearmenucomidas/crearmenucomidas.page').then(
        (m) => m.CrearmenucomidasPage,
      ),
  },
];
