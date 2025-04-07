import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { AuthService } from '@core/services/auth.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrl: '../profile.styles.css',
  encapsulation: ViewEncapsulation.None
})
export class ProfileComponent implements OnInit {
  
    user: any = null;

    constructor(private authService: AuthService) {
    }
  
    ngOnInit(): void {
      this.authService.user$.subscribe(
        user => {
          this.user = user;
        }
      )
  
    }

    editProfile() {
      console.log("Edit profile clicked");
      
    }

    
}
