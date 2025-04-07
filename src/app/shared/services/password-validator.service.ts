import { Injectable } from '@angular/core';
import { AbstractControl, ValidationErrors } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class PasswordValidatorService {

  validate(control: AbstractControl): ValidationErrors | null {
    const value = control.value || '';

    const criteria =  {
      length: value.length >= 8,
      uppercase: /[A-Z]/.test(value),
      number: /\d/.test(value),
      specialChar: /[\W_]/.test(value)
    };

    // const valid = Object.values(criteria).every(Boolean);


    return Object.values(criteria).every(Boolean) ? null : { weakPassword: criteria };
  }
}
