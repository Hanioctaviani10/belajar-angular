import { Routes } from '@angular/router';
import { DaftarKontakComponent } from '@PAGES/daftar-kontak/daftar-kontak.component';
import { DashboardComponent } from '@PAGES/dashboard/dashboard.component';

const routes: Routes = [
  {
    redirectTo: 'dashboard', pathMatch: 'full', path: ''
  },
  {
    path: 'dashboard',
    loadComponent: () => import('../PAGES/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: 'daftar-kontak',
    loadComponent: () => import('../PAGES/daftar-kontak/daftar-kontak.component').then(m => m.DaftarKontakComponent)
  },
];
export const MainLayoutRoutes = routes;
