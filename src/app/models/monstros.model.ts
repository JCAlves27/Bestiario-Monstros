import { Raridade } from "./raridade";
import { TipoMonstro } from "./tipo-monstro";

export interface Monstro {
id?: number;
nome: string;
desafio: number;
tipo: TipoMonstro;
raridade: Raridade;
posterUrl?: string;
}