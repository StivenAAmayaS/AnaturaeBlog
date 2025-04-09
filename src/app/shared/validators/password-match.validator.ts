import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";


export function passwordMatchVaalidator(passwordField: string, confirmPasswordField: string): ValidatorFn {
  return (group: AbstractControl): ValidationErrors | null => {
    const password = group.get(passwordField)?.value;
    const confirmPassword = group.get(confirmPasswordField)?.value;

    if (password && confirmPassword && password !== confirmPassword) {
      group.get(confirmPasswordField)?.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true };
    }

    return null;
  }
}