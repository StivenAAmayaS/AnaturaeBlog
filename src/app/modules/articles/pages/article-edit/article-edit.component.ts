import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-article-edit',
  template: `<app-article-editor [initialData]="article" (formSubmit)="onEdit($event)"></app-article-editor>`
})
export class ArticleEditComponent implements OnInit {

  article = {
    title: 'Artículo existente',
    description: 'Descripción...',
    content: '<h1>Titulo del contenido</h1>',
    tags: ["angular", "typescript", "frontend"]
  };


  ngOnInit(): void {
    // En proyecto real: cargar el articulo por ID desde el backend
  }

  onEdit(data: any): void {
    console.log("Editar articulo", data);
  }
}
