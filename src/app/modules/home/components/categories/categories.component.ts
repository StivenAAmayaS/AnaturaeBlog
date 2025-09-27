import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-categories',
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.css'
})
export class CategoriesComponent {
  categories = [
    {
      name: 'Reciclaje',
      description: 'Ideas y guías para reducir, reutilizar y reciclar.',
      icon: '♻️',
      slug: 'reciclaje'
    },
    {
      name: 'Energías limpias',
      description: 'Explora las alternativas sostenibles de energía.',
      icon: '⚡',
      slug: 'energias-limpias'
    },
    {
      name: 'Biodiversidad',
      description: 'Protege la vida natural en tu entorno.',
      icon: '🦋',
      slug: 'biodiversidad'
    },
    {
      name: 'Consumo responsable',
      description: 'Decisiones conscientes por un futuro verde.',
      icon: '🛒',
      slug: 'consumo-responsable'
    }
  ];

  constructor(private router: Router) {}

  navigateTo(slug: string) {
    this.router.navigate(['/categories', slug]);
  }
}
