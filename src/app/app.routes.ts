import { Routes } from '@angular/router';
import { LoginComponent } from './components/login-component/login-component';
import { RegisterComponent } from './components/register-component/register-component';
import { DashboardComponent } from './components/dashboard-component/dashboard-component';
import { AdminBooksComponent } from './components/admin-books-component/admin-books-component';
import { AdminReservationsComponent } from './components/admin-reservations-component/admin-reservations-component';
import { authGuard } from './core/guards/auth.guard';
import { UserReservations } from './components/user-reservations/user-reservations';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
  { path: 'admin/books', component: AdminBooksComponent, canActivate: [authGuard], data: { role: 'ADMIN' } },
  { path: 'admin/reservations', component: AdminReservationsComponent, canActivate: [authGuard], data: { role: 'ADMIN' } },
  {path:'user/reservations',component:UserReservations,canActivate: [authGuard],data: { role: 'USER' }},
  { path: '**', redirectTo: '/login' }
];
