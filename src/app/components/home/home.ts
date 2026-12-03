import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgClass } from '@angular/common';
import { MonstroService } from '../../services/monstros';
import { CartaService } from '../../services/cartas';
import { HotToastService } from '@ngxpert/hot-toast';
import { Monstro } from '../../models/monstros.model';

@Component({
  selector: 'app-home',
  imports: [RouterLink, NgClass],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  private monstroService = inject(MonstroService);
  private toast = inject(HotToastService);

  public cartaService = inject(CartaService);

  monstros = this.monstroService.monstros;

  removerMonstro(id: number | undefined) {
    if (!id) return;

    const confirmou = window.confirm('Tem certeza que deseja remover este monstro?');

    if (confirmou) {
      this.monstroService.removerMonstro(id).then(() => {
        this.toast.success('Monstro removido com sucesso!');
      });
    }
  }

  favoritar(monstro: Monstro) {
    if (this.cartaService.verificarSeFoiFavoritado(monstro.id!)) {
      this.cartaService.desfavoritar(monstro.id!).then(() => {
        this.toast.success('Carta removida dos favoritos!');
      });
    } else {
      this.cartaService.favoritar(monstro).then(() => {
        this.toast.success('Carta adicionada aos favoritos!');
      });
    }
  }

  CorRaridade(raridade: string): string {
    switch (raridade) {
      case 'Comum': return 'bg-secondary text-white';
      case 'Incomum': return 'bg-success text-white';
      case 'Raro': return 'bg-primary text-white';
      case 'Heroico': return 'bg-warning text-dark';
      case 'Lendário': return 'bg-danger text-white';
      default: return 'bg-dark text-white';
    }
  }
}