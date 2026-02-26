import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { ServiceDetailComponent } from './pages/service-detail/service-detail';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'servicios/:id', component: ServiceDetailComponent },
    { path: '**', redirectTo: '' }
];
