import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProfileRoutingModule } from './profile-routing.module';
import { ProfileComponent } from './components/profile.component';
import { ProfileInfoComponent } from './components/profile-info/profile-info.component';
import { ProfileArticlesComponent } from './components/profile-articles/profile-articles.component';
import { ProfileFollowersComponent } from './components/profile-followers/profile-followers.component';
import { ProfileFollowingComponent } from './components/profile-following/profile-following.component';
import { ProfileTabsComponent } from './components/profile-tabs/profile-tabs.component';
import { SharedModule } from '@shared/shared.module';

@NgModule({
  declarations: [
    ProfileComponent,
    ProfileInfoComponent,
    ProfileArticlesComponent,
    ProfileFollowersComponent,
    ProfileFollowingComponent,
    ProfileTabsComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    ProfileRoutingModule
  ]
})
export class ProfileModule { }
