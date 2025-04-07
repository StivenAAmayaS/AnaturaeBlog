import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '@core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  loginForm: FormGroup;
  isSubmitted = false;

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  get f() {
    return this.loginForm.controls;
  }

  login() {
    const form = this.loginForm.getRawValue();

    this.authService.login(form).subscribe({
      next: (value) => {
        console.log('Inicio de sesión exitoso:', value);
        this.router.navigate(['/dashboard']);
      }, error: (error) => {
        // console.error('Error al iniciar sesión:', error.error);
      }
    })
  }

  onSubmit() {

    this.isSubmitted = true;
    if (this.loginForm.invalid) {
      return;
    }

    // console.log('Formulario válido:', this.loginForm.value);
    this.login();


  }
}
