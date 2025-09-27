import { Component, Input } from '@angular/core';
import { Article } from '@core/models/article.model';

@Component({
  selector: 'app-article-detail',
  templateUrl: './article-detail.component.html',
  styleUrl: './article-detail.component.css'
})
export class ArticleDetailComponent {
  @Input() article!:  Article;
}
