import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { authGuard } from '@core/guards/auth.guard';
import { EMPTY_STRING, INTERNAL_PATHS } from '@data/constants/routes';
import { SkeletonComponent } from '@layout/skeleton/skeleton.component';
import { AboutModule } from '@modules/about/about.module';
import { ArticlesModule } from '@modules/articles/articles.module';
import { AuthModule } from '@modules/auth/auth.module';
import { ContactModule } from '@modules/contact/contact.module';
import { DashboardModule } from '@modules/dashboard/dashboard.module';
import { HomeModule } from '@modules/home/home.module';
import { ProfileModule } from '@modules/profile/profile.module';
import { SettingsModule } from '@modules/settings/settings.module';

const routes: Routes = [
  {
    path: EMPTY_STRING,
    component: SkeletonComponent,
    children: [
      {
        path: EMPTY_STRING,
        loadChildren: () => import('@modules/home/home.module').then((m): typeof HomeModule => m.HomeModule),
      },
      {
        path: INTERNAL_PATHS.APP_DEFAULT,
        loadChildren: () => import('@modules/home/home.module').then((m): typeof HomeModule => m.HomeModule),
      },
      {
        path: INTERNAL_PATHS.ABOUT,
        loadChildren: () => import('@modules/about/about.module').then((m): typeof AboutModule => m.AboutModule),
      },
      {
        path: INTERNAL_PATHS.CONTACT,
        loadChildren: () => import('@modules/contact/contact.module').then((m): typeof ContactModule => m.ContactModule),
      },
      {
        path: INTERNAL_PATHS.AUTH,
        loadChildren: () => import('@modules/auth/auth.module').then((m): typeof AuthModule => m.AuthModule),
      },
      {
        path: INTERNAL_PATHS.DASHBOARD,
        loadChildren: () => import('@modules/dashboard/dashboard.module').then((m): typeof DashboardModule => m.DashboardModule),
        canActivate: [authGuard],
      },
      {
        path: INTERNAL_PATHS.PROFILE,
        loadChildren: () => import('@modules/profile/profile.module').then((m): typeof ProfileModule => m.ProfileModule),
        canActivate: [authGuard],
      },
      {
        path: INTERNAL_PATHS.SETTINGS,
        loadChildren: () => import('@modules/settings/settings.module').then((m): typeof SettingsModule => m.SettingsModule),
        canActivate: [authGuard],
      },
      {
        path: INTERNAL_PATHS.ARTICLES,
        loadChildren: () => import('@modules/articles/articles.module').then((m): typeof ArticlesModule => m.ArticlesModule),
        canActivate: [authGuard],
      },
      { path: '**', redirectTo: EMPTY_STRING, pathMatch: 'full' },
    ],
  },
  { path: '**', redirectTo: EMPTY_STRING, pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: true })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
