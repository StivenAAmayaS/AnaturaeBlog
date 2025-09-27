import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ArticlesRoutingModule } from './articles-routing.module';
import { RouterModule } from '@angular/router';
import { QuillModule } from 'ngx-quill';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { components } from './components';
import { pages } from './pages';


@NgModule({
  declarations: [

    ...components,
    ...pages,
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    ArticlesRoutingModule,
    QuillModule.forRoot()
  ]
})
export class ArticlesModule { }
