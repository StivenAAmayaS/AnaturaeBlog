import { Component } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { Article } from "@core/models/article.model";
import { ArticleService } from "@core/services/article.service";


@Component({
  selector: 'app-article-list',
  templateUrl: './article-list.component.html',
  styleUrls: ['./article-list.component.css']
})
export class ArticleListComponent {

  category: string | null = null;

  articles: Article[] = [];
  page: number = 0;
  size: number = 6;
  totalPages = 0;
  totalElements = 0


  constructor(private articleService: ArticleService, private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.queryParamMap.subscribe(params => {
      this.category = params.get('category');
      if (this.category) {
        this.loadArticlesByCategory(this.category, this.size, this.page);
      } else {
        this.loadArticles(this.size, this.page);
      }
    })
  }

  loadArticles(size: number, page: number) {
    this.articleService.getArticles(this.size, this.page).subscribe(response => {
      console.log(response);

      this.articles = response.content;
      this.totalPages = response.totalPages;
      this.totalElements = response.totalElements;
    });
  }

  loadArticlesByCategory(category: string, size: number, page: number) {

    // TODO....
  }

  goToPage(p: number): void {
    if (p >= 0 && p < this.totalPages) {
      this.page = p;
      this.loadArticles(this.size, this.page);
    }
  }


  handleTitleSearch(title: string): void {
    console.log("Searching articles with title:", title);
    this.articleService.searchArticlesByTitle(title).subscribe(data => {
      this.articles = data.content;
    });
  }

  handleCategorySearch(category: string): void {
    console.log("Searching articles with category:", category);
    this.articleService.searchArticlesByCategory(category).subscribe(data => {
      this.articles = data.content;
    });
  }

}



