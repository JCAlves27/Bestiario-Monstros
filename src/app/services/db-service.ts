import { Service, signal } from '@angular/core';
import { Dexie, Table } from 'dexie';
import { Monstros } from '../Models/monstros.model';
import { Cartas } from '../Models/cartas.model';

@Service()

export class DbService extends Dexie {
    monstros!: Table<Monstros, number>;
    cartas!: Table<Cartas, number>;
    monstrosSignal = signal<Monstros[]>([]);

    constructor() {
        super("CatalogoItensDB");
        this.version(1).stores({

            monstros: "++id, nome, desafio, level",
            cartas: "++id, nome, hp, status",
        });

        this.monstros.toArray()
            .then(monstros => this.monstrosSignal.set(monstros));
    }

    adicionarMonstro(monstros: Monstros): Promise<void> {
        return this.monstros.add(monstros).then(id => {
            const salvo = { ...monstros, id }; // inclui a chave gerada
            this.monstrosSignal.update(lista => [...lista, salvo]);
        });
    }
}
