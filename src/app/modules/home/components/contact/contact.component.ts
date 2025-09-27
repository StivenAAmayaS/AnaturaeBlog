import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  onSubmit() {
  // Aquí puedes conectar con backend, mostrar alert o resetear el formulario
  console.log('Mensaje enviado (simulado)');
}
}
