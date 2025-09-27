import { Component, OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'app-featured-articles',
  templateUrl: './featured-articles.component.html',
  styleUrl: './featured-articles.component.css'
})
export class FeaturedArticlesComponent implements OnInit, OnDestroy {
  articles = [
    {
      title: 'El poder del reciclaje en tu día a día',
      description: 'Consejos prácticos para reducir tu huella ecológica desde casa.',
      image: 'assets/img/imagen1.webp',
      author: { name: 'Lucía Gómez', avatar: 'assets/profiles/lucia.jpg' },
      slug: 'reciclaje-diario'
    },
    {
      title: 'Energía solar: mitos y realidades',
      description: '¿Es viable la energía limpia para todos?',
      image: 'assets/img/imagen2.webp',
      author: { name: 'Andrés Torres', avatar: 'assets/profiles/andres.jpg' },
      slug: 'energia-solar-mitos'
    },
    {
      title: 'Biodiversidad urbana: naturaleza en la ciudad',
      description: 'Cómo los parques y jardines ayudan al equilibrio ecológico.',
      image: 'assets/img/imagen3.webp',
      author: { name: 'Mónica Rivas', avatar: 'assets/profiles/monica.jpg' },
      slug: 'biodiversidad-urbana'
    }
  ];

  currentIndex = 0;
  intervalId: any;

  ngOnInit() {
    this.intervalId = setInterval(() => {
      this.nextSlide();
    }, 5000); // cambia cada 5s
  }

  ngOnDestroy() {
    clearInterval(this.intervalId);
  }

  nextSlide() {
    this.currentIndex = (this.currentIndex + 1) % this.articles.length;
  }

  prevSlide() {
    this.currentIndex = (this.currentIndex - 1 + this.articles.length) % this.articles.length;
  }

  goToArticle(slug: string) {
    // Redirección usando router o href, según prefieras
  }

}
