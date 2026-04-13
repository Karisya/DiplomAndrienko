import { Routes } from '@angular/router';
import { authGuardFn } from './core/guards/auth.guard';
import { registrGuardFn } from './core/guards/registration.guard';
import { LoginPageComponent } from './pages/auth/login-page.component';
import { RegistrationPageComponent } from './pages/auth/registration-page.component';
import { CabinetPageComponent } from './pages/cabinet/cabinet-page.component';
import { ContactsPageComponent } from './pages/contacts/contacts-page.component';
import { HomePageComponent } from './pages/home/home-page.component';
import { SchedulePageComponent } from './pages/schedule/schedule-page.component';
import { ServicesPageComponent } from './pages/services/services-page.component';
import { TrainersPageComponent } from './pages/trainers/trainers-page.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  { path: 'home', component: HomePageComponent },
  {
    path: 'registration',
    component: RegistrationPageComponent,
    canActivate: [registrGuardFn],
  },
  {
    path: 'login',
    component: LoginPageComponent,
    canActivate: [registrGuardFn],
  },
  {
    path: 'fitness-services',
    component: ServicesPageComponent,
    canActivate: [authGuardFn],
  },
  {
    path: 'trainers',
    component: TrainersPageComponent,
    canActivate: [authGuardFn],
  },
  {
    path: 'schedule',
    component: SchedulePageComponent,
    canActivate: [authGuardFn],
  },
  {
    path: 'contacts',
    component: ContactsPageComponent,
    canActivate: [authGuardFn],
  },
  {
    path: 'cabinet',
    component: CabinetPageComponent,
    canActivate: [authGuardFn],
  },
  { path: '**', redirectTo: 'home' },
];
