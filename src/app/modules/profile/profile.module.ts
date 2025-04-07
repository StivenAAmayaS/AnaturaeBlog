import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProfileRoutingModule } from './profile-routing.module';
import { ProfileComponent } from './components/profile.component';
import { ProfileInfoComponent } from './components/profile-info/profile-info.component';
import { ProfileArticlesComponent } from './components/profile-articles/profile-articles.component';

@NgModule({
  declarations: [
    ProfileComponent,
    ProfileInfoComponent,
    ProfileArticlesComponent,
  ],
  imports: [
    CommonModule,
    ProfileRoutingModule
  ]
})
export class ProfileModule { }
