import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Raridade } from '../../models/raridade';
import { CartaService } from '../../services/cartas';

@Component({
  selector: 'app-lista-cartas',
  imports: [CommonModule, FormsModule],
  templateUrl: './lista-cartas.html',
  styleUrl: './lista-cartas.css'
})
export class ListaCartas {
  public cartaService = inject(CartaService);
  
  cartas = this.cartaService.cartas;
  
  filtroRaridade = signal<string>('Todas');
  raridades = ['Todas', ...Object.values(Raridade)];

  cartasFiltradas = computed(() => {
    const lista = this.cartas();
    const filtro = this.filtroRaridade();
    
    if (filtro === 'Todas') return lista;
    return lista.filter((c) => c.raridade === filtro);
  });

  obterCorRaridade(raridade: string): string {
    switch (raridade) {
      case 'Comum': return 'border-secondary';
      case 'Incomum': return 'border-success';
      case 'Raro': return 'border-primary';
      case 'Heroico': return 'border-warning';
      case 'Lendário': return 'border-danger';
      default: return 'border-dark';
    }
  }

  obterCorBadge(raridade: string): string {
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