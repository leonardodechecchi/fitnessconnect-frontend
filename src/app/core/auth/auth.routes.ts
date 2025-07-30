import { Routes } from '@angular/router';
import { LoginPage } from './login/login-page';

export const authRoutes: Routes = [
  {
    path: 'login',
    component: LoginPage,
  },
];
