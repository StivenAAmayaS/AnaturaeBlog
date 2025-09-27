import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from '@core/services/auth.service';
import { UserService } from '@core/services/user.service';

@Component({
  selector: 'app-profile-articles',
  templateUrl: './profile-articles.component.html',
  styleUrl: './profile-articles.component.css'
})
export class ProfileArticlesComponent {

  articles: any[] = [];
  loading = true;

  constructor(private userService: UserService) { }

  ngOnInit(): void {
    const username = this.userService.profile?.username;

    if(username) {
      this.getArticles(username);
    }
  }

  getArticles(username: string) {
    this.userService.getUserArticles(username).subscribe({
      next: (response: any) => {
        this.articles = response.data;
        this.loading = false;
        console.log("User articles loaded: ", response.data);
      },
      error: (error: any) => {
        console.error("Error loading user articles: ", error);
      }
    })
  }

}
