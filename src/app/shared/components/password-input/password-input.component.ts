import { Component, Input } from '@angular/core';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-password-input',
  templateUrl: './password-input.component.html',
  styleUrl: './password-input.component.css'
})
export class PasswordInputComponent {
  @Input() control!: FormControl;
  @Input() label: string = 'Contraseña';

  showCriteria = false;

  passwordCriteria = {
    length: false,
    uppercase: false,
    number: false,
    specialChar: false
  };

  onPasswordInput() {
    const errors = this.control.errors?.['weakPassword'];

    if (errors) {
      this.passwordCriteria = errors;
    } else {
      this.passwordCriteria = {
        length: true,
        uppercase: true,
        number: true,
        specialChar: true
      };
    }
    this.showCriteria = !!this.control.value;
  }

  onPasswordBlur() {
    this.showCriteria = !Object.values(this.passwordCriteria).every(Boolean);
  }
}
