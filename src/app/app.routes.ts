import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Register } from './register/register';
import { TodoDashboard } from './todo-dashboard/todo-dashboard';

export const routes: Routes = [

    {
        path: '',
        component:Login
    },
    {
        path:'register',
        component:Register
    },
    {
        path: 'login',
        component:Login
    },
    {
        path: 'Dashboard/:name/:userId',
        component:TodoDashboard
    }
];
