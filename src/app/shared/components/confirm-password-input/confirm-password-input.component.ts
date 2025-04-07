import { Component, Input, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-confirm-password-input',
  templateUrl: './confirm-password-input.component.html',
  styleUrl: './confirm-password-input.component.css'
})
export class ConfirmPasswordInputComponent implements OnInit{
  @Input() passwordControl!: FormControl;
  @Input() confirmControl!: FormControl;
  @Input() label: string = 'Confirmar contraseña';

  passwordsMatch = true;

  ngOnInit() {

    // Escuchar cambios en ambos controles
    this.passwordControl.valueChanges.subscribe(() => this.validatePasswords());
    this.confirmControl.valueChanges.subscribe(() => this.validatePasswords());
  }

  private validatePasswords() {
    this.passwordsMatch = this.passwordControl.value === this.confirmControl.value;

    if (this.passwordsMatch) {
      this.confirmControl.setErrors(null);
    } else {
      this.confirmControl.setErrors({ mismatch: true });
    }
  }
}
