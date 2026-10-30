import { Service, signal, inject} from '@angular/core';
import { Monstros } from './monstros';
import { DbService } from './db-service';

@Service()
export class ConfiguracaoServices {
    private monstroSignal = signal<Monstros[]>([]);
    private dbService = inject(DbService);

    monstros = this.monstroSignal.asReadonly();
}
