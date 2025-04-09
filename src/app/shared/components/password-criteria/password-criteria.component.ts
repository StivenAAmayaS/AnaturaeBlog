import { Component, Input } from '@angular/core';
import { AbstractControl } from '@angular/forms';

@Component({
  selector: 'app-password-criteria',
  templateUrl: './password-criteria.component.html',
  styleUrl: './password-criteria.component.css'
})
export class PasswordCriteriaComponent {


  @Input() control!: AbstractControl | null;
  @Input() isFocused: boolean = false;

  get criteria() {
    const errors = this.control?.errors?.['weakPassword'];
    if (errors) return errors;

    if (this.control?.value) {
      return {
        length: true,
        uppercase: true,
        number: true,
        specialChar: true
      };
    }

    return {};
  }

  get shouldDisplay() {
    const hasValue = !!this.control?.value;
    const hasErrors = !!this.control?.errors?.['weakPassword'];
    return hasValue && (this.isFocused || hasErrors);
  }
}
