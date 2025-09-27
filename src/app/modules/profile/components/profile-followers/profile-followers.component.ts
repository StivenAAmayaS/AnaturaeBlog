import { Component } from '@angular/core';
import { UserService } from '@core/services/user.service';
import { response } from 'express';

@Component({
  selector: 'app-profile-followers',
  templateUrl: './profile-followers.component.html',
  styleUrl: './profile-followers.component.css'
})
export class ProfileFollowersComponent {

  followers: any[] = [];
  loading: boolean = true;

  constructor(private userService: UserService) {
  }

  ngOnInit(): void {
    const username = this.userService.profile?.username;
    if(username) {
      this.getFollowers(username);
      this.loading = false;
    }
  }

  getFollowers(username: string) {
    this.userService.getUserFollowers(username).subscribe(
      (response: any) => {
        console.log("Followers loaded: ", response);
        this.followers = response.data;
      } , (error: any) => {
        console.error("Error loading followers: ", error);
      }
    )
  }

}
