import { Component, Input } from '@angular/core';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'app-floating-input',
  templateUrl: './floating-input.component.html',
  styleUrl: './floating-input.component.css'
})
export class FloatingInputComponent {
  @Input() formGroup!: FormGroup;
  @Input() controlName!: string;
  @Input() label!: string;;
  @Input() type: string = 'text';
  @Input() errorMessages: { [key: string]: string } = {};

  isFocused: boolean = false;

  @Input() showCriteria: boolean = false;
  
  get control() {
    return this.formGroup.get(this.controlName);
  }

  get errorMessagesList(): string[] {
    const messages: string[] = [];

    if(this.control && this.control.touched && this.control.errors) {
      const errors = this.control.errors;

      for (const key in errors) {
        if (this.errorMessages[key]) {
          messages.push(this.errorMessages[key]);
        }
      }
    }
    return messages;
  }

  get isTouched() {
    return this.control?.touched || this.control?.dirty;
  }

  onFocus() {
    this.isFocused = true
  }

  onBlur() {
    this.isFocused = false;
  }
}


