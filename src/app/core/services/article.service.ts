import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Article } from "@core/models/article.model";
import { Paginated } from "@core/models/paginated.model";
import { environment } from "@environments/environment";
import { map, Observable } from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class ArticleService {
  private apiUrl = environment.API_URL;

  constructor(private http: HttpClient) { }

  // Crear un articulo
  createArticle(article: Article): Observable<Article> {
    return this.http.post<Article>(`${this.apiUrl}/api/articles`, article);
  }

  // Listar los artículos
  getArticles(size: number, page:  number): Observable<Paginated<Article>> {
    return this.http.get<Paginated<Article> >(`${this.apiUrl}/api/articles?page=${page}&size=${size}`);
  }

  getArticleBySlug(slug: string): Observable<{data: Article}> {
    return this.http.get<{data: Article}>(`${this.apiUrl}/api/articles/${slug}`);
  }

  searchArticlesByTitle(title: string): Observable<Paginated<Article>> {
    return this.http.get<Paginated<Article>>(`${this.apiUrl}/api/articles?title=${encodeURIComponent(title)}`);
  }

  searchArticlesByCategory(category: string): Observable<Paginated<Article>> {
    return this.http.get<Paginated<Article>>(`${this.apiUrl}/api/articles?category=${encodeURIComponent(category)}`);
  }


}
