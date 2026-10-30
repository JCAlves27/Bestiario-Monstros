import { Component } from '@angular/core';
import { Header } from './shared/components/layout/header/header';
import { Footer } from './shared/components/layout/footer/footer';

@Component({
  selector: 'app-root',
  imports: [Header, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class Monstros {
  title = 'Catálogo de Monstros';
}
