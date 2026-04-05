import { Routes } from '@angular/router';
import { AlertListing } from './alert-listing/alert-listing';
import { Login } from './login/login';

export const routes: Routes = [
    {path: 'login', component: Login},
    {path: 'alerts', component: AlertListing},
    {path: '', redirectTo: 'login', pathMatch: 'full'}
];
