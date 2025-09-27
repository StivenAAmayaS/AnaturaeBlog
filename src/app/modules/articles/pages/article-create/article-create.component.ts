import { Component } from '@angular/core';
import { ArticleService } from '@core/services/article.service';

@Component({
  selector: 'app-article-create',
  template: `<app-article-editor (formSubmit)="onCreate($event)"></app-article-editor>`
})
export class ArticleCreateComponent {
  constructor(private articleService: ArticleService) { }

  onCreate(data: any) {
    // Logica para llamar el servicio para el guardado del artículo
    this.articleService.createArticle(data).subscribe({
      next: (response) => {
        console.log("Artículo creado con éxito", response);
      },
      error: (error) => {
        console.error("Error al crear el artículo", error);
      }
    })

  }

}
