import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'create-session',
    pathMatch: 'full'
  },
  {
    path: 'create-session',
    loadComponent: () => import('./presentation/pages/create-session/create-session').then(m => m.CreateSession)
  }
];
