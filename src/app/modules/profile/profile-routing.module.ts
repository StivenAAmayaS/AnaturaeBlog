import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProfileComponent } from './components/profile.component';
import { ProfileInfoComponent } from './components/profile-info/profile-info.component';
import { ProfileArticlesComponent } from './components/profile-articles/profile-articles.component';

const routes: Routes = [
  { 
    path: "", 
    component: ProfileComponent,
    children: [
      { path: '', component: ProfileInfoComponent },
      { path: 'articles', component: ProfileArticlesComponent },
    ] 
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProfileRoutingModule { }
