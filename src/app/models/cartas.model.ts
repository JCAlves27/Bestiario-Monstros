import { Raridade } from "./raridade";

export interface Carta {
id?: number;
nome: string;
raridade: Raridade;
monstroId: number;
}