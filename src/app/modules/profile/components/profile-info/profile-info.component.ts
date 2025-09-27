import { Component, Input } from '@angular/core';
import { UserService } from '@core/services/user.service';

@Component({
  selector: 'app-profile-info',
  templateUrl: './profile-info.component.html',
})
export class ProfileInfoComponent {

  constructor(public userService: UserService) {}

  followUser() {
    console.log("userService: ", this.userService.profile);
    this.userService.followUser(this.userService.profile?.username);
  }

  unfollowUser() {

  }

  editProfile() {
    console.log("Edit profile clicked");
  }
}
