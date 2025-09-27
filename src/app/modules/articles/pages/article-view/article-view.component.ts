import { Component } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { Article } from "@core/models/article.model";
import { ArticleService } from "@core/services/article.service";

@Component({
  selector: 'app-article-view',
  template: `<app-article-detail *ngIf="article" [article]="article"></app-article-detail>`
})
export class ArticleViewComponent {
  article?: Article;

  constructor( private route: ActivatedRoute, private articleService: ArticleService) {

  }

  ngOnInit() {
    const slug = this.route.snapshot.paramMap.get('slug');
    if (slug) {
      this.loadArticleBySlug(slug);
    } else {
      console.error("Article title not found in route parameters.");
    }
  }

  loadArticleBySlug(slug: string) {
    this.articleService.getArticleBySlug(slug).subscribe(response => {
      this.article = response.data;
      console.log("Article loaded:", this.article);
    });
  }
}

