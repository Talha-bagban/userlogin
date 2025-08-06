import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { LayoutComponent } from './pages/layout/layout.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { authGuard } from './auth/auth.guard';
import { ApprovalComponent } from './pages/approval/approval.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { DemoComponent } from './pages/demo/demo/demo.component';

export const routes: Routes = [
   
   
    {
        path : '',
        redirectTo : 'login',
        pathMatch : 'full'
    },
    {
        path : 'login',
        component: LoginComponent
    },
    {
        path: '',
        component: LayoutComponent,
        children: [
            {
                path: 'dashboard',
                component: DashboardComponent,
                canActivate: [authGuard] 
            },
            {
                path: 'approval',
                component: ApprovalComponent
            },
            {
                path: 'profile',
                component: ProfileComponent
            },
            {
                path: 'Products',
                component: DemoComponent
            }
        ]
    }
];
