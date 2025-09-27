import { Component } from '@angular/core';

@Component({
  selector: 'app-image-principal',
  templateUrl: './image-principal.component.html',
  styleUrl: './image-principal.component.css'
})
export class ImagePrincipalComponent {

  imagePreview: string | null = "";

  onFileChange(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];

    if (file) {
      // Mostrar vista previa
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }


}
