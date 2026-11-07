import { Service, inject, signal, computed } from '@angular/core';
import { DbService } from './dbService';
import { Monstro } from '../models/monstros.model';

@Service()
export class MonstroService {
  private dbService = inject(DbService);

  private monstroSignal = signal<Monstro[]>([]);
  monstros = this.monstroSignal.asReadonly();

  total = computed(() => this.monstroSignal().length);

  constructor() {
    this.dbService.monstros.toArray().then((lista) => {
      this.monstroSignal.set(lista);
    });
  }

  adicionarMonstro(novoMonstro: Monstro) {
    return this.dbService.monstros.add(novoMonstro).then((novoId) => {
      novoMonstro.id = novoId;
      this.monstroSignal.update((lista) => [...lista, novoMonstro]);
    });
  }

  removerMonstro(id: number){
    return this.dbService.monstros.delete(id).then(() => {
      this.monstroSignal.update((lista) => lista.filter((monstro) => monstro.id !== id));
    });
  }
}