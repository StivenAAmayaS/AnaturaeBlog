import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";


export const weakPasswordValidator = (): ValidatorFn => {
  return (control: AbstractControl): ValidationErrors | null => {
    const value: string = control.value || '';

    const errors =  {
      length: value.length >= 8,
      uppercase: /[A-Z]/.test(value),
      number: /\d/.test(value),
      specialChar: /[!@#$%^&*(),.?":{}|<>]/.test(value),
    };

    const isValid = Object.values(errors).every(Boolean);

    return isValid ? null : { weakPassword: errors };
  }
}
