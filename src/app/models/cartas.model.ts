import { Raridade } from "./raridade";

export interface Carta {
  id?: number;
  nome: string;
  raridade: Raridade;
  poder: number;
  favorito: boolean;
  monstroId: number;
}