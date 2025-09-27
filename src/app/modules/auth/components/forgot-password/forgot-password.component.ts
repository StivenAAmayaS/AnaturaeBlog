import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { AuthService } from '@core/services/auth.service';
import { environment } from '@environments/environment';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
})
export class ForgotPasswordComponent {
  forgotPasswordForm: FormGroup;

  submitted = false;

  message = "";
  error = ""

  constructor(private fb: FormBuilder, private authService: AuthService) {
    this.forgotPasswordForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
    });
  }

  get f() {
    console.log(this.forgotPasswordForm.controls);

    return this.forgotPasswordForm.controls;
  }

  onSubmit() {


    if (this.forgotPasswordForm.valid) {
      const email = this.forgotPasswordForm.value.email;

      this.authService.forgotPassword(email, environment.resetPasswordUrl).subscribe({
        next: (response) => {

          this.message = response.message;
          this.error = "";
          this.submitted = true;
        },
        error: (error) =>{

          this.error = "Error inesperado al enviar el correo"
          this.message = "";
          this.submitted = true;
        }
      });
    }
  }

}
