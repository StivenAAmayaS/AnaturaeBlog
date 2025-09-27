import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-avatar',
  templateUrl: './avatar.component.html',
  styleUrl: './avatar.component.css'
})
export class AvatarComponent {

  @Input() src?: string;
  @Input() alt: string = 'Avatar de usuario';
  @Input() size: number = 40;

  get avatarUrl(): string {
    return this.src?.trim() ? this.src : 'assets/default-avatar.svg';
  }

  get styles() {
    return {
      with: `${this.size}px`,
      height: `${this.size}px`,
      borderRadius: '50%',
      objectFit: 'cover',
    }
  }
}
