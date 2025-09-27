import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from '@core/services/auth.service';
import { UserService } from '@core/services/user.service';

@Component({
  selector: 'app-profile',
  template: `
    <div *ngIf="userService.profile" class="profile-container">
      <app-profile-info></app-profile-info>
      <app-profile-tabs></app-profile-tabs>
      <router-outlet></router-outlet>
    </div>
  `,
  styleUrls: ['./profile.styles.css'],
  encapsulation: ViewEncapsulation.None
})
export class ProfileComponent implements OnInit {

    isOwnProfile = false;

    constructor(private route: ActivatedRoute, private authService: AuthService, public userService: UserService) {
    }

    ngOnInit(): void {

      const currentUser = this.authService.getUserInfo();

      this.route.paramMap.subscribe(params => {
        const username = params.get('username');
        if (username) {
          this.isOwnProfile = currentUser?.username === username;
          this.userService.getProfile(username);
        }
      })
    }



    editProfile() {

      console.log("Edit profile clicked");

    }


}
