import { Routes } from '@angular/router';
import { authGuard } from '@core/guards/auth.guard';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';
import { MainLayoutRoutes } from './layouts/main-layout.routes';
import { loginGuard } from '@core/guards/login.guard';

export const routes: Routes = [
    {
      path: '',
      redirectTo: 'login',
      pathMatch: 'full'
    },
    {
      path: 'u',
      canActivate: [authGuard],
      component: MainLayoutComponent,
      children: MainLayoutRoutes
    },

    //MARK: AUTHENTICATION
    {
        path: 'login',
        canActivate: [loginGuard],
        loadComponent: () => import('./PAGES/authentication/login/login.component').then(m => m.LoginComponent)
    },

    {
        path: '**',
        loadComponent: () => import('./PAGES/authentication/page404/page404.component').then(m => m.Page404Component)
    }
];
