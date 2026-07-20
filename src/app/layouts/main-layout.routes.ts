import { Routes } from '@angular/router';
import { DaftarKontakComponent } from '@PAGES/daftar-kontak/daftar-kontak.component';
import { DashboardComponent } from '@PAGES/dashboard/dashboard.component';

const routes: Routes = [
  {
    redirectTo: 'dashboard', pathMatch: 'full', path: ''
  },
  {
    path: 'dashboard',
    component: DashboardComponent
  },
  {
    path: 'daftar-kontak',
    component: DaftarKontakComponent
  },
];
export const MainLayoutRoutes = routes;
