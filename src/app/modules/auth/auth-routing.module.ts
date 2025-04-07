import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { EMPTY_STRING, INTERNAL_PATHS } from '@data/constants/routes';
import { RegisterComponent } from './components/register/register.component';
import { ForgotPasswordComponent } from './components/forgot-password/forgot-password.component';
import { ResetPasswordComponent } from './components/reset-password/reset-password.component';

const routes: Routes = [
  { path: EMPTY_STRING, redirectTo: "/", pathMatch: 'full' },
  { path: INTERNAL_PATHS.AUTH_ROUTES.LOGIN, component: LoginComponent },
  { path: INTERNAL_PATHS.AUTH_ROUTES.REGISTER, component: RegisterComponent},
  { path: INTERNAL_PATHS.AUTH_ROUTES.FORGOT_PWD, component: ForgotPasswordComponent},
  { path: INTERNAL_PATHS.AUTH_ROUTES.RESET_PWD, component: ResetPasswordComponent},
   { path: '**', redirectTo: "/", pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuthRoutingModule { }
