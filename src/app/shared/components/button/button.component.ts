import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  styleUrl: './button.component.css'
})
export class ButtonComponent {
  @Input() label: string = 'Botón';
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() disabled: boolean = false;
  @Input() background: string = '#007bff';
  @Input() color: string = '#fff';
  @Input() fullWidth: boolean = false; 
  @Input() className: string = '';
  @Input() routerLink?: string;

  @Output() clicked = new EventEmitter<void>();
}
