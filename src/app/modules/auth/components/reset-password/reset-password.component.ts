import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormControl } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { passwordMatchVaalidator } from '@shared/validators/password-match.validator';
import { weakPasswordValidator } from '@shared/validators/password-validator';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrl: './reset-password.component.css'
})
export class ResetPasswordComponent {
  resetPasswordForm: FormGroup;
  token: string = '';

  constructor(private fb: FormBuilder, private route: ActivatedRoute) {
    this.token = this.route.snapshot.queryParams['token'] || '';
    this.resetPasswordForm = this.fb.group({
      newPassword: new FormControl('', [Validators.required, weakPasswordValidator()]),
      confirmPassword: new FormControl('', [Validators.required]),
    }, {
      validators: passwordMatchVaalidator("newPassword", "confirmPassword")
    });
  }

  get f() {

    return this.resetPasswordForm.controls as { [key: string]: FormControl };
  }

  onSubmit() {
    if (this.resetPasswordForm.valid) {
      console.log(this.resetPasswordForm.value.newPassword);
      console.log(`Token de recuperación: ${this.token}`);
      // Aquí llamarías al backend para actualizar la contraseña
    }
  }
}
