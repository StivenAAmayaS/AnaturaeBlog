import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ArticlesRoutingModule } from './articles-routing.module';
import { ArticleCreateComponent } from './components/article-create/article-create.component';
import { ArticleListComponent } from './components/article-list/article-list.component';
import { ArticleDetailComponent } from './components/article-detail/article-detail.component';
import { RouterModule } from '@angular/router';


@NgModule({
  declarations: [
    ArticleCreateComponent,
    ArticleListComponent,
    ArticleDetailComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    ArticlesRoutingModule
  ]
})
export class ArticlesModule { }
