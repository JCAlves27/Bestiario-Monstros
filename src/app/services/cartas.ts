import { Service, inject, signal } from '@angular/core';
import { DbService } from './dbService';
import { Carta } from '../models/cartas.model';
import { Monstro } from '../models/monstros.model';

@Service()
export class CartaService {
  private dbService = inject(DbService);

  private cartaSignal = signal<Carta[]>([]);
  cartas = this.cartaSignal.asReadonly();

  constructor() {
    this.carregarCartas();
  }

  private carregarCartas() {
    this.dbService.cartas.toArray().then((lista) => {
      this.cartaSignal.set(lista);
    });
  }

  verificarSeFoiFavoritado(monstroId: number): boolean {
    return this.cartaSignal().some((c) => c.monstroId === monstroId);
  }

  favoritar(monstro: Monstro) {
    if (this.verificarSeFoiFavoritado(monstro.id!)) {
      return Promise.resolve();
    }

    const nomeCarta = monstro.nome + ' (' + monstro.raridade + ')';

    const novaCarta: Carta = {
      nome: nomeCarta,
      raridade: monstro.raridade,
      poder: this.calcularPoder(monstro.desafio),
      favorito: true,
      monstroId: monstro.id!
    };

    return this.dbService.cartas.add(novaCarta).then((novoId) => {
      novaCarta.id = novoId;
      this.cartaSignal.update((lista) => [...lista, novaCarta]);
    });
  }

  desfavoritar(monstroId: number) {
    const carta = this.cartaSignal().find((c) => c.monstroId === monstroId);
    
    if (!carta || !carta.id) {
      return Promise.resolve();
    }

    return this.dbService.cartas.delete(carta.id).then(() => {
      this.cartaSignal.update((lista) => lista.filter((c) => c.monstroId !== monstroId));
    });
  }

  private calcularPoder(nd: number): number {
    if (nd >= 1 && nd <= 4) {
      return Math.floor(Math.random() * 31) + 10; 
    } else if (nd >= 5 && nd <= 10) {
      return Math.floor(Math.random() * 51) + 50; 
    } else if (nd >= 11 && nd <= 14) {
      return Math.floor(Math.random() * 41) + 110;
    } else if (nd >= 15 && nd <= 20) {
      return Math.floor(Math.random() * 41) + 160;
    } else {
      return Math.floor(Math.random() * 100) + 210;
    }
  }
}