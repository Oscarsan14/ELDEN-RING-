import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'inicio',
    loadComponent: () => import('./inicio/inicio.page').then((m) => m.InicioPage),
  },
  {
    path: '',
    redirectTo: 'inicio',
    pathMatch: 'full',
  },
  {
    path: 'tierras _intermedias_menu',
    loadComponent: () => import('./tierras _intermedias_menu/tierras _intermedias_menu.page').then((m) => m.MenuPage),
  },
];
