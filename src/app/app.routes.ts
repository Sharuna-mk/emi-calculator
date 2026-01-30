import { Routes } from '@angular/router';
import { LandingPage } from './pages/landing-page/landing-page';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Emicalculator } from './pages/emicalculator/emicalculator';
import { Pnf } from './pages/pnf/pnf';

export const routes: Routes = [
    {
        path:'',component:LandingPage
    },
    {
        path:'login',component:Login
    },
    {
        path:'register',component:Register
    },
    {
        path:'emicalculator',component:Emicalculator
    },
    {
        path:'**',component:Pnf
    },

];
