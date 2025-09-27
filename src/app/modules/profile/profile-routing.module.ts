import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProfileComponent } from './components/profile.component';
import { ProfileInfoComponent } from './components/profile-info/profile-info.component';
import { ProfileArticlesComponent } from './components/profile-articles/profile-articles.component';
import { ProfileFollowersComponent } from './components/profile-followers/profile-followers.component';
import { ProfileFollowingComponent } from './components/profile-following/profile-following.component';

const routes: Routes = [
  {
    path: ":username",
    component: ProfileComponent,
    children: [
      // { path: '', component: ProfileInfoComponent },
      { path: 'articles', component: ProfileArticlesComponent },
      { path: 'followers', component: ProfileFollowersComponent },
      { path: 'following', component: ProfileFollowingComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProfileRoutingModule { }
