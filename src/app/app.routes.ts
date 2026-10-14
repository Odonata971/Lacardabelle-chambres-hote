import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then((component) => component.Home),
  },
  {
    path: 'hebergements',
    loadComponent: () => import('./pages/rooms/rooms').then((component) => component.Rooms),
  },
  {
    path: 'hebergements/:slug',
    loadComponent: () => import('./pages/rooms/rooms').then((component) => component.Rooms),
  },
  {
    path: 'galerie',
    loadComponent: () => import('./pages/gallery/gallery').then((component) => component.Gallery),
  },
  {
    path: 'region',
    loadComponent: () => import('./pages/about/about').then((component) => component.About),
  },
  {
    path: 'tarifs',
    loadComponent: () => import('./pages/pricing/pricing').then((component) => component.Pricing),
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact').then((component) => component.Contact),
  },
  {
    path: 'mentions-legales',
    loadComponent: () => import('./pages/contact/contact').then((component) => component.Contact),
  },
  { path: '**', redirectTo: '' },
];
