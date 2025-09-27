import { Component, OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'app-quotes',
  templateUrl: './quotes.component.html',
  styleUrl: './quotes.component.css'
})
export class QuotesComponent implements OnInit, OnDestroy {
  quotes: string[] = [
    '“La Tierra no nos pertenece, nosotros pertenecemos a la Tierra.”',
    '“Cada acción cuenta. Incluso una gota puede formar océanos.”',
    '“Cuidar la naturaleza es cuidarnos a nosotros mismos.”'
  ];

  current = 0;
  intervalId: any;

  ngOnInit(): void {
    this.intervalId = setInterval(() => {
      this.current = (this.current + 1) % this.quotes.length;
    }, 5000); // cambia cada 5 segundos
  }

  ngOnDestroy(): void {
    clearInterval(this.intervalId);
  }
}
