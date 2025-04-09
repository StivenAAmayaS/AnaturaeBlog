import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { EMPTY_STRING, INTERNAL_PATHS } from '@data/constants/routes';
import { RegisterComponent } from './components/register/register.component';
import { ForgotPasswordComponent } from './components/forgot-password/forgot-password.component';
import { ResetPasswordComponent } from './components/reset-password/reset-password.component';
import { AuthComponent } from './components/auth.component';
import { AUTH_PAGE_CONFIG } from './auth-page.config';

const routes: Routes = [
  { path: EMPTY_STRING, redirectTo: "/", pathMatch: 'full' },
  { 
    path: '',
    component: AuthComponent,
    children: [
      { path: INTERNAL_PATHS.AUTH_ROUTES.LOGIN, component: LoginComponent, data: AUTH_PAGE_CONFIG['login'] },
      { path: INTERNAL_PATHS.AUTH_ROUTES.REGISTER, component: RegisterComponent, data: AUTH_PAGE_CONFIG['register'] },
      { path: INTERNAL_PATHS.AUTH_ROUTES.FORGOT_PWD, component: ForgotPasswordComponent, data: AUTH_PAGE_CONFIG['forgot'] },
      { path: INTERNAL_PATHS.AUTH_ROUTES.RESET_PWD, component: ResetPasswordComponent, data: AUTH_PAGE_CONFIG['reset-password'] },
    ]
  },
  { path: '**', redirectTo: "/", pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuthRoutingModule { }
