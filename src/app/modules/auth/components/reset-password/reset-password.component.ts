import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormControl } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from '@core/services/auth.service';
import { passwordMatchVaalidator } from '@shared/validators/password-match.validator';
import { weakPasswordValidator } from '@shared/validators/password-validator';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
})
export class ResetPasswordComponent {
  resetPasswordForm: FormGroup;

  submitted = false;

  token: string = '';
  message = '';
  error = '';

  constructor(private fb: FormBuilder, private route: ActivatedRoute, private authService: AuthService) {
    this.token = this.route.snapshot.queryParamMap.get('token') || '';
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
      const newPassword = this.resetPasswordForm.value.newPassword;

      this.authService.resetPassword(this.token, newPassword).subscribe({
        next: (response) => {
          this.message = response.message;
          this.error = "";
          this.submitted = true;
          setTimeout(() => {
            window.location.href = '/auth/login';
          }, 2000);
        },
        error: () => {
          this.error = "Error al restablecer la contraseña",
          this.message = "";
          this.submitted = true;
        }
      });

    }
  }
}
