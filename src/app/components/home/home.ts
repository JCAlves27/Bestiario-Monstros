import { Component, inject } from '@angular/core';
import { MonstroService } from '../../services/monstros';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
remover(arg0: number|undefined) {
throw new Error('Method not implemented.');
}
  private monstroService = inject(MonstroService);

  monstros = this.monstroService.monstros;
  total = this.monstroService.total;

  removerMonstro(id: number | undefined) {
    if (id !== undefined) {
      this.monstroService.removerMonstro(id);
    }
  }
}