import { Component } from '@angular/core';
import { AbstractControl, AbstractControlOptions, FormBuilder, FormGroup, FormControl, ValidationErrors, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '@core/services/auth.service';
import { passwordMatchVaalidator } from '@shared/validators/password-match.validator';
import { weakPasswordValidator } from '@shared/validators/password-validator';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  // styleUrl: './register.component.css'
})
export class RegisterComponent {
  registerForm: FormGroup;
  // showCriteria = false;

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {
    this.registerForm = this.fb.group({
      username: new FormControl("", [Validators.required, Validators.minLength(6)]),
      email: new FormControl("", [Validators.required, Validators.email]),
      password: new FormControl("", [Validators.required, weakPasswordValidator()]),
      confirmPassword: new FormControl('', [Validators.required])
    }, {
      validators: passwordMatchVaalidator('password', 'confirmPassword')
    });
  }

  get f() {

    return this.registerForm.controls as { [key: string]: FormControl };
  }
  
  register() {
    const userData = this.registerForm.getRawValue();

    this.authService.register(userData).subscribe({
      next: (response) => {
        console.log('Usuario registrado:', response);
        this.router.navigate(['/auth/login']);
      },
      error: (error) => {
        // console.error('Error al registrar usuario:', error.error);
      }
    });
  }

  onSubmit() {
    if (this.registerForm.invalid) {
      return;
    }

    this.register();

    // console.log('Formulario válido:', this.registerForm.value);

  }
}
