import { Service } from '@angular/core';
import Dexie, { Table } from 'dexie';
import { Carta } from '../models/cartas.model';
import { Monstro } from '../models/monstros.model';

@Service()
export class DbService extends Dexie {
    monstros!: Table<Monstro, number>;
    cartas!: Table<Carta, number>;

    constructor() {
        super("BestiarioDB");
        this.version(1).stores({
            monstros: "++id, nome, desafio, tipo, raridade",
            cartas: "++id, nome, raridade, favorito, monstroId"
        });
    }
}
