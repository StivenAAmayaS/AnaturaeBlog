import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ArticleCreateComponent } from './pages/article-create/article-create.component';
import { ArticleEditComponent } from './pages/article-edit/article-edit.component';
import { ArticleListComponent } from './pages/article-list/article-list.component';
import { ArticleViewComponent } from './pages/article-view/article-view.component';
import { authGuard } from '@core/guards/auth.guard';

const routes: Routes = [
  { path: "", component: ArticleListComponent },
  { path: "create", component: ArticleCreateComponent, canActivate: [authGuard] },
  { path: "edit/:id", component: ArticleEditComponent, canActivate: [authGuard] },
  { path: ":slug", component: ArticleViewComponent},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ArticlesRoutingModule { }
