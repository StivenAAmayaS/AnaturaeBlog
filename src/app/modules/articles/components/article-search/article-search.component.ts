import { Component, EventEmitter, Output } from "@angular/core";

@Component({
  selector: 'app-article-search',
  templateUrl: './article-search.component.html',
  styleUrls: ['./article-search.component.css']
})
export class ArticleSearchComponent {
  titleQuery: string = '';
  categoryQuery: string = '';

  @Output() searchByTitle = new EventEmitter<string>();
  @Output() searchByCategory = new EventEmitter<string>();

  onTitleInput(): void {
    if (this.titleQuery.trim().length > 15) {
      this.searchByTitle.emit(this.titleQuery.trim());
    }
  }

  onCategoryInput(): void {
    if (this.categoryQuery.trim().length > 0) {
      this.searchByCategory.emit(this.categoryQuery.trim());
    }
  }
}
